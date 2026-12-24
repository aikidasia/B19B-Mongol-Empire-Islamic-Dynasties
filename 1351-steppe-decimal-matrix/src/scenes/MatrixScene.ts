import Phaser from 'phaser';
import { CLAN_IDS, CLANS, ROLES } from '../data/education';
import type { MatrixSim } from '../sim/matrixSim';
import type { ClanId, RecruitTile, RoleId, UnitBinState } from '../types';

interface Vec2 {
  x: number;
  y: number;
}

interface BoardLayout {
  portrait: boolean;
  width: number;
  height: number;
  entry: Vec2;
  gate1: Vec2;
  gate2: Vec2;
  binEntries: [Vec2, Vec2, Vec2];
  binRects: [Phaser.Geom.Rectangle, Phaser.Geom.Rectangle, Phaser.Geom.Rectangle];
  tileSize: number;
  leverScale: number;
}

interface TileVisual {
  container: Phaser.GameObjects.Container;
  id: number;
}

interface FloatingText {
  text: Phaser.GameObjects.Text;
  vy: number;
  life: number;
  maxLife: number;
}

export class MatrixScene extends Phaser.Scene {
  private sim!: MatrixSim;
  private onGateClick?: (gate: 1 | 2) => void;
  private onBinClick?: (bin: 0 | 1 | 2) => void;

  private bgTile!: Phaser.GameObjects.TileSprite;
  private trackGfx!: Phaser.GameObjects.Graphics;
  private binGfx!: Phaser.GameObjects.Graphics;
  private pivotGfx!: Phaser.GameObjects.Graphics;
  private tileLayer!: Phaser.GameObjects.Layer;
  private fxLayer!: Phaser.GameObjects.Layer;

  private gate1Lever!: Phaser.GameObjects.Image;
  private gate2Lever!: Phaser.GameObjects.Image;
  private gate1Hit!: Phaser.GameObjects.Zone;
  private gate2Hit!: Phaser.GameObjects.Zone;
  private binHits: Phaser.GameObjects.Zone[] = [];
  private binLabels: Array<{
    title: Phaser.GameObjects.Text;
    count: Phaser.GameObjects.Text;
    status: Phaser.GameObjects.Text;
    keyBadge: Phaser.GameObjects.Text;
  }> = [];

  private tileVisuals = new Map<number, TileVisual>();
  private floaters: FloatingText[] = [];
  private layout!: BoardLayout;
  private inkPulse = 0;
  private binFlash = [0, 0, 0];
  private gate1Angle = 0;
  private gate2Angle = 0;

  private resizeHandler?: (size: Phaser.Structs.Size) => void;

  constructor() {
    super('MatrixScene');
  }

  public bindExternal(
    sim: MatrixSim,
    callbacks: {
      onGateClick: (gate: 1 | 2) => void;
      onBinClick: (bin: 0 | 1 | 2) => void;
    },
  ): void {
    this.sim = sim;
    this.onGateClick = callbacks.onGateClick;
    this.onBinClick = callbacks.onBinClick;
  }

  public preload(): void {
    this.load.image('felt_board', 'assets/backgrounds/felt_board.png');
    this.load.image('wood_tile', 'assets/sprites/wood_tile.png');
    this.load.image('gate_lever', 'assets/sprites/gate_lever.png');
    this.load.image('decimal_seal', 'assets/sprites/decimal_seal.png');
  }

  public create(): void {
    const w = this.scale.width;
    const h = this.scale.height;

    this.bgTile = this.add.tileSprite(0, 0, w, h, 'felt_board').setOrigin(0, 0);
    this.bgTile.setTileScale(0.55, 0.55);

    this.trackGfx = this.add.graphics().setDepth(2);
    this.binGfx = this.add.graphics().setDepth(4);
    this.tileLayer = this.add.layer().setDepth(10);
    this.pivotGfx = this.add.graphics().setDepth(16);
    this.fxLayer = this.add.layer().setDepth(30);

    // Gate levers (hub sits at ~14% from left of 256x128 sprite)
    this.gate1Lever = this.add.image(0, 0, 'gate_lever').setOrigin(0.14, 0.5).setDepth(15);
    this.gate2Lever = this.add.image(0, 0, 'gate_lever').setOrigin(0.14, 0.5).setDepth(15);

    this.gate1Hit = this.add.zone(0, 0, 96, 96).setInteractive({ useHandCursor: true }).setDepth(18);
    this.gate2Hit = this.add.zone(0, 0, 96, 96).setInteractive({ useHandCursor: true }).setDepth(18);
    this.gate1Hit.on('pointerdown', () => this.onGateClick?.(1));
    this.gate2Hit.on('pointerdown', () => this.onGateClick?.(2));

    // Bin labels & hit zones
    this.binHits = [];
    this.binLabels = [];
    for (let i = 0; i < 3; i++) {
      const idx = i as 0 | 1 | 2;
      const zone = this.add.zone(0, 0, 120, 120).setInteractive({ useHandCursor: true }).setDepth(13);
      zone.on('pointerdown', () => this.onBinClick?.(idx));
      this.binHits.push(zone);

      const title = this.add
        .text(0, 0, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#2B2118',
        })
        .setDepth(11);

      const count = this.add
        .text(0, 0, '0/10', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#5A4A3A',
        })
        .setOrigin(1, 0)
        .setDepth(11);

      const status = this.add
        .text(0, 0, 'Balanced', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#366444',
        })
        .setDepth(11);

      const keyBadge = this.add
        .text(0, 0, `[${i + 1}]`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#FFF8EC',
          backgroundColor: '#2B2118',
          padding: { x: 5, y: 2 },
        })
        .setDepth(11);

      this.binLabels.push({ title, count, status, keyBadge });
    }

    this.applyLayout(w, h);
    this.bindSimVisualEvents();

    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.applyLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      this.clearVisuals();
    });
  }

  private bindSimVisualEvents(): void {
    this.sim.on('tile_routed', ({ binIndex }) => {
      this.binFlash[binIndex] = 0.35;
    });

    this.sim.on('arban_complete', ({ binIndex, harmonious, favorAwarded }) => {
      const rect = this.layout.binRects[binIndex];
      const cx = rect.centerX;
      const cy = rect.centerY;
      this.spawnFloater(
        cx,
        cy - 12,
        harmonious ? `Arban Harmonized! +${favorAwarded}` : `Arban Complete +${favorAwarded}`,
        harmonious ? '#2C6A3E' : '#6E4724',
        20,
      );
      this.spawnSealBurst(cx, cy);
    });

    this.sim.on('promotion', ({ tier, favorAwarded }) => {
      const label =
        tier === 'jagun'
          ? `JAGUN FORMED! +${favorAwarded}`
          : tier === 'mingghan'
            ? `MINGGHAN FORMED! +${favorAwarded}`
            : `TUMEN FORMED! +${favorAwarded}`;
      this.spawnFloater(this.layout.width * 0.5, this.layout.height * 0.34, label, '#9A3426', 26);
      this.spawnSealBurst(this.layout.width * 0.5, this.layout.height * 0.42);
    });

    this.sim.on('tribute_complete', ({ favorAwarded }) => {
      const rect = this.layout.binRects[2];
      this.spawnFloater(rect.centerX, rect.centerY - 12, `Tribute Fulfilled! +${favorAwarded}`, '#8A5616', 19);
      this.spawnSealBurst(rect.centerX, rect.centerY);
    });

    this.sim.on('tension_warning', ({ binIndex, reason }) => {
      const rect = this.layout.binRects[binIndex];
      this.inkPulse = 0.7;
      this.spawnFloater(
        rect.centerX,
        rect.top + 14,
        reason === 'factionalism' ? 'Factionalism Warning!' : 'Reserve Almost Full!',
        '#A83E32',
        16,
      );
    });

    this.sim.on('factionalism_penalty', ({ binIndex }) => {
      const rect = this.layout.binRects[binIndex];
      this.inkPulse = 1.0;
      this.cameras.main.shake(180, 0.008);
      this.spawnFloater(rect.centerX, rect.centerY, 'Factionalism! -1 Cohesion', '#8B1E16', 19);
    });

    this.sim.on('overflow_penalty', ({ binIndex }) => {
      const rect = this.layout.binRects[binIndex];
      this.inkPulse = 1.0;
      this.cameras.main.shake(160, 0.007);
      this.spawnFloater(rect.centerX, rect.centerY, 'Reserve Overflow! -1 Cohesion', '#8B1E16', 18);
    });
  }

  private clearVisuals(): void {
    for (const v of this.tileVisuals.values()) {
      v.container.destroy();
    }
    this.tileVisuals.clear();
    for (const f of this.floaters) {
      f.text.destroy();
    }
    this.floaters = [];
  }

  private applyLayout(w: number, h: number): void {
    this.bgTile.setSize(w, h);
    const portrait = h > w * 1.08;

    if (!portrait) {
      // Landscape / Desktop layout: left-to-right conveyor into 3 stacked bins on the right
      const topSafe = Math.max(88, h * 0.16);
      const bottomSafe = Math.max(48, h * 0.09);
      const usableH = Math.max(220, h - topSafe - bottomSafe);
      const leftPad = Math.max(24, w * 0.035);
      const rightPad = Math.max(20, w * 0.03);

      const binW = Math.min(340, Math.max(195, w * 0.30));
      const binGap = Math.max(12, usableH * 0.04);
      const binH = Math.min(155, (usableH - binGap * 2) / 3);
      const totalBinsH = binH * 3 + binGap * 2;
      const binsStartY = topSafe + (usableH - totalBinsH) * 0.5;
      const binX = w - rightPad - binW;

      const binRects: [Phaser.Geom.Rectangle, Phaser.Geom.Rectangle, Phaser.Geom.Rectangle] = [
        new Phaser.Geom.Rectangle(binX, binsStartY, binW, binH),
        new Phaser.Geom.Rectangle(binX, binsStartY + binH + binGap, binW, binH),
        new Phaser.Geom.Rectangle(binX, binsStartY + (binH + binGap) * 2, binW, binH),
      ];

      const binEntries: [Vec2, Vec2, Vec2] = [
        { x: binX, y: binRects[0].centerY },
        { x: binX, y: binRects[1].centerY },
        { x: binX, y: binRects[2].centerY },
      ];

      const trackSpan = binX - leftPad;
      const entryY = topSafe + usableH * 0.30;
      const entry: Vec2 = { x: leftPad, y: entryY };
      const gate1: Vec2 = { x: leftPad + trackSpan * 0.37, y: entryY };
      const gate2: Vec2 = { x: leftPad + trackSpan * 0.69, y: binRects[1].centerY + (binRects[2].centerY - binRects[1].centerY) * 0.35 };

      const tileSize = Math.round(Phaser.Math.Clamp(Math.min(binH * 0.58, w * 0.056), 44, 68));
      const leverScale = Phaser.Math.Clamp(tileSize / 160, 0.28, 0.44);

      this.layout = {
        portrait: false,
        width: w,
        height: h,
        entry,
        gate1,
        gate2,
        binEntries,
        binRects,
        tileSize,
        leverScale,
      };
    } else {
      // Portrait phone layout: top-to-bottom conveyor into 3 side-by-side bins at the bottom
      const topSafe = Math.max(200, h * 0.24);
      const bottomSafe = Math.max(58, h * 0.075);
      const sidePad = 12;
      const binGap = 8;
      const binW = (w - sidePad * 2 - binGap * 2) / 3;
      const binH = Math.min(220, Math.max(152, h * 0.24));
      const binY = h - bottomSafe - binH;

      const binRects: [Phaser.Geom.Rectangle, Phaser.Geom.Rectangle, Phaser.Geom.Rectangle] = [
        new Phaser.Geom.Rectangle(sidePad, binY, binW, binH),
        new Phaser.Geom.Rectangle(sidePad + binW + binGap, binY, binW, binH),
        new Phaser.Geom.Rectangle(sidePad + (binW + binGap) * 2, binY, binW, binH),
      ];

      const binEntries: [Vec2, Vec2, Vec2] = [
        { x: binRects[0].centerX, y: binY },
        { x: binRects[1].centerX, y: binY },
        { x: binRects[2].centerX, y: binY },
      ];

      const trackH = binY - topSafe;
      const entry: Vec2 = { x: w * 0.5, y: topSafe };
      const gate1: Vec2 = { x: w * 0.5, y: topSafe + trackH * 0.35 };
      const gate2: Vec2 = { x: w * 0.5 + (binRects[2].centerX - w * 0.5) * 0.35, y: topSafe + trackH * 0.67 };

      const tileSize = Math.round(Phaser.Math.Clamp(w * 0.135, 44, 56));
      const leverScale = Phaser.Math.Clamp(tileSize / 165, 0.25, 0.36);

      this.layout = {
        portrait: true,
        width: w,
        height: h,
        entry,
        gate1,
        gate2,
        binEntries,
        binRects,
        tileSize,
        leverScale,
      };
    }

    // Position gate levers & hit zones
    this.gate1Lever.setPosition(this.layout.gate1.x, this.layout.gate1.y).setScale(this.layout.leverScale);
    this.gate2Lever.setPosition(this.layout.gate2.x, this.layout.gate2.y).setScale(this.layout.leverScale);
    this.gate1Hit.setPosition(this.layout.gate1.x, this.layout.gate1.y).setSize(92, 92);
    this.gate2Hit.setPosition(this.layout.gate2.x, this.layout.gate2.y).setSize(92, 92);

    // Position bin hit zones & labels
    for (let i = 0; i < 3; i++) {
      const r = this.layout.binRects[i];
      const lbl = this.binLabels[i];
      this.binHits[i].setPosition(r.centerX, r.centerY).setSize(r.width, r.height);

      const compact = this.layout.portrait || r.width < 220;
      lbl.keyBadge.setPosition(r.left + 8, r.top + 7).setFontSize(compact ? '11px' : '13px');
      lbl.title
        .setPosition(r.left + (compact ? 32 : 38), r.top + 8)
        .setFontSize(compact ? '12px' : '16px');
      lbl.count
        .setPosition(r.right - 8, r.top + 8)
        .setFontSize(compact ? '12px' : '15px');
      lbl.status
        .setPosition(r.left + 10, r.bottom - (compact ? 18 : 22))
        .setFontSize(compact ? '11px' : '12px');
    }

    // Rescale existing tile visuals
    for (const v of this.tileVisuals.values()) {
      v.container.setScale(this.layout.tileSize / 64);
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.sim.step(dt);

    // Smooth lever rotation toward active branches
    const targetG1 = this.computeLeverAngle(
      this.layout.gate1,
      this.sim.gate1ToBin0 ? this.layout.binEntries[0] : this.layout.gate2,
    );
    const targetG2 = this.computeLeverAngle(
      this.layout.gate2,
      this.sim.gate2ToBin1 ? this.layout.binEntries[1] : this.layout.binEntries[2],
    );
    this.gate1Angle = Phaser.Math.Angle.RotateTo(this.gate1Angle, targetG1, dt * 10);
    this.gate2Angle = Phaser.Math.Angle.RotateTo(this.gate2Angle, targetG2, dt * 10);
    this.gate1Lever.setRotation(this.gate1Angle);
    this.gate2Lever.setRotation(this.gate2Angle);

    // Decay flashes
    this.inkPulse = Math.max(0, this.inkPulse - dt * 1.4);
    for (let i = 0; i < 3; i++) {
      this.binFlash[i] = Math.max(0, this.binFlash[i] - dt * 1.8);
    }

    this.drawTrack();
    this.drawBins();
    this.syncTiles();
    this.updateFloaters(dt);
  }

  private computeLeverAngle(from: Vec2, to: Vec2): number {
    return Math.atan2(to.y - from.y, to.x - from.x);
  }

  private getTilePosition(tile: RecruitTile): Vec2 {
    const { entry, gate1, gate2, binEntries } = this.layout;
    const p = tile.progress;

    if (p <= 0.36) {
      const t = p / 0.36;
      return this.lerpVec(entry, gate1, t);
    }

    const binIdx = tile.decidedGate1 ? tile.targetBin : this.sim.activeBin;
    if (binIdx === 0) {
      const t = (p - 0.36) / 0.64;
      return this.lerpVec(gate1, binEntries[0], t);
    }

    if (p <= 0.66) {
      const t = (p - 0.36) / 0.30;
      return this.lerpVec(gate1, gate2, t);
    }

    const t = (p - 0.66) / 0.34;
    return this.lerpVec(gate2, binEntries[binIdx], t);
  }

  private lerpVec(a: Vec2, b: Vec2, t: number): Vec2 {
    return {
      x: a.x + (b.x - a.x) * t,
      y: a.y + (b.y - a.y) * t,
    };
  }

  private drawTrack(): void {
    const g = this.trackGfx;
    g.clear();

    const { entry, gate1, gate2, binEntries } = this.layout;
    const activeBin = this.sim.activeBin;

    const drawBelt = (a: Vec2, b: Vec2, active: boolean) => {
      // Soft felt recessed channel
      g.lineStyle(22, 0xcab893, 0.72);
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.strokePath();

      // Ink outer rails
      g.lineStyle(active ? 4 : 2.5, active ? 0x2b2118 : 0x6f5e4b, active ? 0.92 : 0.55);
      g.beginPath();
      g.moveTo(a.x, a.y);
      g.lineTo(b.x, b.y);
      g.strokePath();

      // Active highlight brass center ink line
      if (active) {
        g.lineStyle(2, 0xc6953b, 0.9);
        g.beginPath();
        g.moveTo(a.x, a.y);
        g.lineTo(b.x, b.y);
        g.strokePath();
      }
    };

    // Main incoming trunk
    drawBelt(entry, gate1, true);
    // Branch to Bin 0
    drawBelt(gate1, binEntries[0], activeBin === 0);
    // Trunk to Gate 2
    drawBelt(gate1, gate2, activeBin !== 0);
    // Branch to Bin 1
    drawBelt(gate2, binEntries[1], activeBin === 1);
    // Branch to Bin 2
    drawBelt(gate2, binEntries[2], activeBin === 2);

    // Draw gate hub pads & crisp brass pivot caps above levers
    this.pivotGfx.clear();
    for (const pt of [gate1, gate2]) {
      g.fillStyle(0xe8dfc8, 0.95);
      g.fillCircle(pt.x, pt.y, 17);
      g.lineStyle(2.5, 0x2b2118, 0.9);
      g.strokeCircle(pt.x, pt.y, 17);

      this.pivotGfx.fillStyle(0x9b7232, 1);
      this.pivotGfx.fillCircle(pt.x, pt.y, 11);
      this.pivotGfx.fillStyle(0xd9ad52, 1);
      this.pivotGfx.fillCircle(pt.x - 1, pt.y - 1, 7);
      this.pivotGfx.lineStyle(2, 0x2b2118, 0.95);
      this.pivotGfx.strokeCircle(pt.x, pt.y, 11);
      this.pivotGfx.fillStyle(0x2b2118, 0.85);
      this.pivotGfx.fillCircle(pt.x, pt.y, 2.5);
    }

    // Entry banner ring
    g.fillStyle(0x2b2118, 0.85);
    g.fillCircle(entry.x, entry.y, 8);
  }

  private drawBins(): void {
    const g = this.binGfx;
    g.clear();

    const activeBin = this.sim.activeBin;

    for (let i = 0; i < 3; i++) {
      const bin: UnitBinState = this.sim.bins[i];
      const r = this.layout.binRects[i];
      const lbl = this.binLabels[i];
      const isSelected = activeBin === i;
      const compact = this.layout.portrait || r.width < 220;

      // Shadow
      g.fillStyle(0x2b2118, 0.16);
      g.fillRoundedRect(r.x + 3, r.y + 4, r.width, r.height, 10);

      // Parchment / wooden tray background
      const baseFill = bin.kind === 'reserve' ? 0xebdec0 : 0xf2e9d5;
      g.fillStyle(baseFill, 0.95);
      g.fillRoundedRect(r.x, r.y, r.width, r.height, 10);

      // Tension dark ink pulse wash
      if (bin.warningActive || bin.tension > 0.6) {
        const pulseAlpha = 0.12 + 0.12 * Math.sin(this.time.now * 0.012);
        g.fillStyle(0x2b1610, pulseAlpha + this.inkPulse * 0.12);
        g.fillRoundedRect(r.x, r.y, r.width, r.height, 10);
      }

      // Arrival flash
      if (this.binFlash[i] > 0) {
        g.fillStyle(0xc6953b, this.binFlash[i] * 0.35);
        g.fillRoundedRect(r.x, r.y, r.width, r.height, 10);
      }

      // Outer ink border (thicker & highlighted when active route)
      const borderColor = bin.warningActive ? 0xa83e32 : isSelected ? 0x2b2118 : 0x6f5e4b;
      g.lineStyle(isSelected ? 3.5 : 2, borderColor, 1);
      g.strokeRoundedRect(r.x, r.y, r.width, r.height, 10);

      if (isSelected) {
        g.lineStyle(2, 0xc6953b, 0.85);
        g.strokeRoundedRect(r.x + 3, r.y + 3, r.width - 6, r.height - 6, 8);
      }

      // Update labels
      lbl.title.setText(compact ? bin.shortLabel : bin.name);
      lbl.count.setText(`${bin.recruits.length}/${bin.capacity}`);

      // Draw recruit slots inside bin
      const cols = bin.kind === 'arban' ? (compact ? 5 : 10) : (compact ? 3 : 6);
      const rows = Math.ceil(bin.capacity / cols);
      const slotPadX = 10;
      const topOffset = compact ? 30 : 34;
      const bottomOffset = compact ? 24 : 30;
      const availW = r.width - slotPadX * 2;
      const availH = Math.max(24, r.height - topOffset - bottomOffset);
      const gap = compact ? 4 : 6;
      const slotW = Math.min(28, (availW - gap * (cols - 1)) / cols);
      const slotH = Math.min(28, (availH - gap * (rows - 1)) / rows);
      const startX = r.x + (r.width - (slotW * cols + gap * (cols - 1))) * 0.5;
      const startY = r.y + topOffset + (availH - (slotH * rows + gap * (rows - 1))) * 0.5;

      for (let s = 0; s < bin.capacity; s++) {
        const col = s % cols;
        const row = Math.floor(s / cols);
        const sx = startX + col * (slotW + gap);
        const sy = startY + row * (slotH + gap);

        const rec = bin.recruits[s];
        if (rec) {
          g.fillStyle(CLANS[rec.clan].colorNum, 0.94);
          g.fillRoundedRect(sx, sy, slotW, slotH, 4);
          g.lineStyle(1.5, 0x2b2118, 0.85);
          g.strokeRoundedRect(sx, sy, slotW, slotH, 4);
          if (rec.hasHorse) {
            // Golden horse dot in corner
            g.fillStyle(0xf8d97c, 1);
            g.fillCircle(sx + slotW - 5, sy + 5, 3.2);
          }
        } else {
          g.fillStyle(0xd9ccb0, 0.6);
          g.fillRoundedRect(sx, sy, slotW, slotH, 4);
          g.lineStyle(1, 0x8b7b66, 0.55);
          g.strokeRoundedRect(sx, sy, slotW, slotH, 4);
        }
      }

      // Status / diversity summary line
      if (bin.kind === 'arban') {
        const distinct = CLAN_IDS.filter((c) => bin.clanCounts[c] > 0).length;
        const maxClan = Math.max(...CLAN_IDS.map((c) => bin.clanCounts[c]));
        if (maxClan >= 4) {
          lbl.status.setText('Factionalism Risk!').setColor('#A83E32');
        } else if (distinct >= 3) {
          lbl.status.setText(`Harmony: ${distinct} Clans`).setColor('#2E643D');
        } else {
          lbl.status.setText(`Mix Clans (${distinct} active)`).setColor('#5A4A3A');
        }
      } else {
        const horses = bin.recruits.filter((rec) => rec.hasHorse).length;
        if (bin.recruits.length >= bin.capacity - 1) {
          lbl.status.setText('Near Overflow!').setColor('#A83E32');
        } else {
          lbl.status.setText(`Horses Ready: ${horses}`).setColor('#7D4A18');
        }
      }
    }
  }

  private syncTiles(): void {
    const activeIds = new Set<number>();

    for (const tile of this.sim.tiles) {
      activeIds.add(tile.id);
      let visual = this.tileVisuals.get(tile.id);
      if (!visual) {
        visual = this.createTileVisual(tile);
        this.tileVisuals.set(tile.id, visual);
      }
      const pos = this.getTilePosition(tile);
      visual.container.setPosition(pos.x, pos.y);
    }

    for (const [id, visual] of this.tileVisuals.entries()) {
      if (!activeIds.has(id)) {
        visual.container.destroy();
        this.tileVisuals.delete(id);
      }
    }
  }

  private createTileVisual(tile: RecruitTile): TileVisual {
    const container = this.add.container(0, 0);
    container.setScale(this.layout.tileSize / 64);

    // Base carved wooden tile (256x256 -> 64x64 local)
    const wood = this.add.image(0, 0, 'wood_tile').setScale(0.25);
    container.add(wood);

    const g = this.add.graphics();
    const clanInfo = CLANS[tile.clan];

    // Clan mineral-pigment banner header bar
    g.fillStyle(clanInfo.colorNum, 0.95);
    g.fillRoundedRect(-24, -24, 48, 16, { tl: 4, tr: 4, bl: 0, br: 0 });
    g.lineStyle(1.5, 0x2b2118, 0.9);
    g.strokeRoundedRect(-24, -24, 48, 48, 4);

    // Draw crisp geometric clan emblem in center-top
    this.drawClanEmblem(g, tile.clan, 0, -16);

    // Draw role icon in center-bottom
    this.drawRoleIcon(g, tile.role, 0, 7);

    // Horse-relay golden wax seal badge in top-right corner
    if (tile.hasHorse) {
      g.fillStyle(0xd9a132, 1);
      g.fillCircle(20, -20, 9);
      g.lineStyle(1.5, 0x2b2118, 1);
      g.strokeCircle(20, -20, 9);
      // Simple golden horseshoe arc inside
      g.lineStyle(2, 0x2b2118, 1);
      g.beginPath();
      g.arc(20, -20, 4.5, Math.PI * 0.85, Math.PI * 2.15, false);
      g.strokePath();
    }

    container.add(g);

    const roleLbl = this.add
      .text(0, 21, ROLES[tile.role].label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '9px',
        fontStyle: 'bold',
        color: '#2B2118',
      })
      .setOrigin(0.5, 0.5);
    container.add(roleLbl);

    this.tileLayer.add(container);
    return { container, id: tile.id };
  }

  private drawClanEmblem(g: Phaser.GameObjects.Graphics, clan: ClanId, cx: number, cy: number): void {
    g.fillStyle(0xfff8ec, 0.95);
    if (clan === 'falcon') {
      // Winged chevron
      g.fillTriangle(cx - 10, cy + 3, cx, cy - 5, cx + 10, cy + 3);
      g.fillStyle(CLANS.falcon.colorNum, 1);
      g.fillTriangle(cx - 5, cy + 3, cx, cy - 1, cx + 5, cy + 3);
    } else if (clan === 'wolf') {
      // Twin-ear diamond crest
      g.fillPoints(
        [
          new Phaser.Math.Vector2(cx - 7, cy + 4),
          new Phaser.Math.Vector2(cx - 5, cy - 5),
          new Phaser.Math.Vector2(cx, cy - 1),
          new Phaser.Math.Vector2(cx + 5, cy - 5),
          new Phaser.Math.Vector2(cx + 7, cy + 4),
        ],
        true,
      );
    } else if (clan === 'stag') {
      // Antler fork lines
      g.lineStyle(2, 0xfff8ec, 0.95);
      g.beginPath();
      g.moveTo(cx, cy + 5);
      g.lineTo(cx, cy - 4);
      g.moveTo(cx, cy + 1);
      g.lineTo(cx - 7, cy - 4);
      g.moveTo(cx, cy + 1);
      g.lineTo(cx + 7, cy - 4);
      g.strokePath();
    } else {
      // Sun circle + rays
      g.fillCircle(cx, cy, 4.5);
      g.lineStyle(1.5, 0xfff8ec, 0.95);
      for (let a = 0; a < 8; a++) {
        const ang = (a * Math.PI) / 4;
        g.beginPath();
        g.moveTo(cx + Math.cos(ang) * 5.5, cy + Math.sin(ang) * 5.5);
        g.lineTo(cx + Math.cos(ang) * 8, cy + Math.sin(ang) * 8);
        g.strokePath();
      }
    }
  }

  private drawRoleIcon(g: Phaser.GameObjects.Graphics, role: RoleId, cx: number, cy: number): void {
    g.lineStyle(2, 0x2b2118, 0.92);
    g.fillStyle(0x2b2118, 0.92);
    if (role === 'rider') {
      // Stirrup / spearhead rider emblem
      g.beginPath();
      g.moveTo(cx - 10, cy + 5);
      g.lineTo(cx + 9, cy - 6);
      g.strokePath();
      g.fillTriangle(cx + 11, cy - 7, cx + 4, cy - 7, cx + 8, cy - 1);
      g.strokeCircle(cx - 5, cy + 3, 4);
    } else if (role === 'archer') {
      // Recurve bow & arrow
      g.beginPath();
      g.arc(cx - 2, cy, 8, -Math.PI * 0.45, Math.PI * 0.45, false);
      g.strokePath();
      g.beginPath();
      g.moveTo(cx - 9, cy);
      g.lineTo(cx + 10, cy);
      g.strokePath();
      g.fillTriangle(cx + 11, cy, cx + 6, cy - 3, cx + 6, cy + 3);
    } else {
      // Supply wagon wheel
      g.strokeCircle(cx, cy, 7.5);
      g.beginPath();
      g.moveTo(cx - 7, cy);
      g.lineTo(cx + 7, cy);
      g.moveTo(cx, cy - 7);
      g.lineTo(cx, cy + 7);
      g.strokePath();
    }
  }

  private spawnFloater(x: number, y: number, message: string, color: string, size: number): void {
    const text = this.add
      .text(x, y, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: `${size}px`,
        fontStyle: 'bold',
        color,
        stroke: '#F6EEDB',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(30);
    this.fxLayer.add(text);
    this.floaters.push({ text, vy: -34, life: 1.45, maxLife: 1.45 });
  }

  private spawnSealBurst(x: number, y: number): void {
    const seal = this.add.image(x, y, 'decimal_seal').setScale(0.12).setDepth(28).setAlpha(0.95);
    this.tweens.add({
      targets: seal,
      scale: 0.34,
      alpha: 0,
      duration: 650,
      ease: 'Cubic.Out',
      onComplete: () => seal.destroy(),
    });
  }

  private updateFloaters(dt: number): void {
    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.life -= dt;
      f.text.y += f.vy * dt;
      f.text.setAlpha(Math.max(0, f.life / f.maxLife));
      if (f.life <= 0) {
        f.text.destroy();
        this.floaters.splice(i, 1);
      }
    }
  }
}

import Phaser from 'phaser';
import {
  GRID_COLS,
  GRID_ROWS,
  TUTORIAL_STEPS,
  getVisualPorts,
  isDestinationTile,
} from '../levelData';
import { BaghdadSimulation } from '../simulation';
import { Direction, GridTile } from '../types';

interface FloatingLabel {
  text: Phaser.GameObjects.Text;
  age: number;
  maxAge: number;
  startY: number;
}

interface PulseRing {
  col: number;
  row: number;
  color: number;
  age: number;
}

export class BaghdadScene extends Phaser.Scene {
  private sim!: BaghdadSimulation;
  private bgImage!: Phaser.GameObjects.Image;
  private boardGfx!: Phaser.GameObjects.Graphics;
  private waterGfx!: Phaser.GameObjects.Graphics;
  private overlayGfx!: Phaser.GameObjects.Graphics;

  private tileSprites = new Map<string, Phaser.GameObjects.Image>();
  private tileLabels = new Map<string, Phaser.GameObjects.Text>();
  private tileBadges = new Map<string, Phaser.GameObjects.Text>();
  private shipSprites = new Map<number, Phaser.GameObjects.Image>();
  private floatingLabels: FloatingLabel[] = [];
  private pulseRings: PulseRing[] = [];

  private originX = 0;
  private originY = 0;
  private tileSize = 64;
  private hoverCol = -1;
  private hoverRow = -1;
  private animTime = 0;

  private resizeHandler?: () => void;
  private onTilePulseBound?: (col: number, row: number, color: number) => void;
  private onFloatingTextBound?: (col: number, row: number, text: string, color: string) => void;

  constructor() {
    super({ key: 'BaghdadScene' });
  }

  public setSimulation(sim: BaghdadSimulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('blueprint_bg', 'assets/backgrounds/blueprint_bg.png');
    this.load.image('house_library', 'assets/sprites/house_library.png');
    this.load.image('house_observatory', 'assets/sprites/house_observatory.png');
    this.load.image('house_hospital', 'assets/sprites/house_hospital.png');
    this.load.image('farm_field', 'assets/sprites/farm_field.png');
    this.load.image('city_sector', 'assets/sprites/city_sector.png');
    this.load.image('dredge_ship', 'assets/sprites/dredge_ship.png');
  }

  public create(): void {
    // Reset per-run collections on scene restart
    this.tileSprites.clear();
    this.tileLabels.clear();
    this.tileBadges.clear();
    this.shipSprites.clear();
    this.floatingLabels = [];
    this.pulseRings = [];
    this.hoverCol = -1;
    this.hoverRow = -1;
    this.animTime = 0;

    // Background blueprint image
    this.bgImage = this.add.image(0, 0, 'blueprint_bg').setOrigin(0.5, 0.5).setDepth(0);

    // Layered graphics for clean rendering order:
    // 1. boardGfx: blueprint frame, grid tiles, canal stone/earth troughs
    // 2. waterGfx: Tigris river, flowing turquoise water, ripples, silt, sluice valves
    // 3. sprites: buildings, farms, cities (depth 4), ships (depth 6)
    // 4. overlayGfx: hover highlight, tutorial pulsing ring, pulse rings (depth 8)
    this.boardGfx = this.add.graphics().setDepth(1);
    this.waterGfx = this.add.graphics().setDepth(2);
    this.overlayGfx = this.add.graphics().setDepth(8);

    this.createDestinationSprites();
    this.layoutBoard();

    // Pointer input
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      const cell = this.screenToCell(pointer.x, pointer.y);
      this.hoverCol = cell ? cell.col : -1;
      this.hoverRow = cell ? cell.row : -1;
    });

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (!this.sim || this.sim.screen !== 'playing' || this.sim.pausedByModal) return;
      const cell = this.screenToCell(pointer.x, pointer.y);
      if (cell) {
        this.sim.clickTile(cell.col, cell.row);
      }
    });

    // Subscribe to simulation visual events
    this.onTilePulseBound = (col: number, row: number, color: number) => {
      this.pulseRings.push({ col, row, color, age: 0 });
    };
    this.onFloatingTextBound = (col: number, row: number, text: string, color: string) => {
      this.spawnFloatingText(col, row, text, color);
    };
    this.sim.on('tilePulse', this.onTilePulseBound);
    this.sim.on('floatingText', this.onFloatingTextBound);

    let lastScreen = this.sim.screen;
    const onStateChanged = () => {
      if (this.sim.screen !== lastScreen) {
        lastScreen = this.sim.screen;
        requestAnimationFrame(() => this.layoutBoard());
      }
    };
    this.sim.on('stateChanged', onStateChanged);

    // Responsive resize
    this.resizeHandler = () => this.layoutBoard();
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      if (this.onTilePulseBound) {
        this.sim.off('tilePulse', this.onTilePulseBound);
      }
      if (this.onFloatingTextBound) {
        this.sim.off('floatingText', this.onFloatingTextBound);
      }
      this.sim.off('stateChanged', onStateChanged);
    });
  }

  private createDestinationSprites(): void {
    const spriteMap: Record<string, string> = {
      farm: 'farm_field',
      city: 'city_sector',
      library: 'house_library',
      observatory: 'house_observatory',
      hospital: 'house_hospital',
    };

    const shortLabel: Record<string, string> = {
      farm: 'BARLEY',
      city: 'CITY',
      library: 'LIBRARY',
      observatory: 'OBSERV.',
      hospital: 'HOSPITAL',
    };

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        const tex = spriteMap[tile.kind];
        if (!tex) continue;

        const key = `${c},${r}`;
        const spr = this.add.image(0, 0, tex).setOrigin(0.5, 0.5).setDepth(4);
        this.tileSprites.set(key, spr);

        const lbl = this.add
          .text(0, 0, shortLabel[tile.kind] ?? '', {
            fontFamily: 'VarelaRound, sans-serif',
            fontSize: '10px',
            fontStyle: 'bold',
            color: '#f5efe0',
            backgroundColor: 'rgba(15, 26, 48, 0.85)',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5, 1)
          .setDepth(5);
        this.tileLabels.set(key, lbl);

        const badge = this.add
          .text(0, 0, '', {
            fontFamily: 'VarelaRound, sans-serif',
            fontSize: '10px',
            fontStyle: 'bold',
            color: '#14213d',
            backgroundColor: '#f2d06b',
            padding: { x: 4, y: 1 },
          })
          .setOrigin(0.5, 0)
          .setDepth(5)
          .setVisible(false);
        this.tileBadges.set(key, badge);
      }
    }
  }

  private layoutBoard(): void {
    const w = this.scale.width || window.innerWidth;
    const h = this.scale.height || window.innerHeight;

    // Cover viewport with background
    if (this.bgImage) {
      this.bgImage.setPosition(w / 2, h / 2);
      const scaleX = w / this.bgImage.width;
      const scaleY = h / this.bgImage.height;
      this.bgImage.setScale(Math.max(scaleX, scaleY));
    }

    // Reserve safe space using actual HUD bar heights so the board never clips on any viewport
    const isNarrow = w < 780;
    const hudTopEl = document.getElementById('hud-top');
    const hudBottomEl = document.getElementById('hud-bottom');
    const measuredTop =
      hudTopEl && !hudTopEl.classList.contains('hidden')
        ? hudTopEl.getBoundingClientRect().height + 18
        : 0;
    const measuredBottom =
      hudBottomEl && !hudBottomEl.classList.contains('hidden')
        ? hudBottomEl.getBoundingClientRect().height + 18
        : 0;

    const topReserve = Math.max(measuredTop, isNarrow ? (h < 500 ? 66 : 112) : 76);
    const bottomReserve = Math.max(measuredBottom, isNarrow ? (h < 500 ? 72 : 138) : 82);
    const sidePad = isNarrow ? 10 : 20;

    const availW = Math.max(200, w - sidePad * 2);
    const availH = Math.max(160, h - topReserve - bottomReserve);

    this.tileSize = Math.floor(Math.min(availW / GRID_COLS, availH / GRID_ROWS));
    const boardW = this.tileSize * GRID_COLS;
    const boardH = this.tileSize * GRID_ROWS;

    this.originX = Math.floor((w - boardW) / 2);
    this.originY = Math.floor(topReserve + (availH - boardH) / 2);

    // Reposition destination sprites and labels
    const spriteScale = (this.tileSize * 0.88) / 256;
    const labelFontSize = Math.max(8, Math.min(11, Math.floor(this.tileSize * 0.145)));

    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const key = `${c},${r}`;
        const spr = this.tileSprites.get(key);
        if (!spr) continue;
        const cx = this.cellCenterX(c);
        const cy = this.cellCenterY(r);
        spr.setPosition(cx, cy).setScale(spriteScale);

        const lbl = this.tileLabels.get(key);
        if (lbl) {
          lbl.setFontSize(labelFontSize);
          lbl.setPosition(cx, cy + this.tileSize * 0.48);
        }

        const badge = this.tileBadges.get(key);
        if (badge) {
          badge.setFontSize(labelFontSize);
          badge.setPosition(cx, cy - this.tileSize * 0.47);
        }
      }
    }
  }

  private cellCenterX(col: number): number {
    return this.originX + col * this.tileSize + this.tileSize / 2;
  }

  private cellCenterY(row: number): number {
    return this.originY + row * this.tileSize + this.tileSize / 2;
  }

  private screenToCell(x: number, y: number): { col: number; row: number } | null {
    const col = Math.floor((x - this.originX) / this.tileSize);
    const row = Math.floor((y - this.originY) / this.tileSize);
    if (col < 0 || col >= GRID_COLS || row < 0 || row >= GRID_ROWS) return null;
    return { col, row };
  }

  private spawnFloatingText(col: number, row: number, text: string, color: string): void {
    const cx = this.cellCenterX(col);
    const cy = this.cellCenterY(row) - this.tileSize * 0.18;
    const txt = this.add
      .text(cx, cy, text, {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: `${Math.max(11, Math.floor(this.tileSize * 0.2))}px`,
        fontStyle: 'bold',
        color,
        stroke: '#0b1629',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(12);
    this.floatingLabels.push({ text: txt, age: 0, maxAge: 1.15, startY: cy });
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.animTime += dt;

    if (this.sim) {
      this.sim.step(dt);
      this.drawBoard();
      this.updateDestinationVisuals();
      this.updateShipSprites();
      this.drawOverlays(dt);
    }

    // Animate floating labels
    for (let i = this.floatingLabels.length - 1; i >= 0; i--) {
      const fl = this.floatingLabels[i];
      fl.age += dt;
      const p = fl.age / fl.maxAge;
      if (p >= 1) {
        fl.text.destroy();
        this.floatingLabels.splice(i, 1);
      } else {
        fl.text.setY(fl.startY - p * this.tileSize * 0.55);
        fl.text.setAlpha(1 - Math.pow(p, 2));
      }
    }
  }

  private drawBoard(): void {
    const g = this.boardGfx;
    const wg = this.waterGfx;
    g.clear();
    wg.clear();

    const ts = this.tileSize;
    const bw = ts * GRID_COLS;
    const bh = ts * GRID_ROWS;
    const pad = Math.max(6, Math.floor(ts * 0.12));

    // Outer geometric Islamic tile-border blueprint frame
    g.fillStyle(0x111d36, 0.88);
    g.fillRoundedRect(this.originX - pad, this.originY - pad, bw + pad * 2, bh + pad * 2, 10);

    // Double gold border with corner octagram accents
    g.lineStyle(2.5, 0xd4af37, 0.95);
    g.strokeRoundedRect(this.originX - pad, this.originY - pad, bw + pad * 2, bh + pad * 2, 10);
    g.lineStyle(1, 0x2ec4b6, 0.45);
    g.strokeRect(this.originX - 2, this.originY - 2, bw + 4, bh + 4);

    // Draw grid cells
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        const x = this.originX + c * ts;
        const y = this.originY + r * ts;

        if (tile.kind === 'river' || tile.kind === 'intake') {
          this.drawRiverTile(wg, tile, x, y, ts);
        } else {
          // Subtle architectural parchment-indigo drafting cell
          const isAlt = (r + c) % 2 === 0;
          g.fillStyle(isAlt ? 0x162646 : 0x13223e, 0.92);
          g.fillRect(x + 1, y + 1, ts - 2, ts - 2);
          g.lineStyle(1, 0xd4af37, 0.14);
          g.strokeRect(x + 1, y + 1, ts - 2, ts - 2);

          if (tile.kind === 'empty') {
            // Subtle geometric drafting crosshairs in empty blueprint cells
            g.lineStyle(1, 0xd4af37, 0.08);
            const cx = x + ts / 2;
            const cy = y + ts / 2;
            g.strokeCircle(cx, cy, ts * 0.16);
          } else if (tile.kind === 'canal' || tile.kind === 'sluice') {
            this.drawCanalTile(g, wg, tile, x, y, ts);
          } else if (isDestinationTile(tile)) {
            this.drawDestinationBacking(g, tile, x, y, ts);
          }
        }
      }
    }
  }

  private drawRiverTile(
    wg: Phaser.GameObjects.Graphics,
    tile: GridTile,
    x: number,
    y: number,
    ts: number
  ): void {
    const isDrought = this.sim.weather === 'drought';
    const riverColor = isDrought ? 0x1f7a8c : 0x0e8fa8;
    const riverHighlight = isDrought ? 0x3ba8b8 : 0x2ec4b6;

    wg.fillStyle(riverColor, 0.96);
    wg.fillRect(x, y, ts, ts);

    // East stone embankment along the Tigris
    wg.fillStyle(0xd9c8a9, 0.95);
    wg.fillRect(x + ts - Math.max(5, ts * 0.1), y, Math.max(5, ts * 0.1), ts);
    wg.lineStyle(1.5, 0xd4af37, 0.7);
    wg.lineBetween(x + ts - Math.max(5, ts * 0.1), y, x + ts - Math.max(5, ts * 0.1), y + ts);

    // Animated vertical river ripples flowing south
    wg.lineStyle(2, riverHighlight, 0.65);
    const speed = isDrought ? 16 : 32;
    for (let i = 0; i < 3; i++) {
      const rx = x + ts * (0.2 + i * 0.24);
      const offset = ((this.animTime * speed + tile.row * 17 + i * 21) % ts);
      const ry = y + offset;
      const len = Math.min(ts * 0.28, y + ts - ry);
      if (len > 3) {
        wg.lineBetween(rx, ry, rx, ry + len);
      }
    }

    // Intake brass archway feeding East
    if (tile.kind === 'intake') {
      const cy = y + ts / 2;
      const chW = ts * 0.34;
      wg.fillStyle(0x2ec4b6, 1);
      wg.fillRect(x + ts * 0.45, cy - chW / 2, ts * 0.56, chW);
      wg.lineStyle(2.5, 0xf2d06b, 1);
      wg.strokeRect(x + ts * 0.58, cy - chW * 0.7, ts * 0.4, chW * 1.4);

      // Pulsing flow chevron pointing East
      const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 4.5);
      wg.lineStyle(2, 0xffffff, 0.5 + pulse * 0.5);
      const ax = x + ts * 0.74;
      wg.lineBetween(ax - 4, cy - 5, ax + 3, cy);
      wg.lineBetween(ax - 4, cy + 5, ax + 3, cy);
    }
  }

  private drawCanalTile(
    g: Phaser.GameObjects.Graphics,
    wg: Phaser.GameObjects.Graphics,
    tile: GridTile,
    x: number,
    y: number,
    ts: number
  ): void {
    const cx = x + ts / 2;
    const cy = y + ts / 2;
    const ports = getVisualPorts(tile);

    const wallThick = Math.max(14, ts * 0.42);
    const waterThick = Math.max(8, ts * 0.27);
    const half = ts / 2;

    // Masonry channel walls (stone reinforced = slate-cream + gold trim; earth = warm sandstone)
    const wallColor = tile.reinforced ? 0xe8e1cf : 0xc7b28e;
    const innerTrough = tile.reinforced ? 0x1e3557 : 0x26354d;

    const drawArm = (
      gfx: Phaser.GameObjects.Graphics,
      dir: Direction,
      thickness: number,
      color: number,
      alpha = 1
    ) => {
      gfx.fillStyle(color, alpha);
      const ht = thickness / 2;
      if (dir === 'N') gfx.fillRect(cx - ht, y, thickness, half);
      if (dir === 'S') gfx.fillRect(cx - ht, cy, thickness, half);
      if (dir === 'W') gfx.fillRect(x, cy - ht, half, thickness);
      if (dir === 'E') gfx.fillRect(cx, cy - ht, half, thickness);
    };

    // Draw outer channel walls
    for (const d of ports) drawArm(g, d, wallThick, wallColor);
    g.fillStyle(wallColor, 1);
    g.fillRect(cx - wallThick / 2, cy - wallThick / 2, wallThick, wallThick);

    // Gold reinforcement trim if upgraded
    if (tile.reinforced) {
      g.lineStyle(1.8, 0xf2d06b, 0.95);
      g.strokeRect(cx - wallThick / 2 - 1, cy - wallThick / 2 - 1, wallThick + 2, wallThick + 2);
    }

    // Draw dry trough interior
    for (const d of ports) drawArm(g, d, waterThick, innerTrough);
    g.fillStyle(innerTrough, 1);
    g.fillRect(cx - waterThick / 2, cy - waterThick / 2, waterThick, waterThick);

    // Flowing turquoise water
    if (tile.watered && !tile.blocked) {
      const waterColor = this.sim.weather === 'drought' ? 0x1fb5ad : 0x2ec4b6;
      for (const d of ports) drawArm(wg, d, waterThick, waterColor, 0.96);
      wg.fillStyle(waterColor, 0.96);
      wg.fillRect(cx - waterThick / 2, cy - waterThick / 2, waterThick, waterThick);

      // Animated water shimmer ripples along connected arms
      const shimmerPhase = (this.animTime * 1.9 - tile.flowDist * 0.22) % 1;
      const p = shimmerPhase < 0 ? shimmerPhase + 1 : shimmerPhase;
      wg.fillStyle(0xb8f7f2, 0.8);
      for (const d of ports) {
        let sx = cx;
        let sy = cy;
        const dist = p * (half * 0.85);
        if (d === 'N') sy = cy - dist;
        if (d === 'S') sy = cy + dist;
        if (d === 'W') sx = cx - dist;
        if (d === 'E') sx = cx + dist;
        wg.fillCircle(sx, sy, Math.max(2, ts * 0.045));
      }
    }

    // Silt buildup visualization (sandy-ochre sediment encroaching on channel)
    if (tile.silt > 5) {
      const ratio = tile.silt / 100;
      const siltColor = tile.blocked ? 0xb57b3c : 0xc99652;
      const siltAlpha = tile.blocked ? 0.96 : 0.28 + ratio * 0.62;
      const siltRad = waterThick * (0.35 + ratio * 0.35);
      wg.fillStyle(siltColor, siltAlpha);
      wg.fillCircle(cx, cy, siltRad);

      if (tile.silt >= 35 && !tile.blocked) {
        // Small silt warning progress bar at top of cell
        const barW = ts * 0.62;
        const barH = Math.max(4, ts * 0.08);
        const bx = cx - barW / 2;
        const by = y + ts * 0.09;
        wg.fillStyle(0x0f1a30, 0.85);
        wg.fillRect(bx, by, barW, barH);
        wg.fillStyle(tile.silt >= 75 ? 0xe76f51 : 0xf4a261, 1);
        wg.fillRect(bx + 1, by + 1, (barW - 2) * ratio, barH - 2);
      }

      if (tile.blocked) {
        // Crisp X obstruction indicator
        wg.lineStyle(2.5, 0xffe4c4, 0.95);
        const r = ts * 0.14;
        wg.lineBetween(cx - r, cy - r, cx + r, cy + r);
        wg.lineBetween(cx + r, cy - r, cx - r, cy + r);
      }
    }

    // Brass Sluice Gate mechanism
    if (tile.kind === 'sluice') {
      const gateW = ts * 0.56;
      const gateH = ts * 0.56;
      wg.lineStyle(2.5, 0xf2d06b, 1);
      wg.strokeRoundedRect(cx - gateW / 2, cy - gateH / 2, gateW, gateH, 5);

      if (tile.sluiceOpen) {
        // Open brass wheel rim
        wg.lineStyle(2, 0x5ce1e6, 0.95);
        wg.strokeCircle(cx, cy, ts * 0.16);
      } else {
        // Closed heavy brass gate bar blocking flow
        wg.fillStyle(0x9a5b1e, 0.95);
        wg.fillRoundedRect(cx - ts * 0.22, cy - ts * 0.22, ts * 0.44, ts * 0.44, 4);
        wg.lineStyle(2.5, 0xf4a261, 1);
        wg.strokeRoundedRect(cx - ts * 0.22, cy - ts * 0.22, ts * 0.44, ts * 0.44, 4);
        wg.lineBetween(cx - ts * 0.12, cy - ts * 0.12, cx + ts * 0.12, cy + ts * 0.12);
        wg.lineBetween(cx + ts * 0.12, cy - ts * 0.12, cx - ts * 0.12, cy + ts * 0.12);
      }
    }
  }

  private drawDestinationBacking(
    g: Phaser.GameObjects.Graphics,
    tile: GridTile,
    x: number,
    y: number,
    ts: number
  ): void {
    const borderCol = tile.watered
      ? 0x2ec4b6
      : tile.graceTimer > 0
      ? 0xf4a261
      : tile.lowPressure
      ? 0xe76f51
      : 0x475569;

    g.fillStyle(tile.watered ? 0x16384d : 0x1a2236, 0.95);
    g.fillRoundedRect(x + 2, y + 2, ts - 4, ts - 4, 6);
    g.lineStyle(tile.watered ? 2.2 : 1.5, borderCol, 0.92);
    g.strokeRoundedRect(x + 2, y + 2, ts - 4, ts - 4, 6);
  }

  private updateDestinationVisuals(): void {
    for (let r = 0; r < GRID_ROWS; r++) {
      for (let c = 0; c < GRID_COLS; c++) {
        const tile = this.sim.grid[r][c];
        const key = `${c},${r}`;
        const spr = this.tileSprites.get(key);
        const badge = this.tileBadges.get(key);
        if (!spr || !badge) continue;

        if (tile.watered) {
          spr.clearTint();
          spr.setAlpha(1);
        } else if (tile.kind === 'farm' && tile.yieldPenalty > 0.15) {
          spr.setTint(0xd9a05b);
          spr.setAlpha(0.88);
        } else {
          spr.setTint(0x8899b0);
          spr.setAlpha(0.78);
        }

        // Badge logic (Institution level / Grace countdown / Yield penalty / Low pressure)
        if (tile.kind === 'library' || tile.kind === 'observatory' || tile.kind === 'hospital') {
          const inst = this.sim.institutions[tile.kind];
          if (inst.inGrace) {
            badge.setText(`GRACE ${Math.ceil(inst.graceRemaining)}s`);
            badge.setBackgroundColor('#f4a261');
            badge.setColor('#14213d');
            badge.setVisible(true);
          } else if (inst.level > 0) {
            badge.setText('★'.repeat(inst.level));
            badge.setBackgroundColor('#d4af37');
            badge.setColor('#14213d');
            badge.setVisible(true);
          } else if (tile.lowPressure) {
            badge.setText('RATION');
            badge.setBackgroundColor('#e76f51');
            badge.setColor('#ffffff');
            badge.setVisible(true);
          } else {
            badge.setVisible(false);
          }
        } else if (tile.kind === 'farm') {
          if (tile.yieldPenalty > 0.2) {
            badge.setText(`DRY -${Math.round(tile.yieldPenalty * 55)}%`);
            badge.setBackgroundColor('#e76f51');
            badge.setColor('#ffffff');
            badge.setVisible(true);
          } else if (tile.lowPressure) {
            badge.setText('LOW FLOW');
            badge.setBackgroundColor('#f4a261');
            badge.setColor('#14213d');
            badge.setVisible(true);
          } else {
            badge.setVisible(false);
          }
        } else if (tile.kind === 'city') {
          if (!tile.watered && tile.graceTimer > 0) {
            badge.setText(`GRACE ${Math.ceil(tile.graceTimer)}s`);
            badge.setBackgroundColor('#f4a261');
            badge.setColor('#14213d');
            badge.setVisible(true);
          } else if (tile.lowPressure) {
            badge.setText('LOW FLOW');
            badge.setBackgroundColor('#e76f51');
            badge.setColor('#ffffff');
            badge.setVisible(true);
          } else {
            badge.setVisible(false);
          }
        }
      }
    }
  }

  private updateShipSprites(): void {
    const activeIds = new Set<number>();
    const shipScale = (this.tileSize * 0.72) / 256;

    for (const ship of this.sim.ships) {
      activeIds.add(ship.id);
      let spr = this.shipSprites.get(ship.id);
      if (!spr) {
        spr = this.add.image(0, 0, 'dredge_ship').setOrigin(0.5, 0.5).setDepth(6);
        this.shipSprites.set(ship.id, spr);
      }
      const px = this.originX + ship.x * this.tileSize + this.tileSize / 2;
      const py = this.originY + ship.y * this.tileSize + this.tileSize / 2;
      spr.setPosition(px, py).setScale(shipScale).setRotation(ship.angle);
    }

    for (const [id, spr] of this.shipSprites.entries()) {
      if (!activeIds.has(id)) {
        spr.destroy();
        this.shipSprites.delete(id);
      }
    }
  }

  private drawOverlays(dt: number): void {
    const g = this.overlayGfx;
    g.clear();
    const ts = this.tileSize;

    // Hover highlight
    if (
      this.sim.screen === 'playing' &&
      !this.sim.pausedByModal &&
      this.hoverCol >= 0 &&
      this.hoverRow >= 0
    ) {
      const t = this.sim.grid[this.hoverRow][this.hoverCol];
      if (t.kind !== 'empty' && t.kind !== 'river' && t.kind !== 'intake') {
        const x = this.originX + this.hoverCol * ts;
        const y = this.originY + this.hoverRow * ts;
        const color =
          this.sim.tool === 'dredge'
            ? 0x5ce1e6
            : this.sim.tool === 'reinforce'
            ? 0xf2d06b
            : 0xffffff;
        g.lineStyle(2.5, color, 0.85);
        g.strokeRoundedRect(x + 2, y + 2, ts - 4, ts - 4, 6);
      }
    }

    // Pulsing tutorial target highlight
    if (this.sim.screen === 'playing' && this.sim.tutorialActive && !this.sim.pausedByModal) {
      const step = TUTORIAL_STEPS[this.sim.tutorialStep];
      if (step?.highlightTile) {
        const { col, row } = step.highlightTile;
        const cx = this.cellCenterX(col);
        const cy = this.cellCenterY(row);
        const pulse = 0.5 + 0.5 * Math.sin(this.animTime * 5.2);
        const rad = ts * (0.44 + pulse * 0.12);
        g.lineStyle(3.5, 0xf2d06b, 0.75 + pulse * 0.25);
        g.strokeCircle(cx, cy, rad);
        g.lineStyle(2, 0x5ce1e6, 0.65);
        g.strokeRoundedRect(
          this.originX + col * ts + 2,
          this.originY + row * ts + 2,
          ts - 4,
          ts - 4,
          8
        );
      }
    }

    // Tap pulse rings
    for (let i = this.pulseRings.length - 1; i >= 0; i--) {
      const pr = this.pulseRings[i];
      pr.age += dt;
      const p = pr.age / 0.42;
      if (p >= 1) {
        this.pulseRings.splice(i, 1);
      } else {
        const cx = this.cellCenterX(pr.col);
        const cy = this.cellCenterY(pr.row);
        g.lineStyle(3 * (1 - p), pr.color, 1 - p);
        g.strokeCircle(cx, cy, ts * (0.25 + p * 0.4));
      }
    }
  }
}

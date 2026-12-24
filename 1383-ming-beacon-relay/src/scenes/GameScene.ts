import Phaser from 'phaser';
import { Simulation } from '../systems/Simulation';
import { AudioSystem } from '../systems/AudioSystem';
import { GRID_COLS, GRID_ROWS, MAX_LINK_DISTANCE_GRID, WIND_VECTORS } from '../data/mapConfig';
import { SIGNAL_CODE_INFO } from '../data/education';
import { TowerNode } from '../types';

interface NodeVisual {
  id: string;
  sprite: Phaser.GameObjects.Sprite | Phaser.GameObjects.Image;
  label: Phaser.GameObjects.Text;
  threatBadge: Phaser.GameObjects.Text;
}

interface PuffParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  radius: number;
  isFire: boolean;
}

interface WindStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  alpha: number;
}

export class GameScene extends Phaser.Scene {
  private sim!: Simulation;
  private audio!: AudioSystem;

  private bgImage!: Phaser.GameObjects.Image;
  private nightTint!: Phaser.GameObjects.Rectangle;
  private gridGfx!: Phaser.GameObjects.Graphics;
  private linkGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private dragGfx!: Phaser.GameObjects.Graphics;

  private nodeVisuals = new Map<string, NodeVisual>();
  private mistSprites = new Map<string, Phaser.GameObjects.Image>();
  private caravanSprites = new Map<
    string,
    { sprite: Phaser.GameObjects.Image; label: Phaser.GameObjects.Text }
  >();

  private selectedNodeId: string | null = null;
  private draggingFromId: string | null = null;
  private pointerWorld = { x: 0, y: 0 };

  private boardRect = { x: 80, y: 90, w: 960, h: 520, scale: 1 };
  private nightAlpha = 0;
  private animTime = 0;

  private puffs: PuffParticle[] = [];
  private windStreaks: WindStreak[] = [];
  private puffSpawnTimer = 0;

  private onResizeBound?: (size: Phaser.Structs.Size) => void;
  private onDeliveredBound?: (info: { code: number; points: number; passId: string }) => void;
  private onRaidHitBound?: (info: { passId: string; damage: number }) => void;
  private onCaravanBound?: (info: { gx: number; gy: number; fuelBonus: number }) => void;

  constructor() {
    super({ key: 'GameScene' });
  }

  public attachSystems(sim: Simulation, audio: AudioSystem): void {
    this.sim = sim;
    this.audio = audio;
  }

  public preload(): void {
    this.load.image('frontier_map', 'assets/backgrounds/frontier_map.png');
    this.load.spritesheet('watchtower', 'assets/sprites/watchtower_2x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.image('outer_pass', 'assets/sprites/outer_pass.png');
    this.load.image('beijing_garrison', 'assets/sprites/beijing_garrison.png');
    this.load.image('caravan', 'assets/sprites/caravan.png');
    this.load.image('mist_cloud', 'assets/sprites/mist_cloud.png');
  }

  public create(): void {
    this.selectedNodeId = null;
    this.draggingFromId = null;
    this.puffs = [];
    this.windStreaks = [];
    this.nodeVisuals.clear();
    this.mistSprites.clear();
    this.caravanSprites.clear();

    // Background map
    this.bgImage = this.add.image(0, 0, 'frontier_map').setOrigin(0.5, 0.5).setDepth(0);

    // Subtle blueprint grid & potential corridors
    this.gridGfx = this.add.graphics().setDepth(2);

    // Relay link graphics
    this.linkGfx = this.add.graphics().setDepth(5);

    // Nighttime atmospheric indigo overlay
    this.nightTint = this.add
      .rectangle(0, 0, this.scale.width, this.scale.height, 0x0e192c, 0)
      .setOrigin(0, 0)
      .setDepth(4);

    // Drag preview graphics
    this.dragGfx = this.add.graphics().setDepth(9);

    // Particles / plumes / fuel rings / countdown arcs
    this.fxGfx = this.add.graphics().setDepth(18);

    // Create node sprites & labels
    this.buildNodeVisuals();

    // Seed ambient wind streaks
    for (let i = 0; i < 18; i++) {
      this.windStreaks.push({
        x: Math.random() * this.scale.width,
        y: Math.random() * this.scale.height,
        len: 36 + Math.random() * 52,
        speed: 45 + Math.random() * 55,
        alpha: 0.12 + Math.random() * 0.16,
      });
    }

    // Layout to current viewport
    this.layoutBoard(this.scale.width, this.scale.height);

    // Input handlers (click-drag OR tap-tap)
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      void this.audio.unlockAndStart();
      if (this.sim.screen !== 'playing' || this.sim.paused) return;
      this.pointerWorld.x = pointer.x;
      this.pointerWorld.y = pointer.y;

      // 1. Check caravan tap first
      const hitCaravan = this.findCaravanAt(pointer.x, pointer.y);
      if (hitCaravan) {
        this.sim.collectCaravan(hitCaravan);
        return;
      }

      // 2. Check tower/pass/garrison tap
      const hitNode = this.findNodeAt(pointer.x, pointer.y);
      if (hitNode) {
        if (this.selectedNodeId && this.selectedNodeId !== hitNode.id) {
          const res = this.sim.toggleLink(this.selectedNodeId, hitNode.id);
          if (res !== 'invalid') {
            this.selectedNodeId = hitNode.id;
            this.draggingFromId = hitNode.id;
            return;
          }
        }
        this.selectedNodeId = hitNode.id;
        this.draggingFromId = hitNode.id;
      } else {
        // 3. Check if user tapped directly on an existing relay link to disconnect it
        const hitLink = this.findLinkAt(pointer.x, pointer.y);
        if (hitLink) {
          this.sim.toggleLink(hitLink.fromId, hitLink.toId);
        }
        this.selectedNodeId = null;
        this.draggingFromId = null;
      }
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      this.pointerWorld.x = pointer.x;
      this.pointerWorld.y = pointer.y;
    });

    this.input.on('pointerup', (pointer: Phaser.Input.Pointer) => {
      if (!this.draggingFromId || this.sim.screen !== 'playing' || this.sim.paused) {
        this.draggingFromId = null;
        return;
      }
      const target = this.findNodeAt(pointer.x, pointer.y);
      if (target && target.id !== this.draggingFromId) {
        const res = this.sim.toggleLink(this.draggingFromId, target.id);
        if (res !== 'invalid') {
          this.selectedNodeId = target.id;
        }
      }
      this.draggingFromId = null;
    });

    // Subscribe to simulation feedback events
    this.onDeliveredBound = ({ points }) => {
      const b = this.sim.getNode('beijing');
      if (b) {
        const pt = this.gridToScreen(b.gx, b.gy);
        this.spawnFloatingText(pt.x, pt.y - 36, `+${points} pts!`, '#f7e5b7', '#2e7a5e');
      }
    };
    this.onRaidHitBound = ({ passId, damage }) => {
      const p = this.sim.getNode(passId);
      if (p) {
        const pt = this.gridToScreen(p.gx, p.gy);
        this.spawnFloatingText(pt.x, pt.y - 32, `-${damage} Garrison!`, '#fff2e8', '#c63b27');
      }
      this.cameras.main.shake(280, 0.009);
    };
    this.onCaravanBound = ({ gx, gy, fuelBonus }) => {
      const pt = this.gridToScreen(gx, gy);
      this.spawnFloatingText(pt.x, pt.y - 26, `+${fuelBonus} Firewood & Herbs!`, '#fff8e1', '#2e7a5e');
    };

    this.sim.on('signalDelivered', this.onDeliveredBound);
    this.sim.on('raidHit', this.onRaidHitBound);
    this.sim.on('caravanCollected', this.onCaravanBound);

    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.layoutBoard(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) this.scale.off('resize', this.onResizeBound);
      if (this.onDeliveredBound) this.sim.off('signalDelivered', this.onDeliveredBound);
      if (this.onRaidHitBound) this.sim.off('raidHit', this.onRaidHitBound);
      if (this.onCaravanBound) this.sim.off('caravanCollected', this.onCaravanBound);
    });
  }

  private buildNodeVisuals(): void {
    for (const node of this.sim.nodes) {
      let sprite: Phaser.GameObjects.Sprite | Phaser.GameObjects.Image;
      if (node.kind === 'tower') {
        sprite = this.add.sprite(0, 0, 'watchtower', 0).setOrigin(0.5, 0.72).setDepth(10);
      } else if (node.kind === 'pass') {
        sprite = this.add.image(0, 0, 'outer_pass').setOrigin(0.5, 0.56).setDepth(11);
      } else {
        sprite = this.add.image(0, 0, 'beijing_garrison').setOrigin(0.5, 0.54).setDepth(11);
      }

      const label = this.add
        .text(0, 0, node.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#1e2832',
          backgroundColor: 'rgba(246, 237, 214, 0.88)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 0)
        .setDepth(14);

      const threatBadge = this.add
        .text(0, 0, '', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fff8eb',
          backgroundColor: '#c63b27',
          padding: { x: 6, y: 3 },
        })
        .setOrigin(0, 1)
        .setDepth(20)
        .setVisible(false);

      this.nodeVisuals.set(node.id, { id: node.id, sprite, label, threatBadge });
    }
  }

  private layoutBoard(width: number, height: number): void {
    // Cover viewport with parchment map
    const mapRatio = 2048 / 1024;
    const viewRatio = width / Math.max(1, height);
    let bgW = width;
    let bgH = height;
    if (viewRatio > mapRatio) {
      bgH = width / mapRatio;
    } else {
      bgW = height * mapRatio;
    }
    this.bgImage.setPosition(width / 2, height / 2).setDisplaySize(bgW, bgH);
    this.nightTint.setSize(width, height);

    // Safe inner rect avoiding top & bottom HUD plates
    const isNarrow = width < 680;
    const isShort = height < 460;
    const topPad = isShort ? 58 : isNarrow ? 106 : 86;
    const bottomPad = isShort ? 62 : isNarrow ? 94 : 84;
    const sidePad = isNarrow ? 38 : 74;

    const availW = Math.max(220, width - sidePad * 2);
    const availH = Math.max(180, height - topPad - bottomPad);

    // Keep comfortable board aspect ratio while filling space nicely
    const targetAspect = 1.55;
    let bw = availW;
    let bh = bw / targetAspect;
    if (bh > availH) {
      bh = availH;
      bw = Math.min(availW, bh * targetAspect);
    }

    this.boardRect = {
      x: (width - bw) / 2,
      y: topPad + (availH - bh) / 2,
      w: bw,
      h: bh,
      scale: Math.max(0.55, Math.min(1.18, Math.min(bw / 860, bh / 480))),
    };

    // Position all nodes
    const s = this.boardRect.scale;
    for (const node of this.sim.nodes) {
      const vis = this.nodeVisuals.get(node.id);
      if (!vis) continue;
      const pt = this.gridToScreen(node.gx, node.gy);
      vis.sprite.setPosition(pt.x, pt.y);

      if (node.kind === 'tower') {
        // watchtower_2x1 frame is 512x512 with body height ~254px
        vis.sprite.setScale(0.24 * s);
      } else if (node.kind === 'pass') {
        // outer_pass is 256x256 with body height ~235px
        vis.sprite.setScale(0.31 * s);
      } else {
        // beijing_garrison is 256x256 with body height ~173px
        vis.sprite.setScale(0.38 * s);
      }

      const labelOffsetY = (node.kind === 'tower' ? 25 : 34) * s;
      vis.label.setPosition(pt.x, pt.y + labelOffsetY);
      vis.label.setFontSize(Math.max(10, Math.round(13 * s)));
      // Hide inner tower labels on very small portrait screens to avoid clutter
      vis.label.setVisible(node.kind !== 'tower' || width >= 540);

      vis.threatBadge.setPosition(Math.max(8, pt.x - 32 * s), pt.y - 34 * s);
    }

    this.drawBlueprintGrid();
  }

  private gridToScreen(gx: number, gy: number): { x: number; y: number } {
    const nx = gx / (GRID_COLS - 1);
    const ny = gy / (GRID_ROWS - 1);
    return {
      x: this.boardRect.x + nx * this.boardRect.w,
      y: this.boardRect.y + ny * this.boardRect.h,
    };
  }

  private drawBlueprintGrid(): void {
    this.gridGfx.clear();
    // Draw subtle ink sightline network between all valid linkable pairs
    this.gridGfx.lineStyle(1.2, 0x23384d, 0.16);
    for (let i = 0; i < this.sim.nodes.length; i++) {
      for (let j = i + 1; j < this.sim.nodes.length; j++) {
        const a = this.sim.nodes[i];
        const b = this.sim.nodes[j];
        if (!this.sim.canLink(a.id, b.id)) continue;
        const pa = this.gridToScreen(a.gx, a.gy);
        const pb = this.gridToScreen(b.gx, b.gy);
        this.drawDashedLine(this.gridGfx, pa.x, pa.y, pb.x, pb.y, 5, 7);
      }
    }
  }

  private drawDashedLine(
    gfx: Phaser.GameObjects.Graphics,
    x1: number,
    y1: number,
    x2: number,
    y2: number,
    dash: number,
    gap: number
  ): void {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const dist = Math.hypot(dx, dy);
    if (dist < 1) return;
    const ux = dx / dist;
    const uy = dy / dist;
    let pos = 0;
    while (pos < dist) {
      const end = Math.min(pos + dash, dist);
      gfx.beginPath();
      gfx.moveTo(x1 + ux * pos, y1 + uy * pos);
      gfx.lineTo(x1 + ux * end, y1 + uy * end);
      gfx.strokePath();
      pos += dash + gap;
    }
  }

  private findNodeAt(x: number, y: number): TowerNode | null {
    const hitRadius = Math.max(30, 38 * this.boardRect.scale);
    let best: TowerNode | null = null;
    let bestDist = hitRadius;
    for (const node of this.sim.nodes) {
      const pt = this.gridToScreen(node.gx, node.gy);
      const d = Math.hypot(x - pt.x, y - pt.y);
      if (d < bestDist) {
        bestDist = d;
        best = node;
      }
    }
    return best;
  }

  private findCaravanAt(x: number, y: number): string | null {
    const hitRadius = Math.max(32, 42 * this.boardRect.scale);
    for (const c of this.sim.caravans) {
      if (c.collected) continue;
      const pt = this.gridToScreen(c.gx, c.gy);
      if (Math.hypot(x - pt.x, y - pt.y) <= hitRadius) {
        return c.id;
      }
    }
    return null;
  }

  private findLinkAt(x: number, y: number): { fromId: string; toId: string } | null {
    const threshold = 16;
    for (const link of this.sim.links) {
      const a = this.sim.getNode(link.fromId);
      const b = this.sim.getNode(link.toId);
      if (!a || !b) continue;
      const pa = this.gridToScreen(a.gx, a.gy);
      const pb = this.gridToScreen(b.gx, b.gy);
      const d = this.pointToSegmentDist(x, y, pa.x, pa.y, pb.x, pb.y);
      if (d <= threshold) return link;
    }
    return null;
  }

  private pointToSegmentDist(
    px: number,
    py: number,
    x1: number,
    y1: number,
    x2: number,
    y2: number
  ): number {
    const dx = x2 - x1;
    const dy = y2 - y1;
    const lenSq = dx * dx + dy * dy;
    if (lenSq === 0) return Math.hypot(px - x1, py - y1);
    const t = Math.max(0, Math.min(1, ((px - x1) * dx + (py - y1) * dy) / lenSq));
    return Math.hypot(px - (x1 + t * dx), py - (y1 + t * dy));
  }

  private spawnFloatingText(
    x: number,
    y: number,
    message: string,
    color: string,
    bgColor: string
  ): void {
    const txt = this.add
      .text(x, y, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        backgroundColor: bgColor,
        padding: { x: 8, y: 4 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(25);

    this.tweens.add({
      targets: txt,
      y: y - 42,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.1);
    this.animTime += dt;

    // Step simulation & dynamic ember audio
    this.sim.step(dt);
    const fuelStats = this.sim.getLowestLitFuelRatio();
    if (this.sim.screen === 'playing' && !this.sim.paused) {
      this.audio.updateEmberCrackle(dt, fuelStats.litCount, fuelStats.lowestRatio);
    }

    // Smooth day/night tint transition
    const targetNight = this.sim.phase === 'night' ? 0.44 : 0;
    this.nightAlpha += (targetNight - this.nightAlpha) * Math.min(1, dt * 2.5);
    this.nightTint.setAlpha(this.nightAlpha);

    // Sync sprites & render dynamic overlays
    this.syncWatchtowerFrames();
    this.syncMistSprites();
    this.syncCaravanSprites();
    this.renderLinks();
    this.renderDragPreview();
    this.updateAndRenderFX(dt);
  }

  private syncWatchtowerFrames(): void {
    for (const node of this.sim.nodes) {
      const vis = this.nodeVisuals.get(node.id);
      if (!vis) continue;

      if (node.kind === 'tower') {
        const sp = vis.sprite as Phaser.GameObjects.Sprite;
        sp.setFrame(node.lit ? 1 : 0);
        if (node.inMist) {
          sp.setTint(0x9fb2c2);
        } else if (node.fuel <= 5) {
          sp.setTint(0x888078);
        } else {
          sp.clearTint();
        }
      }

      // Threat badge on outer passes
      if (node.kind === 'pass') {
        const threat = this.sim.threats.find((t) => t.passId === node.id);
        if (threat) {
          const info = SIGNAL_CODE_INFO[threat.code];
          const sec = Math.max(0, Math.ceil(threat.timeRemaining));
          const status = threat.delivering
            ? `Relaying Code ${threat.code}!`
            : `Code ${threat.code}: ${info.name} (${sec}s)`;
          vis.threatBadge.setText(status).setVisible(true);
          vis.threatBadge.setBackgroundColor(threat.delivering ? '#2e7a5e' : '#c63b27');
        } else {
          vis.threatBadge.setVisible(false);
        }
      }
    }
  }

  private syncMistSprites(): void {
    const activeIds = new Set(this.sim.mistZones.map((m) => m.id));
    for (const [id, sp] of this.mistSprites.entries()) {
      if (!activeIds.has(id)) {
        sp.destroy();
        this.mistSprites.delete(id);
      }
    }
    const s = this.boardRect.scale;
    for (const m of this.sim.mistZones) {
      let sp = this.mistSprites.get(m.id);
      if (!sp) {
        sp = this.add.image(0, 0, 'mist_cloud').setDepth(15);
        this.mistSprites.set(m.id, sp);
      }
      const pt = this.gridToScreen(m.gx, m.gy);
      const driftX = Math.sin(this.animTime * 0.7 + m.gx) * 8;
      const driftY = Math.cos(this.animTime * 0.55 + m.gy) * 5;
      sp.setPosition(pt.x + driftX, pt.y + driftY);
      sp.setScale(0.88 * s * m.radius);
      sp.setAlpha(0.82 * m.alpha);
      sp.setAngle(Math.sin(this.animTime * 0.3) * 6);
    }
  }

  private syncCaravanSprites(): void {
    const activeIds = new Set(this.sim.caravans.filter((c) => !c.collected).map((c) => c.id));
    for (const [id, entry] of this.caravanSprites.entries()) {
      if (!activeIds.has(id)) {
        entry.sprite.destroy();
        entry.label.destroy();
        this.caravanSprites.delete(id);
      }
    }
    const s = this.boardRect.scale;
    for (const c of this.sim.caravans) {
      if (c.collected) continue;
      let entry = this.caravanSprites.get(c.id);
      if (!entry) {
        const sprite = this.add.image(0, 0, 'caravan').setOrigin(0.5, 0.55).setDepth(16);
        const label = this.add
          .text(0, 0, 'Tap: +Firewood', {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '12px',
            fontStyle: 'bold',
            color: '#fff9e6',
            backgroundColor: '#2e7a5e',
            padding: { x: 6, y: 2 },
          })
          .setOrigin(0.5, 1)
          .setDepth(21);
        entry = { sprite, label };
        this.caravanSprites.set(c.id, entry);
      }
      const pt = this.gridToScreen(c.gx, c.gy);
      const bob = Math.sin(this.animTime * 6.5) * 2.5;
      entry.sprite.setPosition(pt.x, pt.y + bob).setScale(0.27 * s);
      entry.label.setPosition(pt.x, pt.y - 26 * s + bob);
    }
  }

  private renderLinks(): void {
    this.linkGfx.clear();
    const isNight = this.sim.phase === 'night';

    for (const link of this.sim.links) {
      const a = this.sim.getNode(link.fromId);
      const b = this.sim.getNode(link.toId);
      if (!a || !b) continue;
      const pa = this.gridToScreen(a.gx, a.gy);
      const pb = this.gridToScreen(b.gx, b.gy);

      if (link.blockedByMist) {
        this.linkGfx.lineStyle(3.5, 0x6f8fa8, 0.78);
        this.drawDashedLine(this.linkGfx, pa.x, pa.y, pb.x, pb.y, 7, 7);
      } else if (link.blockedByWind) {
        this.linkGfx.lineStyle(3.5, 0xe28d26, 0.88);
        this.drawDashedLine(this.linkGfx, pa.x, pa.y, pb.x, pb.y, 8, 6);
      } else if (link.active) {
        // Outer glowing aura
        const glowColor = isNight ? 0xff9b2f : 0xc63b27;
        this.linkGfx.lineStyle(9, glowColor, isNight ? 0.32 : 0.2);
        this.linkGfx.beginPath();
        this.linkGfx.moveTo(pa.x, pa.y);
        this.linkGfx.lineTo(pb.x, pb.y);
        this.linkGfx.strokePath();

        // Core crisp conduit line
        this.linkGfx.lineStyle(3.5, isNight ? 0xffd066 : 0xc63b27, 0.94);
        this.linkGfx.beginPath();
        this.linkGfx.moveTo(pa.x, pa.y);
        this.linkGfx.lineTo(pb.x, pb.y);
        this.linkGfx.strokePath();

        // Flowing signal bead along active relay
        const t = (this.animTime * 0.55) % 1;
        const fromPt = a.gx <= b.gx ? pa : pb;
        const toPt = a.gx <= b.gx ? pb : pa;
        const bx = fromPt.x + (toPt.x - fromPt.x) * t;
        const by = fromPt.y + (toPt.y - fromPt.y) * t;
        this.linkGfx.fillStyle(isNight ? 0xfff2b2 : 0xff7733, 0.95);
        this.linkGfx.fillCircle(bx, by, 4.2);
      }
    }
  }

  private renderDragPreview(): void {
    this.dragGfx.clear();
    const anchorId = this.draggingFromId ?? this.selectedNodeId;
    if (!anchorId || this.sim.screen !== 'playing') return;

    const anchor = this.sim.getNode(anchorId);
    if (!anchor) return;
    const pa = this.gridToScreen(anchor.gx, anchor.gy);
    const s = this.boardRect.scale;

    // Highlight selected node ring
    this.dragGfx.lineStyle(2.5, 0xe28d26, 0.9);
    this.dragGfx.strokeCircle(pa.x, pa.y, 28 * s);

    // Highlight valid neighbor targets
    for (const node of this.sim.nodes) {
      if (!this.sim.canLink(anchor.id, node.id)) continue;
      const pb = this.gridToScreen(node.gx, node.gy);
      const pulse = 0.45 + 0.35 * Math.sin(this.animTime * 5);
      this.dragGfx.lineStyle(2, 0x2e7a5e, pulse);
      this.dragGfx.strokeCircle(pb.x, pb.y, 25 * s);
    }

    // Active drag line
    if (this.draggingFromId) {
      this.dragGfx.lineStyle(3, 0xc63b27, 0.78);
      this.dragGfx.beginPath();
      this.dragGfx.moveTo(pa.x, pa.y);
      this.dragGfx.lineTo(this.pointerWorld.x, this.pointerWorld.y);
      this.dragGfx.strokePath();
    }
  }

  private updateAndRenderFX(dt: number): void {
    this.fxGfx.clear();
    const s = this.boardRect.scale;
    const isNight = this.sim.phase === 'night';
    const windVec = WIND_VECTORS[this.sim.windDir];
    const windMult =
      this.sim.windStrength === 'gust' ? 2.4 : this.sim.windStrength === 'breeze' ? 1.2 : 0.4;

    // 1. Ambient wind streaks across the parchment map
    for (const st of this.windStreaks) {
      st.x += windVec.dx * st.speed * windMult * dt;
      st.y += windVec.dy * st.speed * windMult * dt;
      if (st.x < -80) st.x = this.scale.width + 80;
      if (st.x > this.scale.width + 80) st.x = -80;
      if (st.y < -80) st.y = this.scale.height + 80;
      if (st.y > this.scale.height + 80) st.y = -80;

      const streakAlpha =
        this.sim.windStrength === 'gust' ? st.alpha * 1.9 : st.alpha * 0.85;
      this.fxGfx.lineStyle(
        1.4,
        isNight ? 0xb5c9e3 : 0x3b4d5e,
        Math.min(0.42, streakAlpha)
      );
      this.fxGfx.beginPath();
      this.fxGfx.moveTo(st.x, st.y);
      this.fxGfx.lineTo(st.x - windVec.dx * st.len, st.y - windVec.dy * st.len);
      this.fxGfx.strokePath();
    }

    // 2. Watchtower radial fuel rings + tutorial pulse ring
    for (const node of this.sim.nodes) {
      const pt = this.gridToScreen(node.gx, node.gy);

      if (node.kind === 'tower') {
        const ratio = Math.max(0, Math.min(1, node.fuel / node.maxFuel));
        const r = 24 * s;
        // Background track
        this.fxGfx.lineStyle(3.5, 0x1e2832, 0.25);
        this.fxGfx.strokeCircle(pt.x, pt.y + 4 * s, r);
        // Fuel arc
        const color = ratio > 0.5 ? 0x2e7a5e : ratio > 0.25 ? 0xe28d26 : 0xc63b27;
        this.fxGfx.lineStyle(3.5, color, 0.92);
        this.fxGfx.beginPath();
        this.fxGfx.arc(
          pt.x,
          pt.y + 4 * s,
          r,
          -Math.PI / 2,
          -Math.PI / 2 + Math.PI * 2 * ratio,
          false
        );
        this.fxGfx.strokePath();
      }

      // Tutorial highlight on Juyong Pass in Step 0
      if (this.sim.screen === 'playing' && this.sim.tutorialStep === 0 && node.id === 'pass_mid') {
        const pulseR = (30 + Math.sin(this.animTime * 5) * 6) * s;
        this.fxGfx.lineStyle(3, 0xffb443, 0.95);
        this.fxGfx.strokeCircle(pt.x, pt.y, pulseR);
      }
    }

    // 3. Outer Pass threat countdown arcs & delivering signal pulses
    for (const threat of this.sim.threats) {
      const pass = this.sim.getNode(threat.passId);
      if (pass) {
        const pt = this.gridToScreen(pass.gx, pass.gy);
        const ratio = Math.max(0, Math.min(1, threat.timeRemaining / threat.maxTime));
        const r = 34 * s;
        this.fxGfx.lineStyle(4.5, 0x1e2832, 0.3);
        this.fxGfx.strokeCircle(pt.x, pt.y, r);
        const arcColor = threat.delivering ? 0x2e7a5e : ratio < 0.3 ? 0xc63b27 : 0xe28d26;
        this.fxGfx.lineStyle(4.5, arcColor, 0.95);
        this.fxGfx.beginPath();
        this.fxGfx.arc(pt.x, pt.y, r, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * ratio, false);
        this.fxGfx.strokePath();
      }

      // Traveling signal orb along delivery path
      if (threat.delivering && threat.deliveryPath.length >= 2) {
        const segCount = threat.deliveryPath.length - 1;
        const scaled = threat.deliveryProgress * segCount;
        const segIdx = Math.min(segCount - 1, Math.floor(scaled));
        const localT = scaled - segIdx;
        const nA = this.sim.getNode(threat.deliveryPath[segIdx]);
        const nB = this.sim.getNode(threat.deliveryPath[segIdx + 1]);
        if (nA && nB) {
          const pA = this.gridToScreen(nA.gx, nA.gy);
          const pB = this.gridToScreen(nB.gx, nB.gy);
          const ox = pA.x + (pB.x - pA.x) * localT;
          const oy = pA.y + (pB.y - pA.y) * localT;
          this.fxGfx.fillStyle(isNight ? 0xffd666 : 0xc63b27, 0.32);
          this.fxGfx.fillCircle(ox, oy, 16 * s);
          this.fxGfx.fillStyle(isNight ? 0xfff8cc : 0xff7b29, 0.98);
          this.fxGfx.fillCircle(ox, oy, 8 * s);
        }
      }
    }

    // 4. Caravan golden pulse ring
    for (const c of this.sim.caravans) {
      if (c.collected) continue;
      const pt = this.gridToScreen(c.gx, c.gy);
      const pr = (22 + Math.sin(this.animTime * 6) * 4) * s;
      this.fxGfx.lineStyle(2.5, 0x2e7a5e, 0.85);
      this.fxGfx.strokeCircle(pt.x, pt.y, pr);
    }

    // 5. Spawn rising Smoke Plumes (Day) or Fire Sparks (Night) on lit towers
    this.puffSpawnTimer += dt;
    if (this.puffSpawnTimer >= 0.22) {
      this.puffSpawnTimer = 0;
      const plumeCount = this.sim.selectedCode;
      for (const node of this.sim.nodes) {
        if (!node.lit) continue;
        const pt = this.gridToScreen(node.gx, node.gy);
        for (let k = 0; k < plumeCount; k++) {
          const offsetX = (k - (plumeCount - 1) / 2) * 9 * s;
          this.puffs.push({
            x: pt.x + offsetX,
            y: pt.y - 20 * s,
            vx: (isNight ? 0 : windVec.dx * 16 * windMult) + (Math.random() - 0.5) * 6,
            vy: -22 - Math.random() * 14,
            age: 0,
            life: isNight ? 0.85 : 1.35,
            radius: (isNight ? 3.5 : 5.5) * s,
            isFire: isNight,
          });
        }
      }
    }

    for (let i = this.puffs.length - 1; i >= 0; i--) {
      const p = this.puffs[i];
      p.age += dt;
      if (p.age >= p.life) {
        this.puffs.splice(i, 1);
        continue;
      }
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      const k = p.age / p.life;
      if (p.isFire) {
        this.fxGfx.fillStyle(k < 0.4 ? 0xffe484 : 0xff6b2b, (1 - k) * 0.9);
        this.fxGfx.fillCircle(p.x, p.y, p.radius * (1 - k * 0.5));
      } else {
        this.fxGfx.fillStyle(0x4a5562, (1 - k) * 0.45);
        this.fxGfx.fillCircle(p.x, p.y, p.radius * (1 + k * 1.4));
      }
    }
  }
}

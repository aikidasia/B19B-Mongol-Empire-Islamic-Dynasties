import Phaser from 'phaser';
import {
  CRUSADER_ENCLAVE_POS,
  MONGOL_APPROACH_POINTS,
  ROUTE_NODES,
} from '../data/campaignData';
import { CampaignSnapshot, NodeId } from '../types';
import { CampaignEngine } from '../game/CampaignState';

interface NodeVisual {
  id: NodeId;
  index: number;
  container: Phaser.GameObjects.Container;
  ring: Phaser.GameObjects.Arc;
  glow: Phaser.GameObjects.Arc;
  oasis: Phaser.GameObjects.Image;
  labelBg: Phaser.GameObjects.Rectangle;
  label: Phaser.GameObjects.Text;
  pastureTag: Phaser.GameObjects.Text;
}

export class MapScene extends Phaser.Scene {
  private engine!: CampaignEngine;
  private onSceneReady?: () => void;

  private mapImage!: Phaser.GameObjects.Image;
  private routeGraphics!: Phaser.GameObjects.Graphics;
  private dustGraphics!: Phaser.GameObjects.Graphics;

  private nodeVisuals: NodeVisual[] = [];
  private mamlukMain!: Phaser.GameObjects.Image;
  private mamlukVanguard!: Phaser.GameObjects.Image;
  private mongolVanguard!: Phaser.GameObjects.Image;
  private crusaderEnclave!: Phaser.GameObjects.Image;
  private crusaderBadge!: Phaser.GameObjects.Text;
  private mongolBadge!: Phaser.GameObjects.Text;

  private garrisonSprites = new Map<NodeId, Phaser.GameObjects.Image>();

  private dustParticles: Array<{
    x: number;
    y: number;
    vx: number;
    vy: number;
    r: number;
    alpha: number;
  }> = [];

  private mapRect = { x: 0, y: 0, width: 1280, height: 720, scale: 1 };
  private simClock = 0;
  private latestSnapshot!: CampaignSnapshot;
  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;
  private stateListener?: (snap: CampaignSnapshot) => void;
  private moveListener?: (fromIdx: number, toIdx: number, rapid: boolean) => void;
  private garrisonListener?: (nodeId: NodeId) => void;
  private feedbackListener?: (nodeId: NodeId, text: string, color: string) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  public bindEngine(engine: CampaignEngine, onReady?: () => void): void {
    this.engine = engine;
    this.onSceneReady = onReady;
  }

  public preload(): void {
    this.load.image('levant_map', 'assets/backgrounds/levant_map.png');
    this.load.image('mamluk_main', 'assets/sprites/mamluk_main.png');
    this.load.image('mamluk_vanguard', 'assets/sprites/mamluk_vanguard.png');
    this.load.image('mamluk_garrison', 'assets/sprites/mamluk_garrison.png');
    this.load.image('mongol_vanguard', 'assets/sprites/mongol_vanguard.png');
    this.load.image('crusader_envoy', 'assets/sprites/crusader_envoy.png');
    this.load.image('pasture_oasis', 'assets/sprites/pasture_oasis.png');
  }

  public create(): void {
    this.nodeVisuals = [];
    this.garrisonSprites.clear();
    this.simClock = 0;

    // 1. Full-bleed Levantine campaign map
    this.mapImage = this.add.image(0, 0, 'levant_map').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Route lines & subtle terrain highlights
    this.routeGraphics = this.add.graphics().setDepth(2);

    // 3. Drifting warm desert dust particles (lightweight, mobile-safe)
    this.dustGraphics = this.add.graphics().setDepth(4);
    this.dustParticles = Array.from({ length: 26 }, () => ({
      x: Phaser.Math.FloatBetween(0, 1),
      y: Phaser.Math.FloatBetween(0, 1),
      vx: Phaser.Math.FloatBetween(0.008, 0.02),
      vy: Phaser.Math.FloatBetween(-0.004, 0.004),
      r: Phaser.Math.FloatBetween(1.4, 3.2),
      alpha: Phaser.Math.FloatBetween(0.14, 0.34),
    }));

    // 4. Crusader Coastal Enclave (Acre)
    this.crusaderEnclave = this.add
      .image(0, 0, 'crusader_envoy')
      .setOrigin(0.5, 0.65)
      .setDepth(6);

    this.crusaderBadge = this.add
      .text(0, 0, 'Acre Enclave', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '13px',
        fontStyle: 'bold',
        color: '#2a1c12',
        backgroundColor: 'rgba(250, 240, 214, 0.92)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5, 0)
      .setDepth(12);

    // 5. Interactive Campaign Route Nodes
    for (const node of ROUTE_NODES) {
      const container = this.add.container(0, 0).setDepth(7);

      const glow = this.add.circle(0, 0, 28, 0x1e825f, 0.22);
      const ring = this.add
        .circle(0, 0, 18, 0xf6ecd6, 0.95)
        .setStrokeStyle(3, 0x9c6f21, 1);

      const oasis = this.add
        .image(20, -14, 'pasture_oasis')
        .setOrigin(0.5, 0.5)
        .setScale(0.16);

      const labelBg = this.add
        .rectangle(0, 26, 98, 22, 0x2a1c12, 0.86)
        .setStrokeStyle(1.5, 0xe3b24c, 0.9);

      const label = this.add
        .text(0, 26, node.shortName, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#fdf5e4',
        })
        .setOrigin(0.5, 0.5);

      const pastureTag = this.add
        .text(0, 44, `${node.pastureCapacity}% Pasture`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: node.pastureCapacity < 50 ? '#ffd29d' : '#b9f0d8',
          backgroundColor: 'rgba(32, 22, 14, 0.78)',
          padding: { x: 5, y: 1 },
        })
        .setOrigin(0.5, 0.5);

      container.add([glow, ring, oasis, labelBg, label, pastureTag]);

      // Make node tappable/clickable with generous 44px+ hit area
      ring.setInteractive({ useHandCursor: true, hitArea: new Phaser.Geom.Circle(0, 0, 32), hitAreaCallback: Phaser.Geom.Circle.Contains });
      ring.on('pointerdown', () => {
        if (this.engine) {
          this.engine.selectNode(node.index);
        }
      });

      this.nodeVisuals.push({
        id: node.id,
        index: node.index,
        container,
        ring,
        glow,
        oasis,
        labelBg,
        label,
        pastureTag,
      });
    }

    // 6. Emerald-and-Gold Mamluk Unit Blocks (Main Force & Vanguard)
    this.mamlukMain = this.add
      .image(0, 0, 'mamluk_main')
      .setOrigin(0.5, 0.7)
      .setDepth(14);

    this.mamlukVanguard = this.add
      .image(0, 0, 'mamluk_vanguard')
      .setOrigin(0.5, 0.65)
      .setDepth(15);

    // 7. Mongol Vanguard Marker
    this.mongolVanguard = this.add
      .image(0, 0, 'mongol_vanguard')
      .setOrigin(0.5, 0.7)
      .setDepth(14);

    this.mongolBadge = this.add
      .text(0, 0, 'Mongol Vanguard', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#ffe5e5',
        backgroundColor: 'rgba(130, 28, 30, 0.9)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5, 0)
      .setDepth(16);

    // Bind engine listeners
    if (this.engine) {
      this.latestSnapshot = this.engine.getSnapshot();

      this.stateListener = (snap) => {
        this.latestSnapshot = snap;
        this.syncVisuals(snap, false);
      };
      this.moveListener = (_from, _to, rapid) => {
        this.animateArmyMarch(rapid);
      };
      this.garrisonListener = (nodeId) => {
        this.spawnGarrisonAt(nodeId);
      };
      this.feedbackListener = (nodeId, text, color) => {
        this.showFloatingFeedback(nodeId, text, color);
      };

      this.engine.on('stateChanged', this.stateListener);
      this.engine.on('armyMoved', this.moveListener);
      this.engine.on('garrisonPlaced', this.garrisonListener);
      this.engine.on('feedback', this.feedbackListener);
    }

    // Responsive layout
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.layoutMap(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.layoutMap(this.scale.width, this.scale.height);

    if (this.latestSnapshot) {
      this.syncVisuals(this.latestSnapshot, true);
    }

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      if (this.engine) {
        if (this.stateListener) this.engine.off('stateChanged', this.stateListener);
        if (this.moveListener) this.engine.off('armyMoved', this.moveListener);
        if (this.garrisonListener) this.engine.off('garrisonPlaced', this.garrisonListener);
        if (this.feedbackListener) this.engine.off('feedback', this.feedbackListener);
      }
    });

    this.onSceneReady?.();
  }

  public getArmyWorldPosition(): { x: number; y: number } {
    return {
      x: Math.round(this.mamlukMain?.x ?? 0),
      y: Math.round(this.mamlukMain?.y ?? 0),
    };
  }

  public stepSimulation(dtSeconds: number): void {
    this.simClock += dtSeconds;

    // Gentle pulse on active node glow & unit breathing
    const pulse = 1 + Math.sin(this.simClock * 3.2) * 0.1;
    const activeIdx = this.latestSnapshot?.currentNodeIndex ?? 0;
    const selectedIdx = this.latestSnapshot?.selectedNodeIndex ?? 0;

    for (const nv of this.nodeVisuals) {
      if (nv.index === activeIdx) {
        nv.glow.setScale(pulse * 1.18);
        nv.glow.setAlpha(0.36);
      } else if (nv.index === selectedIdx) {
        nv.glow.setScale(pulse);
        nv.glow.setAlpha(0.26);
      } else {
        nv.glow.setScale(0.85);
        nv.glow.setAlpha(0.12);
      }
    }

    // Subtle floating motion on dust motes
    this.dustGraphics.clear();
    const { x, y, width, height } = this.mapRect;
    for (const p of this.dustParticles) {
      p.x += p.vx * dtSeconds;
      p.y += p.vy * dtSeconds;
      if (p.x > 1.02) p.x = -0.02;
      if (p.y < -0.02) p.y = 1.02;
      if (p.y > 1.02) p.y = -0.02;

      const px = x - width / 2 + p.x * width;
      const py = y - height / 2 + p.y * height;
      this.dustGraphics.fillStyle(0xf9e5bc, p.alpha);
      this.dustGraphics.fillCircle(px, py, p.r);
    }
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  private uvToScreen(u: number, v: number): { x: number; y: number } {
    return {
      x: this.mapRect.x - this.mapRect.width / 2 + u * this.mapRect.width,
      y: this.mapRect.y - this.mapRect.height / 2 + v * this.mapRect.height,
    };
  }

  private layoutMap(viewW: number, viewH: number): void {
    const texW = 2048;
    const texH = 1024;
    const mapAspect = texW / texH;
    const viewAspect = viewW / Math.max(1, viewH);

    // Cover viewport cleanly on desktop/landscape; on narrow portrait show balanced framing centered on the Levantine corridor
    let drawW: number;
    let drawH: number;
    let centerX = viewW / 2;
    let centerY = viewH / 2;

    if (viewAspect >= 1.15) {
      // Landscape / Desktop: full-bleed cover scale
      const scale = Math.max(viewW / texW, viewH / texH) * 1.03;
      drawW = texW * scale;
      drawH = texH * scale;
      centerY = viewH * 0.5;
    } else {
      // Portrait phone: full-bleed cover centered slightly toward the Sinai-Levant corridor
      const scale = Math.max((viewW * 1.45) / texW, (viewH * 1.04) / texH);
      drawW = texW * scale;
      drawH = texH * scale;
      centerX = viewW * 0.44;
      centerY = viewH * 0.5;
    }

    this.mapRect = {
      x: centerX,
      y: centerY,
      width: drawW,
      height: drawH,
      scale: drawW / texW,
    };

    this.mapImage.setPosition(centerX, centerY).setDisplaySize(drawW, drawH);

    const tokenScale = Phaser.Math.Clamp(Math.min(viewW, viewH) / 2200, 0.18, 0.34);

    // Position Crusader enclave
    const crPos = this.uvToScreen(CRUSADER_ENCLAVE_POS.u, CRUSADER_ENCLAVE_POS.v);
    this.crusaderEnclave.setPosition(crPos.x, crPos.y).setScale(tokenScale * 0.88);
    this.crusaderBadge.setPosition(crPos.x, crPos.y + 22);

    // Position Route Nodes
    for (const nv of this.nodeVisuals) {
      const node = ROUTE_NODES[nv.index];
      const pos = this.uvToScreen(node.u, node.v);
      nv.container.setPosition(pos.x, pos.y);
      nv.oasis.setScale(tokenScale * 0.56);
    }

    // Scale army & Mongol tokens
    this.mamlukMain.setScale(tokenScale * 1.05);
    this.mamlukVanguard.setScale(tokenScale * 0.82);
    this.mongolVanguard.setScale(tokenScale * 0.96);

    // Reposition stationed garrisons
    for (const [nodeId, sprite] of this.garrisonSprites.entries()) {
      const node = ROUTE_NODES.find((n) => n.id === nodeId);
      if (node) {
        const pos = this.uvToScreen(node.u, node.v);
        sprite.setPosition(pos.x - 36, pos.y - 10).setScale(tokenScale * 0.75);
      }
    }

    this.redrawRouteLines();
    if (this.latestSnapshot) {
      this.syncVisuals(this.latestSnapshot, true);
    }
  }

  private redrawRouteLines(): void {
    this.routeGraphics.clear();
    const currentIdx = this.latestSnapshot?.currentNodeIndex ?? 0;

    // Draw Mamluk campaign route segments
    for (let i = 0; i < ROUTE_NODES.length - 1; i++) {
      const a = this.uvToScreen(ROUTE_NODES[i].u, ROUTE_NODES[i].v);
      const b = this.uvToScreen(ROUTE_NODES[i + 1].u, ROUTE_NODES[i + 1].v);
      const completed = i < currentIdx;

      // Dark outline for high map legibility
      this.routeGraphics.lineStyle(completed ? 7 : 5, 0x2a1c12, 0.55);
      this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);

      // Emerald-gold completed path vs warm sandstone dashed-feel upcoming path
      this.routeGraphics.lineStyle(completed ? 4 : 3, completed ? 0x1e825f : 0xe3b24c, completed ? 0.95 : 0.8);
      this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);
    }

    // Draw Mongol approach dashed line from Damascus to Ain Jalut
    for (let i = 0; i < MONGOL_APPROACH_POINTS.length - 1; i++) {
      const a = this.uvToScreen(MONGOL_APPROACH_POINTS[i].u, MONGOL_APPROACH_POINTS[i].v);
      const b = this.uvToScreen(MONGOL_APPROACH_POINTS[i + 1].u, MONGOL_APPROACH_POINTS[i + 1].v);
      this.routeGraphics.lineStyle(3, 0x9e2a2b, 0.65);
      this.routeGraphics.lineBetween(a.x, a.y, b.x, b.y);
    }
  }

  private syncVisuals(snap: CampaignSnapshot, instant: boolean): void {
    // Update node ring colors
    for (const nv of this.nodeVisuals) {
      const isCurrent = nv.index === snap.currentNodeIndex;
      const isVisited = nv.index < snap.currentNodeIndex;
      const isSelected = nv.index === snap.selectedNodeIndex;

      if (isCurrent) {
        nv.ring.setFillStyle(0x146348, 1).setStrokeStyle(3.5, 0xe3b24c, 1);
      } else if (isVisited) {
        nv.ring.setFillStyle(0xd7efe5, 1).setStrokeStyle(3, 0x146348, 1);
      } else if (isSelected) {
        nv.ring.setFillStyle(0xfff5dc, 1).setStrokeStyle(3.5, 0xc6922c, 1);
      } else {
        nv.ring.setFillStyle(0xf6ecd6, 0.92).setStrokeStyle(2.5, 0x9c6f21, 0.9);
      }
    }

    // Clear stale garrison sprites on restart
    for (const [nodeId, sprite] of this.garrisonSprites.entries()) {
      if (!snap.garrisonedNodes.includes(nodeId)) {
        sprite.destroy();
        this.garrisonSprites.delete(nodeId);
      }
    }
    for (const nodeId of snap.garrisonedNodes) {
      if (!this.garrisonSprites.has(nodeId)) {
        this.spawnGarrisonAt(nodeId);
      }
    }

    // Position Mamluk Main Force & Vanguard
    const node = ROUTE_NODES[snap.currentNodeIndex];
    const mainTarget = this.uvToScreen(node.u, node.v);
    const nextNode = ROUTE_NODES[Math.min(ROUTE_NODES.length - 1, snap.currentNodeIndex + 1)];
    const vanguardU =
      snap.currentNodeIndex < ROUTE_NODES.length - 1
        ? Phaser.Math.Linear(node.u, nextNode.u, 0.32)
        : node.u + 0.025;
    const vanguardV =
      snap.currentNodeIndex < ROUTE_NODES.length - 1
        ? Phaser.Math.Linear(node.v, nextNode.v, 0.32)
        : node.v - 0.015;
    const vanguardTarget = this.uvToScreen(vanguardU, vanguardV);

    if (instant) {
      this.mamlukMain.setPosition(mainTarget.x, mainTarget.y - 10);
      this.mamlukVanguard.setPosition(vanguardTarget.x, vanguardTarget.y - 8);
    } else {
      this.tweens.add({
        targets: this.mamlukMain,
        x: mainTarget.x,
        y: mainTarget.y - 10,
        duration: 420,
        ease: 'Cubic.easeOut',
      });
      this.tweens.add({
        targets: this.mamlukVanguard,
        x: vanguardTarget.x,
        y: vanguardTarget.y - 8,
        duration: 360,
        ease: 'Cubic.easeOut',
      });
    }

    // Position Mongol Vanguard along approach path based on mongolPhasesAway
    const progress = Phaser.Math.Clamp(1 - snap.mongolPhasesAway / 7, 0, 1);
    const idxFloat = progress * (MONGOL_APPROACH_POINTS.length - 1);
    const i0 = Math.floor(idxFloat);
    const i1 = Math.min(MONGOL_APPROACH_POINTS.length - 1, i0 + 1);
    const t = idxFloat - i0;
    const mu = Phaser.Math.Linear(MONGOL_APPROACH_POINTS[i0].u, MONGOL_APPROACH_POINTS[i1].u, t);
    const mv = Phaser.Math.Linear(MONGOL_APPROACH_POINTS[i0].v, MONGOL_APPROACH_POINTS[i1].v, t);
    const mPos = this.uvToScreen(mu, mv);

    if (instant) {
      this.mongolVanguard.setPosition(mPos.x, mPos.y - 8);
      this.mongolBadge.setPosition(mPos.x, mPos.y + 18);
    } else {
      this.tweens.add({
        targets: this.mongolVanguard,
        x: mPos.x,
        y: mPos.y - 8,
        duration: 460,
        ease: 'Sine.easeInOut',
      });
      this.tweens.add({
        targets: this.mongolBadge,
        x: mPos.x,
        y: mPos.y + 18,
        duration: 460,
        ease: 'Sine.easeInOut',
      });
    }

    this.redrawRouteLines();
  }

  private animateArmyMarch(rapid: boolean): void {
    this.tweens.add({
      targets: [this.mamlukMain, this.mamlukVanguard],
      scaleX: this.mamlukMain.scaleX * (rapid ? 1.18 : 1.1),
      scaleY: this.mamlukMain.scaleY * (rapid ? 1.18 : 1.1),
      duration: 160,
      yoyo: true,
      ease: 'Quad.easeOut',
    });
  }

  private spawnGarrisonAt(nodeId: NodeId): void {
    if (this.garrisonSprites.has(nodeId)) return;
    const node = ROUTE_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    const pos = this.uvToScreen(node.u, node.v);
    const tokenScale = Phaser.Math.Clamp(
      Math.min(this.scale.width, this.scale.height) / 2200,
      0.18,
      0.34
    );
    const sprite = this.add
      .image(pos.x - 36, pos.y - 10, 'mamluk_garrison')
      .setOrigin(0.5, 0.7)
      .setDepth(13)
      .setScale(0.05);

    this.garrisonSprites.set(nodeId, sprite);
    this.tweens.add({
      targets: sprite,
      scale: tokenScale * 0.75,
      duration: 320,
      ease: 'Back.easeOut',
    });
  }

  private showFloatingFeedback(nodeId: NodeId, text: string, color: string): void {
    const node = ROUTE_NODES.find((n) => n.id === nodeId);
    if (!node) return;
    const pos = this.uvToScreen(node.u, node.v);
    const floater = this.add
      .text(pos.x, pos.y - 46, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#fffaf0',
        backgroundColor: color,
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(20);

    this.tweens.add({
      targets: floater,
      y: pos.y - 90,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.easeOut',
      onComplete: () => floater.destroy(),
    });
  }
}

import Phaser from 'phaser';
import { SEA_LANES } from '../data/gameData';
import type { SimulationEngine } from '../simulation/engine';
import type { SoundManager } from '../audio/soundManager';
import type { PortState } from '../types';

interface PortVisual {
  id: string;
  container: Phaser.GameObjects.Container;
  icon: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
  alertRing: Phaser.GameObjects.Arc;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  barBg: Phaser.GameObjects.Rectangle;
  barFill: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  rivalShip: Phaser.GameObjects.Image;
}

interface SailingShip {
  sprite: Phaser.GameObjects.Image;
  fromId: string;
  toId: string;
  progress: number;
  speed: number;
  forward: boolean;
}

export class MapScene extends Phaser.Scene {
  private engine!: SimulationEngine;
  private soundMgr!: SoundManager;
  private mapBg!: Phaser.GameObjects.Image;
  private lanesGraphics!: Phaser.GameObjects.Graphics;
  private portVisuals: Map<string, PortVisual> = new Map();
  private ships: SailingShip[] = [];
  private mapRect = { x: 0, y: 0, w: 1280, h: 720 };
  private simTime = 0;
  private onStateChangedBound!: () => void;
  private onTreatySealedBound!: (payload: { portId: string }) => void;
  private onDiplomatSentBound!: (payload: { portId: string }) => void;
  private onFestivalPaidBound!: (payload: { portId: string }) => void;
  private onResizeBound!: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  init(data: { engine: SimulationEngine; soundMgr: SoundManager }): void {
    this.engine = data.engine;
    this.soundMgr = data.soundMgr;
    this.portVisuals = new Map();
    this.ships = [];
    this.simTime = 0;
  }

  preload(): void {
    this.load.image('archipelago_chart', 'assets/backgrounds/archipelago_chart.png');
    this.load.image('majapahit_capital', 'assets/sprites/majapahit_capital.png');
    this.load.image('port_harbor', 'assets/sprites/port_harbor.png');
    this.load.image('jong_ship', 'assets/sprites/jong_ship.png');
    this.load.image('rival_ship', 'assets/sprites/rival_ship.png');
  }

  create(): void {
    // 1. Background Batik Archipelago Chart
    this.mapBg = this.add.image(0, 0, 'archipelago_chart').setOrigin(0.5, 0.5).setDepth(0);

    // 2. Sea Lanes Graphics Layer
    this.lanesGraphics = this.add.graphics().setDepth(2);

    // 3. Create Merchant Jong Ships sailing along key lanes
    for (let i = 0; i < SEA_LANES.length; i++) {
      const [fromId, toId] = SEA_LANES[i];
      const sprite = this.add.image(0, 0, 'jong_ship').setDepth(4).setOrigin(0.5, 0.55);
      this.ships.push({
        sprite,
        fromId,
        toId,
        progress: (i * 0.23) % 1,
        speed: 0.045 + (i % 3) * 0.012,
        forward: i % 2 === 0,
      });
    }

    // 4. Create Interactive Port Nodes
    for (const port of Object.values(this.engine.state.ports)) {
      this.createPortVisual(port);
    }

    // 5. Subscribe to Engine & Resize events
    this.onStateChangedBound = () => this.refreshPortVisuals();
    this.onTreatySealedBound = ({ portId }) => this.spawnPopFeedback(portId, 'Treaty Sealed!', '#f2ca6b');
    this.onDiplomatSentBound = ({ portId }) => this.spawnPopFeedback(portId, 'Compromise Rate!', '#6be59d');
    this.onFestivalPaidBound = ({ portId }) => this.spawnPopFeedback(portId, 'Festival Honored!', '#ffd66b');
    this.onResizeBound = (size: Phaser.Structs.Size) => this.layoutMap(size.width, size.height);

    this.engine.on('state-changed', this.onStateChangedBound);
    this.engine.on('treaty-sealed', this.onTreatySealedBound);
    this.engine.on('diplomat-sent', this.onDiplomatSentBound);
    this.engine.on('festival-paid', this.onFestivalPaidBound);
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      this.engine.off('state-changed', this.onStateChangedBound);
      this.engine.off('treaty-sealed', this.onTreatySealedBound);
      this.engine.off('diplomat-sent', this.onDiplomatSentBound);
      this.engine.off('festival-paid', this.onFestivalPaidBound);
      this.scale.off('resize', this.onResizeBound);
    });

    // Initial layout & sync
    this.layoutMap(this.scale.width, this.scale.height);
    this.refreshPortVisuals();
  }

  private createPortVisual(port: PortState): void {
    const container = this.add.container(0, 0).setDepth(6);

    const alertRing = this.add.circle(0, 0, 38, 0xb6322b, 0.22).setStrokeStyle(2.5, 0xf2ca6b, 0.9);
    alertRing.setVisible(false);

    const ring = this.add.circle(0, 0, 34, 0x132232, 0.45).setStrokeStyle(2, 0xd9a441, 0.85);

    const textureKey = port.isCapital ? 'majapahit_capital' : 'port_harbor';
    const icon = this.add.image(0, -4, textureKey).setOrigin(0.5, 0.5);

    const rivalShip = this.add.image(34, -18, 'rival_ship').setOrigin(0.5, 0.5).setVisible(false);

    const labelBg = this.add.rectangle(0, 32, 108, 22, 0x132232, 0.9).setStrokeStyle(1.2, 0xd9a441, 0.9);
    const labelText = this.add
      .text(0, 32, port.name, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#f7ebd2',
      })
      .setOrigin(0.5, 0.5);

    const barBg = this.add.rectangle(0, 47, 74, 6, 0x0c1621, 0.9).setStrokeStyle(1, 0x9f7932, 0.7);
    const barFill = this.add.rectangle(-37, 47, 74, 6, 0x58b878, 1).setOrigin(0, 0.5);

    const badgeText = this.add
      .text(0, -38, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: '#fff6e0',
        backgroundColor: '#8f1d18',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5, 0.5)
      .setVisible(false);

    container.add([alertRing, ring, icon, rivalShip, labelBg, labelText, barBg, barFill, badgeText]);

    // Generous interactive hit area for comfortable desktop click & mobile tap
    const hitZone = new Phaser.Geom.Circle(0, 0, 46);
    container.setInteractive(hitZone, Phaser.Geom.Circle.Contains);
    if (container.input) {
      container.input.cursor = 'pointer';
    }

    container.on('pointerdown', () => {
      if (this.engine.state.screen !== 'playing' || document.body.classList.contains('modal-open')) return;
      this.soundMgr.unlockAndStartBgm();
      this.soundMgr.play('scroll');
      this.engine.selectPort(port.id);
    });

    container.on('pointerover', () => {
      if (this.engine.state.screen !== 'playing') return;
      this.tweens.add({
        targets: icon,
        scaleX: icon.getData('baseScale') * 1.1,
        scaleY: icon.getData('baseScale') * 1.1,
        duration: 120,
        ease: 'Quad.easeOut',
      });
    });

    container.on('pointerout', () => {
      const base = (icon.getData('baseScale') as number) || 0.24;
      this.tweens.add({
        targets: icon,
        scaleX: base,
        scaleY: base,
        duration: 120,
        ease: 'Quad.easeOut',
      });
    });

    this.portVisuals.set(port.id, {
      id: port.id,
      container,
      icon,
      ring,
      alertRing,
      labelBg,
      labelText,
      barBg,
      barFill,
      badgeText,
      rivalShip,
    });
  }

  private getPortScreenPos(portId: string): { x: number; y: number } {
    const port = this.engine.state.ports[portId];
    if (!port) return { x: this.scale.width / 2, y: this.scale.height / 2 };
    return {
      x: this.mapRect.x + port.mapX * this.mapRect.w,
      y: this.mapRect.y + port.mapY * this.mapRect.h,
    };
  }

  private layoutMap(width: number, height: number): void {
    // Cover the viewport cleanly while keeping all ports [0.08..0.80, 0.28..0.75] inside HUD safe margins
    const imgW = 2048;
    const imgH = 1024;
    const isPortrait = height > width;

    const topSafe = isPortrait ? 110 : 72;
    const bottomSafe = isPortrait ? 104 : 74;
    const sideSafe = isPortrait ? 16 : 24;
    const usableW = Math.max(260, width - sideSafe * 2);
    const usableH = Math.max(240, height - topSafe - bottomSafe);

    // Background fills viewport via cover
    const coverScale = Math.max(width / imgW, height / imgH);
    this.mapBg.setPosition(width / 2, height / 2).setDisplaySize(imgW * coverScale, imgH * coverScale);

    // Compute interactive coordinate rect so all 6 ports stay comfortably inside usableW x usableH
    const fitScale = Math.min(usableW / (imgW * 0.82), usableH / (imgH * 0.72));
    const rectW = Math.min(imgW * coverScale, imgW * fitScale);
    const rectH = rectW * (imgH / imgW);

    // Anchor so the cluster center (~0.45, 0.54) lands in the center of the safe area
    const centerX = width / 2;
    const centerY = topSafe + usableH / 2;
    this.mapRect = {
      x: centerX - rectW * 0.44,
      y: centerY - rectH * 0.54,
      w: rectW,
      h: rectH,
    };

    // Scale sprites proportionally to viewport
    const markerScale = Phaser.Math.Clamp(Math.min(width, height) / 1450, 0.16, 0.28);
    const shipScale = Phaser.Math.Clamp(markerScale * 0.62, 0.1, 0.17);

    for (const [id, vis] of this.portVisuals.entries()) {
      const pos = this.getPortScreenPos(id);
      const port = this.engine.state.ports[id];
      const iconScale = port.isCapital ? markerScale * 1.18 : markerScale;
      vis.container.setPosition(pos.x, pos.y);
      vis.icon.setScale(iconScale);
      vis.icon.setData('baseScale', iconScale);
      vis.rivalShip.setScale(shipScale);
      vis.rivalShip.setPosition(iconScale * 135, -iconScale * 65);

      const labelW = Math.max(76, vis.labelText.width + 18);
      vis.labelBg.setSize(labelW, 22);
      vis.barBg.setVisible(!port.isCapital);
      vis.barFill.setVisible(!port.isCapital);
    }

    for (const s of this.ships) {
      s.sprite.setScale(shipScale);
    }

    this.drawSeaLanes();
  }

  private drawSeaLanes(): void {
    this.lanesGraphics.clear();
    this.lanesGraphics.lineStyle(2, 0xf2ca6b, 0.36);

    for (const [fromId, toId] of SEA_LANES) {
      const a = this.getPortScreenPos(fromId);
      const b = this.getPortScreenPos(toId);
      const dist = Phaser.Math.Distance.Between(a.x, a.y, b.x, b.y);
      const steps = Math.max(6, Math.floor(dist / 16));
      for (let i = 0; i < steps; i += 2) {
        const t0 = i / steps;
        const t1 = Math.min(1, (i + 1) / steps);
        this.lanesGraphics.beginPath();
        this.lanesGraphics.moveTo(Phaser.Math.Linear(a.x, b.x, t0), Phaser.Math.Linear(a.y, b.y, t0));
        this.lanesGraphics.lineTo(Phaser.Math.Linear(a.x, b.x, t1), Phaser.Math.Linear(a.y, b.y, t1));
        this.lanesGraphics.strokePath();
      }
    }
  }

  private refreshPortVisuals(): void {
    const selectedId = this.engine.state.selectedPortId;
    for (const [id, vis] of this.portVisuals.entries()) {
      const port = this.engine.state.ports[id];
      if (!port) continue;

      const isSelected = selectedId === id;
      vis.ring.setStrokeStyle(isSelected ? 3.5 : 2, isSelected ? 0xfff0a8 : 0xd9a441, isSelected ? 1 : 0.8);
      vis.ring.setFillStyle(isSelected ? 0x2c5675 : 0x132232, isSelected ? 0.65 : 0.42);

      // Loyalty bar
      if (!port.isCapital) {
        const ratio = Phaser.Math.Clamp(port.loyalty / 100, 0, 1);
        vis.barFill.setDisplaySize(74 * ratio, 6);
        const color = port.rebelled ? 0x6b2020 : port.loyalty >= 60 ? 0x58b878 : port.loyalty >= 35 ? 0xe0a236 : 0xd9433b;
        vis.barFill.setFillStyle(color, 1);
      }

      // Rival ship visual
      vis.rivalShip.setVisible(port.hasRivalPost && !port.rebelled);

      // Urgent status badge
      if (port.rebelled) {
        vis.badgeText.setText('REBELLED').setBackgroundColor('#5c1616').setVisible(true);
        vis.alertRing.setVisible(false);
        vis.icon.setAlpha(0.5);
      } else if (port.festivalDemand) {
        vis.badgeText.setText('FESTIVAL GIFT!').setBackgroundColor('#a85a08').setVisible(true);
        vis.alertRing.setStrokeStyle(3, 0xffd266, 0.95).setFillStyle(0xc77b1e, 0.25).setVisible(true);
        vis.icon.setAlpha(1);
      } else if (port.hasRivalPost) {
        vis.badgeText.setText('RIVAL POST').setBackgroundColor('#9e241e').setVisible(true);
        vis.alertRing.setStrokeStyle(2.5, 0xff7066, 0.9).setFillStyle(0xb6322b, 0.22).setVisible(true);
        vis.icon.setAlpha(1);
      } else if (port.compromiseActive) {
        vis.badgeText.setText('COMPROMISE').setBackgroundColor('#1f663c').setVisible(true);
        vis.alertRing.setVisible(false);
        vis.icon.setAlpha(1);
      } else {
        vis.badgeText.setVisible(false);
        vis.alertRing.setVisible(false);
        vis.icon.setAlpha(1);
      }
    }
  }

  private spawnPopFeedback(portId: string, text: string, color: string): void {
    const pos = this.getPortScreenPos(portId);
    const floater = this.add
      .text(pos.x, pos.y - 46, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '16px',
        fontStyle: 'bold',
        color,
        stroke: '#132232',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5)
      .setDepth(20);

    this.tweens.add({
      targets: floater,
      y: pos.y - 92,
      alpha: 0,
      duration: 1200,
      ease: 'Cubic.easeOut',
      onComplete: () => floater.destroy(),
    });
  }

  public stepSimulation(dtSeconds: number): void {
    this.simTime += dtSeconds;

    // Animate merchant jong ships smoothly along sea lanes
    for (const s of this.ships) {
      s.progress += dtSeconds * s.speed;
      if (s.progress >= 1) {
        s.progress -= 1;
        s.forward = !s.forward;
      }
      const a = this.getPortScreenPos(s.forward ? s.fromId : s.toId);
      const b = this.getPortScreenPos(s.forward ? s.toId : s.fromId);
      const t = s.progress;
      const x = Phaser.Math.Linear(a.x, b.x, t);
      const y = Phaser.Math.Linear(a.y, b.y, t) + Math.sin(this.simTime * 2.5 + t * 6) * 2.5;
      s.sprite.setPosition(x, y);
      s.sprite.setFlipX(b.x < a.x);
    }

    // Pulse alert rings and bob rival ships
    const pulse = 1 + Math.sin(this.simTime * 3.8) * 0.09;
    for (const vis of this.portVisuals.values()) {
      if (vis.alertRing.visible) {
        vis.alertRing.setScale(pulse);
      }
      if (vis.rivalShip.visible) {
        const baseY = -((vis.icon.getData('baseScale') as number) || 0.22) * 65;
        vis.rivalShip.y = baseY + Math.sin(this.simTime * 3.2) * 3;
      }
    }
  }

  update(_time: number, delta: number): void {
    this.stepSimulation(Math.min(delta, 50) / 1000);
  }
}

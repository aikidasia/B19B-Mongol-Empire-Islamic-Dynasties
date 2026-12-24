import Phaser from 'phaser';
import { CROPS, ZONE_INFO } from '../data/education';
import { HighlandSim, LANDMARKS, type FloatingFeedback } from '../systems/simulation';
import type { PlotState } from '../types';

const MAP_W = 2048;
const MAP_H = 1024;

// Winding highland caravan road traced directly onto assets/backgrounds/highland_map.png
const ROAD_POINTS: Array<[number, number]> = [
  [-40, 330],
  [185, 352],
  [465, 305],
  [635, 355],
  [720, 480],
  [845, 565],
  [1105, 558],
  [1365, 622],
  [1510, 575],
  [1482, 475], // Passes directly under the Stone-Arch Pass!
  [1535, 325],
  [1755, 218],
  [1965, 95],
  [2100, 40],
];

interface PlotVisual {
  plotId: number;
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Sprite;
  ring: Phaser.GameObjects.Graphics;
  badge: Phaser.GameObjects.Text;
  highlightRing: Phaser.GameObjects.Arc;
}

export class HighlandScene extends Phaser.Scene {
  private sim!: HighlandSim;
  private onSelectTarget!: (target: { type: 'plot' | 'granary' | 'pass' | 'archive'; id?: number }) => void;

  private roadCurve!: Phaser.Curves.Spline;
  private plotVisuals = new Map<number, PlotVisual>();
  private caravanSprites = new Map<number, Phaser.GameObjects.Sprite>();

  private granarySprite!: Phaser.GameObjects.Image;
  private passSprite!: Phaser.GameObjects.Image;
  private archiveSprite!: Phaser.GameObjects.Image;
  private pulseRing!: Phaser.GameObjects.Arc;

  private monsoonOverlay!: Phaser.GameObjects.Rectangle;
  private rainDrops: Array<{ x: number; y: number; speed: number; len: number }> = [];
  private rainGfx!: Phaser.GameObjects.Graphics;
  private jubileeParticles: Array<{ x: number; y: number; vx: number; vy: number; life: number; color: number }> = [];
  private jubileeGfx!: Phaser.GameObjects.Graphics;

  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;
  private dragMoved = false;

  private resizeHandler!: () => void;
  private feedbackHandler!: (fb: FloatingFeedback) => void;
  private stateChangeHandler!: () => void;

  constructor() {
    super({ key: 'HighlandScene' });
  }

  init(data: {
    sim: HighlandSim;
    onSelectTarget: (target: { type: 'plot' | 'granary' | 'pass' | 'archive'; id?: number }) => void;
  }): void {
    this.sim = data.sim;
    this.onSelectTarget = data.onSelectTarget;
    this.plotVisuals.clear();
    this.caravanSprites.clear();
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;
  }

  preload(): void {
    this.load.image('highland_map', 'assets/backgrounds/highland_map.png');
    this.load.image('archive', 'assets/sprites/archive.png');
    this.load.image('granary', 'assets/sprites/granary.png');
    this.load.image('pass_arch', 'assets/sprites/pass_arch.png');
    this.load.image('caravan', 'assets/sprites/caravan.png');
    this.load.spritesheet('crops_sheet', 'assets/sprites/crops_sheet_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  create(): void {
    // 1. Highland Plateau Map Backdrop
    const bg = this.add.image(MAP_W / 2, MAP_H / 2, 'highland_map');
    bg.setDepth(0);

    // 2. Caravan Road Spline
    const flatPts: number[] = [];
    for (const [rx, ry] of ROAD_POINTS) {
      flatPts.push(rx, ry);
    }
    this.roadCurve = new Phaser.Curves.Spline(flatPts);

    // Subtle cartographic elevation zone labels painted cleanly onto the map
    this.createZoneLabel(295, 625, 'LOWER VALLEY\nIdeal: Coffee', '#18472e');
    this.createZoneLabel(985, 360, 'MID-TERRACE\nIdeal: Teff', '#6e4512');
    this.createZoneLabel(1690, 515, 'HIGH PLATEAU\nIdeal: Barley', '#783c18');

    // 3. Interactive Crop Plots (9 across the 3 elevation zones)
    for (const plot of this.sim.state.plots) {
      this.createPlotVisual(plot);
    }

    // 4. Interactive Landmark Buildings (Granary, Stone-Arch Pass, Rock-Hewn Archive)
    this.granarySprite = this.createBuilding(
      LANDMARKS.granary.x,
      LANDMARKS.granary.y,
      'granary',
      0.32,
      'Granary Storehouse',
      () => this.onSelectTarget({ type: 'granary' }),
    );

    this.passSprite = this.createBuilding(
      LANDMARKS.pass.x,
      LANDMARKS.pass.y,
      'pass_arch',
      0.34,
      'Stone-Arch Pass',
      () => this.onSelectTarget({ type: 'pass' }),
    );

    this.archiveSprite = this.createBuilding(
      LANDMARKS.archive.x,
      LANDMARKS.archive.y,
      'archive',
      0.56,
      'Rock-Hewn Archive',
      () => this.onSelectTarget({ type: 'archive' }),
    );

    // Tutorial / Selection pulse ring
    this.pulseRing = this.add.circle(0, 0, 74, 0xf5cb5c, 0.08);
    this.pulseRing.setStrokeStyle(5, 0xf5cb5c, 0.95);
    this.pulseRing.setDepth(25);
    this.pulseRing.setVisible(false);

    // 5. Weather & Jubilee VFX Layers
    this.monsoonOverlay = this.add.rectangle(MAP_W / 2, MAP_H / 2, MAP_W, MAP_H, 0x163854, 0);
    this.monsoonOverlay.setDepth(50);

    this.rainGfx = this.add.graphics();
    this.rainGfx.setDepth(52);
    this.rainDrops = [];
    for (let i = 0; i < 85; i++) {
      this.rainDrops.push({
        x: Math.random() * MAP_W,
        y: Math.random() * MAP_H,
        speed: 480 + Math.random() * 260,
        len: 18 + Math.random() * 14,
      });
    }

    this.jubileeGfx = this.add.graphics();
    this.jubileeGfx.setDepth(53);

    // 6. Camera Framing & Touch/Mouse Panning
    this.cameras.main.setBounds(0, 0, MAP_W, MAP_H);
    this.applyResponsiveCamera();

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = true;
      this.dragMoved = false;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartX = this.cameras.main.scrollX;
      this.camStartY = this.cameras.main.scrollY;
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const dx = pointer.x - this.dragStartX;
      const dy = pointer.y - this.dragStartY;
      if (Math.hypot(dx, dy) > 10) {
        this.dragMoved = true;
      }
      if (this.dragMoved) {
        const z = this.cameras.main.zoom;
        this.cameras.main.scrollX = this.camStartX - dx / z;
        this.cameras.main.scrollY = this.camStartY - dy / z;
      }
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    // 7. Subscribe to Resize & Simulation Events (with clean shutdown teardown)
    this.resizeHandler = () => this.applyResponsiveCamera();
    this.scale.on('resize', this.resizeHandler);

    this.feedbackHandler = (fb: FloatingFeedback) => this.spawnFloatingText(fb);
    this.sim.on('floatingText', this.feedbackHandler);

    this.stateChangeHandler = () => this.syncVisuals();
    this.sim.on('stateChanged', this.stateChangeHandler);

    this.events.once('shutdown', () => {
      this.scale.off('resize', this.resizeHandler);
      this.sim.off('floatingText', this.feedbackHandler);
      this.sim.off('stateChanged', this.stateChangeHandler);
    });

    this.syncVisuals();
    this.game.events.emit('scene-ready');
  }

  private createZoneLabel(x: number, y: number, text: string, bgColor: string): void {
    const label = this.add.text(x, y, text, {
      fontFamily: 'VarelaRound, sans-serif',
      fontSize: '18px',
      color: '#fdf6e7',
      align: 'center',
      backgroundColor: bgColor,
      padding: { x: 10, y: 5 },
    });
    label.setOrigin(0.5);
    label.setAlpha(0.86);
    label.setDepth(5);
  }

  private createPlotVisual(plot: PlotState): void {
    const container = this.add.container(plot.x, plot.y);
    container.setDepth(10);

    const highlightRing = this.add.circle(0, 8, 66, 0xf5cb5c, 0);
    highlightRing.setStrokeStyle(4, 0xf5cb5c, 0);
    container.add(highlightRing);

    const sprite = this.add.sprite(0, 0, 'crops_sheet', 0);
    sprite.setScale(0.52);
    container.add(sprite);

    const ring = this.add.graphics();
    container.add(ring);

    const badge = this.add.text(0, -52, '', {
      fontFamily: 'VarelaRound, sans-serif',
      fontSize: '15px',
      fontStyle: 'bold',
      color: '#26160a',
      backgroundColor: '#f6ead4',
      padding: { x: 7, y: 3 },
    });
    badge.setOrigin(0.5);
    badge.setVisible(false);
    container.add(badge);

    // Interactive hit circle sized generously for desktop & mobile thumbs
    sprite.setInteractive({ useHandCursor: true });
    sprite.on('pointerup', () => {
      if (this.dragMoved) return;
      const currentPlot = this.sim.state.plots.find((p) => p.id === plot.id);
      if (currentPlot?.ready) {
        this.sim.harvestPlot(plot.id);
      } else {
        this.onSelectTarget({ type: 'plot', id: plot.id });
      }
    });

    this.plotVisuals.set(plot.id, {
      plotId: plot.id,
      container,
      sprite,
      ring,
      badge,
      highlightRing,
    });
  }

  private createBuilding(
    x: number,
    y: number,
    key: string,
    scale: number,
    caption: string,
    onClick: () => void,
  ): Phaser.GameObjects.Image {
    const img = this.add.image(x, y, key);
    img.setScale(scale);
    img.setDepth(18);
    img.setInteractive({ useHandCursor: true });

    const label = this.add.text(x, y + 66, caption, {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '17px',
      fontStyle: 'bold',
      color: '#fff8e8',
      backgroundColor: '#2b1d12',
      padding: { x: 9, y: 4 },
    });
    label.setOrigin(0.5);
    label.setDepth(20);

    img.on('pointerup', () => {
      if (this.dragMoved) return;
      onClick();
    });

    img.on('pointerover', () => {
      img.setScale(scale * 1.05);
    });
    img.on('pointerout', () => {
      img.setScale(scale);
    });

    return img;
  }

  private applyResponsiveCamera(): void {
    const cam = this.cameras?.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Cover viewport with zero black bars; allow gentle pan on portrait phones
    const coverZoom = Math.max(vw / MAP_W, vh / MAP_H);
    const zoom = vw < vh ? Math.max(coverZoom * 0.85, vh / MAP_H) : coverZoom;
    cam.setZoom(zoom);
    cam.centerOn(MAP_W * 0.5, MAP_H * 0.5);
  }

  private spawnFloatingText(fb: FloatingFeedback): void {
    const txt = this.add.text(fb.x, fb.y, fb.text, {
      fontFamily: 'VarelaRound, sans-serif',
      fontSize: '20px',
      fontStyle: 'bold',
      color: fb.color,
      stroke: '#241407',
      strokeThickness: 5,
    });
    txt.setOrigin(0.5);
    txt.setDepth(60);

    this.tweens.add({
      targets: txt,
      y: fb.y - 54,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private syncVisuals(): void {
    const s = this.sim.state;

    // 1. Update crop plots
    for (const plot of s.plots) {
      const vis = this.plotVisuals.get(plot.id);
      if (!vis) continue;

      vis.ring.clear();

      if (!plot.crop) {
        vis.sprite.setFrame(0);
        vis.badge.setVisible(false);
        vis.highlightRing.setStrokeStyle(3, 0xf6ead4, 0.45);
      } else {
        const info = CROPS[plot.crop];
        vis.sprite.setFrame(info.spriteFrame);

        if (plot.ready) {
          vis.badge.setText(`Harvest ${info.name.split(' ')[1] || info.name}!`);
          vis.badge.setStyle({ backgroundColor: '#f5cb5c', color: '#241407' });
          vis.badge.setVisible(true);
          vis.highlightRing.setStrokeStyle(5, 0xf5cb5c, 0.95);
        } else {
          // Draw crisp circular progress arc
          vis.highlightRing.setStrokeStyle(2, 0x2d8a61, 0.5);
          vis.ring.lineStyle(6, 0x2b1d12, 0.65);
          vis.ring.strokeCircle(0, 48, 16);
          vis.ring.lineStyle(5, plot.waterStress ? 0x62b6f5 : 0x52d68a, 1);
          vis.ring.beginPath();
          vis.ring.arc(
            0,
            48,
            16,
            Phaser.Math.DegToRad(-90),
            Phaser.Math.DegToRad(-90 + plot.progress * 360),
            false,
          );
          vis.ring.strokePath();

          if (plot.waterStress) {
            vis.badge.setText('Flooded');
            vis.badge.setStyle({ backgroundColor: '#2b628c', color: '#ffffff' });
            vis.badge.setVisible(true);
          } else {
            vis.badge.setVisible(false);
          }
        }
      }
    }

    // 2. Tutorial pulse highlight
    if (s.screen === 'playing' && s.tutorialActive) {
      this.pulseRing.setVisible(true);
      if (s.tutorialStep === 0) {
        this.pulseRing.setPosition(s.plots[4].x, s.plots[4].y);
      } else if (s.tutorialStep === 1) {
        this.pulseRing.setPosition(LANDMARKS.granary.x, LANDMARKS.granary.y);
      } else if (s.tutorialStep === 2) {
        this.pulseRing.setPosition(LANDMARKS.pass.x, LANDMARKS.pass.y);
      } else {
        this.pulseRing.setPosition(LANDMARKS.archive.x, LANDMARKS.archive.y);
      }
    } else {
      this.pulseRing.setVisible(false);
    }

    // 3. Pass blockage visual tint
    if (s.passBlocked) {
      this.passSprite.setTint(0xd99b66);
    } else {
      this.passSprite.clearTint();
    }

    // 4. Archive tier glow
    if (s.archiveTier >= 3) {
      this.archiveSprite.setTint(0xfff1c9);
    } else {
      this.archiveSprite.clearTint();
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.sim.step(dt);

    const s = this.sim.state;

    // Pulse tutorial ring gently
    if (this.pulseRing.visible) {
      const p = 1 + Math.sin(_time * 0.006) * 0.12;
      this.pulseRing.setScale(p);
    }

    // Sync plot rings every frame while growing
    this.syncVisuals();

    // Update animated caravans along the highland road spline
    const activeIds = new Set<number>();
    for (const c of s.caravans) {
      activeIds.add(c.id);
      let sp = this.caravanSprites.get(c.id);
      if (!sp) {
        sp = this.add.sprite(0, 0, 'caravan');
        sp.setScale(0.32);
        sp.setDepth(22);
        sp.setInteractive({ useHandCursor: true });
        sp.on('pointerup', () => {
          if (this.dragMoved) return;
          this.onSelectTarget({ type: 'pass' });
        });
        this.caravanSprites.set(c.id, sp);
      }
      const clampedT = Phaser.Math.Clamp(c.t, 0, 1);
      const pt = this.roadCurve.getPoint(clampedT);
      const bob = Math.sin(_time * 0.012 + c.id) * 3;
      sp.setPosition(pt.x, pt.y - 14 + bob);
    }

    for (const [id, sp] of this.caravanSprites.entries()) {
      if (!activeIds.has(id)) {
        sp.destroy();
        this.caravanSprites.delete(id);
      }
    }

    // Monsoon rain VFX
    const isMonsoon = s.season === 'kiremt' || s.activeEvent === 'monsoon';
    const targetAlpha = isMonsoon ? 0.24 : 0;
    this.monsoonOverlay.alpha = Phaser.Math.Linear(this.monsoonOverlay.alpha, targetAlpha, dt * 3);

    this.rainGfx.clear();
    if (this.monsoonOverlay.alpha > 0.03) {
      this.rainGfx.lineStyle(2, 0xc7e9ff, this.monsoonOverlay.alpha * 2.4);
      for (const drop of this.rainDrops) {
        drop.x -= drop.speed * 0.22 * dt;
        drop.y += drop.speed * dt;
        if (drop.y > MAP_H) {
          drop.y = -20;
          drop.x = Math.random() * (MAP_W + 250);
        }
        this.rainGfx.lineBetween(drop.x, drop.y, drop.x - drop.len * 0.22, drop.y + drop.len);
      }
    }

    // Jubilee festive golden lantern sparkles
    this.jubileeGfx.clear();
    if (s.activeEvent === 'jubilee') {
      if (this.jubileeParticles.length < 36 && Math.random() < 0.45) {
        this.jubileeParticles.push({
          x: LANDMARKS.pass.x + (Math.random() - 0.5) * 420,
          y: LANDMARKS.pass.y + (Math.random() - 0.5) * 260,
          vx: (Math.random() - 0.5) * 26,
          vy: -35 - Math.random() * 45,
          life: 1.4 + Math.random() * 0.9,
          color: Math.random() > 0.4 ? 0xf5cb5c : 0x52d68a,
        });
      }
    }

    for (let i = this.jubileeParticles.length - 1; i >= 0; i--) {
      const p = this.jubileeParticles[i];
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.life -= dt;
      if (p.life <= 0) {
        this.jubileeParticles.splice(i, 1);
      } else {
        this.jubileeGfx.fillStyle(p.color, Math.min(1, p.life));
        this.jubileeGfx.fillCircle(p.x, p.y, 4.5);
      }
    }
  }
}

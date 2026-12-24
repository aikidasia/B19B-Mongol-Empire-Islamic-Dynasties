import Phaser from 'phaser';
import { AngkorAudio } from '../audio';
import { TUTORIAL_STEPS } from '../education';
import { HydraulicSimulation } from '../simulation';
import { BarayId, PaddyId, SimulationSnapshot, SluiceId } from '../types';

const WORLD_W = 1200;
const WORLD_H = 720;

interface SluiceVisual {
  id: SluiceId;
  x: number;
  y: number;
  vertical: boolean;
  sprite: Phaser.GameObjects.Sprite;
  badgeBg: Phaser.GameObjects.Graphics;
  badgeText: Phaser.GameObjects.Text;
  statusText: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
}

interface BarayVisual {
  id: BarayId;
  cx: number;
  cy: number;
  w: number;
  h: number;
  titleText: Phaser.GameObjects.Text;
  gaugeText: Phaser.GameObjects.Text;
  warnText: Phaser.GameObjects.Text;
}

interface PaddyVisual {
  id: PaddyId;
  cx: number;
  cy: number;
  plots: Phaser.GameObjects.Sprite[];
  titleText: Phaser.GameObjects.Text;
  statText: Phaser.GameObjects.Text;
}

interface FlowParticle {
  t: number;
  speed: number;
  pathIndex: number;
  offset: number;
}

interface RainDrop {
  x: number;
  y: number;
  len: number;
  speed: number;
}

interface RegattaBoat {
  sprite: Phaser.GameObjects.Sprite;
  barayId: BarayId;
  y: number;
  minX: number;
  maxX: number;
  dir: 1 | -1;
  speed: number;
}

interface CanalSegment {
  x1: number;
  y1: number;
  x2: number;
  y2: number;
  width: number;
  getFlow: (snap: SimulationSnapshot) => number;
}

export class AngkorScene extends Phaser.Scene {
  private sim!: HydraulicSimulation;
  private audio!: AngkorAudio;

  private worldContainer!: Phaser.GameObjects.Container;
  private bgImage!: Phaser.GameObjects.Image;
  private canalGfx!: Phaser.GameObjects.Graphics;
  private barayGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private tutorialRingGfx!: Phaser.GameObjects.Graphics;
  private weatherGfx!: Phaser.GameObjects.Graphics;

  private sluiceVisuals: Partial<Record<SluiceId, SluiceVisual>> = {};
  private barayVisuals: Partial<Record<BarayId, BarayVisual>> = {};
  private paddyVisuals: Partial<Record<PaddyId, PaddyVisual>> = {};
  private regattaBoats: RegattaBoat[] = [];

  private canalSegments: CanalSegment[] = [];
  private flowParticles: FlowParticle[] = [];
  private rainDrops: RainDrop[] = [];
  private elapsed = 0;

  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;
  private unsubSimListeners: Array<() => void> = [];

  constructor() {
    super({ key: 'AngkorScene' });
  }

  public bindDependencies(sim: HydraulicSimulation, audio: AngkorAudio): void {
    this.sim = sim;
    this.audio = audio;
  }

  public preload(): void {
    if (!this.textures.exists('angkor_terrain')) {
      this.load.image('angkor_terrain', 'assets/backgrounds/angkor_terrain.png');
    }
    if (!this.textures.exists('temple_landmark')) {
      this.load.image('temple_landmark', 'assets/sprites/temple_landmark.png');
    }
    if (!this.textures.exists('regatta_boat')) {
      this.load.image('regatta_boat', 'assets/sprites/regatta_boat.png');
    }
    if (!this.textures.exists('sluice_gate')) {
      this.load.spritesheet('sluice_gate', 'assets/sprites/sluice_gate_sheet_2x1.png', {
        frameWidth: 256,
        frameHeight: 256,
      });
    }
    if (!this.textures.exists('rice_paddy')) {
      this.load.spritesheet('rice_paddy', 'assets/sprites/rice_paddy_sheet_4x1.png', {
        frameWidth: 256,
        frameHeight: 256,
      });
    }
  }

  public create(): void {
    this.elapsed = 0;
    this.sluiceVisuals = {};
    this.barayVisuals = {};
    this.paddyVisuals = {};
    this.regattaBoats = [];
    this.unsubSimListeners = [];

    // Full-viewport terrain backdrop
    this.bgImage = this.add.image(0, 0, 'angkor_terrain').setOrigin(0.5, 0.5).setDepth(0);

    // Logical 1200x720 Angkor hydraulic world container
    this.worldContainer = this.add.container(0, 0).setDepth(5);

    this.defineCanalSegments();

    // Graphics layers inside worldContainer
    this.canalGfx = this.add.graphics();
    this.barayGfx = this.add.graphics();
    this.fxGfx = this.add.graphics();
    this.tutorialRingGfx = this.add.graphics();
    this.weatherGfx = this.add.graphics().setDepth(30);

    this.worldContainer.add([this.canalGfx, this.barayGfx]);

    // Central Angkor Sanctuary Landmark
    const temple = this.add.image(560, 290, 'temple_landmark');
    temple.setDisplaySize(134, 134);
    this.worldContainer.add(temple);

    // Inflow & Spillway Map Labels
    const inflowLabel = this.add
      .text(560, 36, 'KULEN MOUNTAIN INFLOW', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#e8fff9',
        backgroundColor: '#1b3d38cc',
        padding: { x: 10, y: 4 },
      })
      .setOrigin(0.5, 0.5);
    const spillwayLabel = this.add
      .text(1095, 650, 'SPILLWAY\nOUTFALL', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '12px',
        color: '#f7e6c4',
        align: 'center',
        backgroundColor: '#2d2217cc',
        padding: { x: 6, y: 4 },
      })
      .setOrigin(0.5, 0.5);
    this.worldContainer.add([inflowLabel, spillwayLabel]);

    // Create Baray text overlays
    this.createBarayVisual('west', 290, 315, 330, 206, 'WEST BARAY');
    this.createBarayVisual('east', 830, 315, 330, 206, 'EAST BARAY');

    // Create Rice Paddy Zones (bottom row)
    this.createPaddyVisual('west', 290, 595, 'WEST TERRACES');
    this.createPaddyVisual('center', 560, 595, 'ROYAL PADDIES');
    this.createPaddyVisual('east', 830, 595, 'EAST TERRACES');

    // Create 6 interactive Sluice Gates
    this.createSluiceVisual('S1', 425, 122, false);
    this.createSluiceVisual('S2', 695, 122, false);
    this.createSluiceVisual('S3', 1095, 295, true);
    this.createSluiceVisual('S4', 290, 468, true);
    this.createSluiceVisual('S5', 560, 468, true);
    this.createSluiceVisual('S6', 830, 468, true);

    // Water Festival Regatta Boats (hidden until festivalActive)
    this.createRegattaBoats();

    // Top FX + Tutorial Ring layers
    this.worldContainer.add([this.fxGfx, this.tutorialRingGfx]);

    // Seed animated water flow particles
    this.flowParticles = [];
    for (let i = 0; i < this.canalSegments.length; i++) {
      const count = 6;
      for (let j = 0; j < count; j++) {
        this.flowParticles.push({
          pathIndex: i,
          t: j / count,
          speed: 0.35 + (j % 3) * 0.06,
          offset: ((j % 3) - 1) * 7,
        });
      }
    }

    // Seed monsoon raindrops
    this.rainDrops = [];
    for (let i = 0; i < 65; i++) {
      this.rainDrops.push({
        x: Math.random() * 1400,
        y: Math.random() * 900,
        len: 14 + Math.random() * 14,
        speed: 480 + Math.random() * 240,
      });
    }

    // Listen for breach & harvest FX
    const onBreach = () => {
      this.cameras.main.shake(320, 0.008);
      this.audio.playBreach();
    };
    const onHarvest = () => {
      this.audio.playHarvest();
    };
    const onFestival = () => {
      this.audio.playFestival();
    };
    const onWarnSplash = (intensity: number) => {
      this.audio.playWarningSplash(intensity);
    };
    const onSluice = (_id: SluiceId, open: boolean) => {
      this.audio.playSluice(open);
    };

    this.sim.on('leveeBreach', onBreach);
    this.sim.on('harvestCompleted', onHarvest);
    this.sim.on('festivalStarted', onFestival);
    this.sim.on('warningSplash', onWarnSplash);
    this.sim.on('sluiceToggled', onSluice);

    this.unsubSimListeners.push(
      () => this.sim.off('leveeBreach', onBreach),
      () => this.sim.off('harvestCompleted', onHarvest),
      () => this.sim.off('festivalStarted', onFestival),
      () => this.sim.off('warningSplash', onWarnSplash),
      () => this.sim.off('sluiceToggled', onSluice),
    );

    // Responsive layout
    this.applyResponsiveLayout(this.scale.width, this.scale.height);
    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.applyResponsiveLayout(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    this.events.once('shutdown', () => {
      if (this.onResizeBound) {
        this.scale.off('resize', this.onResizeBound);
      }
      for (const unsub of this.unsubSimListeners) {
        unsub();
      }
      this.unsubSimListeners = [];
    });
  }

  private defineCanalSegments(): void {
    this.canalSegments = [
      // 0: Northern river inflow trunk
      { x1: 560, y1: 18, x2: 560, y2: 122, width: 38, getFlow: (s) => s.inflowRate },
      // 1: West distribution canal (Junction -> West Baray corner)
      { x1: 560, y1: 122, x2: 290, y2: 122, width: 32, getFlow: (s) => s.sluices.S1.flowRate },
      // 2: West intake drop into West Baray
      { x1: 290, y1: 122, x2: 290, y2: 215, width: 32, getFlow: (s) => s.sluices.S1.flowRate },
      // 3: East distribution canal (Junction -> East Baray corner)
      { x1: 560, y1: 122, x2: 830, y2: 122, width: 32, getFlow: (s) => s.sluices.S2.flowRate + s.sluices.S3.flowRate * 0.5 },
      // 4: East intake drop into East Baray
      { x1: 830, y1: 122, x2: 830, y2: 215, width: 32, getFlow: (s) => s.sluices.S2.flowRate },
      // 5: Emergency Spillway horizontal feed
      { x1: 830, y1: 122, x2: 1095, y2: 122, width: 30, getFlow: (s) => s.sluices.S3.flowRate },
      // 6: Emergency Spillway vertical chute (through S3 to outfall)
      { x1: 1095, y1: 122, x2: 1095, y2: 695, width: 32, getFlow: (s) => s.sluices.S3.flowRate },
      // 7: West Baray -> West Rice Paddies (through S4)
      { x1: 290, y1: 416, x2: 290, y2: 545, width: 30, getFlow: (s) => s.sluices.S4.flowRate },
      // 8: West Baray -> Center Cross-Canal
      { x1: 454, y1: 392, x2: 560, y2: 392, width: 26, getFlow: (s) => s.sluices.S5.flowRate * 0.7 },
      // 9: East Baray -> Center Cross-Canal
      { x1: 666, y1: 392, x2: 560, y2: 392, width: 26, getFlow: (s) => s.sluices.S5.flowRate * 0.7 },
      // 10: Center Cross-Canal -> Central Royal Paddies (through S5)
      { x1: 560, y1: 392, x2: 560, y2: 545, width: 30, getFlow: (s) => s.sluices.S5.flowRate },
      // 11: East Baray -> East Rice Paddies (through S6)
      { x1: 830, y1: 416, x2: 830, y2: 545, width: 30, getFlow: (s) => s.sluices.S6.flowRate },
    ];
  }

  private createBarayVisual(id: BarayId, cx: number, cy: number, w: number, h: number, label: string): void {
    const titleText = this.add
      .text(cx, cy - h / 2 + 22, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#fff4d4',
        stroke: '#1d160e',
        strokeThickness: 4,
      })
      .setOrigin(0.5, 0.5);

    const gaugeText = this.add
      .text(cx, cy + h / 2 - 26, '40% • 1.8m', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '16px',
        color: '#ffffff',
        backgroundColor: '#1b2b27cc',
        padding: { x: 10, y: 4 },
      })
      .setOrigin(0.5, 0.5);

    const warnText = this.add
      .text(cx, cy, 'LEVEE OVERFLOW!', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '17px',
        fontStyle: 'bold',
        color: '#fff3d1',
        backgroundColor: '#b8321ae6',
        padding: { x: 10, y: 5 },
      })
      .setOrigin(0.5, 0.5)
      .setVisible(false);

    this.worldContainer.add([titleText, gaugeText, warnText]);
    this.barayVisuals[id] = { id, cx, cy, w, h, titleText, gaugeText, warnText };
  }

  private createPaddyVisual(id: PaddyId, cx: number, cy: number, label: string): void {
    const pLeft = this.add.sprite(cx - 56, cy, 'rice_paddy', 1).setDisplaySize(108, 108);
    const pRight = this.add.sprite(cx + 56, cy, 'rice_paddy', 1).setDisplaySize(108, 108);

    const titleText = this.add
      .text(cx, cy - 64, label, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '14px',
        fontStyle: 'bold',
        color: '#fff4d4',
        backgroundColor: '#251d13d9',
        padding: { x: 8, y: 2 },
      })
      .setOrigin(0.5, 0.5);

    const statText = this.add
      .text(cx, cy + 68, 'Moisture 50% • Crop 10%', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '13px',
        color: '#e6f7ea',
        backgroundColor: '#1d2b1fd9',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5, 0.5);

    this.worldContainer.add([pLeft, pRight, titleText, statText]);
    this.paddyVisuals[id] = { id, cx, cy, plots: [pLeft, pRight], titleText, statText };
  }

  private createSluiceVisual(id: SluiceId, x: number, y: number, vertical: boolean): void {
    const sprite = this.add.sprite(x, y, 'sluice_gate', 0);
    sprite.setDisplaySize(78, 78);
    if (!vertical) {
      sprite.setRotation(Math.PI / 2);
    }

    const badgeBg = this.add.graphics();
    const badgeY = vertical ? y : y - 48;
    const badgeX = vertical ? x + 56 : x;

    const badgeText = this.add
      .text(badgeX, badgeY - 7, id, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color: '#fff7e0',
      })
      .setOrigin(0.5, 0.5);

    const statusText = this.add
      .text(badgeX, badgeY + 9, 'SHUT', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '11px',
        color: '#ffd99e',
      })
      .setOrigin(0.5, 0.5);

    // Generous clickable/tappable hit zone (covers gate + badge)
    const hitZone = this.add.zone(x, y, 108, 98).setInteractive({ useHandCursor: true });
    hitZone.on('pointerdown', () => {
      this.audio.unlockAndStartBgm();
      this.sim.toggleSluice(id);
      this.tweens.add({
        targets: sprite,
        scaleX: sprite.scaleX * 1.12,
        scaleY: sprite.scaleY * 1.12,
        duration: 85,
        yoyo: true,
        ease: 'Quad.easeOut',
      });
    });

    this.worldContainer.add([sprite, badgeBg, badgeText, statusText, hitZone]);
    this.sluiceVisuals[id] = { id, x, y, vertical, sprite, badgeBg, badgeText, statusText, hitZone };
  }

  private createRegattaBoats(): void {
    const configs: Array<{ barayId: BarayId; y: number; minX: number; maxX: number; dir: 1 | -1; speed: number }> = [
      { barayId: 'west', y: 285, minX: 185, maxX: 395, dir: 1, speed: 62 },
      { barayId: 'west', y: 342, minX: 185, maxX: 395, dir: -1, speed: 54 },
      { barayId: 'east', y: 285, minX: 725, maxX: 935, dir: 1, speed: 58 },
      { barayId: 'east', y: 342, minX: 725, maxX: 935, dir: -1, speed: 65 },
    ];
    for (const c of configs) {
      const startX = c.dir === 1 ? c.minX + 20 : c.maxX - 20;
      const sprite = this.add.sprite(startX, c.y, 'regatta_boat').setDisplaySize(108, 28).setVisible(false);
      sprite.setFlipX(c.dir === -1);
      this.worldContainer.add(sprite);
      this.regattaBoats.push({
        sprite,
        barayId: c.barayId,
        y: c.y,
        minX: c.minX,
        maxX: c.maxX,
        dir: c.dir,
        speed: c.speed,
      });
    }
  }

  private applyResponsiveLayout(viewW: number, viewH: number): void {
    if (!this.bgImage || !this.worldContainer) return;

    // Cover viewport with background image
    const bgScale = Math.max(viewW / 2048, viewH / 1024);
    this.bgImage.setPosition(viewW / 2, viewH / 2).setScale(bgScale);

    // Reserve safe top inset for HUD bar and modest bottom padding
    const isPortrait = viewH > viewW;
    const topSafe = isPortrait ? 132 : viewW < 920 ? 96 : 74;
    const bottomSafe = isPortrait ? 90 : 18;
    const sideSafe = 12;

    const availW = Math.max(200, viewW - sideSafe * 2);
    const availH = Math.max(200, viewH - topSafe - bottomSafe);

    const scale = Math.min(availW / WORLD_W, availH / WORLD_H);
    const worldPxW = WORLD_W * scale;
    const worldPxH = WORLD_H * scale;

    this.worldContainer.setScale(scale);
    this.worldContainer.setPosition(
      (viewW - worldPxW) / 2,
      topSafe + (availH - worldPxH) / 2,
    );
  }

  public update(_time: number, deltaMs: number): void {
    const dt = Math.min(deltaMs / 1000, 0.1);
    this.elapsed += dt;

    this.sim.step(dt);
    const snap = this.sim.getSnapshot();

    this.drawCanalsAndParticles(snap, dt);
    this.drawBarays(snap);
    this.updatePaddies(snap);
    this.updateSluices(snap);
    this.updateRegattaBoats(snap, dt);
    this.drawTutorialHighlight(snap);
    this.drawWeather(snap, dt);
  }

  private drawCanalsAndParticles(snap: SimulationSnapshot, dt: number): void {
    this.canalGfx.clear();
    this.fxGfx.clear();

    // Draw carved sandstone canal embankments first
    for (const seg of this.canalSegments) {
      this.canalGfx.lineStyle(seg.width + 14, 0x5c4731, 0.95);
      this.canalGfx.lineBetween(seg.x1, seg.y1, seg.x2, seg.y2);

      this.canalGfx.lineStyle(seg.width + 6, 0x9e8156, 0.95);
      this.canalGfx.lineBetween(seg.x1, seg.y1, seg.x2, seg.y2);

      // Canal bed / water fill
      const flow = seg.getFlow(snap);
      const hasFlow = flow > 0.5;
      const waterColor = hasFlow ? 0x1b8b7f : 0x2a453f;
      const waterAlpha = hasFlow ? Math.min(1, 0.72 + flow / 70) : 0.78;
      this.canalGfx.lineStyle(seg.width - 2, waterColor, waterAlpha);
      this.canalGfx.lineBetween(seg.x1, seg.y1, seg.x2, seg.y2);

      if (hasFlow) {
        this.canalGfx.lineStyle(Math.max(6, seg.width - 14), 0x3ad1bd, 0.45);
        this.canalGfx.lineBetween(seg.x1, seg.y1, seg.x2, seg.y2);
      }
    }

    // Junction basins
    const junctions = [
      { x: 560, y: 122, r: 24 },
      { x: 290, y: 122, r: 20 },
      { x: 830, y: 122, r: 20 },
      { x: 1095, y: 122, r: 20 },
      { x: 560, y: 392, r: 19 },
    ];
    for (const j of junctions) {
      this.canalGfx.fillStyle(0x8e724a, 1);
      this.canalGfx.fillCircle(j.x, j.y, j.r + 5);
      this.canalGfx.fillStyle(0x1f998a, 1);
      this.canalGfx.fillCircle(j.x, j.y, j.r);
    }

    // Animate water flow particles along active canals
    for (const p of this.flowParticles) {
      const seg = this.canalSegments[p.pathIndex];
      const flow = seg.getFlow(snap);
      if (flow <= 0.5) continue;

      const speedScale = Math.min(2.6, 0.5 + flow / 22);
      p.t = (p.t + dt * p.speed * speedScale) % 1;

      const dx = seg.x2 - seg.x1;
      const dy = seg.y2 - seg.y1;
      const len = Math.hypot(dx, dy) || 1;
      const nx = -dy / len;
      const ny = dx / len;

      const px = seg.x1 + dx * p.t + nx * p.offset;
      const py = seg.y1 + dy * p.t + ny * p.offset;

      this.fxGfx.fillStyle(0xc8fff6, 0.82);
      this.fxGfx.fillCircle(px, py, 3.2);
    }
  }

  private drawBarays(snap: SimulationSnapshot): void {
    this.barayGfx.clear();

    for (const id of ['west', 'east'] as BarayId[]) {
      const vis = this.barayVisuals[id];
      const b = snap.barays[id];
      if (!vis) continue;

      const left = vis.cx - vis.w / 2;
      const top = vis.cy - vis.h / 2;

      // Outer sandstone embankment (levee)
      const leveeColor = b.overflowing
        ? 0xd6482b
        : b.warning
          ? 0xd99b38
          : 0x9b7e53;
      this.barayGfx.fillStyle(0x4a3926, 0.96);
      this.barayGfx.fillRoundedRect(left - 12, top - 12, vis.w + 24, vis.h + 24, 14);
      this.barayGfx.fillStyle(leveeColor, 0.96);
      this.barayGfx.fillRoundedRect(left - 6, top - 6, vis.w + 12, vis.h + 12, 10);

      // Recessed stone basin bed
      this.barayGfx.fillStyle(0x283530, 1);
      this.barayGfx.fillRoundedRect(left + 4, top + 4, vis.w - 8, vis.h - 8, 6);

      // Dynamic turquoise water fill (fills bottom-to-top inside basin)
      const innerW = vis.w - 14;
      const innerH = vis.h - 14;
      const fillRatio = Math.max(0.04, Math.min(1, b.percent / 100));
      const waterH = innerH * fillRatio;
      const waterTop = top + 7 + (innerH - waterH);

      const deepColor = b.warning ? 0x167880 : 0x177c72;
      const shimmerColor = b.warning ? 0x4de6ee : 0x35c9b6;
      this.barayGfx.fillStyle(deepColor, 0.95);
      this.barayGfx.fillRoundedRect(left + 7, waterTop, innerW, waterH, 5);

      // Subtle animated water ripples
      this.barayGfx.lineStyle(2, shimmerColor, 0.45);
      const rippleRows = Math.max(1, Math.floor(waterH / 34));
      for (let r = 0; r < rippleRows; r++) {
        const ry = waterTop + 14 + r * 32;
        if (ry > top + vis.h - 14) break;
        const waveShift = Math.sin(this.elapsed * 2.2 + r * 1.4 + (id === 'west' ? 0 : 2)) * 16;
        this.barayGfx.lineBetween(left + 32 + waveShift, ry, left + 108 + waveShift, ry);
        this.barayGfx.lineBetween(left + 170 - waveShift, ry + 8, left + 260 - waveShift, ry + 8);
      }

      // Vertical water-level gauge bar on outer inner edge
      const gaugeX = id === 'west' ? left + 14 : left + vis.w - 22;
      const gaugeTop = top + 38;
      const gaugeH = vis.h - 76;
      this.barayGfx.fillStyle(0x16120d, 0.78);
      this.barayGfx.fillRoundedRect(gaugeX, gaugeTop, 8, gaugeH, 4);
      const barH = gaugeH * (b.percent / 100);
      const barCol = b.percent >= 85 ? 0xff6d4d : b.percent <= 20 ? 0xf2b544 : 0x45e8cf;
      this.barayGfx.fillStyle(barCol, 1);
      this.barayGfx.fillRoundedRect(gaugeX + 1, gaugeTop + (gaugeH - barH), 6, barH, 3);

      // Levee overtopping splash ripples when > 85%
      if (b.warning) {
        const pulse = (Math.sin(this.elapsed * 8) + 1) * 0.5;
        this.fxGfx.lineStyle(3, 0xd8ffff, 0.5 + pulse * 0.45);
        this.fxGfx.strokeRoundedRect(
          left - 10 - pulse * 6,
          top - 10 - pulse * 6,
          vis.w + 20 + pulse * 12,
          vis.h + 20 + pulse * 12,
          14,
        );
        // Splashing droplets over stone edges
        for (let k = 0; k < 6; k++) {
          const ang = this.elapsed * 2.5 + k * 1.05;
          const sx = vis.cx + Math.cos(ang) * (vis.w * 0.48);
          const sy = vis.cy + Math.sin(ang * 1.3) * (vis.h * 0.49);
          this.fxGfx.fillStyle(0xe2ffff, 0.85);
          this.fxGfx.fillCircle(sx, sy, 3.5 + pulse * 2);
        }
      }

      // Update text readouts
      vis.gaugeText.setText(`${b.percent}% • ${b.depthMeters.toFixed(1)}m`);
      if (b.overflowing) {
        vis.warnText.setVisible(true);
        vis.warnText.setText(`BREACH RISK ${Math.round(b.breachStress)}%`);
      } else if (b.warning) {
        vis.warnText.setVisible(true);
        vis.warnText.setText('HIGH WATER — OPEN S3');
      } else {
        vis.warnText.setVisible(false);
      }
    }
  }

  private updatePaddies(snap: SimulationSnapshot): void {
    for (const pid of ['west', 'center', 'east'] as PaddyId[]) {
      const vis = this.paddyVisuals[pid];
      const p = snap.paddies[pid];
      if (!vis) continue;

      // Frame 0: Dry parched, Frame 1: Lush emerald irrigated, Frame 2: Ripe golden harvest-ready
      let frame = 1;
      if (p.moisture < 22) {
        frame = 0;
      } else if (p.growth >= 72) {
        frame = 2;
      }
      for (const plot of vis.plots) {
        if (plot.frame.name !== String(frame)) {
          plot.setFrame(frame);
        }
      }

      const statusTag =
        p.status === 'parched'
          ? 'PARCHED!'
          : p.status === 'ripe'
            ? 'RIPE'
            : p.status === 'flooded'
              ? 'FLOODED'
              : 'LUSH';
      vis.statText.setText(`Water ${Math.round(p.moisture)}% • Crop ${Math.round(p.growth)}% (${statusTag})`);
      vis.statText.setBackgroundColor(
        p.status === 'parched' ? '#8c2d19e0' : p.status === 'ripe' ? '#8a6516e0' : '#1b3d28d9',
      );
    }
  }

  private updateSluices(snap: SimulationSnapshot): void {
    for (const id of ['S1', 'S2', 'S3', 'S4', 'S5', 'S6'] as SluiceId[]) {
      const vis = this.sluiceVisuals[id];
      const st = snap.sluices[id];
      if (!vis) continue;

      vis.sprite.setFrame(st.open ? 1 : 0);

      const badgeY = vis.vertical ? vis.y : vis.y - 48;
      const badgeX = vis.vertical ? vis.x + 56 : vis.x;

      vis.badgeBg.clear();
      const fillCol = st.open ? 0x1a7564 : 0x453523;
      const borderCol = st.open ? 0x6ef2d8 : 0xc9a66b;
      vis.badgeBg.fillStyle(fillCol, 0.94);
      vis.badgeBg.fillRoundedRect(badgeX - 28, badgeY - 20, 56, 40, 8);
      vis.badgeBg.lineStyle(2, borderCol, 1);
      vis.badgeBg.strokeRoundedRect(badgeX - 28, badgeY - 20, 56, 40, 8);

      vis.statusText.setText(st.open ? 'OPEN' : 'SHUT');
      vis.statusText.setColor(st.open ? '#9affeb' : '#f2cda0');
    }
  }

  private updateRegattaBoats(snap: SimulationSnapshot, dt: number): void {
    const show = snap.festivalActive;
    for (const boat of this.regattaBoats) {
      boat.sprite.setVisible(show);
      if (!show) continue;

      boat.sprite.x += boat.dir * boat.speed * dt;
      boat.sprite.y = boat.y + Math.sin(this.elapsed * 3.5 + boat.minX) * 3;

      if (boat.sprite.x >= boat.maxX) {
        boat.dir = -1;
        boat.sprite.setFlipX(true);
      } else if (boat.sprite.x <= boat.minX) {
        boat.dir = 1;
        boat.sprite.setFlipX(false);
      }

      // Golden festive wake ripple behind boat
      const wakeX = boat.sprite.x - boat.dir * 46;
      this.fxGfx.lineStyle(2, 0xffe99e, 0.75);
      this.fxGfx.lineBetween(wakeX, boat.sprite.y - 4, wakeX - boat.dir * 18, boat.sprite.y - 9);
      this.fxGfx.lineBetween(wakeX, boat.sprite.y + 4, wakeX - boat.dir * 18, boat.sprite.y + 9);
    }
  }

  private drawTutorialHighlight(snap: SimulationSnapshot): void {
    this.tutorialRingGfx.clear();
    if (snap.screen !== 'playing' || !snap.tutorialActive) return;

    const stepDef = TUTORIAL_STEPS[snap.tutorialStep];
    if (!stepDef?.highlightSluice) return;

    const vis = this.sluiceVisuals[stepDef.highlightSluice];
    if (!vis) return;

    const pulse = (Math.sin(this.elapsed * 6) + 1) * 0.5;
    const radius = 48 + pulse * 10;
    this.tutorialRingGfx.lineStyle(4, 0xffd966, 0.65 + pulse * 0.35);
    this.tutorialRingGfx.strokeCircle(vis.x, vis.y, radius);
    this.tutorialRingGfx.lineStyle(2, 0xffffff, 0.8);
    this.tutorialRingGfx.strokeCircle(vis.x, vis.y, radius - 6);
  }

  private drawWeather(snap: SimulationSnapshot, dt: number): void {
    this.weatherGfx.clear();
    const rain = snap.season.rainIntensity;
    if (rain <= 0.05) return;

    const w = this.scale.width;
    const h = this.scale.height;
    const activeCount = Math.floor(this.rainDrops.length * rain);
    this.weatherGfx.lineStyle(1.5, 0xc9f3ff, 0.25 + rain * 0.35);

    for (let i = 0; i < activeCount; i++) {
      const d = this.rainDrops[i];
      d.x -= d.speed * 0.22 * dt;
      d.y += d.speed * dt;
      if (d.y > h + 20) {
        d.y = -20;
        d.x = Math.random() * (w + 180);
      }
      if (d.x < -40) {
        d.x = w + 40;
      }
      this.weatherGfx.lineBetween(d.x, d.y, d.x - d.len * 0.22, d.y + d.len);
    }
  }
}

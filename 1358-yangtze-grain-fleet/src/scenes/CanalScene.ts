import Phaser from 'phaser';
import { CanalSimulation } from '../simulation';
import { GameAudio } from '../audio';
import {
  DREDGE_COST,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  getSeasonConfig,
  samplePolyline,
} from '../data/mapData';
import { EdgeId, LockId, NodeId } from '../types';

interface CityVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  halo: Phaser.GameObjects.Arc;
  barBg: Phaser.GameObjects.Rectangle;
  barFill: Phaser.GameObjects.Rectangle;
  pctText: Phaser.GameObjects.Text;
  nameText: Phaser.GameObjects.Text;
}

interface PaddyVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  halo: Phaser.GameObjects.Arc;
  cdBar: Phaser.GameObjects.Rectangle;
  nameText: Phaser.GameObjects.Text;
}

interface LockVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  timerBarBg: Phaser.GameObjects.Rectangle;
  timerBarFill: Phaser.GameObjects.Rectangle;
  pulseRing: Phaser.GameObjects.Arc;
}

interface SiltVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  badgeBg: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
}

interface BargeVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  wake: Phaser.GameObjects.Ellipse;
  warnDot: Phaser.GameObjects.Arc;
}

interface SplashBlot {
  x: number;
  y: number;
  maxR: number;
  color: number;
  delay: number;
}

export class CanalScene extends Phaser.Scene {
  private sim!: CanalSimulation;
  private audio!: GameAudio;

  private bgImage!: Phaser.GameObjects.Image;
  private seasonTintRect!: Phaser.GameObjects.Rectangle;
  private canalGraphics!: Phaser.GameObjects.Graphics;
  private routePreviewGraphics!: Phaser.GameObjects.Graphics;
  private splashGraphics!: Phaser.GameObjects.Graphics;
  private splashTitleText!: Phaser.GameObjects.Text;
  private splashSubText!: Phaser.GameObjects.Text;

  private cityVisuals = new Map<NodeId, CityVisual>();
  private paddyVisuals = new Map<NodeId, PaddyVisual>();
  private lockVisuals = new Map<LockId, LockVisual>();
  private siltVisuals = new Map<EdgeId, SiltVisual>();
  private bargeVisuals = new Map<number, BargeVisual>();

  private hoveredCity: NodeId | null = null;
  private flowPhase = 0;
  private tutorialPulse = 0;

  // Ink-wash watercolor splash transition state
  private splashTimer = 0;
  private splashDuration = 1.35;
  private splashActive = false;
  private splashBlots: SplashBlot[] = [];

  private resizeHandler?: () => void;
  private simListeners: Array<() => void> = [];

  constructor() {
    super({ key: 'CanalScene' });
  }

  public attach(sim: CanalSimulation, audio: GameAudio): void {
    this.sim = sim;
    this.audio = audio;
  }

  preload(): void {
    this.load.image('canal_map', 'assets/backgrounds/canal_map.png');
    this.load.image('city_fortress', 'assets/sprites/city_fortress.png');
    this.load.image('rice_paddy', 'assets/sprites/rice_paddy.png');
    this.load.image('barge_light', 'assets/sprites/barge_light.png');
    this.load.image('barge_heavy', 'assets/sprites/barge_heavy.png');
    this.load.image('lock_gate', 'assets/sprites/lock_gate.png');
    this.load.image('silt_blockage', 'assets/sprites/silt_blockage.png');
  }

  create(): void {
    this.cityVisuals.clear();
    this.paddyVisuals.clear();
    this.lockVisuals.clear();
    this.siltVisuals.clear();
    this.bargeVisuals.clear();
    this.hoveredCity = null;
    this.splashActive = false;
    this.splashTimer = 0;
    this.splashBlots = [];

    // 1. Background ink-wash landscape
    this.bgImage = this.add
      .image(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, 'canal_map')
      .setDisplaySize(WORLD_WIDTH + 120, WORLD_HEIGHT + 120)
      .setDepth(0);

    // Subtle seasonal watercolor atmospheric tint
    this.seasonTintRect = this.add
      .rectangle(WORLD_WIDTH / 2, WORLD_HEIGHT / 2, WORLD_WIDTH + 400, WORLD_HEIGHT + 400, 0x6ea07c, 0.04)
      .setDepth(1);

    // 2. Canal channels + animated currents
    this.canalGraphics = this.add.graphics().setDepth(2);
    this.routePreviewGraphics = this.add.graphics().setDepth(3);

    // 3. Build interactive landmarks, lock gates, and silt obstacles
    this.buildJunctionMarkers();
    this.buildPaddies();
    this.buildCities();
    this.buildLocks();
    this.buildSiltObstacles();

    // 4. Ink-wash watercolor splash transition layer (screen-space via camera scrollFactor 0)
    this.splashGraphics = this.add.graphics().setDepth(100).setScrollFactor(0);
    this.splashTitleText = this.add
      .text(0, 0, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '42px',
        fontStyle: 'bold',
        color: '#FCF7EC',
        stroke: '#222624',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setScrollFactor(0)
      .setVisible(false);

    this.splashSubText = this.add
      .text(0, 0, '', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '20px',
        color: '#F4DF9E',
        stroke: '#222624',
        strokeThickness: 3,
      })
      .setOrigin(0.5)
      .setDepth(101)
      .setScrollFactor(0)
      .setVisible(false);

    // Bind simulation events
    this.bindSimulationEvents();

    // Responsive camera layout
    this.updateCameraLayout();
    this.resizeHandler = () => this.updateCameraLayout();
    this.scale.on('resize', this.resizeHandler);

    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
      for (const unsub of this.simListeners) unsub();
      this.simListeners = [];
    });
  }

  private bindSimulationEvents(): void {
    const onDelivered = (payload: {
      city: { x: number; y: number };
      grainAdded: number;
      silverEarned: number;
      onTimeBonus: boolean;
    }) => {
      this.audio.playSfx('deliver', { volume: 0.78 });
      const bonusStr = payload.onTimeBonus ? ' (On-Time!)' : '';
      this.spawnFloatingText(
        payload.city.x,
        payload.city.y - 54,
        `+${payload.grainAdded}% Grain · +${payload.silverEarned} Ag${bonusStr}`,
        '#2E7D6B'
      );
      this.spawnDeliveryBurst(payload.city.x, payload.city.y);
    };

    const onDispatched = () => {
      this.audio.playSfx('dispatch', { volume: 0.65 });
    };

    const onLockCycled = () => {
      this.audio.playSfx('lock', { volume: 0.68 });
    };

    const onFloodDamage = (barge: { x: number; y: number }) => {
      this.audio.playSfx('alert', { volume: 0.65 });
      this.spawnFloatingText(barge.x, barge.y - 26, 'Flood Damage! Use Timed Lock', '#C0392B');
    };

    const onCanalBlocked = (edge: { waypoints: Array<{ x: number; y: number }>; name: string }) => {
      this.audio.playSfx('alert', { volume: 0.72 });
      const mid = samplePolyline(edge.waypoints, 0.5);
      this.spawnFloatingText(mid.x, mid.y - 28, 'Canal Silted!', '#C0392B');
    };

    const onDredgeStarted = () => {
      this.audio.playSfx('dredge', { volume: 0.75 });
    };

    const onDredgeCompleted = (edge: { waypoints: Array<{ x: number; y: number }> }) => {
      const mid = samplePolyline(edge.waypoints, 0.5);
      this.spawnDeliveryBurst(mid.x, mid.y);
      this.spawnFloatingText(mid.x, mid.y - 28, 'Canal Cleared!', '#2E7D6B');
    };

    const onSeasonChanged = (seasonId: string) => {
      const cfg = getSeasonConfig(seasonId as any);
      this.seasonTintRect.setFillStyle(cfg.tintHex, cfg.tintAlpha);
      if (this.sim.screen === 'playing') {
        this.audio.playSfx('season', { volume: 0.72 });
        this.triggerInkSplash(cfg.name, cfg.subtitle, cfg.waterColor);
      }
    };

    this.sim.on('bargeDelivered', onDelivered);
    this.sim.on('bargeDispatched', onDispatched);
    this.sim.on('lockCycled', onLockCycled);
    this.sim.on('bargeFloodDamaged', onFloodDamage);
    this.sim.on('canalBlocked', onCanalBlocked);
    this.sim.on('dredgeStarted', onDredgeStarted);
    this.sim.on('dredgeCompleted', onDredgeCompleted);
    this.sim.on('seasonChanged', onSeasonChanged);

    this.simListeners.push(
      () => this.sim.off('bargeDelivered', onDelivered),
      () => this.sim.off('bargeDispatched', onDispatched),
      () => this.sim.off('lockCycled', onLockCycled),
      () => this.sim.off('bargeFloodDamaged', onFloodDamage),
      () => this.sim.off('canalBlocked', onCanalBlocked),
      () => this.sim.off('dredgeStarted', onDredgeStarted),
      () => this.sim.off('dredgeCompleted', onDredgeCompleted),
      () => this.sim.off('seasonChanged', onSeasonChanged)
    );
  }

  private buildJunctionMarkers(): void {
    const junctions: NodeId[] = ['zhenjiang', 'yangzhou', 'huaiyin'];
    for (const jId of junctions) {
      const node = this.sim.nodes[jId];
      this.add.circle(node.x, node.y, 13, 0xf4efe6, 0.92).setStrokeStyle(2.5, 0x2c302e).setDepth(5);
      this.add.circle(node.x, node.y, 5, 0xd4af37, 1).setDepth(6);
      this.add
        .text(node.x, node.y + 22, node.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#2C302E',
          backgroundColor: 'rgba(244,239,230,0.82)',
          padding: { x: 5, y: 1 },
        })
        .setOrigin(0.5)
        .setDepth(6);
    }
  }

  private buildPaddies(): void {
    const paddies: NodeId[] = ['suzhou', 'hangzhou'];
    for (const pId of paddies) {
      const node = this.sim.nodes[pId];
      const container = this.add.container(node.x, node.y).setDepth(10);

      const halo = this.add
        .circle(0, 6, 56, 0xd4af37, 0.14)
        .setStrokeStyle(2.5, 0x2e7d6b, 0.75);

      const sprite = this.add.image(0, 0, 'rice_paddy').setScale(0.46);

      const nameText = this.add
        .text(0, 48, node.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#1E2421',
          backgroundColor: 'rgba(248,243,232,0.92)',
          padding: { x: 8, y: 2 },
        })
        .setOrigin(0.5);

      const cdBar = this.add.rectangle(0, 65, 72, 5, 0x2e7d6b, 0.9).setOrigin(0.5);

      container.add([halo, sprite, nameText, cdBar]);
      container.setInteractive(
        new Phaser.Geom.Circle(0, 0, 58),
        Phaser.Geom.Circle.Contains
      );
      if (container.input) container.input.cursor = 'pointer';

      container.on('pointerdown', () => {
        if (this.sim.screen !== 'playing' || this.sim.activeConcept) return;
        this.audio.unlockAndStart();
        this.audio.playSfx('ui', { volume: 0.55 });
        const next = this.sim.selectedPaddy === pId ? null : pId;
        this.sim.setSelectedPaddy(next);
      });

      this.paddyVisuals.set(pId, { container, sprite, halo, cdBar, nameText });
    }
  }

  private buildCities(): void {
    const cities: NodeId[] = ['jiankang', 'chuzhou', 'runzhou'];
    for (const cId of cities) {
      const node = this.sim.nodes[cId];
      const container = this.add.container(node.x, node.y).setDepth(12);

      const halo = this.add
        .circle(0, 4, 62, 0xc0392b, 0.12)
        .setStrokeStyle(3, 0xd4af37, 0.85);

      const sprite = this.add.image(0, -4, 'city_fortress').setScale(0.48);

      const nameText = this.add
        .text(0, -68, node.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#1E2220',
          backgroundColor: 'rgba(248,243,232,0.94)',
          padding: { x: 8, y: 2 },
        })
        .setOrigin(0.5);

      // Granary bar below fortress
      const barW = 104;
      const barBg = this.add
        .rectangle(0, 52, barW, 14, 0x222624, 0.9)
        .setStrokeStyle(1.5, 0xd4af37);
      const barFill = this.add
        .rectangle(-barW / 2 + 2, 52, barW - 4, 10, 0x2e7d6b)
        .setOrigin(0, 0.5);
      const pctText = this.add
        .text(0, 52, '78%', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#FFF9EC',
        })
        .setOrigin(0.5);

      container.add([halo, sprite, nameText, barBg, barFill, pctText]);
      container.setInteractive(
        new Phaser.Geom.Circle(0, 0, 68),
        Phaser.Geom.Circle.Contains
      );
      if (container.input) container.input.cursor = 'pointer';

      container.on('pointerover', () => {
        this.hoveredCity = cId;
      });
      container.on('pointerout', () => {
        if (this.hoveredCity === cId) this.hoveredCity = null;
      });
      container.on('pointerdown', () => {
        if (this.sim.screen !== 'playing' || this.sim.activeConcept) return;
        this.audio.unlockAndStart();
        const ok = this.sim.dispatchToCity(cId);
        if (ok) {
          this.tweens.add({
            targets: sprite,
            scaleX: 0.54,
            scaleY: 0.54,
            duration: 95,
            yoyo: true,
          });
        }
      });

      this.cityVisuals.set(cId, {
        container,
        sprite,
        halo,
        barBg,
        barFill,
        pctText,
        nameText,
      });
    }
  }

  private buildLocks(): void {
    for (const lock of Object.values(this.sim.locks)) {
      const container = this.add.container(lock.x, lock.y).setDepth(14);

      const pulseRing = this.add
        .circle(0, 0, 34, 0xd4af37, 0.0)
        .setStrokeStyle(3, 0xd4af37, 0.9);

      const sprite = this.add
        .image(0, 0, 'lock_gate')
        .setScale(0.28)
        .setRotation(lock.angle + Math.PI / 2);

      const badgeBg = this.add
        .rectangle(0, 29, 76, 20, 0x2e7d6b, 0.95)
        .setStrokeStyle(1.5, 0xf4efe6);
      const badgeText = this.add
        .text(0, 29, 'OPEN', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '11px',
          fontStyle: 'bold',
          color: '#FFF9EC',
        })
        .setOrigin(0.5);

      const timerBarBg = this.add
        .rectangle(0, 42, 62, 5, 0x222624, 0.85)
        .setVisible(false);
      const timerBarFill = this.add
        .rectangle(-30, 42, 60, 3, 0xd4af37)
        .setOrigin(0, 0.5)
        .setVisible(false);

      container.add([pulseRing, sprite, badgeBg, badgeText, timerBarBg, timerBarFill]);
      container.setInteractive(
        new Phaser.Geom.Circle(0, 4, 42),
        Phaser.Geom.Circle.Contains
      );
      if (container.input) container.input.cursor = 'pointer';

      container.on('pointerdown', () => {
        if (this.sim.screen !== 'playing' || this.sim.activeConcept) return;
        this.audio.unlockAndStart();
        this.sim.cycleLock(lock.id);
        this.tweens.add({
          targets: sprite,
          scaleX: 0.33,
          scaleY: 0.33,
          duration: 90,
          yoyo: true,
        });
      });

      this.lockVisuals.set(lock.id, {
        container,
        sprite,
        badgeBg,
        badgeText,
        timerBarBg,
        timerBarFill,
        pulseRing,
      });
    }
  }

  private buildSiltObstacles(): void {
    for (const edge of Object.values(this.sim.edges)) {
      if (!edge.canSilt) continue;
      const mid = samplePolyline(edge.waypoints, 0.5);
      const container = this.add.container(mid.x, mid.y).setDepth(15).setVisible(false);

      const sprite = this.add.image(0, 0, 'silt_blockage').setScale(0.32);
      const badgeBg = this.add
        .rectangle(0, 34, 114, 24, 0xc0392b, 0.96)
        .setStrokeStyle(1.5, 0xd4af37);
      const badgeText = this.add
        .text(0, 34, `DREDGE · ${DREDGE_COST} Ag`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#FFF9EC',
        })
        .setOrigin(0.5);

      container.add([sprite, badgeBg, badgeText]);
      container.setInteractive(
        new Phaser.Geom.Circle(0, 4, 48),
        Phaser.Geom.Circle.Contains
      );
      if (container.input) container.input.cursor = 'pointer';

      container.on('pointerdown', () => {
        if (this.sim.screen !== 'playing' || this.sim.activeConcept) return;
        this.audio.unlockAndStart();
        this.sim.dredgeCanal(edge.id);
      });

      this.siltVisuals.set(edge.id, { container, sprite, badgeBg, badgeText });
    }
  }

  public triggerInkSplash(title: string, subtitle: string, accentColor: number): void {
    this.splashActive = true;
    this.splashTimer = 0;
    const w = this.scale.width;
    const h = this.scale.height;
    this.splashBlots = [
      { x: w * 0.5, y: h * 0.5, maxR: Math.max(w, h) * 0.52, color: 0x222624, delay: 0.0 },
      { x: w * 0.3, y: h * 0.44, maxR: Math.max(w, h) * 0.36, color: accentColor, delay: 0.05 },
      { x: w * 0.72, y: h * 0.56, maxR: Math.max(w, h) * 0.38, color: accentColor, delay: 0.08 },
      { x: w * 0.48, y: h * 0.35, maxR: Math.max(w, h) * 0.28, color: 0x3b4440, delay: 0.1 },
    ];
    this.splashTitleText.setText(title).setPosition(w / 2, h / 2 - 18).setVisible(true);
    this.splashSubText.setText(subtitle).setPosition(w / 2, h / 2 + 28).setVisible(true);
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        backgroundColor: 'rgba(248,243,232,0.92)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5)
      .setDepth(40);

    this.tweens.add({
      targets: t,
      y: y - 42,
      alpha: 0,
      duration: 1450,
      ease: 'Cubic.easeOut',
      onComplete: () => t.destroy(),
    });
  }

  private spawnDeliveryBurst(x: number, y: number): void {
    for (let i = 0; i < 10; i++) {
      const ang = (Math.PI * 2 * i) / 10 + Math.random() * 0.25;
      const dist = 24 + Math.random() * 34;
      const dot = this.add
        .circle(x, y, 4 + Math.random() * 2, i % 2 === 0 ? 0xd4af37 : 0xc0392b, 0.95)
        .setDepth(38);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist,
        alpha: 0,
        scale: 0.2,
        duration: 580 + Math.random() * 240,
        ease: 'Quad.easeOut',
        onComplete: () => dot.destroy(),
      });
    }
  }

  private updateCameraLayout(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Reserve safe top/bottom margins for HUD bars so landmarks never hide behind HUD
    const topSafe = vh < 460 ? 52 : 76;
    const bottomSafe = vh < 460 ? 60 : 88;
    const availW = Math.max(240, vw - 24);
    const availH = Math.max(200, vh - topSafe - bottomSafe);

    // Core map content spans x: [145..1135] (990px), y: [90..690] (600px)
    const contentW = 1040;
    const contentH = 620;
    const zoom = Math.min(availW / contentW, availH / contentH);

    cam.setZoom(Math.max(0.32, Math.min(1.35, zoom)));
    // Center vertically slightly offset to balance top/bottom HUD
    const verticalBias = (bottomSafe - topSafe) / (2 * Math.max(0.32, zoom));
    cam.centerOn(WORLD_WIDTH / 2, WORLD_HEIGHT / 2 + verticalBias * 0.35);

    if (this.splashTitleText) {
      this.splashTitleText.setPosition(vw / 2, vh / 2 - 18);
      this.splashSubText.setPosition(vw / 2, vh / 2 + 28);
    }
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(0.1, delta / 1000);
    this.sim.step(dt);

    const seasonCfg = getSeasonConfig(this.sim.season);
    this.flowPhase = (this.flowPhase + dt * 42 * seasonCfg.waterSpeedMult) % 28;
    this.tutorialPulse += dt * 4.2;

    this.drawCanals(seasonCfg.waterColor, seasonCfg.foamAlpha);
    this.drawRoutePreview();
    this.syncCities();
    this.syncPaddies();
    this.syncLocks();
    this.syncSilt();
    this.syncBarges();
    this.updateSplash(dt);
  }

  private drawCanals(waterColor: number, foamAlpha: number): void {
    const g = this.canalGraphics;
    g.clear();

    for (const edge of Object.values(this.sim.edges)) {
      const pts = edge.waypoints;
      // Sumi-e charcoal outer embankment
      g.lineStyle(24, 0x2c302e, 0.34);
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
      g.strokePath();

      // Main canal water channel
      const channelColor = edge.blocked ? 0x8e7757 : waterColor;
      g.lineStyle(17, channelColor, edge.blocked ? 0.78 : 0.84);
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
      g.strokePath();

      // Subtle inner sheen
      g.lineStyle(7, 0xdceae6, edge.blocked ? 0.12 : 0.24);
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
      g.strokePath();

      // Animated current flow ripples
      if (!edge.blocked) {
        const numDashes = Math.max(4, Math.floor(edge.length / 28));
        g.lineStyle(2.2, 0xf7f5ee, foamAlpha);
        for (let d = 0; d < numDashes; d++) {
          const t0 = ((d * 28 + this.flowPhase) % edge.length) / edge.length;
          const t1 = Math.min(1, t0 + 10 / edge.length);
          const p0 = samplePolyline(pts, t0);
          const p1 = samplePolyline(pts, t1);
          g.beginPath();
          g.moveTo(p0.x, p0.y);
          g.lineTo(p1.x, p1.y);
          g.strokePath();
        }
      }
    }
  }

  private drawRoutePreview(): void {
    const g = this.routePreviewGraphics;
    g.clear();
    if (this.sim.screen !== 'playing' || !this.hoveredCity) return;
    const route = this.sim.getPreviewRoute(this.hoveredCity);
    if (!route) return;

    g.lineStyle(5, 0xd4af37, 0.82);
    for (const eId of route) {
      const pts = this.sim.edges[eId].waypoints;
      g.beginPath();
      g.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) g.lineTo(pts[i].x, pts[i].y);
      g.strokePath();
    }
  }

  private syncCities(): void {
    const pulse = 0.5 + 0.5 * Math.sin(this.tutorialPulse);
    for (const [cId, vis] of this.cityVisuals) {
      const node = this.sim.nodes[cId];
      const granary = Math.max(0, Math.min(100, node.granary ?? 0));
      const pct = Math.round(granary);

      const barInnerW = 100;
      vis.barFill.width = Math.max(1, (barInnerW * granary) / 100);
      vis.pctText.setText(`${pct}%`);

      let fillColor = 0x2e7d6b; // jade
      if (granary < 28) {
        fillColor = 0xc0392b; // crimson danger
      } else if (granary < 55) {
        fillColor = 0xd4af37; // gold caution
      }
      vis.barFill.setFillStyle(fillColor);

      const isTutorialTarget =
        this.sim.tutorialActive && this.sim.tutorialStep === 0 && cId === 'jiankang';
      const isUrgent = granary < 30 && this.sim.screen === 'playing';
      const isHovered = this.hoveredCity === cId;

      if (isTutorialTarget) {
        vis.halo.setStrokeStyle(4, 0xc0392b, 0.65 + pulse * 0.35);
        vis.halo.setScale(1.04 + pulse * 0.12);
      } else if (isUrgent) {
        vis.halo.setStrokeStyle(4, 0xc0392b, 0.55 + pulse * 0.45);
        vis.halo.setScale(1.0 + pulse * 0.08);
      } else if (isHovered) {
        vis.halo.setStrokeStyle(3.5, 0xd4af37, 1);
        vis.halo.setScale(1.06);
      } else {
        vis.halo.setStrokeStyle(2.5, 0xd4af37, 0.65);
        vis.halo.setScale(1);
      }
    }
  }

  private syncPaddies(): void {
    for (const [pId, vis] of this.paddyVisuals) {
      const node = this.sim.nodes[pId];
      const isSelected = this.sim.selectedPaddy === pId;
      vis.halo.setStrokeStyle(
        isSelected ? 4 : 2.5,
        isSelected ? 0xc0392b : 0x2e7d6b,
        isSelected ? 1 : 0.72
      );
      vis.halo.setFillStyle(isSelected ? 0xc0392b : 0xd4af37, isSelected ? 0.2 : 0.12);

      const cd = node.dispatchCooldown ?? 0;
      const readyFrac = Math.max(0, Math.min(1, 1 - cd / 1.65));
      vis.cdBar.width = 72 * readyFrac;
      vis.cdBar.setFillStyle(readyFrac >= 0.99 ? 0x2e7d6b : 0xd4af37);
    }
  }

  private syncLocks(): void {
    const pulse = 0.5 + 0.5 * Math.sin(this.tutorialPulse);
    for (const [lockId, vis] of this.lockVisuals) {
      const lock = this.sim.locks[lockId];
      if (lock.mode === 'open') {
        vis.badgeBg.setFillStyle(0x2e7d6b, 0.96);
        vis.badgeText.setText('OPEN');
        vis.timerBarBg.setVisible(false);
        vis.timerBarFill.setVisible(false);
      } else if (lock.mode === 'timed') {
        vis.badgeBg.setFillStyle(lock.isPassable ? 0xb58918 : 0x7d5d12, 0.96);
        vis.badgeText.setText(lock.isPassable ? 'TIMED · GO' : 'TIMED · FILL');
        vis.timerBarBg.setVisible(true);
        vis.timerBarFill.setVisible(true);
        const frac = lock.cycleTimer / lock.cyclePeriod;
        vis.timerBarFill.width = Math.max(2, 60 * (1 - frac));
      } else {
        vis.badgeBg.setFillStyle(0xc0392b, 0.96);
        vis.badgeText.setText('CLOSED');
        vis.timerBarBg.setVisible(false);
        vis.timerBarFill.setVisible(false);
      }

      const isTutorialTarget =
        this.sim.tutorialActive && this.sim.tutorialStep === 1 && lockId === 'lock_west';
      const isSummerWarning =
        this.sim.season === 'summer' && lock.mode === 'open' && this.sim.screen === 'playing';

      if (isTutorialTarget || isSummerWarning) {
        vis.pulseRing.setVisible(true);
        vis.pulseRing.setStrokeStyle(3.5, isSummerWarning ? 0xc0392b : 0xd4af37, 0.5 + pulse * 0.5);
        vis.pulseRing.setScale(0.96 + pulse * 0.16);
      } else {
        vis.pulseRing.setVisible(false);
      }
    }
  }

  private syncSilt(): void {
    const pulse = 0.5 + 0.5 * Math.sin(this.tutorialPulse * 1.4);
    for (const [edgeId, vis] of this.siltVisuals) {
      const edge = this.sim.edges[edgeId];
      vis.container.setVisible(edge.blocked);
      if (!edge.blocked) continue;
      if (edge.dredgingProgress > 0) {
        vis.badgeBg.setFillStyle(0x2e7d6b, 0.96);
        vis.badgeText.setText(`DREDGING ${Math.round(edge.dredgingProgress * 100)}%`);
        vis.sprite.setAlpha(1 - edge.dredgingProgress * 0.6);
      } else {
        vis.badgeBg.setFillStyle(0xc0392b, 0.96);
        vis.badgeText.setText(`DREDGE · ${DREDGE_COST} Ag`);
        vis.sprite.setAlpha(1);
        vis.badgeBg.setScale(1 + pulse * 0.06);
      }
    }
  }

  private syncBarges(): void {
    const activeIds = new Set<number>();
    for (const barge of this.sim.barges) {
      activeIds.add(barge.id);
      let vis = this.bargeVisuals.get(barge.id);
      if (!vis) {
        const container = this.add.container(barge.x, barge.y).setDepth(20);
        const wake = this.add.ellipse(-12, 0, 26, 10, 0xf7f5ee, 0.42);
        const key = barge.type === 'light' ? 'barge_light' : 'barge_heavy';
        const scale = barge.type === 'light' ? 0.24 : 0.29;
        const sprite = this.add.image(0, 0, key).setScale(scale);
        const warnDot = this.add
          .circle(0, -18, 6, 0xc0392b, 1)
          .setStrokeStyle(1.5, 0xfcf7ec)
          .setVisible(false);
        container.add([wake, sprite, warnDot]);
        vis = { container, sprite, wake, warnDot };
        this.bargeVisuals.set(barge.id, vis);
      }

      vis.container.setPosition(barge.x, barge.y);
      vis.sprite.setRotation(barge.angle);
      vis.wake.setRotation(barge.angle);
      vis.wake.setVisible(!barge.waitingAtLock);
      vis.warnDot.setVisible(barge.floodDamaged || barge.waitingAtLock !== null);
      vis.warnDot.setFillStyle(barge.floodDamaged ? 0xc0392b : 0xd4af37);
    }

    // Cleanup removed barges
    for (const [id, vis] of this.bargeVisuals) {
      if (!activeIds.has(id)) {
        vis.container.destroy();
        this.bargeVisuals.delete(id);
      }
    }
  }

  private updateSplash(dt: number): void {
    if (!this.splashActive) return;
    this.splashTimer += dt;
    const progress = this.splashTimer / this.splashDuration;

    const g = this.splashGraphics;
    g.clear();

    if (progress >= 1) {
      this.splashActive = false;
      this.splashTitleText.setVisible(false);
      this.splashSubText.setVisible(false);
      return;
    }

    // Fade in fast (0..0.25), hold briefly (0.25..0.55), wash out smoothly (0.55..1.0)
    const alpha =
      progress < 0.22
        ? progress / 0.22
        : progress < 0.56
          ? 1
          : Math.max(0, 1 - (progress - 0.56) / 0.44);

    for (const blot of this.splashBlots) {
      const localP = Math.max(0, Math.min(1, (progress - blot.delay) / 0.5));
      const eased = 1 - Math.pow(1 - localP, 3);
      const r = blot.maxR * eased;
      if (r > 2) {
        g.fillStyle(blot.color, alpha * 0.46);
        g.fillCircle(blot.x, blot.y, r);
        g.fillStyle(blot.color, alpha * 0.24);
        g.fillCircle(blot.x + 24, blot.y - 16, r * 0.78);
      }
    }

    this.splashTitleText.setAlpha(alpha);
    this.splashSubText.setAlpha(alpha);
  }
}

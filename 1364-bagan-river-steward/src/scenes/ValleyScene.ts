import Phaser from 'phaser';
import type { ValleySimulation } from '../simulation';
import type { Convoy, WaterLevel } from '../types';

const WORLD_W = 2048;
const WORLD_H = 1024;

interface Point {
  x: number;
  y: number;
}

// Spline waypoints matching assets/backgrounds/irrawaddy_valley.png
const RIVER_WAYPOINTS: Point[] = [
  { x: 0.72 * WORLD_W, y: 0.66 * WORLD_H }, // Kyaukse River Landing
  { x: 0.58 * WORLD_W, y: 0.65 * WORLD_H },
  { x: 0.44 * WORLD_W, y: 0.59 * WORLD_H },
  { x: 0.34 * WORLD_W, y: 0.48 * WORLD_H },
  { x: 0.31 * WORLD_W, y: 0.34 * WORLD_H },
  { x: 0.37 * WORLD_W, y: 0.21 * WORLD_H }, // Bagan River Landing
];

const ROAD_WAYPOINTS: Point[] = [
  { x: 0.35 * WORLD_W, y: 0.78 * WORLD_H }, // Kiln Caravan Start
  { x: 0.24 * WORLD_W, y: 0.70 * WORLD_H },
  { x: 0.19 * WORLD_W, y: 0.56 * WORLD_H },
  { x: 0.15 * WORLD_W, y: 0.39 * WORLD_H },
  { x: 0.17 * WORLD_W, y: 0.23 * WORLD_H },
  { x: 0.24 * WORLD_W, y: 0.20 * WORLD_H }, // Bagan Stupa Gate
];

const SITE_POS = {
  stupa: { x: 0.25 * WORLD_W, y: 0.20 * WORLD_H },
  guild: { x: 0.16 * WORLD_W, y: 0.50 * WORLD_H },
  kiln: { x: 0.32 * WORLD_W, y: 0.75 * WORLD_H },
  weir: { x: 0.74 * WORLD_W, y: 0.51 * WORLD_H },
  river: { x: 0.45 * WORLD_W, y: 0.52 * WORLD_H },
};

interface GaugeVisual {
  container: Phaser.GameObjects.Container;
  marker: Phaser.GameObjects.Triangle;
  label: Phaser.GameObjects.Text;
}

interface ConvoyVisual {
  container: Phaser.GameObjects.Container;
  sprite: Phaser.GameObjects.Image;
  sandbarSprite?: Phaser.GameObjects.Image;
  badge: Phaser.GameObjects.Text;
  hitZone: Phaser.GameObjects.Zone;
}

export class ValleyScene extends Phaser.Scene {
  private sim!: ValleySimulation;
  private bg!: Phaser.GameObjects.Image;
  private stupaSprite!: Phaser.GameObjects.Sprite;
  private weirBarFill!: Phaser.GameObjects.Rectangle;
  private shimmerGfx!: Phaser.GameObjects.Graphics;
  private droughtTint!: Phaser.GameObjects.Rectangle;
  private gauges: GaugeVisual[] = [];
  private convoyVisuals = new Map<number, ConvoyVisual>();
  private ambientBarge!: Phaser.GameObjects.Image;
  private ambientWagon!: Phaser.GameObjects.Image;
  private ambientTime = 0;

  private riverCurve!: Phaser.Curves.Spline;
  private roadCurve!: Phaser.Curves.Spline;
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;

  constructor() {
    super('ValleyScene');
  }

  public bindSimulation(sim: ValleySimulation): void {
    this.sim = sim;
  }

  public preload(): void {
    this.load.image('bg_valley', 'assets/backgrounds/irrawaddy_valley.png');
    this.load.spritesheet('stupa_stages', 'assets/sprites/stupa_stages_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
    this.load.image('kyaukse_weir', 'assets/sprites/kyaukse_weir.png');
    this.load.image('brick_kiln', 'assets/sprites/brick_kiln.png');
    this.load.image('artisan_guild', 'assets/sprites/artisan_guild.png');
    this.load.image('river_barge', 'assets/sprites/river_barge.png');
    this.load.image('ox_wagon', 'assets/sprites/ox_wagon.png');
    this.load.image('sandbar', 'assets/sprites/sandbar.png');
  }

  public create(): void {
    this.convoyVisuals.clear();
    this.gauges = [];
    this.ambientTime = 0;
    this.isDragging = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;

    this.riverCurve = new Phaser.Curves.Spline(RIVER_WAYPOINTS.map((p) => new Phaser.Math.Vector2(p.x, p.y)));
    this.roadCurve = new Phaser.Curves.Spline(ROAD_WAYPOINTS.map((p) => new Phaser.Math.Vector2(p.x, p.y)));

    // 1. Background valley map
    this.bg = this.add.image(WORLD_W / 2, WORLD_H / 2, 'bg_valley').setDepth(0);

    // 2. Subtle animated river shimmer layer
    this.shimmerGfx = this.add.graphics().setDepth(2);

    // 3. Seasonal dry-zone atmospheric tint overlay (subtle warm amber during drought)
    this.droughtTint = this.add
      .rectangle(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 0xd47d2a, 0)
      .setDepth(3);

    // 4. Interactive Landmarks
    this.createLandmarks();

    // 5. Color-coded wooden riverbank Water Level Gauges
    this.gauges.push(this.createWaterGauge(0.415 * WORLD_W, 0.34 * WORLD_H, 'Upper Gauge'));
    this.gauges.push(this.createWaterGauge(0.58 * WORLD_W, 0.72 * WORLD_H, 'Kyaukse Gauge'));

    // 6. Ambient living vessels (shown during title screen so world feels alive)
    this.ambientBarge = this.add.image(0, 0, 'river_barge').setScale(0.42).setDepth(12);
    this.ambientWagon = this.add.image(0, 0, 'ox_wagon').setScale(0.38).setDepth(12);

    // 7. Camera framing & pan support for narrow/portrait viewports
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.layoutCamera(this.scale.width, this.scale.height);

    const onResize = (gameSize: Phaser.Structs.Size) => {
      this.layoutCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', onResize);

    // Gentle drag-pan on portrait/narrow viewports
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.isDragging = true;
      this.dragStartX = pointer.x;
      this.dragStartY = pointer.y;
      this.camStartX = this.cameras.main.scrollX;
      this.camStartY = this.cameras.main.scrollY;
    });
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDragging || !pointer.isDown) return;
      const dx = (this.dragStartX - pointer.x) / this.cameras.main.zoom;
      const dy = (this.dragStartY - pointer.y) / this.cameras.main.zoom;
      this.cameras.main.scrollX = this.camStartX + dx;
      this.cameras.main.scrollY = this.camStartY + dy;
    });
    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    // Bind simulation events
    const onStateChanged = () => this.syncFromSim();
    const onFloat = (p: { site: keyof typeof SITE_POS; text: string; color: string }) => {
      const pos = SITE_POS[p.site];
      this.spawnFloatingText(pos.x, pos.y - 68, p.text, p.color);
    };
    const onCeremony = () => {
      this.spawnCeremonyBurst(SITE_POS.stupa.x, SITE_POS.stupa.y - 30);
    };

    if (this.sim) {
      this.sim.on('stateChanged', onStateChanged);
      this.sim.on('floatingText', onFloat);
      this.sim.on('ceremonyComplete', onCeremony);
      this.syncFromSim();
    }

    this.events.once('shutdown', () => {
      this.scale.off('resize', onResize);
      if (this.sim) {
        this.sim.off('stateChanged', onStateChanged);
        this.sim.off('floatingText', onFloat);
        this.sim.off('ceremonyComplete', onCeremony);
      }
    });
  }

  private layoutCamera(width: number, height: number): void {
    const cam = this.cameras.main;
    if (!cam || width <= 0 || height <= 0) return;

    // Cover full viewport nicely while keeping all central valley landmarks framed
    const zoomX = width / WORLD_W;
    const zoomY = height / WORLD_H;
    const isPortrait = height > width;
    const zoom = isPortrait ? Math.max(zoomY * 0.92, width / 1280) : Math.max(zoomX, zoomY);

    cam.setZoom(zoom);
    cam.centerOn(WORLD_W * 0.46, WORLD_H * 0.50);
  }

  private createLandmarks(): void {
    // Bagan Stupa Site (3-stage sprite)
    this.stupaSprite = this.add
      .sprite(SITE_POS.stupa.x, SITE_POS.stupa.y, 'stupa_stages', 0)
      .setScale(0.76)
      .setDepth(10)
      .setInteractive({ useHandCursor: true });
    this.stupaSprite.on('pointerdown', () => {
      this.spawnFloatingText(SITE_POS.stupa.x, SITE_POS.stupa.y - 80, 'Bagan Stupa Site', '#ffe885');
    });
    this.createSitePlate(SITE_POS.stupa.x, SITE_POS.stupa.y + 82, '🏛 Bagan Stupa');

    // Kyaukse Irrigation Weir
    const weir = this.add
      .image(SITE_POS.weir.x, SITE_POS.weir.y, 'kyaukse_weir')
      .setScale(0.74)
      .setDepth(10)
      .setInteractive({ useHandCursor: true });
    weir.on('pointerdown', () => {
      if (this.sim?.state.screen === 'playing' && !this.sim.state.paused) {
        this.sim.maintainWeir();
      }
    });
    this.createSitePlate(SITE_POS.weir.x, SITE_POS.weir.y + 78, '🌊 Kyaukse Weir');

    // Weir integrity mini-bar right below Weir label
    this.add
      .rectangle(SITE_POS.weir.x, SITE_POS.weir.y + 102, 114, 10, 0x24160e, 0.9)
      .setStrokeStyle(1.5, 0xe6c173)
      .setDepth(14);
    this.weirBarFill = this.add
      .rectangle(SITE_POS.weir.x - 54, SITE_POS.weir.y + 102, 108, 6, 0x5ee0a0, 1)
      .setOrigin(0, 0.5)
      .setDepth(15);

    // Brick Kiln & Sandstone Quarry
    const kiln = this.add
      .image(SITE_POS.kiln.x, SITE_POS.kiln.y, 'brick_kiln')
      .setScale(0.74)
      .setDepth(10)
      .setInteractive({ useHandCursor: true });
    kiln.on('pointerdown', () => {
      if (this.sim?.state.screen === 'playing' && !this.sim.state.paused) {
        this.sim.craftSandstone();
      }
    });
    this.createSitePlate(SITE_POS.kiln.x, SITE_POS.kiln.y + 78, '🪨 Brick Kiln');

    // Artisan Guild Workshop
    const guild = this.add
      .image(SITE_POS.guild.x, SITE_POS.guild.y, 'artisan_guild')
      .setScale(0.68)
      .setDepth(10)
      .setInteractive({ useHandCursor: true });
    guild.on('pointerdown', () => {
      if (this.sim?.state.screen === 'playing' && !this.sim.state.paused) {
        this.sim.patronizeArtisans();
      }
    });
    this.createSitePlate(SITE_POS.guild.x, SITE_POS.guild.y + 78, '✨ Artisan Guild');
  }

  private createSitePlate(x: number, y: number, text: string): void {
    const label = this.add
      .text(x, y, text, {
        fontFamily: 'SpectralBold, Georgia, serif',
        fontSize: '20px',
        color: '#fff4da',
        backgroundColor: '#2a180d',
        padding: { x: 10, y: 4 },
      })
      .setOrigin(0.5)
      .setDepth(14);
    label.setShadow(0, 2, '#000000', 3, false, true);
  }

  private createWaterGauge(x: number, y: number, title: string): GaugeVisual {
    const container = this.add.container(x, y).setDepth(15);

    // Wooden riverbank post
    const post = this.add.rectangle(0, 0, 18, 76, 0x5b371e).setStrokeStyle(2, 0x261409);
    // Color-coded flow bands: Top=Green (HIGH), Mid=Amber (MOD), Bottom=Red (LOW/Drought)
    const highBand = this.add.rectangle(0, -21, 12, 20, 0x45b884);
    const modBand = this.add.rectangle(0, 0, 12, 20, 0xe8b23a);
    const lowBand = this.add.rectangle(0, 21, 12, 20, 0xc94a2a);

    const marker = this.add
      .triangle(16, -21, 0, 7, 14, 0, 14, 14, 0xfff6d6)
      .setStrokeStyle(1.5, 0x261409);

    const label = this.add
      .text(0, 48, `${title}: HIGH`, {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '14px',
        color: '#fff4da',
        backgroundColor: '#26150b',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5);

    container.add([post, highBand, modBand, lowBand, marker, label]);
    return { container, marker, label };
  }

  private updateWaterGauges(level: WaterLevel): void {
    const targetY = level === 'HIGH' ? -21 : level === 'MODERATE' ? 0 : 21;
    const color = level === 'HIGH' ? '#6fe3b5' : level === 'MODERATE' ? '#f6c65b' : '#ff8a6b';
    const short = level === 'HIGH' ? 'HIGH' : level === 'MODERATE' ? 'MOD' : 'LOW';
    for (const g of this.gauges) {
      g.marker.y = targetY;
      g.label.setText(`Flow: ${short}`);
      g.label.setColor(color);
    }
  }

  private syncFromSim(): void {
    if (!this.sim || !this.stupaSprite) return;
    const s = this.sim.state;

    // Update stupa construction stage (0..2)
    this.stupaSprite.setFrame(Math.min(2, s.stupaStage));

    // Update Weir integrity bar
    const ratio = Phaser.Math.Clamp(s.weirIntegrity / 100, 0, 1);
    this.weirBarFill.width = 108 * ratio;
    this.weirBarFill.fillColor = ratio > 0.6 ? 0x5ee0a0 : ratio > 0.35 ? 0xf2bf49 : 0xe0583c;

    // Update riverbank water gauges
    this.updateWaterGauges(s.waterLevel);

    // Subtle dry-season sun tint
    this.droughtTint.setAlpha(s.season === 'dry' ? 0.16 : s.season === 'transition' ? 0.06 : 0);

    // Toggle ambient vessels on title screen vs active gameplay
    const showAmbient = s.screen === 'title';
    this.ambientBarge.setVisible(showAmbient);
    this.ambientWagon.setVisible(showAmbient);

    // Sync active convoys
    const activeIds = new Set<number>();
    for (const convoy of s.convoys) {
      activeIds.add(convoy.id);
      let vis = this.convoyVisuals.get(convoy.id);
      if (!vis) {
        vis = this.createConvoyVisual(convoy);
        this.convoyVisuals.set(convoy.id, vis);
      }
      this.updateConvoyVisual(convoy, vis);
    }

    for (const [id, vis] of this.convoyVisuals.entries()) {
      if (!activeIds.has(id)) {
        vis.container.destroy();
        this.convoyVisuals.delete(id);
      }
    }
  }

  private createConvoyVisual(convoy: Convoy): ConvoyVisual {
    const container = this.add.container(0, 0).setDepth(20);
    const key = convoy.mode === 'barge' ? 'river_barge' : 'ox_wagon';
    const scale = convoy.mode === 'barge' ? 0.44 : 0.4;

    const sandbarSprite =
      convoy.mode === 'barge'
        ? this.add.image(0, 14, 'sandbar').setScale(0.46).setVisible(false)
        : undefined;

    const sprite = this.add.image(0, 0, key).setScale(scale);

    const badge = this.add
      .text(0, -48, '', {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '15px',
        color: '#fff8e0',
        backgroundColor: '#2a180d',
        padding: { x: 7, y: 3 },
      })
      .setOrigin(0.5);

    const hitZone = this.add
      .zone(0, 0, 120, 100)
      .setInteractive({ useHandCursor: true });

    hitZone.on('pointerdown', () => {
      if (convoy.trappedBySandbar && this.sim) {
        this.sim.dredgeSandbar(convoy.id);
      }
    });

    if (sandbarSprite) container.add(sandbarSprite);
    container.add([sprite, badge, hitZone]);

    return { container, sprite, sandbarSprite, badge, hitZone };
  }

  private updateConvoyVisual(convoy: Convoy, vis: ConvoyVisual): void {
    const curve = convoy.mode === 'barge' ? this.riverCurve : this.roadCurve;
    const pos = curve.getPoint(Phaser.Math.Clamp(convoy.progress, 0, 1));
    const tangent = curve.getTangent(Phaser.Math.Clamp(convoy.progress, 0, 1));

    vis.container.setPosition(pos.x, pos.y);
    vis.sprite.setFlipX(tangent.x < 0);

    if (convoy.trappedBySandbar) {
      vis.sandbarSprite?.setVisible(true);
      vis.badge.setText('🎋 SANDBAR! Tap (-3h)');
      vis.badge.setBackgroundColor('#9e2b14');
      vis.badge.setColor('#fff5d6');
    } else {
      vis.sandbarSprite?.setVisible(false);
      const cargoLabel = `${convoy.stone > 0 ? `${convoy.stone}🪨` : ''}${
        convoy.gold > 0 ? ` ${convoy.gold}✨` : ''
      }`.trim();
      vis.badge.setText(convoy.hydrated ? `💧 ${cargoLabel}` : cargoLabel);
      vis.badge.setBackgroundColor('#2a180d');
      vis.badge.setColor(convoy.hydrated ? '#7ee3bd' : '#fff4da');
    }
  }

  public update(_time: number, delta: number): void {
    const dt = delta / 1000;
    this.ambientTime += dt;

    // Gentle animated river shimmer lines
    this.drawRiverShimmer(this.ambientTime);

    // Animate ambient title-screen vessels
    if (this.ambientBarge.visible) {
      const tB = (this.ambientTime * 0.06) % 1;
      const pB = this.riverCurve.getPoint(tB);
      const tanB = this.riverCurve.getTangent(tB);
      this.ambientBarge.setPosition(pB.x, pB.y + Math.sin(this.ambientTime * 3) * 3);
      this.ambientBarge.setFlipX(tanB.x < 0);

      const tW = ((this.ambientTime * 0.045) + 0.35) % 1;
      const pW = this.roadCurve.getPoint(tW);
      const tanW = this.roadCurve.getTangent(tW);
      this.ambientWagon.setPosition(pW.x, pW.y);
      this.ambientWagon.setFlipX(tanW.x < 0);
    }

    // Step simulation and gently bob active barges
    if (this.sim) {
      this.sim.step(dt);
      for (const convoy of this.sim.state.convoys) {
        const vis = this.convoyVisuals.get(convoy.id);
        if (vis && convoy.mode === 'barge') {
          vis.sprite.y = convoy.trappedBySandbar ? 0 : Math.sin(this.ambientTime * 4 + convoy.id) * 3;
          if (convoy.trappedBySandbar) {
            const pulse = 1 + Math.sin(this.ambientTime * 8) * 0.06;
            vis.badge.setScale(pulse);
          } else {
            vis.badge.setScale(1);
          }
        }
      }
    }
  }

  private drawRiverShimmer(t: number): void {
    this.shimmerGfx.clear();
    const isLow = this.sim?.state.waterLevel === 'LOW';
    const shimmerColor = isLow ? 0xd9c28b : 0xb8f0fa;
    const alpha = isLow ? 0.25 : 0.38;
    this.shimmerGfx.lineStyle(3, shimmerColor, alpha);

    for (let i = 0; i < 8; i++) {
      const u = ((i / 8) + t * (isLow ? 0.015 : 0.04)) % 0.96;
      const p1 = this.riverCurve.getPoint(u);
      const p2 = this.riverCurve.getPoint(Math.min(0.99, u + 0.03));
      this.shimmerGfx.beginPath();
      this.shimmerGfx.moveTo(p1.x, p1.y);
      this.shimmerGfx.lineTo(p2.x, p2.y);
      this.shimmerGfx.strokePath();
    }
  }

  private spawnFloatingText(x: number, y: number, text: string, color: string): void {
    const label = this.add
      .text(x, y, text, {
        fontFamily: 'VarelaRound, sans-serif',
        fontSize: '20px',
        color,
        stroke: '#24140a',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(35);

    this.tweens.add({
      targets: label,
      y: y - 54,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.Out',
      onComplete: () => label.destroy(),
    });
  }

  private spawnCeremonyBurst(x: number, y: number): void {
    for (let i = 0; i < 20; i++) {
      const angle = (Math.PI * 2 * i) / 20;
      const dist = 60 + (i % 4) * 26;
      const dot = this.add
        .circle(x, y, 6 + (i % 3) * 2, i % 2 === 0 ? 0xffdf6b : 0xf4a836)
        .setDepth(34);
      this.tweens.add({
        targets: dot,
        x: x + Math.cos(angle) * dist,
        y: y + Math.sin(angle) * dist - 20,
        alpha: 0,
        scale: 0.2,
        duration: 1100,
        ease: 'Quad.Out',
        onComplete: () => dot.destroy(),
      });
    }
  }
}

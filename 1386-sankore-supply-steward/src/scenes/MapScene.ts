import Phaser from 'phaser';
import { HUB_META } from '../data/education';
import type { SettlementSim } from '../sim/SettlementSim';
import type { SoundController } from '../audio/SoundController';
import type { HubId, SimSnapshot } from '../types';

const WORLD_W = 2048;
const WORLD_H = 1024;
const FOCUS_CENTER_X = 970;
const FOCUS_CENTER_Y = 515;

interface HubVisual {
  id: HubId;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  alertDot: Phaser.GameObjects.Arc;
  baseScale: number;
}

interface DustParticle {
  gfx: Phaser.GameObjects.Ellipse;
  speedX: number;
  speedY: number;
  baseAlpha: number;
  phase: number;
}

export class MapScene extends Phaser.Scene {
  private simRef!: SettlementSim;
  private soundRef!: SoundController;
  private hubs: Partial<Record<HubId, HubVisual>> = {};
  private duneSprites: Phaser.GameObjects.Image[] = [];
  private sandHaze!: Phaser.GameObjects.Rectangle;
  private dustParticles: DustParticle[] = [];
  private ambientTimer = 0;
  private elapsed = 0;
  private sandstormIntensity = 0;
  private targetSandstorm = 0;

  // Camera pan state for narrow / portrait viewports
  private isDragging = false;
  private dragStartX = 0;
  private dragStartY = 0;
  private camStartX = 0;
  private camStartY = 0;
  private dragMoved = false;

  // Bound handlers for clean teardown
  private onStateChangedBound?: (snap: SimSnapshot) => void;
  private onActionPerformedBound?: (payload: {
    actionId: string;
    hub: HubId;
    label: string;
    floatText: string;
    tokenType?: 'barge' | 'caravan' | 'manuscript' | 'water' | 'festival' | 'dune_clear';
  }) => void;
  private onSeasonAdvancedBound?: (payload: {
    season: number;
    seasonType: string;
    headline: string;
    sandstorm: boolean;
  }) => void;
  private onResizeBound?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super({ key: 'MapScene' });
  }

  init(data?: { sim?: SettlementSim; sound?: SoundController }): void {
    if (data?.sim) this.simRef = data.sim;
    if (data?.sound) this.soundRef = data.sound;
    this.hubs = {};
    this.duneSprites = [];
    this.dustParticles = [];
    this.ambientTimer = 0;
    this.elapsed = 0;
    this.sandstormIntensity = 0;
    this.targetSandstorm = 0;
    this.isDragging = false;
    this.dragMoved = false;
    this.dragStartX = 0;
    this.dragStartY = 0;
    this.camStartX = 0;
    this.camStartY = 0;
  }

  preload(): void {
    this.load.image('map_bg', 'assets/backgrounds/niger_bend_map.png');
    this.load.image('hub_river_port', 'assets/sprites/hub_river_port.png');
    this.load.image('hub_caravan_gate', 'assets/sprites/hub_caravan_gate.png');
    this.load.image('hub_sankore', 'assets/sprites/hub_sankore_university.png');
    this.load.image('hub_oasis_wells', 'assets/sprites/hub_oasis_wells.png');
    this.load.image('hub_festival_plaza', 'assets/sprites/hub_festival_plaza.png');
    this.load.image('token_barge', 'assets/sprites/token_grain_barge.png');
    this.load.image('token_caravan', 'assets/sprites/token_camel_caravan.png');
    this.load.image('token_manuscript', 'assets/sprites/token_manuscript.png');
    this.load.image('hazard_dune', 'assets/sprites/hazard_sand_dune.png');
  }

  create(): void {
    // Background map
    const bg = this.add.image(WORLD_W / 2, WORLD_H / 2, 'map_bg');
    bg.setDepth(0);

    // Subtle animated water shimmer circles along Niger River
    const riverSpots = [
      { x: 250, y: 635 },
      { x: 430, y: 745 },
      { x: 700, y: 830 },
      { x: 1080, y: 865 },
      { x: 1490, y: 885 },
    ];
    riverSpots.forEach((pt, idx) => {
      const shimmer = this.add.ellipse(pt.x, pt.y, 84, 18, 0xd9ecff, 0.14);
      shimmer.setDepth(2);
      this.tweens.add({
        targets: shimmer,
        alpha: { from: 0.06, to: 0.22 },
        scaleX: { from: 0.85, to: 1.18 },
        duration: 2400 + idx * 320,
        yoyo: true,
        repeat: -1,
        ease: 'Sine.easeInOut',
      });
    });

    // Place the 5 interactive hubs
    const hubConfigs: Array<{ id: HubId; tex: string; scale: number; labelOffsetY: number }> = [
      { id: 'river_port', tex: 'hub_river_port', scale: 0.56, labelOffsetY: 96 },
      { id: 'caravan_gate', tex: 'hub_caravan_gate', scale: 0.44, labelOffsetY: 108 },
      { id: 'sankore', tex: 'hub_sankore', scale: 0.54, labelOffsetY: 118 },
      { id: 'oasis_wells', tex: 'hub_oasis_wells', scale: 0.44, labelOffsetY: 106 },
      { id: 'festival_plaza', tex: 'hub_festival_plaza', scale: 0.56, labelOffsetY: 94 },
    ];

    hubConfigs.forEach((cfg) => {
      const meta = HUB_META[cfg.id];
      const ring = this.add.circle(meta.mapX, meta.mapY + 26, 98, 0xf2c14e, 0.14);
      ring.setStrokeStyle(4, 0xf6d57a, 0.0);
      ring.setDepth(5);

      const sprite = this.add.image(meta.mapX, meta.mapY, cfg.tex);
      sprite.setScale(cfg.scale);
      sprite.setDepth(10 + Math.floor(meta.mapY / 40));
      sprite.setInteractive({ useHandCursor: true });

      const labelBg = this.add.rectangle(
        meta.mapX,
        meta.mapY + cfg.labelOffsetY,
        172,
        30,
        0x1d2b44,
        0.86
      );
      labelBg.setStrokeStyle(1.5, 0xe8c47a, 0.78);
      labelBg.setDepth(32);

      const labelText = this.add
        .text(meta.mapX, meta.mapY + cfg.labelOffsetY, meta.shortName, {
          fontFamily: '"Spectral", Georgia, serif',
          fontSize: '16px',
          fontStyle: 'bold',
          color: '#fbf3e0',
        })
        .setOrigin(0.5);
      labelText.setDepth(33);

      const alertDot = this.add.circle(meta.mapX + 74, meta.mapY + cfg.labelOffsetY - 12, 8, 0xd94b2b, 1);
      alertDot.setStrokeStyle(2, 0xfff4d9, 1);
      alertDot.setDepth(34);
      alertDot.setVisible(false);

      sprite.on('pointerover', () => {
        if (!this.isDragging) {
          this.tweens.add({
            targets: sprite,
            scale: cfg.scale * 1.06,
            duration: 140,
            ease: 'Quad.easeOut',
          });
        }
      });

      sprite.on('pointerout', () => {
        const selected = this.simRef?.getSnapshot().selectedHub === cfg.id;
        this.tweens.add({
          targets: sprite,
          scale: selected ? cfg.scale * 1.05 : cfg.scale,
          duration: 140,
          ease: 'Quad.easeOut',
        });
      });

      sprite.on('pointerup', () => {
        if (this.dragMoved) return;
        this.soundRef?.unlockAndStartBgm();
        this.soundRef?.playSfx('click', 1.04);
        this.simRef?.selectHub(cfg.id);
      });

      this.hubs[cfg.id] = {
        id: cfg.id,
        sprite,
        ring,
        labelBg,
        labelText,
        alertDot,
        baseScale: cfg.scale,
      };
    });

    // Shifting sand dune hazards (shown during sandstorms)
    const duneCoords = [
      { x: 1555, y: 315, scale: 0.62 },
      { x: 1140, y: 505, scale: 0.56 },
      { x: 1365, y: 475, scale: 0.48 },
    ];
    duneCoords.forEach((d) => {
      const dune = this.add.image(d.x, d.y, 'hazard_dune');
      dune.setScale(d.scale);
      dune.setDepth(24);
      dune.setAlpha(0);
      dune.setVisible(false);
      this.duneSprites.push(dune);
    });

    // Screen-space amber sandstorm haze & swirling dust streaks
    this.sandHaze = this.add
      .rectangle(0, 0, this.scale.width, this.scale.height, 0xd98736, 0)
      .setOrigin(0, 0)
      .setScrollFactor(0)
      .setDepth(90);

    for (let i = 0; i < 34; i++) {
      const w = Phaser.Math.Between(36, 110);
      const h = Phaser.Math.Between(3, 8);
      const px = Phaser.Math.Between(0, Math.max(1280, this.scale.width));
      const py = Phaser.Math.Between(0, Math.max(720, this.scale.height));
      const p = this.add
        .ellipse(px, py, w, h, i % 3 === 0 ? 0xf6d399 : 0xe39b4f, 0)
        .setScrollFactor(0)
        .setDepth(91);
      p.setRotation(-0.18);
      this.dustParticles.push({
        gfx: p,
        speedX: Phaser.Math.Between(210, 420),
        speedY: Phaser.Math.Between(28, 86),
        baseAlpha: Phaser.Math.FloatBetween(0.18, 0.44),
        phase: Phaser.Math.FloatBetween(0, Math.PI * 2),
      });
    }

    // Camera setup & drag-panning
    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);
    this.applyResponsiveCamera(this.scale.width, this.scale.height);

    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.soundRef?.unlockAndStartBgm();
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
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        this.dragMoved = true;
        const zoom = this.cameras.main.zoom || 1;
        this.cameras.main.scrollX = this.camStartX - dx / zoom;
        this.cameras.main.scrollY = this.camStartY - dy / zoom;
      }
    });

    this.input.on('pointerup', () => {
      this.isDragging = false;
    });

    // Resize listener
    this.onResizeBound = (gameSize: Phaser.Structs.Size) => {
      this.applyResponsiveCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.onResizeBound);

    // Subscribe to SettlementSim events
    if (this.simRef) {
      this.onStateChangedBound = (snap) => this.syncFromState(snap);
      this.onActionPerformedBound = (payload) => this.playActionVisual(payload);
      this.onSeasonAdvancedBound = (payload) => this.onSeasonAdvanced(payload);

      this.simRef.on('stateChanged', this.onStateChangedBound);
      this.simRef.on('actionPerformed', this.onActionPerformedBound);
      this.simRef.on('seasonAdvanced', this.onSeasonAdvancedBound);
      this.syncFromState(this.simRef.getSnapshot());
    }

    // Initial ambient barge & caravan so title screen feels alive immediately
    this.spawnGrainBarge(false);
    this.time.delayedCall(900, () => this.spawnCamelCaravan(false));

    this.events.once('shutdown', () => {
      if (this.onResizeBound) this.scale.off('resize', this.onResizeBound);
      if (this.simRef) {
        if (this.onStateChangedBound) this.simRef.off('stateChanged', this.onStateChangedBound);
        if (this.onActionPerformedBound) this.simRef.off('actionPerformed', this.onActionPerformedBound);
        if (this.onSeasonAdvancedBound) this.simRef.off('seasonAdvanced', this.onSeasonAdvancedBound);
      }
    });
  }

  private applyResponsiveCamera(width: number, height: number): void {
    const cam = this.cameras?.main;
    if (!cam) return;
    const isPortrait = height > width * 1.05;
    // Cover the viewport cleanly without black letterbox bars
    const coverZoom = Math.max(width / WORLD_W, height / WORLD_H);
    // On portrait, keep a comfortable zoom so hubs are large & tappable while pannable
    const zoom = isPortrait ? Math.max(coverZoom, 0.78) : Math.max(coverZoom, 0.65);
    cam.setZoom(zoom);
    cam.centerOn(FOCUS_CENTER_X, FOCUS_CENTER_Y);

    if (this.sandHaze) {
      this.sandHaze.setSize(width, height);
    }
  }

  focusHub(hubId: HubId): void {
    const meta = HUB_META[hubId];
    if (!meta || !this.cameras?.main) return;
    this.cameras.main.pan(meta.mapX, meta.mapY + 25, 360, 'Sine.easeInOut');
  }

  private syncFromState(snap: SimSnapshot): void {
    this.targetSandstorm = snap.seasonType === 'sandstorm' ? 1 : 0;
    this.soundRef?.setSandstormActive(snap.seasonType === 'sandstorm' && snap.screen === 'playing');

    // Update shifting sand dunes visibility
    this.duneSprites.forEach((dune, idx) => {
      if (snap.duneBlocked) {
        dune.setVisible(true);
        this.tweens.add({
          targets: dune,
          alpha: 0.94,
          duration: 450 + idx * 120,
          ease: 'Quad.easeOut',
        });
      } else if (dune.visible) {
        this.tweens.add({
          targets: dune,
          alpha: 0,
          duration: 380,
          onComplete: () => dune.setVisible(false),
        });
      }
    });

    // Update hub selection rings & shortage alert dots
    (Object.keys(this.hubs) as HubId[]).forEach((id) => {
      const hv = this.hubs[id];
      if (!hv) return;
      const isSelected = snap.selectedHub === id;
      hv.ring.setStrokeStyle(isSelected ? 5 : 2, isSelected ? 0xffe082 : 0xf4cf76, isSelected ? 0.95 : 0.0);
      hv.ring.setFillStyle(0xf2c14e, isSelected ? 0.22 : 0.0);
      hv.sprite.setScale(isSelected ? hv.baseScale * 1.05 : hv.baseScale);

      let needsAttention = false;
      if (id === 'river_port' && snap.resources.grain < 14) needsAttention = true;
      if (id === 'caravan_gate' && (snap.duneBlocked || snap.resources.paper < 8)) needsAttention = true;
      if (id === 'oasis_wells' && (snap.resources.water < 15 || snap.wellIntegrity < 65)) needsAttention = true;
      if (id === 'festival_plaza' && snap.resources.manuscripts >= 5 && snap.resources.grain >= 14 && snap.resources.water >= 12) {
        needsAttention = true;
      }
      hv.alertDot.setVisible(snap.screen === 'playing' && needsAttention);
    });

    if (snap.selectedHub) {
      this.focusHub(snap.selectedHub);
    }
  }

  private onSeasonAdvanced(payload: {
    season: number;
    seasonType: string;
    headline: string;
    sandstorm: boolean;
  }): void {
    this.targetSandstorm = payload.sandstorm ? 1 : 0;
    if (payload.seasonType === 'flood') {
      this.spawnGrainBarge(true);
    } else if (payload.seasonType === 'trade_peak') {
      this.spawnCamelCaravan(true);
    } else if (payload.sandstorm) {
      this.soundRef?.playSfx('alert');
    }
  }

  private playActionVisual(payload: {
    actionId: string;
    hub: HubId;
    label: string;
    floatText: string;
    tokenType?: 'barge' | 'caravan' | 'manuscript' | 'water' | 'festival' | 'dune_clear';
  }): void {
    const meta = HUB_META[payload.hub];
    if (!meta) return;

    this.spawnFloatingText(meta.mapX, meta.mapY - 50, payload.floatText);

    if (payload.tokenType === 'barge') {
      this.soundRef?.playSfx('barge');
      this.spawnGrainBarge(true);
    } else if (payload.tokenType === 'caravan') {
      this.soundRef?.playSfx('caravan');
      this.spawnCamelCaravan(true);
    } else if (payload.tokenType === 'manuscript') {
      this.soundRef?.playSfx('page');
      this.spawnManuscriptBurst(meta.mapX, meta.mapY - 20, 2);
    } else if (payload.tokenType === 'water') {
      this.soundRef?.playSfx('well');
      this.spawnWaterRipple(meta.mapX, meta.mapY + 12);
    } else if (payload.tokenType === 'festival') {
      this.soundRef?.playSfx('festival');
      this.spawnManuscriptBurst(meta.mapX, meta.mapY - 24, 3);
      this.spawnFestivalGlow(meta.mapX, meta.mapY);
    } else if (payload.tokenType === 'dune_clear') {
      this.soundRef?.playSfx('well', 0.88);
    }
  }

  private spawnGrainBarge(express: boolean): void {
    const barge = this.add.image(110, 565, 'token_barge');
    barge.setScale(express ? 0.56 : 0.46);
    barge.setDepth(22);

    this.tweens.add({
      targets: barge,
      x: 495,
      y: 775,
      duration: express ? 1900 : 4800,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        this.tweens.add({
          targets: barge,
          x: 1120,
          y: 875,
          alpha: 0,
          duration: express ? 2100 : 4600,
          ease: 'Sine.easeIn',
          onComplete: () => barge.destroy(),
        });
      },
    });
  }

  private spawnCamelCaravan(express: boolean): void {
    const camel = this.add.image(1885, 225, 'token_caravan');
    camel.setScale(express ? 0.36 : 0.3);
    camel.setDepth(23);

    this.tweens.add({
      targets: camel,
      x: 1475,
      y: 355,
      duration: express ? 1800 : 4600,
      ease: 'Sine.easeInOut',
      onComplete: () => {
        this.tweens.add({
          targets: camel,
          alpha: 0,
          duration: 600,
          onComplete: () => camel.destroy(),
        });
      },
    });
  }

  private spawnManuscriptBurst(x: number, y: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const offsetX = (i - (count - 1) / 2) * 46;
      const ms = this.add.image(x + offsetX, y, 'token_manuscript');
      ms.setScale(0.24);
      ms.setDepth(45);
      this.tweens.add({
        targets: ms,
        y: y - 95,
        alpha: { from: 1, to: 0 },
        scale: 0.34,
        duration: 1350 + i * 160,
        ease: 'Cubic.easeOut',
        onComplete: () => ms.destroy(),
      });
    }
  }

  private spawnWaterRipple(x: number, y: number): void {
    for (let i = 0; i < 2; i++) {
      const ripple = this.add.circle(x, y, 28, 0x3b9ec4, 0.14);
      ripple.setStrokeStyle(4, 0x7fd8f5, 0.9);
      ripple.setDepth(35);
      this.tweens.add({
        targets: ripple,
        scale: 3.1 + i * 0.7,
        alpha: 0,
        delay: i * 220,
        duration: 950,
        ease: 'Sine.easeOut',
        onComplete: () => ripple.destroy(),
      });
    }
  }

  private spawnFestivalGlow(x: number, y: number): void {
    const glow = this.add.circle(x, y, 42, 0xffd166, 0.38);
    glow.setStrokeStyle(6, 0xffe8a3, 0.95);
    glow.setDepth(35);
    this.tweens.add({
      targets: glow,
      scale: 3.8,
      alpha: 0,
      duration: 1150,
      ease: 'Cubic.easeOut',
      onComplete: () => glow.destroy(),
    });
  }

  private spawnFloatingText(x: number, y: number, msg: string): void {
    const txt = this.add
      .text(x, y, msg, {
        fontFamily: '"Spectral", Georgia, serif',
        fontSize: '24px',
        fontStyle: 'bold',
        color: '#fff6d8',
        stroke: '#2b1b12',
        strokeThickness: 5,
      })
      .setOrigin(0.5)
      .setDepth(50);

    this.tweens.add({
      targets: txt,
      y: y - 78,
      alpha: 0,
      duration: 1650,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.1);
    this.elapsed += dt;
    this.soundRef?.update(dt);

    // Gentle ambient traffic on river & Saharan track
    this.ambientTimer += dt;
    if (this.ambientTimer >= 7.5) {
      this.ambientTimer = 0;
      if (Math.random() < 0.55) {
        this.spawnGrainBarge(false);
      } else {
        this.spawnCamelCaravan(false);
      }
    }

    // Smoothly blend amber sandstorm haze & swirling dust streaks
    this.sandstormIntensity += (this.targetSandstorm - this.sandstormIntensity) * Math.min(1, dt * 2.4);
    const pulse = 0.84 + 0.16 * Math.sin(this.elapsed * 1.45);
    if (this.sandHaze) {
      this.sandHaze.setFillStyle(0xd98028, this.sandstormIntensity * 0.34 * pulse);
    }

    const vw = this.scale.width;
    const vh = this.scale.height;
    for (const p of this.dustParticles) {
      if (this.sandstormIntensity > 0.02) {
        p.gfx.x -= p.speedX * dt;
        p.gfx.y += p.speedY * dt + Math.sin(this.elapsed * 2.1 + p.phase) * 14 * dt;
        if (p.gfx.x < -120) p.gfx.x = vw + 120;
        if (p.gfx.y > vh + 40) p.gfx.y = -20;
        p.gfx.setAlpha(p.baseAlpha * this.sandstormIntensity * pulse);
      } else {
        p.gfx.setAlpha(0);
      }
    }
  }
}

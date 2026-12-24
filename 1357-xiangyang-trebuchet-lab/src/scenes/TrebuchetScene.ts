import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import { ARM_TIERS, ASTROLABE_TIERS, STAGES } from '../data';
import {
  RELEASE_ORIGIN_X_M,
  RELEASE_ORIGIN_Y_M,
  TrajectoryPoint,
  computeInitialVelocity,
  isOverloaded,
  predictTrajectory,
  stepProjectile,
} from '../physics';
import { ShotOutcome, StageConfig, TargetConfig, TrebuchetParams, UpgradeState } from '../types';
import { GameAudio } from '../audio';

interface LiveTarget {
  config: TargetConfig;
  hp: number;
  destroyed: boolean;
  sprite: Phaser.GameObjects.Sprite;
  labelText: Phaser.GameObjects.Text;
  hpGfx: Phaser.GameObjects.Graphics;
  baseY: number;
  bobPhase: number;
}

interface FloatingParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  color: number;
  alpha: number;
  life: number;
  maxLife: number;
  gravity: number;
}

interface WindRibbon {
  x: number;
  y: number;
  length: number;
  speedScale: number;
  alpha: number;
}

type ArmAnimPhase = 'idle' | 'swing' | 'release' | 'recover' | 'snapped';

export class TrebuchetScene extends Phaser.Scene {
  public eventsBus!: EventEmitter;
  public audio!: GameAudio;

  // World coordinate mapping (0..300 meters -> responsive canvas region)
  private worldMinX = -22;
  private worldMaxX = 296;
  private pxPerMeter = 3.5;
  private originScreenX = 120;
  private waterlineScreenY = 500;

  // Game state synced with controller
  private stageIndex = 0;
  private stage: StageConfig = STAGES[0];
  private windMs = 0;
  private shotsLeft = 6;
  private params: TrebuchetParams = { massKg: 420, slingM: 3.6, angleDeg: 44 };
  private upgrades: UpgradeState = { armTier: 0, astrolabeTier: 0, slingTier: 0 };

  // Display objects
  private bgImage!: Phaser.GameObjects.Image;
  private riverGfx!: Phaser.GameObjects.Graphics;
  private rulerLabels: Phaser.GameObjects.Text[] = [];
  private fogGfx!: Phaser.GameObjects.Graphics;
  private windGfx!: Phaser.GameObjects.Graphics;
  private arcGfx!: Phaser.GameObjects.Graphics;
  private trebuchetFrame!: Phaser.GameObjects.Image;
  private trebuchetArmGfx!: Phaser.GameObjects.Graphics;
  private projectileSprite!: Phaser.GameObjects.Image;
  private trailGfx!: Phaser.GameObjects.Graphics;
  private fxGfx!: Phaser.GameObjects.Graphics;
  private targets: LiveTarget[] = [];

  // Animation & projectile state
  private armPhase: ArmAnimPhase = 'idle';
  private armTimer = 0;
  private armAngleRad = -2.35; // Cocked back position
  private projectileState: TrajectoryPoint | null = null;
  private projectileTrail: { x: number; y: number }[] = [];
  private lastShotTrail: { x: number; y: number }[] = [];
  private particles: FloatingParticle[] = [];
  private windRibbons: WindRibbon[] = [];
  private simTime = 0;
  private isPaused = false;
  private isDraggingAim = false;
  private dragStartPointer = { x: 0, y: 0 };
  private dragStartParams: TrebuchetParams = { massKg: 420, slingM: 3.6, angleDeg: 44 };
  private shotCounter = 0;

  constructor() {
    super({ key: 'TrebuchetScene' });
  }

  init(data: { eventsBus: EventEmitter; audio: GameAudio }): void {
    this.eventsBus = data.eventsBus;
    this.audio = data.audio;
    this.armPhase = 'idle';
    this.projectileState = null;
    this.projectileTrail = [];
    this.lastShotTrail = [];
    this.particles = [];
    this.isDraggingAim = false;
    this.simTime = 0;
  }

  preload(): void {
    this.load.image('bg_river', 'assets/backgrounds/river_parchment.png');
    this.load.image('trebuchet_frame', 'assets/sprites/trebuchet_frame.png');
    this.load.image('stone_boulder', 'assets/sprites/stone_boulder.png');
    this.load.spritesheet('target_barge', 'assets/sprites/target_barge_2x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('target_watchtower', 'assets/sprites/target_watchtower_2x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('target_wall', 'assets/sprites/target_wall_2x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
  }

  create(): void {
    this.bgImage = this.add.image(0, 0, 'bg_river').setOrigin(0.5, 0.5).setDepth(0);
    this.riverGfx = this.add.graphics().setDepth(2);
    this.windGfx = this.add.graphics().setDepth(4);
    this.arcGfx = this.add.graphics().setDepth(6);
    this.trailGfx = this.add.graphics().setDepth(7);

    // Distance ruler labels (50m..250m)
    this.rulerLabels = [];
    for (let m = 50; m <= 250; m += 50) {
      const txt = this.add
        .text(0, 0, `${m}m`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#3f3022',
          backgroundColor: 'rgba(244, 231, 205, 0.72)',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 0)
        .setDepth(5);
      this.rulerLabels.push(txt);
    }

    this.trebuchetFrame = this.add.image(0, 0, 'trebuchet_frame').setOrigin(0.5, 0.92).setDepth(10);
    this.trebuchetArmGfx = this.add.graphics().setDepth(11);

    this.projectileSprite = this.add
      .image(0, 0, 'stone_boulder')
      .setOrigin(0.5, 0.5)
      .setDepth(14)
      .setVisible(false);

    this.fogGfx = this.add.graphics().setDepth(16);
    this.fxGfx = this.add.graphics().setDepth(18);

    // Seed wind ribbons
    this.windRibbons = [];
    for (let i = 0; i < 16; i++) {
      this.windRibbons.push({
        x: Math.random(),
        y: 0.14 + Math.random() * 0.54,
        length: 36 + Math.random() * 64,
        speedScale: 0.75 + Math.random() * 0.65,
        alpha: 0.18 + Math.random() * 0.22,
      });
    }

    // Direct canvas touch/mouse aiming near the trebuchet
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.isPaused || this.isFiring()) return;
      const distToTreb = Phaser.Math.Distance.Between(
        pointer.x,
        pointer.y,
        this.originScreenX,
        this.waterlineScreenY - 36
      );
      if (distToTreb < Math.max(140, this.scale.width * 0.25)) {
        this.isDraggingAim = true;
        this.dragStartPointer = { x: pointer.x, y: pointer.y };
        this.dragStartParams = { ...this.params };
      }
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDraggingAim || !pointer.isDown) return;
      const dx = pointer.x - this.dragStartPointer.x;
      const dy = this.dragStartPointer.y - pointer.y;
      const nextAngle = Phaser.Math.Clamp(Math.round(this.dragStartParams.angleDeg + dy * 0.16), 22, 64);
      const nextMass = Phaser.Math.Clamp(
        Math.round((this.dragStartParams.massKg + dx * 3.5) / 10) * 10,
        150,
        2200
      );
      if (nextAngle !== this.params.angleDeg || nextMass !== this.params.massKg) {
        this.params = { ...this.params, angleDeg: nextAngle, massKg: nextMass };
        this.eventsBus.emit('params-changed-from-world', { ...this.params });
        this.audio.play('ratchet', { volume: 0.22, jitter: 0.08, minGapMs: 70 });
      }
    });

    this.input.on('pointerup', () => {
      this.isDraggingAim = false;
    });

    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.scale.off('resize', this.handleResize, this);
    });

    this.updateLayout(this.scale.width, this.scale.height);
    this.loadStage(0, this.upgrades);
    this.eventsBus.emit('scene-ready');
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    this.updateLayout(gameSize.width, gameSize.height);
  }

  private updateLayout(width: number, height: number): void {
    if (!this.bgImage) return;

    // Cover background cleanly
    const bgScale = Math.max(width / this.bgImage.width, height / this.bgImage.height);
    this.bgImage.setPosition(width * 0.5, height * 0.5).setScale(bgScale);

    // Reserve safe vertical zones for Top HUD and Bottom Workbench
    const isShortLandscape = height < 460;
    const isNarrowPortrait = width < 560;
    const topReserve = isShortLandscape ? 50 : isNarrowPortrait ? 130 : 64;
    const bottomReserve = isShortLandscape ? 92 : isNarrowPortrait ? 285 : 126;
    const playableHeight = Math.max(150, height - topReserve - bottomReserve);

    this.waterlineScreenY = topReserve + playableHeight * 0.84;

    const sidePad = Math.max(16, width * 0.035);
    const usableWidth = Math.max(240, width - sidePad * 2);
    const spanMeters = this.worldMaxX - this.worldMinX;
    this.pxPerMeter = usableWidth / spanMeters;
    this.originScreenX = sidePad - this.worldMinX * this.pxPerMeter;

    // Scale trebuchet frame proportionally to world meters (frame ~ 15m tall visually)
    const desiredTrebH = Phaser.Math.Clamp(this.pxPerMeter * 22, 54, 150);
    const frameScale = desiredTrebH / 362; // body height in trebuchet_frame.png is 362px
    this.trebuchetFrame.setPosition(this.metersToScreenX(0), this.waterlineScreenY + 2).setScale(frameScale);

    // Scale boulder proportionally
    const boulderPx = Phaser.Math.Clamp(this.pxPerMeter * 4.4, 12, 26);
    this.projectileSprite.setScale(boulderPx / 245);

    // Reposition distance markers
    for (let i = 0; i < this.rulerLabels.length; i++) {
      const m = (i + 1) * 50;
      const sx = this.metersToScreenX(m);
      this.rulerLabels[i].setPosition(sx, this.waterlineScreenY + 8);
      this.rulerLabels[i].setVisible(width >= 480 || m % 100 === 0);
    }

    this.layoutTargets();
  }

  private metersToScreenX(meters: number): number {
    return this.originScreenX + meters * this.pxPerMeter;
  }

  private metersToScreenY(meters: number): number {
    // Slightly accentuate vertical height on narrow portrait viewports so arcs read clearly
    const verticalBoost = this.scale.width < 560 ? 1.35 : 1.08;
    return this.waterlineScreenY - meters * this.pxPerMeter * verticalBoost;
  }

  public loadStage(index: number, upgrades: UpgradeState): void {
    this.stageIndex = Phaser.Math.Clamp(index, 0, STAGES.length - 1);
    this.stage = STAGES[this.stageIndex];
    this.upgrades = { ...upgrades };
    this.shotsLeft = this.stage.shotsAllowed;
    this.windMs = this.stage.windBaseMs;
    this.shotCounter = 0;
    this.armPhase = 'idle';
    this.armTimer = 0;
    this.armAngleRad = -2.35;
    this.projectileState = null;
    this.projectileSprite.setVisible(false);
    this.projectileTrail = [];
    this.lastShotTrail = [];

    // Clear previous target sprites
    for (const t of this.targets) {
      t.sprite.destroy();
      t.labelText.destroy();
      t.hpGfx.destroy();
    }
    this.targets = [];

    // Build stage targets
    for (const cfg of this.stage.targets) {
      const key =
        cfg.kind === 'barge'
          ? 'target_barge'
          : cfg.kind === 'watchtower'
            ? 'target_watchtower'
            : 'target_wall';
      const sprite = this.add.sprite(0, 0, key, 0).setOrigin(0.5, 0.94).setDepth(9);
      const labelText = this.add
        .text(0, 0, `${cfg.label} (${cfg.xMeters}m)`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#241c15',
          backgroundColor: 'rgba(246, 235, 212, 0.85)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5, 1)
        .setDepth(13);
      const hpGfx = this.add.graphics().setDepth(13);

      this.targets.push({
        config: cfg,
        hp: cfg.hp,
        destroyed: false,
        sprite,
        labelText,
        hpGfx,
        baseY: this.waterlineScreenY,
        bobPhase: Math.random() * Math.PI * 2,
      });
    }

    this.layoutTargets();
    this.emitHudSync();
  }

  private layoutTargets(): void {
    for (const t of this.targets) {
      const sx = this.metersToScreenX(t.config.xMeters);
      const baseY = t.config.isWater ? this.waterlineScreenY + 4 : this.waterlineScreenY - 1;
      t.baseY = baseY;

      let scale = 0.2;
      if (t.config.kind === 'barge') {
        const targetW = Phaser.Math.Clamp(t.config.widthMeters * this.pxPerMeter * 1.45, 58, 150);
        scale = targetW / 349; // body width in target_barge_2x1
      } else if (t.config.kind === 'watchtower') {
        const targetH = Phaser.Math.Clamp(t.config.heightMeters * this.pxPerMeter * 1.25, 56, 150);
        scale = targetH / 318; // body height in target_watchtower_2x1
      } else {
        const targetW = Phaser.Math.Clamp(t.config.widthMeters * this.pxPerMeter * 1.55, 68, 170);
        scale = targetW / 302; // body width in target_wall_2x1
      }

      t.sprite.setPosition(sx, baseY).setScale(scale);
      const topOffset =
        t.config.kind === 'barge'
          ? 180 * scale
          : t.config.kind === 'watchtower'
            ? 320 * scale
            : 280 * scale;
      t.labelText.setPosition(sx, baseY - topOffset - 8);
      t.labelText.setVisible(!t.destroyed);
      this.drawTargetHp(t, sx, baseY - topOffset - 2);
    }
  }

  private drawTargetHp(t: LiveTarget, sx: number, y: number): void {
    t.hpGfx.clear();
    if (t.destroyed || t.config.hp <= 1) return;
    const pipW = 14;
    const gap = 4;
    const totalW = t.config.hp * pipW + (t.config.hp - 1) * gap;
    const startX = sx - totalW / 2;
    for (let i = 0; i < t.config.hp; i++) {
      const filled = i < t.hp;
      t.hpGfx.fillStyle(filled ? 0xb5372a : 0xcab693, 1);
      t.hpGfx.lineStyle(1.5, 0x241c15, 1);
      t.hpGfx.fillRect(startX + i * (pipW + gap), y - 6, pipW, 6);
      t.hpGfx.strokeRect(startX + i * (pipW + gap), y - 6, pipW, 6);
    }
  }

  public setParams(params: TrebuchetParams): void {
    this.params = { ...params };
  }

  public setUpgrades(upgrades: UpgradeState): void {
    this.upgrades = { ...upgrades };
  }

  public setPaused(paused: boolean): void {
    this.isPaused = paused;
  }

  public isFiring(): boolean {
    return this.armPhase !== 'idle' || this.projectileState !== null;
  }

  public getTargetsRemaining(): number {
    return this.targets.filter((t) => !t.destroyed).length;
  }

  public getShotsLeft(): number {
    return this.shotsLeft;
  }

  public getWindMs(): number {
    return this.windMs;
  }

  public getStageConfig(): StageConfig {
    return this.stage;
  }

  public getTrebuchetScreenPos(): { x: number; y: number } {
    return { x: this.originScreenX, y: this.waterlineScreenY };
  }

  public fire(): boolean {
    if (this.isPaused || this.isFiring() || this.shotsLeft <= 0) return false;
    if (this.getTargetsRemaining() === 0) return false;

    // Check structural beam load limit
    if (isOverloaded(this.params, this.upgrades)) {
      this.armPhase = 'snapped';
      this.armTimer = 0;
      this.audio.play('snap', { volume: 0.9 });
      this.cameras.main.shake(220, 0.008);
      this.spawnParticles(this.metersToScreenX(0), this.metersToScreenY(10), 18, 0x7d532d, 160);
      this.spawnFloatingText(
        this.metersToScreenX(18),
        this.metersToScreenY(18),
        'ARM OVERLOADED! Lower mass or upgrade arm',
        '#b52a2a'
      );
      this.eventsBus.emit('shot-outcome', {
        hitTarget: false,
        destroyedTarget: false,
        landingMeters: 0,
        nearestTargetDeltaMeters: 0,
        pointsAwarded: 0,
        overloaded: true,
      } satisfies ShotOutcome);
      return true;
    }

    this.shotsLeft -= 1;
    this.shotCounter += 1;
    this.armPhase = 'swing';
    this.armTimer = 0;
    this.projectileTrail = [];
    this.audio.play('drop', { volume: 0.85 });
    this.emitHudSync();
    return true;
  }

  public stepSimulation(dt: number): void {
    if (this.isPaused) return;
    this.simTime += dt;

    // Bob water targets gently
    for (const t of this.targets) {
      if (t.config.isWater && !t.destroyed) {
        const bob = Math.sin(this.simTime * 2.1 + t.bobPhase) * 2.5;
        t.sprite.y = t.baseY + bob;
      }
    }

    // Update wind ribbons
    const windSpeedNorm = this.windMs === 0 ? 0.015 : this.windMs * 0.022;
    for (const r of this.windRibbons) {
      r.x += windSpeedNorm * r.speedScale * dt;
      if (r.x > 1.15) r.x = -0.15;
      if (r.x < -0.15) r.x = 1.15;
    }

    // Update trebuchet arm animation
    const targetReleaseRad = -Math.PI * 0.5 + ((45 - this.params.angleDeg) * Math.PI) / 180 * 0.35;
    if (this.armPhase === 'swing') {
      this.armTimer += dt;
      const dur = 0.28;
      const p = Phaser.Math.Clamp(this.armTimer / dur, 0, 1);
      const eased = p * p * (3 - 2 * p);
      this.armAngleRad = Phaser.Math.Linear(-2.35, targetReleaseRad, eased);
      if (p >= 1) {
        this.launchProjectile();
        this.armPhase = 'release';
        this.armTimer = 0;
      }
    } else if (this.armPhase === 'release') {
      this.armTimer += dt;
      const dur = 0.32;
      const p = Phaser.Math.Clamp(this.armTimer / dur, 0, 1);
      this.armAngleRad = Phaser.Math.Linear(targetReleaseRad, -0.55, p);
      if (p >= 1 && !this.projectileState) {
        this.armPhase = 'recover';
        this.armTimer = 0;
      }
    } else if (this.armPhase === 'recover') {
      this.armTimer += dt;
      const dur = 0.5;
      const p = Phaser.Math.Clamp(this.armTimer / dur, 0, 1);
      this.armAngleRad = Phaser.Math.Linear(-0.55, -2.35, p);
      if (p >= 1) {
        this.armPhase = 'idle';
        this.armAngleRad = -2.35;
      }
    } else if (this.armPhase === 'snapped') {
      this.armTimer += dt;
      this.armAngleRad = -2.35 + Math.sin(this.armTimer * 35) * 0.08 * Math.max(0, 1 - this.armTimer);
      if (this.armTimer >= 0.9) {
        this.armPhase = 'idle';
        this.armAngleRad = -2.35;
      }
    }

    // Step active projectile in sub-steps for crisp collision
    if (this.projectileState) {
      const subSteps = 4;
      const subDt = dt / subSteps;
      let impacted = false;
      for (let i = 0; i < subSteps; i++) {
        this.projectileState = stepProjectile(
          this.projectileState,
          subDt,
          this.windMs,
          this.stage.dragFactor
        );
        if (this.checkProjectileCollision(this.projectileState)) {
          impacted = true;
          break;
        }
      }

      if (!impacted && this.projectileState) {
        this.projectileTrail.push({ x: this.projectileState.x, y: this.projectileState.y });
        if (this.projectileTrail.length > 260) this.projectileTrail.shift();
        this.projectileSprite
          .setPosition(
            this.metersToScreenX(this.projectileState.x),
            this.metersToScreenY(this.projectileState.y)
          )
          .setRotation(this.projectileSprite.rotation + dt * 9);
      }
    }

    // Update particles
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const p = this.particles[i];
      p.life += dt;
      if (p.life >= p.maxLife) {
        this.particles.splice(i, 1);
        continue;
      }
      p.vy += p.gravity * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
    }
  }

  private launchProjectile(): void {
    const { vx, vy } = computeInitialVelocity(this.params, this.upgrades);
    this.projectileState = {
      x: RELEASE_ORIGIN_X_M,
      y: RELEASE_ORIGIN_Y_M,
      vx,
      vy,
      t: 0,
    };
    this.projectileSprite
      .setPosition(
        this.metersToScreenX(RELEASE_ORIGIN_X_M),
        this.metersToScreenY(RELEASE_ORIGIN_Y_M)
      )
      .setVisible(true);
    this.audio.play('whoosh', { volume: 0.85 });
  }

  private checkProjectileCollision(p: TrajectoryPoint): boolean {
    // 1. Check live targets
    for (const t of this.targets) {
      if (t.destroyed) continue;
      const halfW = t.config.widthMeters * 0.56;
      const minX = t.config.xMeters - halfW;
      const maxX = t.config.xMeters + halfW;
      if (p.x >= minX && p.x <= maxX && p.y <= t.config.heightMeters && p.y >= -2) {
        this.resolveImpact(p, t);
        return true;
      }
    }

    // 2. Waterline / riverbank impact
    if (p.y <= 0 || p.x > this.worldMaxX + 40) {
      this.resolveImpact(p, null);
      return true;
    }

    return false;
  }

  private resolveImpact(p: TrajectoryPoint, hitTarget: LiveTarget | null): void {
    const sx = this.metersToScreenX(p.x);
    const sy = this.metersToScreenY(Math.max(0, p.y));
    this.lastShotTrail = [...this.projectileTrail];
    this.projectileState = null;
    this.projectileSprite.setVisible(false);

    if (this.armPhase === 'release') {
      this.armPhase = 'recover';
      this.armTimer = 0;
    }

    let pointsAwarded = 0;
    let destroyedTarget = false;

    if (hitTarget) {
      hitTarget.hp -= 1;
      const isStone = hitTarget.config.kind === 'wall';
      this.audio.play(isStone ? 'impact_stone' : 'impact_wood', { volume: 0.92 });
      this.cameras.main.shake(200, 0.007);
      this.spawnParticles(sx, sy, 22, isStone ? 0x8a7d6d : 0x7d4c27, 210);
      this.spawnParticles(sx, sy, 10, 0xb5372a, 130);

      if (hitTarget.hp <= 0) {
        hitTarget.destroyed = true;
        destroyedTarget = true;
        hitTarget.sprite.setFrame(1);
        hitTarget.labelText.setVisible(false);
        hitTarget.hpGfx.clear();
        pointsAwarded = hitTarget.config.points;
        this.spawnFloatingText(sx, sy - 26, `DIRECT HIT! +${pointsAwarded} EP`, '#2e6b4f');
      } else {
        pointsAwarded = Math.round(hitTarget.config.points * 0.35);
        this.layoutTargets();
        this.spawnFloatingText(sx, sy - 26, `WALL CRACKED! +${pointsAwarded} EP`, '#9c6b30');
      }
    } else {
      const hitWater = p.x < 218;
      this.audio.play(hitWater ? 'splash' : 'impact_stone', { volume: 0.8 });
      this.spawnParticles(sx, this.waterlineScreenY, 20, hitWater ? 0x5c7c8c : 0x8a775d, 190);

      // Compute nearest surviving target delta for educational calibration feedback
      const nearest = this.findNearestActiveTarget(p.x);
      if (nearest) {
        const delta = Math.round(p.x - nearest.config.xMeters);
        const dir = delta < 0 ? `${Math.abs(delta)}m SHORT` : `${delta}m LONG`;
        this.spawnFloatingText(sx, this.waterlineScreenY - 22, `${Math.round(p.x)}m · ${dir}`, '#594736');
      } else {
        this.spawnFloatingText(sx, this.waterlineScreenY - 22, `${Math.round(p.x)}m`, '#594736');
      }
    }

    // Shift wind slightly for stages with dynamic wind fronts
    if (this.stage.windShiftMs > 0 && this.getTargetsRemaining() > 0 && this.shotsLeft > 0) {
      const wave = Math.sin(this.shotCounter * 1.9 + this.stage.id);
      this.windMs = Math.round((this.stage.windBaseMs + wave * this.stage.windShiftMs) * 10) / 10;
    }

    const nearest = this.findNearestActiveTarget(p.x);
    const nearestDelta = nearest ? p.x - nearest.config.xMeters : 0;

    this.emitHudSync();
    this.eventsBus.emit('shot-outcome', {
      hitTarget: Boolean(hitTarget),
      destroyedTarget,
      targetLabel: hitTarget?.config.label,
      landingMeters: p.x,
      nearestTargetDeltaMeters: nearestDelta,
      pointsAwarded,
      overloaded: false,
    } satisfies ShotOutcome);
  }

  private findNearestActiveTarget(xMeters: number): LiveTarget | null {
    let best: LiveTarget | null = null;
    let bestDist = Infinity;
    for (const t of this.targets) {
      if (t.destroyed) continue;
      const d = Math.abs(t.config.xMeters - xMeters);
      if (d < bestDist) {
        bestDist = d;
        best = t;
      }
    }
    return best;
  }

  private spawnParticles(x: number, y: number, count: number, color: number, speed: number): void {
    for (let i = 0; i < count; i++) {
      const ang = -Math.PI * (0.12 + Math.random() * 0.76);
      const spd = speed * (0.45 + Math.random() * 0.75);
      this.particles.push({
        x,
        y,
        vx: Math.cos(ang) * spd,
        vy: Math.sin(ang) * spd,
        size: 2.5 + Math.random() * 4,
        color,
        alpha: 0.9,
        life: 0,
        maxLife: 0.45 + Math.random() * 0.45,
        gravity: 390,
      });
    }
  }

  private spawnFloatingText(x: number, y: number, message: string, color: string): void {
    const clampedX = Phaser.Math.Clamp(x, 86, this.scale.width - 86);
    const clampedY = Phaser.Math.Clamp(y, 82, this.scale.height - 130);
    const txt = this.add
      .text(clampedX, clampedY, message, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '15px',
        fontStyle: 'bold',
        color,
        backgroundColor: 'rgba(246, 235, 212, 0.92)',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(22);

    this.tweens.add({
      targets: txt,
      y: clampedY - 38,
      alpha: 0,
      duration: 1850,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private emitHudSync(): void {
    this.eventsBus.emit('hud-sync', {
      stageIndex: this.stageIndex,
      stage: this.stage,
      targetsRemaining: this.getTargetsRemaining(),
      targetsTotal: this.targets.length,
      shotsLeft: this.shotsLeft,
      windMs: this.windMs,
    });
  }

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
    this.renderScene();
  }

  private renderScene(): void {
    this.drawRiverAndRuler();
    this.drawWindRibbons();
    this.drawTrajectoryArc();
    this.drawTrebuchetMechanism();
    this.drawTrails();
    this.drawFog();
    this.drawParticles();
  }

  private drawRiverAndRuler(): void {
    const w = this.scale.width;
    const h = this.scale.height;
    this.riverGfx.clear();

    const leftBankEnd = this.metersToScreenX(24);
    const farBankStart = this.metersToScreenX(166);

    // Subtle ink-wash river water surface across full lower channel
    this.riverGfx.fillStyle(0x6b828a, 0.22);
    this.riverGfx.fillRect(0, this.waterlineScreenY, w, h - this.waterlineScreenY);

    // Left riverbank sloped earthen embankment under trebuchet
    this.riverGfx.fillStyle(0xcab693, 0.88);
    this.riverGfx.beginPath();
    this.riverGfx.moveTo(0, this.waterlineScreenY - 4);
    this.riverGfx.lineTo(leftBankEnd, this.waterlineScreenY - 4);
    this.riverGfx.lineTo(leftBankEnd + 36, this.waterlineScreenY + 12);
    this.riverGfx.lineTo(leftBankEnd + 22, h);
    this.riverGfx.lineTo(0, h);
    this.riverGfx.closePath();
    this.riverGfx.fillPath();

    this.riverGfx.lineStyle(2, 0x3f3022, 0.8);
    this.riverGfx.beginPath();
    this.riverGfx.moveTo(0, this.waterlineScreenY - 4);
    this.riverGfx.lineTo(leftBankEnd, this.waterlineScreenY - 4);
    this.riverGfx.lineTo(leftBankEnd + 36, this.waterlineScreenY + 12);
    this.riverGfx.strokePath();

    // Far eastern shore sloped embankment under watchtower / fortress walls
    this.riverGfx.fillStyle(0xcab693, 0.82);
    this.riverGfx.beginPath();
    this.riverGfx.moveTo(w, this.waterlineScreenY - 3);
    this.riverGfx.lineTo(farBankStart, this.waterlineScreenY - 3);
    this.riverGfx.lineTo(farBankStart - 34, this.waterlineScreenY + 12);
    this.riverGfx.lineTo(farBankStart - 20, h);
    this.riverGfx.lineTo(w, h);
    this.riverGfx.closePath();
    this.riverGfx.fillPath();

    this.riverGfx.lineStyle(1.8, 0x3f3022, 0.72);
    this.riverGfx.beginPath();
    this.riverGfx.moveTo(w, this.waterlineScreenY - 3);
    this.riverGfx.lineTo(farBankStart, this.waterlineScreenY - 3);
    this.riverGfx.lineTo(farBankStart - 34, this.waterlineScreenY + 12);
    this.riverGfx.strokePath();

    // Waterline ink stroke & gentle animated woodblock ripples
    this.riverGfx.lineStyle(1.4, 0x3b4d54, 0.55);
    this.riverGfx.lineBetween(leftBankEnd + 16, this.waterlineScreenY + 3, farBankStart - 16, this.waterlineScreenY + 3);

    this.riverGfx.lineStyle(1, 0x3b4d54, 0.34);
    const channelSpan = Math.max(80, farBankStart - leftBankEnd - 44);
    for (let i = 0; i < 9; i++) {
      const rx = leftBankEnd + 22 + ((i * 57 + this.simTime * (12 + this.windMs * 1.4)) % channelSpan);
      const ry = this.waterlineScreenY + 11 + (i % 3) * 11;
      this.riverGfx.lineBetween(rx, ry, rx + 26, ry);
    }

    // Schematic distance tick marks along waterline
    this.riverGfx.lineStyle(1.5, 0x4a3928, 0.7);
    for (let m = 50; m <= 250; m += 50) {
      const sx = this.metersToScreenX(m);
      this.riverGfx.lineBetween(sx, this.waterlineScreenY - 4, sx, this.waterlineScreenY + 6);
    }
  }

  private drawWindRibbons(): void {
    this.windGfx.clear();
    if (Math.abs(this.windMs) < 0.2) return;
    const w = this.scale.width;
    const h = this.waterlineScreenY;
    const dir = Math.sign(this.windMs);
    const strength = Math.min(1, Math.abs(this.windMs) / 8);

    for (const r of this.windRibbons) {
      const sx = r.x * w;
      const sy = r.y * h;
      const len = r.length * (0.7 + strength * 0.7);
      this.windGfx.lineStyle(1.5, 0x344d67, r.alpha * (0.5 + strength * 0.6));
      this.windGfx.beginPath();
      this.windGfx.moveTo(sx, sy);
      this.windGfx.lineTo(sx + dir * len * 0.5, sy + Math.sin(this.simTime * 3 + r.y * 12) * 3);
      this.windGfx.lineTo(sx + dir * len, sy);
      this.windGfx.strokePath();
      // Small arrowhead tip
      this.windGfx.lineBetween(sx + dir * len, sy, sx + dir * (len - 6), sy - 3);
      this.windGfx.lineBetween(sx + dir * len, sy, sx + dir * (len - 6), sy + 3);
    }
  }

  private drawTrajectoryArc(): void {
    this.arcGfx.clear();
    if (this.armPhase === 'snapped') return;

    const astrolabe = ASTROLABE_TIERS[Math.min(this.upgrades.astrolabeTier, ASTROLABE_TIERS.length - 1)];
    const overloaded = isOverloaded(this.params, this.upgrades);

    // Effective wind visibility scales with astrolabe tier
    const shownWind = this.windMs * astrolabe.windSight;
    const pred = predictTrajectory(this.params, this.upgrades, shownWind, this.stage.dragFactor, 0.09);

    // Arc length visible before fog fades it out
    const fogPenalty = this.stage.fogDensity * (1 - astrolabe.arcClarity * 0.72);
    const maxVisibleFraction = Phaser.Math.Clamp(astrolabe.arcClarity - fogPenalty * 0.45, 0.34, 1.0);
    const totalPts = pred.points.length;
    const visiblePts = Math.max(4, Math.floor(totalPts * maxVisibleFraction));

    const arcColor = overloaded ? 0xb52a2a : 0xb5372a;

    // Draw clean woodblock dashed parabolic arc
    for (let i = 0; i < visiblePts - 1; i++) {
      const a = pred.points[i];
      const b = pred.points[i + 1];
      const frac = i / Math.max(1, visiblePts - 1);
      const alpha = (overloaded ? 0.45 : 0.85) * (1 - frac * (1 - maxVisibleFraction) * 0.85);
      if (i % 2 === 0) {
        this.arcGfx.lineStyle(2.2, arcColor, alpha);
        this.arcGfx.lineBetween(
          this.metersToScreenX(a.x),
          this.metersToScreenY(a.y),
          this.metersToScreenX(b.x),
          this.metersToScreenY(b.y)
        );
      }
    }

    // Draw apex compass pip if visible
    const apexSx = this.metersToScreenX(pred.apexX);
    const apexSy = this.metersToScreenY(pred.apexY);
    if (apexSy > 48) {
      this.arcGfx.fillStyle(0x241c15, 0.65);
      this.arcGfx.fillCircle(apexSx, apexSy, 3);
    }

    // Draw landing reticle when arc reaches close to full visibility
    if (maxVisibleFraction >= 0.78 && !overloaded) {
      const lx = this.metersToScreenX(pred.landingX);
      const ly = this.waterlineScreenY;
      this.arcGfx.lineStyle(1.8, 0xb5372a, 0.75);
      this.arcGfx.strokeCircle(lx, ly, 7);
      this.arcGfx.lineBetween(lx - 11, ly, lx + 11, ly);
      this.arcGfx.lineBetween(lx, ly - 11, lx, ly + 11);
    }
  }

  private drawTrebuchetMechanism(): void {
    this.trebuchetArmGfx.clear();
    const frameScale = this.trebuchetFrame.scaleX;
    // Fulcrum axle hub sits near top apex of trebuchet_frame.png (y=170 in 512px texture, originY=0.92 -> 471px)
    const pivotX = this.trebuchetFrame.x;
    const pivotY = this.trebuchetFrame.y - (471 - 170) * frameScale;

    const longArmLen = 195 * frameScale;
    const shortArmLen = 72 * frameScale;

    const cos = Math.cos(this.armAngleRad);
    const sin = Math.sin(this.armAngleRad);
    const tipX = pivotX + cos * longArmLen;
    const tipY = pivotY + sin * longArmLen;
    const cwPivotX = pivotX - cos * shortArmLen;
    const cwPivotY = pivotY - sin * shortArmLen;

    const overloaded = isOverloaded(this.params, this.upgrades);
    const armTier = this.upgrades.armTier;
    const beamColors = [0x8c6239, 0x6e543b, 0x7a5429, 0x4e3723];
    const bandColors = [0x3b2c20, 0x484d52, 0xb58636, 0xb5372a];
    const beamColor = overloaded ? 0xb52a2a : beamColors[Math.min(armTier, beamColors.length - 1)];
    const beamWidth = Math.max(4, (10 + armTier * 2.5) * frameScale);

    // Throwing beam
    this.trebuchetArmGfx.lineStyle(beamWidth + 2, 0x241c15, 1);
    this.trebuchetArmGfx.lineBetween(cwPivotX, cwPivotY, tipX, tipY);
    this.trebuchetArmGfx.lineStyle(beamWidth, beamColor, 1);
    this.trebuchetArmGfx.lineBetween(cwPivotX, cwPivotY, tipX, tipY);

    // Metal reinforcement bands for upgraded arms
    if (armTier >= 1) {
      this.trebuchetArmGfx.lineStyle(beamWidth + 3, bandColors[armTier], 1);
      for (const frac of [0.22, 0.55]) {
        const bx = Phaser.Math.Linear(pivotX, tipX, frac);
        const by = Phaser.Math.Linear(pivotY, tipY, frac);
        this.trebuchetArmGfx.lineBetween(bx - cos * 3, by - sin * 3, bx + cos * 3, by + sin * 3);
      }
    }

    // Hanging Counterweight Box (scales visually with massKg)
    const cwRatio = Phaser.Math.Clamp((this.params.massKg - 150) / 2050, 0, 1);
    const cwW = Math.max(12, (24 + cwRatio * 24) * frameScale * 1.4);
    const cwH = Math.max(12, (22 + cwRatio * 22) * frameScale * 1.4);
    const hangerLen = Math.max(10, 26 * frameScale);
    const boxTopY = cwPivotY + hangerLen;

    this.trebuchetArmGfx.lineStyle(2, 0x241c15, 1);
    this.trebuchetArmGfx.lineBetween(cwPivotX, cwPivotY, cwPivotX, boxTopY);
    this.trebuchetArmGfx.fillStyle(overloaded ? 0xc4483a : 0x7d5a38, 1);
    this.trebuchetArmGfx.fillRect(cwPivotX - cwW / 2, boxTopY, cwW, cwH);
    this.trebuchetArmGfx.strokeRect(cwPivotX - cwW / 2, boxTopY, cwW, cwH);
    // Cross-brace on counterweight box
    this.trebuchetArmGfx.lineStyle(1, 0x241c15, 0.7);
    this.trebuchetArmGfx.lineBetween(cwPivotX - cwW / 2, boxTopY, cwPivotX + cwW / 2, boxTopY + cwH);
    this.trebuchetArmGfx.lineBetween(cwPivotX + cwW / 2, boxTopY, cwPivotX - cwW / 2, boxTopY + cwH);

    // Dynamic Rope Sling (visible length scales with params.slingM)
    const slingPx = Phaser.Math.Clamp(this.params.slingM * 22 * frameScale, 16, 110);
    if (this.armPhase === 'idle' || this.armPhase === 'swing' || this.armPhase === 'snapped') {
      const pouchX = this.armPhase === 'idle' ? tipX - slingPx * 0.55 : tipX - cos * slingPx * 0.6;
      const pouchY =
        this.armPhase === 'idle'
          ? Math.min(this.waterlineScreenY - 4, tipY + slingPx * 0.8)
          : tipY - sin * slingPx * 0.6;
      this.trebuchetArmGfx.lineStyle(2, 0x4a3826, 0.95);
      this.trebuchetArmGfx.lineBetween(tipX, tipY, pouchX, pouchY);
      // Stone seated in sling pouch
      this.trebuchetArmGfx.fillStyle(0x7c7264, 1);
      this.trebuchetArmGfx.lineStyle(1.5, 0x241c15, 1);
      this.trebuchetArmGfx.fillCircle(pouchX, pouchY, Math.max(4, 10 * frameScale));
      this.trebuchetArmGfx.strokeCircle(pouchX, pouchY, Math.max(4, 10 * frameScale));
    } else {
      // Whipped loose sling rope trailing from tip
      this.trebuchetArmGfx.lineStyle(1.8, 0x4a3826, 0.8);
      this.trebuchetArmGfx.lineBetween(tipX, tipY, tipX + slingPx * 0.65, tipY - slingPx * 0.25);
    }

    // Bronze fulcrum cap
    this.trebuchetArmGfx.fillStyle(0x9c6b30, 1);
    this.trebuchetArmGfx.lineStyle(2, 0x241c15, 1);
    this.trebuchetArmGfx.fillCircle(pivotX, pivotY, Math.max(4, 12 * frameScale));
    this.trebuchetArmGfx.strokeCircle(pivotX, pivotY, Math.max(4, 12 * frameScale));
  }

  private drawTrails(): void {
    this.trailGfx.clear();

    // Previous shot ghost ink curve for iterative engineering calibration
    if (this.lastShotTrail.length > 2) {
      this.trailGfx.lineStyle(1.5, 0x594736, 0.34);
      this.trailGfx.beginPath();
      this.trailGfx.moveTo(
        this.metersToScreenX(this.lastShotTrail[0].x),
        this.metersToScreenY(this.lastShotTrail[0].y)
      );
      for (let i = 1; i < this.lastShotTrail.length; i += 2) {
        this.trailGfx.lineTo(
          this.metersToScreenX(this.lastShotTrail[i].x),
          this.metersToScreenY(this.lastShotTrail[i].y)
        );
      }
      this.trailGfx.strokePath();
    }

    // Active projectile crisp ink trail
    if (this.projectileTrail.length > 2) {
      this.trailGfx.lineStyle(2.5, 0x241c15, 0.72);
      this.trailGfx.beginPath();
      this.trailGfx.moveTo(
        this.metersToScreenX(this.projectileTrail[0].x),
        this.metersToScreenY(this.projectileTrail[0].y)
      );
      for (let i = 1; i < this.projectileTrail.length; i++) {
        this.trailGfx.lineTo(
          this.metersToScreenX(this.projectileTrail[i].x),
          this.metersToScreenY(this.projectileTrail[i].y)
        );
      }
      this.trailGfx.strokePath();
    }
  }

  private drawFog(): void {
    this.fogGfx.clear();
    if (this.stage.fogDensity <= 0.02) return;
    const w = this.scale.width;
    const h = this.waterlineScreenY;
    const d = this.stage.fogDensity;

    // Soft drifting translucent parchment mist bands over the mid-river
    for (let i = 0; i < 4; i++) {
      const drift = Math.sin(this.simTime * (0.28 + i * 0.09) + i * 2.1) * 35;
      const bandX = w * (0.36 + i * 0.14) + drift;
      const bandY = h * (0.58 + (i % 2) * 0.18);
      const bandW = w * 0.34;
      const bandH = 42 + i * 16;
      this.fogGfx.fillStyle(0xf4e7cd, d * 0.32);
      this.fogGfx.fillEllipse(bandX, bandY, bandW, bandH);
    }
  }

  private drawParticles(): void {
    this.fxGfx.clear();
    for (const p of this.particles) {
      const alpha = p.alpha * (1 - p.life / p.maxLife);
      this.fxGfx.fillStyle(p.color, alpha);
      this.fxGfx.fillCircle(p.x, p.y, p.size);
    }
  }
}

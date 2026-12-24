import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import {
  EduTopicId,
  FortSegmentConfig,
  HudSnapshot,
  LogisticsLoad,
  ScreenState,
  StageConfig,
} from '../types';
import { getStageById } from '../data/stages';
import { siegeAudio } from '../audio';

export const WORLD_W = 1600;
export const WORLD_H = 720;
export const GROUND_Y = 562;
const GRAVITY = 420;
const BOMBARD_SLOTS = [165, 240, 320];

interface FortSegmentRuntime {
  cfg: FortSegmentConfig;
  hp: number;
  maxHp: number;
  breached: boolean;
  sprite: Phaser.GameObjects.Sprite;
  hpBg: Phaser.GameObjects.Rectangle;
  hpFill: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  hitWidth: number;
  hitHeight: number;
}

interface ActiveProjectile {
  sprite: Phaser.GameObjects.Image;
  x: number;
  y: number;
  vx: number;
  vy: number;
  isEnemy: boolean;
  powerFactor: number;
  trailPts: { x: number; y: number }[];
  age: number;
}

interface DeployedGabion {
  sprite: Phaser.GameObjects.Image;
  hp: number;
  maxHp: number;
  x: number;
}

interface FloatingParticle {
  gfx: Phaser.GameObjects.Arc | Phaser.GameObjects.Rectangle;
  vx: number;
  vy: number;
  gravity: number;
  life: number;
  maxLife: number;
  rotSpeed: number;
}

export class BattlefieldScene extends Phaser.Scene {
  public eventsBus = new EventEmitter();

  // Game state
  private screenState: ScreenState = 'title';
  private stage: StageConfig = getStageById(1);
  private angleDeg = 38;
  private powderPct = 68;
  private score = 0;
  private ammo = 12;
  private powderKegs = 10;
  private gabionsStock = 0;
  private smokeCharges = 0;
  private smokeActiveTurns = 0;
  private repositionCooldown = 0;
  private tempoRemaining = 120;
  private tempoMax = 120;
  private batteryHp = 100;
  private batteryMaxHp = 100;
  private shotsFired = 0;
  private mudShorts = 0;
  private bombardSlotIndex = 1;
  private bombardX = BOMBARD_SLOTS[1];
  private targetBombardX = BOMBARD_SLOTS[1];
  private tutorialStep = 0;
  private pausedByModal = false;

  // Enemy counter-battery
  private enemyCountdown = 0;
  private enemyTargetX = BOMBARD_SLOTS[1];

  // Ox-wagon march state
  private marchProgress = 0;
  private marchSpeed = 120;
  private marchCreakTimer = 0;

  // Display objects
  private bgImage!: Phaser.GameObjects.Image;
  private groundTile!: Phaser.GameObjects.TileSprite;
  private blueprintGfx!: Phaser.GameObjects.Graphics;
  private trailGfx!: Phaser.GameObjects.Graphics;
  private smokeGfx!: Phaser.GameObjects.Graphics;
  private carriageSprite!: Phaser.GameObjects.Image;
  private barrelSprite!: Phaser.GameObjects.Image;
  private oxWagonSprite!: Phaser.GameObjects.Image;
  private mudDecals: Phaser.GameObjects.Image[] = [];
  private segments: FortSegmentRuntime[] = [];
  private deployedGabions: DeployedGabion[] = [];
  private projectiles: ActiveProjectile[] = [];
  private particles: FloatingParticle[] = [];
  private mudZoneLabel!: Phaser.GameObjects.Text;
  private windBannerText!: Phaser.GameObjects.Text;

  // Drag-to-aim state
  private isDraggingAim = false;
  private barrelRecoil = 0;
  private hitStopTimer = 0;
  private smokeWaveTime = 0;
  private hudEmitAccum = 0;
  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'BattlefieldScene' });
  }

  public preload(): void {
    this.load.image('bg_parchment', 'assets/backgrounds/parchment_battlefield.png');
    this.load.image('mud_ground_strip', 'assets/backgrounds/mud_ground_strip.png');
    this.load.image('bombard_carriage', 'assets/sprites/bombard_carriage.png');
    this.load.image('bombard_barrel', 'assets/sprites/bombard_barrel.png');
    this.load.image('ox_wagon', 'assets/sprites/ox_wagon.png');
    this.load.image('gabion_basket', 'assets/sprites/gabion_basket.png');
    this.load.image('cannonball', 'assets/sprites/cannonball.png');

    this.load.spritesheet('fort_timber', 'assets/sprites/fort_timber_sheet_4x1.png', {
      frameWidth: 512,
      frameHeight: 512,
    });
    this.load.spritesheet('fort_stone', 'assets/sprites/fort_stone_sheet_4x1.png', {
      frameWidth: 256,
      frameHeight: 256,
    });
  }

  public create(): void {
    // Reset per-run collections on scene restart
    this.segments = [];
    this.deployedGabions = [];
    this.projectiles = [];
    this.particles = [];
    this.mudDecals = [];
    this.isDraggingAim = false;
    this.barrelRecoil = 0;
    this.hitStopTimer = 0;

    // 1. Background parchment vista (oversized vertically so 16:9 & portrait viewports never show letterbox bars)
    this.bgImage = this.add.image(WORLD_W / 2, WORLD_H / 2 - 40, 'bg_parchment');
    this.bgImage.setDisplaySize(WORLD_W * 1.35, WORLD_H * 1.75).setDepth(0);

    // Subterranean soil fill beneath the muddy ground strip for tall/portrait viewports
    this.add
      .rectangle(WORLD_W / 2, GROUND_Y + 460, WORLD_W * 1.6, 720, 0x8d7658, 1)
      .setDepth(5);

    // 2. Blueprint drafting graphics layer (ticks, mud hatching, protractor, trajectory preview)
    this.blueprintGfx = this.add.graphics().setDepth(12);
    this.trailGfx = this.add.graphics().setDepth(16);
    this.smokeGfx = this.add.graphics().setDepth(22);

    // 3. Seamless muddy road ground strip
    this.groundTile = this.add
      .tileSprite(WORLD_W / 2, GROUND_Y + 62, WORLD_W * 1.5, 256, 'mud_ground_strip')
      .setTileScale(0.5, 0.5)
      .setDepth(6);

    // 4. Blueprint world annotations
    this.mudZoneLabel = this.add
      .text(685, GROUND_Y + 28, 'MUDDY APPROACH  •  UNDER-CHARGED SHOT BOGS DOWN', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '13px',
        color: '#4a3726',
        backgroundColor: 'rgba(244,235,216,0.72)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(14);

    this.windBannerText = this.add
      .text(685, 118, 'HEADWIND: 10 kt', {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '14px',
        color: '#3c2b1e',
        backgroundColor: 'rgba(244,235,216,0.75)',
        padding: { x: 8, y: 3 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(14);

    // 5. Ox-team supply wagon
    this.oxWagonSprite = this.add
      .image(95, GROUND_Y + 4, 'ox_wagon')
      .setOrigin(0.5, 0.94)
      .setScale(0.38)
      .setDepth(8);

    // 6. Cast-iron bombard carriage + rotating barrel
    this.barrelSprite = this.add
      .image(this.bombardX + 16, GROUND_Y - 56, 'bombard_barrel')
      .setOrigin(0.3, 0.55)
      .setScale(0.34)
      .setDepth(10);

    this.carriageSprite = this.add
      .image(this.bombardX, GROUND_Y + 6, 'bombard_carriage')
      .setOrigin(0.5, 0.94)
      .setScale(0.36)
      .setDepth(11);

    // 7. Build initial preview fortification for the live title screen
    this.loadStageVisuals(getStageById(1));

    // 8. Responsive camera framing
    this.updateCameraLayout();
    this.resizeHandler = () => this.updateCameraLayout();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    // 9. Direct drag-to-aim on canvas
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.screenState !== 'playing' || this.pausedByModal) return;
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const distToGun = Phaser.Math.Distance.Between(
        worldPt.x,
        worldPt.y,
        this.bombardX + 20,
        GROUND_Y - 56
      );
      if (distToGun < 360) {
        this.isDraggingAim = true;
        this.applyAimFromWorldPoint(worldPt.x, worldPt.y);
      }
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDraggingAim || !pointer.isDown || this.screenState !== 'playing') return;
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      this.applyAimFromWorldPoint(worldPt.x, worldPt.y);
    });

    this.input.on('pointerup', () => {
      this.isDraggingAim = false;
    });

    // Notify bootstrapper that scene is live
    this.eventsBus.emit('scene-ready');
    this.emitHud();
  }

  private applyAimFromWorldPoint(wx: number, wy: number): void {
    const pivotX = this.bombardX + 16;
    const pivotY = GROUND_Y - 56;
    const dx = Math.max(20, wx - pivotX);
    const dy = Math.max(10, pivotY - wy);
    const rad = Math.atan2(dy, dx);
    const deg = Phaser.Math.Clamp(Math.round(Phaser.Math.RadToDeg(rad)), 10, 70);
    const dist = Phaser.Math.Distance.Between(pivotX, pivotY, wx, wy);
    const power = Phaser.Math.Clamp(Math.round(((dist - 60) / 300) * 80 + 20), 20, 100);
    this.setAngle(deg);
    this.setPowder(power);
  }

  public updateCameraLayout(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;

    // Fit full width of battlefield (with slight vertical breathing room for top/bottom HUD)
    const zoomX = vw / WORLD_W;
    const zoomY = vh / WORLD_H;
    const isPortrait = vh > vw;

    if (isPortrait) {
      // On portrait phones, zoom in slightly more so bombard & target stay crisp,
      // centering on the active action zone
      const zoom = Math.max(zoomX * 1.12, Math.min(zoomY * 0.72, zoomX * 1.35));
      cam.setZoom(zoom);
      cam.centerOn(WORLD_W * 0.5, GROUND_Y - 125);
    } else {
      const zoom = Math.min(zoomX, zoomY);
      cam.setZoom(Math.max(zoom, 0.35));
      cam.centerOn(WORLD_W / 2, WORLD_H / 2);
    }
  }

  public setModalPaused(paused: boolean): void {
    this.pausedByModal = paused;
  }

  public startStage(stageId: number, tutorialEnabled: boolean): void {
    this.stage = getStageById(stageId);
    this.loadStageVisuals(this.stage);

    this.angleDeg = stageId === 1 && tutorialEnabled ? 26 : 38;
    this.powderPct = stageId === 1 && tutorialEnabled ? 48 : 66;
    this.ammo = this.stage.defaultShots;
    this.powderKegs = this.stage.defaultPowderKegs;
    this.gabionsStock = this.stage.defaultGabions;
    this.smokeCharges = this.stage.smokeCharges;
    this.smokeActiveTurns = 0;
    this.repositionCooldown = 0;
    this.tempoMax = this.stage.tempoSeconds;
    this.tempoRemaining = this.stage.tempoSeconds;
    this.batteryMaxHp = 100;
    this.batteryHp = 100;
    this.shotsFired = 0;
    this.mudShorts = 0;
    this.bombardSlotIndex = 1;
    this.bombardX = BOMBARD_SLOTS[1];
    this.targetBombardX = BOMBARD_SLOTS[1];
    this.enemyCountdown = this.stage.enemyFireInterval;
    this.enemyTargetX = this.bombardX;
    this.tutorialStep = stageId === 1 && tutorialEnabled ? 1 : 0;

    this.clearDynamicBattleObjects();

    if (this.stage.hasLogistics) {
      this.screenState = 'logistics';
      this.oxWagonSprite.setPosition(-120, GROUND_Y + 4).setVisible(true);
      this.eventsBus.emit('open-logistics', this.stage);
    } else {
      this.screenState = 'playing';
      this.oxWagonSprite.setPosition(88, GROUND_Y + 4).setVisible(true);
      this.eventsBus.emit('stage-playing', { stage: this.stage, tutorialStep: this.tutorialStep });
    }
    this.emitHud();
  }

  public beginOxMarch(load: LogisticsLoad): void {
    this.ammo = load.shots;
    this.powderKegs = load.powderKegs;
    this.gabionsStock = load.gabions;

    const totalWeight = load.shots * 45 + load.powderKegs * 22 + load.gabions * 60;
    const mudPenalty = Math.max(0, (totalWeight - 520) / 100) * (3.5 * this.stage.mudDepth);
    const marchTimeCost = Math.round(4 + mudPenalty);
    this.tempoRemaining = Math.max(45, this.tempoMax - marchTimeCost);

    // Visual march speed slows down noticeably if overloaded in deep mud
    this.marchSpeed = Phaser.Math.Clamp(165 - (totalWeight - 450) * 0.14 * this.stage.mudDepth, 58, 165);
    this.marchProgress = 0;
    this.marchCreakTimer = 0;
    this.oxWagonSprite.setPosition(-90, GROUND_Y + 4).setVisible(true);
    this.screenState = 'marching';
    siegeAudio.playSfx('ox_cart_creak');

    this.eventsBus.emit(
      'status-toast',
      `Ox-Team hauling ${totalWeight} kg through mud (-${marchTimeCost}s Siege Tempo)`
    );
    this.emitHud();
  }

  public returnToTitle(): void {
    this.screenState = 'title';
    this.pausedByModal = false;
    this.clearDynamicBattleObjects();
    this.loadStageVisuals(getStageById(1));
    this.emitHud();
  }

  private clearDynamicBattleObjects(): void {
    for (const p of this.projectiles) p.sprite.destroy();
    this.projectiles = [];
    for (const g of this.deployedGabions) g.sprite.destroy();
    this.deployedGabions = [];
    for (const d of this.mudDecals) d.destroy();
    this.mudDecals = [];
    for (const pt of this.particles) pt.gfx.destroy();
    this.particles = [];
    this.trailGfx.clear();
  }

  private loadStageVisuals(stage: StageConfig): void {
    for (const seg of this.segments) {
      seg.sprite.destroy();
      seg.hpBg.destroy();
      seg.hpFill.destroy();
      seg.labelText.destroy();
    }
    this.segments = [];

    for (const cfg of stage.segments) {
      const key = cfg.material === 'stone' ? 'fort_stone' : 'fort_timber';
      // Adjust display scale using verified opaque body heights from generated sheets:
      // fort_timber cell is 512x512 (body ~177x146), fort_stone cell is 256x256 (body ~222x147)
      const displayScale = cfg.material === 'timber' ? cfg.scale * 2.05 : cfg.scale * 1.15;
      const sprite = this.add
        .sprite(cfg.x, GROUND_Y + 6, key, 0)
        .setOrigin(0.5, 0.97)
        .setScale(displayScale)
        .setDepth(9);

      const hitWidth = cfg.material === 'timber' ? 165 * cfg.scale * 1.55 : 210 * cfg.scale;
      const hitHeight = cfg.material === 'timber' ? 145 * cfg.scale * 1.7 : 155 * cfg.scale * 1.08;

      const barY = GROUND_Y - hitHeight - 16;
      const hpBg = this.add
        .rectangle(cfg.x, barY, 76, 9, 0x3b2c1e, 0.8)
        .setDepth(15);
      const hpFill = this.add
        .rectangle(cfg.x - 36, barY, 72, 5, cfg.material === 'stone' ? 0x6f7f8c : 0xb5762e, 1)
        .setOrigin(0, 0.5)
        .setDepth(16);

      const labelText = this.add
        .text(cfg.x, barY - 14, cfg.isBattery ? `${cfg.label} ⚔` : cfg.label, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#2a1e14',
          backgroundColor: 'rgba(244,235,216,0.78)',
          padding: { x: 4, y: 1 },
        })
        .setOrigin(0.5, 0.5)
        .setDepth(15);

      this.segments.push({
        cfg,
        hp: cfg.maxHp,
        maxHp: cfg.maxHp,
        breached: false,
        sprite,
        hpBg,
        hpFill,
        labelText,
        hitWidth,
        hitHeight,
      });
    }

    const windDir = stage.windAcc < 0 ? 'HEADWIND' : stage.windAcc > 0 ? 'TAILWIND' : 'CALM AIR';
    this.windBannerText.setText(`${windDir}: ${Math.abs(stage.windAcc)} kt`);
  }

  public setAngle(deg: number): void {
    this.angleDeg = Phaser.Math.Clamp(Math.round(deg), 10, 70);
    if (this.tutorialStep === 1 && this.angleDeg >= 32 && this.angleDeg <= 48) {
      this.tutorialStep = 2;
      this.eventsBus.emit('tutorial-step', this.tutorialStep);
    }
    this.emitHud();
  }

  public setPowder(pct: number): void {
    this.powderPct = Phaser.Math.Clamp(Math.round(pct), 20, 100);
    if (this.tutorialStep === 2 && this.powderPct >= 58 && this.powderPct <= 82) {
      this.tutorialStep = 3;
      this.eventsBus.emit('tutorial-step', this.tutorialStep);
    }
    this.emitHud();
  }

  public skipTutorial(): void {
    this.tutorialStep = 0;
    this.eventsBus.emit('tutorial-step', 0);
    this.emitHud();
  }

  private getMuzzlePosition(): { x: number; y: number } {
    const rad = Phaser.Math.DegToRad(this.angleDeg);
    const pivotX = this.bombardX + 16;
    const pivotY = GROUND_Y - 56;
    const barrelLen = 104;
    return {
      x: pivotX + Math.cos(rad) * barrelLen,
      y: pivotY - Math.sin(rad) * barrelLen,
    };
  }

  private getMuzzleSpeed(powderPct: number): number {
    // Extra powder kegs give slightly more consistent & energetic corned burn
    const corningBonus = this.powderKegs > 0 ? 1.03 : 0.96;
    return (240 + (powderPct / 100) * 570) * corningBonus;
  }

  public fireBombard(): void {
    if (this.screenState !== 'playing' || this.pausedByModal) return;
    if (this.projectiles.some((p) => !p.isEnemy)) return; // One player ball in flight at a time
    if (this.ammo <= 0) return;

    this.ammo -= 1;
    if (this.powderKegs > 0) this.powderKegs -= 1;
    this.shotsFired += 1;

    const muzzle = this.getMuzzlePosition();
    let launchDeg = this.angleDeg;

    // Educational corning realism: overcharging above 92% introduces minor barrel vibration scatter
    if (this.powderPct > 92) {
      const jitter = (Math.random() - 0.5) * 4.5;
      launchDeg += jitter;
      this.eventsBus.emit('status-toast', 'High charge! Barrel heat added slight dispersion.');
    }

    const rad = Phaser.Math.DegToRad(launchDeg);
    const speed = this.getMuzzleSpeed(this.powderPct);
    const vx = Math.cos(rad) * speed;
    const vy = -Math.sin(rad) * speed;

    const ball = this.add
      .image(muzzle.x, muzzle.y, 'cannonball')
      .setScale(0.088)
      .setDepth(18);

    this.projectiles.push({
      sprite: ball,
      x: muzzle.x,
      y: muzzle.y,
      vx,
      vy,
      isEnemy: false,
      powerFactor: this.powderPct / 100,
      trailPts: [{ x: muzzle.x, y: muzzle.y }],
      age: 0,
    });

    this.barrelRecoil = 18;
    this.cameras.main.shake(170, 0.0055);
    siegeAudio.playSfx('cannon_boom', { volume: 0.92 });
    this.spawnMuzzleBlast(muzzle.x, muzzle.y, rad);

    if (this.tutorialStep === 3) {
      this.tutorialStep = 4;
      this.eventsBus.emit('tutorial-step', this.tutorialStep);
    }

    this.emitHud();
  }

  public deployGabion(): void {
    if (this.screenState !== 'playing' || this.pausedByModal) return;
    if (!this.stage.unlocksGabions || this.gabionsStock <= 0) return;
    if (this.deployedGabions.length >= 2) {
      this.eventsBus.emit('status-toast', 'Earthwork line full! Max 2 gabions active.');
      return;
    }

    this.gabionsStock -= 1;
    const gx = this.bombardX + 86 + this.deployedGabions.length * 46;
    const sprite = this.add
      .image(gx, GROUND_Y + 6, 'gabion_basket')
      .setOrigin(0.5, 0.96)
      .setScale(0.27)
      .setDepth(12);

    this.deployedGabions.push({
      sprite,
      hp: 2,
      maxHp: 2,
      x: gx,
    });

    siegeAudio.playSfx('gabion_place');
    this.spawnDustBurst(gx, GROUND_Y - 12, 0x8a6d4b, 10);
    this.eventsBus.emit('status-toast', 'Gabion basket packed with earth—ready to absorb enemy fire!');
    this.emitHud();
  }

  public repositionBattery(): void {
    if (this.screenState !== 'playing' || this.pausedByModal) return;
    if (!this.stage.unlocksReposition || this.repositionCooldown > 0) return;

    // Cycle to a different slot away from enemy targeting reticle
    const candidates = [0, 1, 2].filter((idx) => idx !== this.bombardSlotIndex);
    candidates.sort(
      (a, b) =>
        Math.abs(BOMBARD_SLOTS[b] - this.enemyTargetX) -
        Math.abs(BOMBARD_SLOTS[a] - this.enemyTargetX)
    );
    this.bombardSlotIndex = candidates[0];
    this.targetBombardX = BOMBARD_SLOTS[this.bombardSlotIndex];
    this.repositionCooldown = 8;

    siegeAudio.playSfx('ox_cart_creak');
    this.eventsBus.emit(
      'status-toast',
      'Repositioned bombard carriage along the trench—enemy range disrupted!'
    );
    this.emitHud();
  }

  public deploySmokeScreen(): void {
    if (this.screenState !== 'playing' || this.pausedByModal) return;
    if (!this.stage.unlocksSmoke || this.smokeCharges <= 0) return;

    this.smokeCharges -= 1;
    this.smokeActiveTurns = 2;
    siegeAudio.playSfx('smoke_hiss');
    this.eventsBus.emit(
      'status-toast',
      'Smoke screen deployed! Enemy gunners blinded for 2 volleys.'
    );
    this.emitHud();
  }

  public stepSimulation(dt: number): void {
    const clampedDt = Math.min(dt, 0.05);
    this.smokeWaveTime += clampedDt;

    if (this.hitStopTimer > 0) {
      this.hitStopTimer -= clampedDt;
      return;
    }

    // Smooth bombard repositioning & barrel recoil recovery
    this.bombardX = Phaser.Math.Linear(this.bombardX, this.targetBombardX, Math.min(1, clampedDt * 6));
    this.barrelRecoil = Math.max(0, this.barrelRecoil - clampedDt * 58);

    const rad = Phaser.Math.DegToRad(this.angleDeg);
    const recoilX = -Math.cos(rad) * this.barrelRecoil;
    const recoilY = Math.sin(rad) * this.barrelRecoil;
    this.carriageSprite.setPosition(this.bombardX, GROUND_Y + 6);
    this.barrelSprite
      .setPosition(this.bombardX + 16 + recoilX, GROUND_Y - 56 + recoilY)
      .setRotation(-rad);

    // Ox-team march animation
    if (this.screenState === 'marching' && !this.pausedByModal) {
      this.marchProgress += this.marchSpeed * clampedDt;
      const targetX = 88;
      const oxX = -90 + this.marchProgress;
      const bob = Math.sin(this.marchProgress * 0.14) * 3;
      this.oxWagonSprite.setPosition(Math.min(targetX, oxX), GROUND_Y + 4 + bob);
      this.marchCreakTimer += clampedDt;
      if (this.marchCreakTimer > 0.65) {
        this.marchCreakTimer = 0;
        this.spawnDustBurst(oxX - 30, GROUND_Y, 0x6b4e31, 5);
      }
      if (oxX >= targetX) {
        this.oxWagonSprite.setPosition(targetX, GROUND_Y + 4);
        this.screenState = 'playing';
        this.eventsBus.emit('stage-playing', { stage: this.stage, tutorialStep: this.tutorialStep });
        this.emitHud();
      }
    }

    // Active Siege Timers
    if (this.screenState === 'playing' && !this.pausedByModal) {
      this.tempoRemaining = Math.max(0, this.tempoRemaining - clampedDt);
      if (this.repositionCooldown > 0) {
        this.repositionCooldown = Math.max(0, this.repositionCooldown - clampedDt);
      }

      if (this.tempoRemaining <= 0 && this.projectiles.length === 0) {
        this.triggerDefeat('Siege Tempo expired—enemy relief column arrived!');
        return;
      }

      // Enemy counter-battery countdown
      const activeBattery = this.segments.find((s) => s.cfg.isBattery && !s.breached);
      if (activeBattery && this.stage.enemyFireInterval > 0) {
        this.enemyCountdown -= clampedDt;
        if (this.enemyCountdown <= 0) {
          this.enemyCountdown = this.stage.enemyFireInterval;
          this.fireEnemyReturnShot(activeBattery);
        }
      } else {
        this.enemyCountdown = 0;
      }
    }

    // Update projectiles
    this.updateProjectiles(clampedDt);
    this.updateParticles(clampedDt);

    // Draw blueprint trajectory preview, trails, and smoke
    this.drawBlueprintOverlay();
    this.drawProjectileTrails();
    this.drawSmokeScreen();

    // Periodic HUD sync
    this.hudEmitAccum += clampedDt;
    if (this.hudEmitAccum >= 0.12) {
      this.hudEmitAccum = 0;
      this.emitHud();
    }
  }

  public update(_time: number, delta: number): void {
    this.stepSimulation(delta / 1000);
  }

  private fireEnemyReturnShot(battery: FortSegmentRuntime): void {
    const startX = battery.cfg.x - 45;
    const startY = GROUND_Y - battery.hitHeight + 18;

    // Smoke screen blinds enemy aim dramatically
    let aimX = this.enemyTargetX;
    if (this.smokeActiveTurns > 0) {
      this.smokeActiveTurns -= 1;
      aimX = this.bombardX + (Math.random() > 0.5 ? 230 : -160);
      this.eventsBus.emit('status-toast', 'Smoke screen fooled enemy gunners—return fire off-target!');
    }

    // Solve ballistic velocity to reach aimX in ~2.1s
    const flightT = 2.05;
    const vx = (aimX - startX) / flightT;
    const vy = (GROUND_Y - 30 - startY - 0.5 * GRAVITY * flightT * flightT) / flightT;

    const ball = this.add
      .image(startX, startY, 'cannonball')
      .setScale(0.075)
      .setTint(0xc44536)
      .setDepth(18);

    this.projectiles.push({
      sprite: ball,
      x: startX,
      y: startY,
      vx,
      vy,
      isEnemy: true,
      powerFactor: 0.7,
      trailPts: [{ x: startX, y: startY }],
      age: 0,
    });

    // Next volley re-acquires current bombard position
    this.enemyTargetX = this.bombardX;
    siegeAudio.playSfx('cannon_boom', { volume: 0.55, rate: 1.25 });
    this.spawnMuzzleBlast(startX, startY, Math.PI * 0.78);
    this.emitHud();
  }

  private updateProjectiles(dt: number): void {
    for (let i = this.projectiles.length - 1; i >= 0; i--) {
      const p = this.projectiles[i];
      p.age += dt;
      if (!p.isEnemy) {
        p.vx += this.stage.windAcc * dt;
      }
      p.vy += GRAVITY * dt;
      p.x += p.vx * dt;
      p.y += p.vy * dt;
      p.sprite.setPosition(p.x, p.y);
      p.sprite.rotation += (p.isEnemy ? -6 : 6) * dt;

      if (p.trailPts.length === 0 || Phaser.Math.Distance.Between(p.x, p.y, p.trailPts[p.trailPts.length - 1].x, p.trailPts[p.trailPts.length - 1].y) > 16) {
        p.trailPts.push({ x: p.x, y: p.y });
      }

      // 1. Player shot hitting enemy fortifications
      if (!p.isEnemy) {
        let hitSeg: FortSegmentRuntime | null = null;
        for (const seg of this.segments) {
          if (seg.breached) continue;
          const halfW = seg.hitWidth * 0.5;
          const topY = GROUND_Y - seg.hitHeight;
          if (p.x >= seg.cfg.x - halfW && p.x <= seg.cfg.x + halfW && p.y >= topY && p.y <= GROUND_Y + 8) {
            hitSeg = seg;
            break;
          }
        }
        if (hitSeg) {
          this.handleFortImpact(hitSeg, p);
          p.sprite.destroy();
          this.projectiles.splice(i, 1);
          this.checkStageOutcome();
          continue;
        }
      } else {
        // 2. Enemy shot hitting deployed gabion or bombard battery
        let blocked = false;
        for (let gIdx = this.deployedGabions.length - 1; gIdx >= 0; gIdx--) {
          const g = this.deployedGabions[gIdx];
          if (Math.abs(p.x - g.x) < 42 && p.y >= GROUND_Y - 72 && p.y <= GROUND_Y + 10) {
            g.hp -= 1;
            siegeAudio.playSfx('gabion_place');
            this.spawnDustBurst(g.x, GROUND_Y - 35, 0x8b6c4a, 14);
            this.spawnFloatingText(g.x, GROUND_Y - 82, 'GABION ABSORBED!', '#4d623b');
            if (g.hp <= 0) {
              g.sprite.destroy();
              this.deployedGabions.splice(gIdx, 1);
            } else {
              g.sprite.setAlpha(0.8);
            }
            blocked = true;
            break;
          }
        }
        if (blocked) {
          p.sprite.destroy();
          this.projectiles.splice(i, 1);
          this.emitHud();
          continue;
        }

        if (Math.abs(p.x - this.bombardX) < 62 && p.y >= GROUND_Y - 82 && p.y <= GROUND_Y + 12) {
          this.batteryHp = Math.max(0, this.batteryHp - 34);
          this.cameras.main.shake(260, 0.01);
          siegeAudio.playSfx('wood_splinter');
          this.spawnDustBurst(this.bombardX, GROUND_Y - 40, 0x992e25, 18);
          this.spawnFloatingText(this.bombardX, GROUND_Y - 105, '-34 BATTERY HP!', '#992e25');
          p.sprite.destroy();
          this.projectiles.splice(i, 1);
          this.checkStageOutcome();
          continue;
        }
      }

      // 3. Ground impact or out-of-bounds
      if (p.y >= GROUND_Y + 2 || p.x > WORLD_W + 120 || p.x < -120) {
        if (!p.isEnemy && p.y >= GROUND_Y + 2) {
          this.handleGroundImpact(p);
        } else if (p.isEnemy && p.y >= GROUND_Y + 2) {
          siegeAudio.playSfx('mud_squelch', { volume: 0.55 });
          this.spawnDustBurst(p.x, GROUND_Y, 0x6b5239, 10);
        }
        p.sprite.destroy();
        this.projectiles.splice(i, 1);
        this.checkStageOutcome();
      }
    }
  }

  private handleFortImpact(seg: FortSegmentRuntime, p: ActiveProjectile): void {
    const speed = Math.hypot(p.vx, p.vy);
    const kineticRatio = Phaser.Math.Clamp(speed / 610, 0.45, 1.45);
    let damage = Math.round(78 * kineticRatio);

    // Stone walls resist low-energy glancing shots
    if (seg.cfg.armor > 0 && speed < 490) {
      damage = Math.round(damage * 0.6);
      this.eventsBus.emit(
        'status-toast',
        'Low-energy stone hit! Increase corned powder charge for heavier impact.'
      );
    }

    seg.hp = Math.max(0, seg.hp - damage);
    this.score += damage * 3;
    this.hitStopTimer = 0.045;
    this.cameras.main.shake(220, 0.008);

    // Flash tint (Phaser 4 safe TintModes.FILL -> MULTIPLY)
    seg.sprite.setTint(0xfff1d6).setTintMode(Phaser.TintModes.FILL);
    this.time.delayedCall(90, () => {
      if (seg.sprite.active) {
        seg.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
      }
    });

    if (seg.cfg.material === 'stone') {
      siegeAudio.playSfx('stone_crumble');
      this.spawnDustBurst(p.x, p.y, 0x7b756b, 18);
    } else {
      siegeAudio.playSfx('wood_splinter');
      this.spawnDustBurst(p.x, p.y, 0x8f6236, 18);
    }

    // Update 3-state damage frame (0 = intact, 1 = cracked, 2 = breached rubble)
    const hpRatio = seg.hp / seg.maxHp;
    seg.hpFill.width = Math.max(0, 72 * hpRatio);

    if (seg.hp <= 0) {
      seg.breached = true;
      seg.sprite.setFrame(2);
      seg.hpBg.setVisible(false);
      seg.hpFill.setVisible(false);
      seg.labelText.setText(`${seg.cfg.label} (Breached)`).setAlpha(0.65);
      this.score += 250;
      this.spawnFloatingText(seg.cfg.x, GROUND_Y - seg.hitHeight - 28, 'BREACHED!', '#992e25');
      this.eventsBus.emit('status-toast', `${seg.cfg.label} breached!`);
    } else if (hpRatio <= 0.55) {
      seg.sprite.setFrame(1);
      this.spawnFloatingText(p.x, p.y - 24, `-${damage}`, '#2a1e14');
    } else {
      this.spawnFloatingText(p.x, p.y - 24, `-${damage}`, '#2a1e14');
    }

    if (this.tutorialStep === 4) {
      this.tutorialStep = 0;
      this.eventsBus.emit('tutorial-completed');
    }
    this.emitHud();
  }

  private handleGroundImpact(p: ActiveProjectile): void {
    // Under-charged shot landing short in the mud
    if (p.x < 940) {
      this.mudShorts += 1;
      this.tempoRemaining = Math.max(0, this.tempoRemaining - 7);
      siegeAudio.playSfx('mud_squelch');
      this.spawnDustBurst(p.x, GROUND_Y, 0x5c4328, 16);
      this.spawnFloatingText(p.x, GROUND_Y - 36, 'BOGGED IN MUD! (-7s Tempo)', '#6e3f1d');
      this.eventsBus.emit(
        'status-toast',
        'Under-charged ball sank in the mud (-7s Tempo)! Increase powder charge or elevation.'
      );

      // Leave stuck cannonball half-buried in mud
      const stuck = this.add
        .image(p.x, GROUND_Y + 4, 'cannonball')
        .setScale(0.072)
        .setAlpha(0.75)
        .setDepth(7);
      this.mudDecals.push(stuck);
      if (this.mudDecals.length > 8) {
        this.mudDecals.shift()?.destroy();
      }
    } else {
      siegeAudio.playSfx('mud_squelch', { volume: 0.65 });
      this.spawnDustBurst(p.x, GROUND_Y, 0x7d6b52, 12);
      this.spawnFloatingText(p.x, GROUND_Y - 32, 'OVERSHOT!', '#5a4634');
      this.eventsBus.emit(
        'status-toast',
        'Shot overshot the ramparts! Lower powder charge or raise angle for a steeper drop.'
      );
    }
    this.emitHud();
  }

  private checkStageOutcome(): void {
    if (this.screenState !== 'playing') return;

    const allBreached = this.segments.every((s) => s.breached);
    if (allBreached) {
      this.screenState = 'victory';
      const tempoBonus = Math.round(this.tempoRemaining * 12);
      const ammoBonus = this.ammo * 90;
      this.score += tempoBonus + ammoBonus;

      const tempoRatio = this.tempoRemaining / this.tempoMax;
      const seals = tempoRatio >= 0.48 && this.mudShorts <= 1 ? 3 : tempoRatio >= 0.22 ? 2 : 1;

      siegeAudio.playSfx('victory_fanfare');
      this.eventsBus.emit('stage-victory', {
        stage: this.stage,
        seals,
        score: this.score,
        tempoRemaining: Math.ceil(this.tempoRemaining),
        shotsFired: this.shotsFired,
      });
      this.emitHud();
      return;
    }

    if (this.batteryHp <= 0) {
      this.triggerDefeat('Enemy counter-battery shattered the bombard carriage!');
      return;
    }

    if (this.ammo <= 0 && !this.projectiles.some((p) => !p.isEnemy)) {
      this.triggerDefeat('Out of cast-iron shot before breaching all ramparts!');
    }
  }

  private triggerDefeat(reason: string): void {
    this.screenState = 'gameover';
    this.eventsBus.emit('stage-defeat', {
      stage: this.stage,
      reason,
      score: this.score,
      tempoRemaining: Math.ceil(this.tempoRemaining),
      shotsFired: this.shotsFired,
    });
    this.emitHud();
  }

  private spawnMuzzleBlast(x: number, y: number, rad: number): void {
    for (let i = 0; i < 14; i++) {
      const spread = (Math.random() - 0.5) * 0.7;
      const spd = 80 + Math.random() * 190;
      const isFlash = i < 5;
      const arc = this.add
        .circle(x, y, isFlash ? 7 + Math.random() * 6 : 10 + Math.random() * 10, isFlash ? 0xe09638 : 0x61564a, isFlash ? 0.92 : 0.65)
        .setDepth(20);
      this.particles.push({
        gfx: arc,
        vx: Math.cos(rad + spread) * spd,
        vy: -Math.sin(rad + spread) * spd - 20,
        gravity: isFlash ? 0 : -40,
        life: isFlash ? 0.22 : 0.65 + Math.random() * 0.3,
        maxLife: isFlash ? 0.22 : 0.9,
        rotSpeed: 0,
      });
    }
  }

  private spawnDustBurst(x: number, y: number, color: number, count: number): void {
    for (let i = 0; i < count; i++) {
      const rect = this.add
        .rectangle(x, y, 5 + Math.random() * 7, 5 + Math.random() * 7, color, 0.9)
        .setDepth(20);
      this.particles.push({
        gfx: rect,
        vx: (Math.random() - 0.5) * 240,
        vy: -90 - Math.random() * 210,
        gravity: 480,
        life: 0.45 + Math.random() * 0.45,
        maxLife: 0.9,
        rotSpeed: (Math.random() - 0.5) * 10,
      });
    }
  }

  private spawnFloatingText(x: number, y: number, msg: string, color: string): void {
    const txt = this.add
      .text(x, y, msg, {
        fontFamily: 'SpaceMono, monospace',
        fontSize: '15px',
        color,
        backgroundColor: 'rgba(244,235,216,0.88)',
        padding: { x: 6, y: 2 },
      })
      .setOrigin(0.5, 0.5)
      .setDepth(25);

    this.tweens.add({
      targets: txt,
      y: y - 48,
      alpha: 0,
      duration: 1250,
      ease: 'Cubic.easeOut',
      onComplete: () => txt.destroy(),
    });
  }

  private updateParticles(dt: number): void {
    for (let i = this.particles.length - 1; i >= 0; i--) {
      const pt = this.particles[i];
      pt.life -= dt;
      if (pt.life <= 0) {
        pt.gfx.destroy();
        this.particles.splice(i, 1);
        continue;
      }
      pt.vy += pt.gravity * dt;
      pt.gfx.x += pt.vx * dt;
      pt.gfx.y += pt.vy * dt;
      pt.gfx.rotation += pt.rotSpeed * dt;
      pt.gfx.setAlpha(Math.max(0, pt.life / pt.maxLife));
    }
  }

  private drawBlueprintOverlay(): void {
    const g = this.blueprintGfx;
    g.clear();

    // 1. Subtle architectural range ticks along the muddy approach
    g.lineStyle(1.5, 0x6b533b, 0.35);
    for (let rx = 400; rx <= 1450; rx += 150) {
      g.beginPath();
      g.moveTo(rx, GROUND_Y - 4);
      g.lineTo(rx, GROUND_Y + 12);
      g.strokePath();
    }

    // 2. Muddy approach cross-hatched blueprint zone (430..920)
    g.lineStyle(1, 0x735334, 0.22);
    for (let hx = 430; hx < 920; hx += 22) {
      g.beginPath();
      g.moveTo(hx, GROUND_Y + 2);
      g.lineTo(hx + 12, GROUND_Y + 16);
      g.strokePath();
    }

    // 3. Wind arrow vector beneath wind banner
    const windLen = Math.min(80, Math.abs(this.stage.windAcc) * 1.6);
    if (windLen > 4) {
      const dir = Math.sign(this.stage.windAcc);
      const cx = 685;
      const cy = 142;
      g.lineStyle(2.5, 0x43525e, 0.78);
      g.beginPath();
      g.moveTo(cx - dir * windLen * 0.5, cy);
      g.lineTo(cx + dir * windLen * 0.5, cy);
      g.strokePath();
      const tipX = cx + dir * windLen * 0.5;
      g.beginPath();
      g.moveTo(tipX, cy);
      g.lineTo(tipX - dir * 9, cy - 5);
      g.moveTo(tipX, cy);
      g.lineTo(tipX - dir * 9, cy + 5);
      g.strokePath();
    }

    // 4. Protractor elevation arc around the bombard trunnion
    const pivotX = this.bombardX + 16;
    const pivotY = GROUND_Y - 56;
    g.lineStyle(1.5, 0x5a4634, 0.45);
    g.beginPath();
    g.arc(pivotX, pivotY, 84, -Phaser.Math.DegToRad(75), -Phaser.Math.DegToRad(5), false);
    g.strokePath();

    // 5. Enemy counter-battery targeting reticle (when active)
    if (this.screenState === 'playing' && this.enemyCountdown > 0 && this.enemyCountdown < 7) {
      const pulse = 0.55 + 0.35 * Math.sin(this.smokeWaveTime * 10);
      g.lineStyle(2.5, 0x992e25, pulse);
      g.strokeCircle(this.enemyTargetX, GROUND_Y - 12, 34);
      g.beginPath();
      g.moveTo(this.enemyTargetX - 44, GROUND_Y - 12);
      g.lineTo(this.enemyTargetX + 44, GROUND_Y - 12);
      g.strokePath();
    }

    // 6. Live hand-drawn blueprint trajectory preview arc (shows ~65% of flight so skill still matters!)
    if (this.screenState === 'playing' || this.screenState === 'title') {
      const muzzle = this.getMuzzlePosition();
      const rad = Phaser.Math.DegToRad(this.angleDeg);
      const speed = this.getMuzzleSpeed(this.powderPct);
      let vx = Math.cos(rad) * speed;
      let vy = -Math.sin(rad) * speed;
      let px = muzzle.x;
      let py = muzzle.y;

      const stepDt = 0.065;
      for (let step = 0; step < 30; step++) {
        vx += this.stage.windAcc * stepDt;
        vy += GRAVITY * stepDt;
        px += vx * stepDt;
        py += vy * stepDt;
        if (py > GROUND_Y || px > WORLD_W) break;
        const alpha = Math.max(0.12, 0.85 - step * 0.025);
        g.fillStyle(step % 2 === 0 ? 0x2a1e14 : 0x992e25, alpha);
        g.fillCircle(px, py, step % 4 === 0 ? 3.8 : 2.5);
      }
    }
  }

  private drawProjectileTrails(): void {
    this.trailGfx.clear();
    for (const p of this.projectiles) {
      this.trailGfx.lineStyle(2, p.isEnemy ? 0x992e25 : 0x3b2c1e, 0.45);
      for (let i = 1; i < p.trailPts.length; i++) {
        this.trailGfx.beginPath();
        this.trailGfx.moveTo(p.trailPts[i - 1].x, p.trailPts[i - 1].y);
        this.trailGfx.lineTo(p.trailPts[i].x, p.trailPts[i].y);
        this.trailGfx.strokePath();
      }
    }
  }

  private drawSmokeScreen(): void {
    this.smokeGfx.clear();
    if (this.smokeActiveTurns <= 0) return;

    const baseX = this.bombardX + 125;
    for (let i = 0; i < 9; i++) {
      const ox = Math.sin(this.smokeWaveTime * 1.4 + i * 0.9) * 18;
      const oy = Math.cos(this.smokeWaveTime * 1.1 + i * 0.7) * 10;
      const r = 34 + (i % 3) * 14;
      this.smokeGfx.fillStyle(0xd8d3c8, 0.56);
      this.smokeGfx.fillCircle(baseX + (i - 4) * 24 + ox, GROUND_Y - 38 - (i % 3) * 24 + oy, r);
      this.smokeGfx.lineStyle(1.2, 0x7b756b, 0.3);
      this.smokeGfx.strokeCircle(baseX + (i - 4) * 24 + ox, GROUND_Y - 38 - (i % 3) * 24 + oy, r);
    }
  }

  public getBreachPercent(): number {
    if (this.segments.length === 0) return 0;
    const totalMax = this.segments.reduce((acc, s) => acc + s.maxHp, 0);
    const totalHp = this.segments.reduce((acc, s) => acc + s.hp, 0);
    return Math.round(((totalMax - totalHp) / totalMax) * 100);
  }

  public getHudSnapshot(): HudSnapshot {
    return {
      screen: this.screenState,
      stageId: this.stage.id,
      stageName: this.stage.name,
      breachPct: this.getBreachPercent(),
      tempoRemaining: this.tempoRemaining,
      tempoMax: this.tempoMax,
      batteryHp: this.batteryHp,
      batteryMaxHp: this.batteryMaxHp,
      ammo: this.ammo,
      powderKegs: this.powderKegs,
      gabions: this.gabionsStock,
      smokeCharges: this.smokeCharges,
      smokeActiveTurns: this.smokeActiveTurns,
      repositionCooldown: this.repositionCooldown,
      angleDeg: this.angleDeg,
      powderPct: this.powderPct,
      windAcc: this.stage.windAcc,
      isFiring: this.projectiles.some((p) => !p.isEnemy),
      score: this.score,
      shotsFired: this.shotsFired,
      mudShorts: this.mudShorts,
      unlocksGabions: this.stage.unlocksGabions,
      unlocksReposition: this.stage.unlocksReposition,
      unlocksSmoke: this.stage.unlocksSmoke,
      tutorialStep: this.tutorialStep,
      enemyCountdown: this.enemyCountdown,
    };
  }

  public getBombardWorldPos(): { x: number; y: number } {
    return { x: Math.round(this.bombardX), y: GROUND_Y };
  }

  private emitHud(): void {
    this.eventsBus.emit('hud-update', this.getHudSnapshot());
  }

  public triggerEduTopic(topic: EduTopicId): void {
    this.eventsBus.emit('edu-topic', topic);
  }
}

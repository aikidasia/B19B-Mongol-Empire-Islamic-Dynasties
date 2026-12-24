import Phaser from 'phaser';
import EventEmitter from 'eventemitter3';
import {
  BASTILLES,
  MAP_H,
  MAP_W,
  RIVER_LANES,
  UPGRADE_CONFIGS,
  type BastilleConfig,
  type CargoType,
  type GameScreen,
  type HazardType,
  type HudSnapshot,
  type Point2D,
  type UpgradeState,
  type WindCategory,
  type WindState,
} from '../types';
import type { ContextTopic } from '../education';
import { gameAudio } from '../audio';

interface BargeEntity {
  id: number;
  type: CargoType;
  overloaded: boolean;
  lane: number;
  targetLane: number;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  sprite: Phaser.GameObjects.Image;
  hpBg: Phaser.GameObjects.Rectangle;
  hpFill: Phaser.GameObjects.Rectangle;
  badgeText: Phaser.GameObjects.Text;
  flashTimer: number;
  snagCooldown: number;
  hitCount: number;
}

interface BastilleEntity {
  config: BastilleConfig;
  sprite: Phaser.GameObjects.Image;
  rangeRing: Phaser.GameObjects.Arc;
  label: Phaser.GameObjects.Text;
  statusText: Phaser.GameObjects.Text;
  fireCooldown: number;
  screenedTimer: number;
}

interface EscortEntity {
  sprite: Phaser.GameObjects.Image;
  targetBastille: BastilleEntity;
  x: number;
  y: number;
  startX: number;
  startY: number;
  state: 'riding' | 'screening' | 'returning';
  timer: number;
}

interface SnagEntity {
  lane: number;
  x: number;
  y: number;
  sprite: Phaser.GameObjects.Image;
  sonarRing: Phaser.GameObjects.Arc;
}

interface PatrolEntity {
  lane: number;
  x: number;
  y: number;
  dir: number;
  minX: number;
  maxX: number;
  speed: number;
  sprite: Phaser.GameObjects.Image;
  sonarRing: Phaser.GameObjects.Arc;
  attackCooldown: number;
}

interface CrateEntity {
  id: number;
  x: number;
  y: number;
  speed: number;
  sprite: Phaser.GameObjects.Image;
  ring: Phaser.GameObjects.Arc;
  bobPhase: number;
}

interface ArrowEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetId: number;
  life: number;
  gfx: Phaser.GameObjects.Rectangle;
}

interface WaterStreak {
  x: number;
  y: number;
  speed: number;
  rect: Phaser.GameObjects.Rectangle;
}

interface WindRibbon {
  x: number;
  y: number;
  life: number;
  maxLife: number;
  line: Phaser.GameObjects.Rectangle;
}

function sampleLaneY(laneIdx: number, x: number): number {
  const pts = RIVER_LANES[Math.max(0, Math.min(2, laneIdx))];
  if (x <= pts[0].x) return pts[0].y;
  for (let i = 0; i < pts.length - 1; i++) {
    const a = pts[i];
    const b = pts[i + 1];
    if (x <= b.x) {
      const t = (x - a.x) / Math.max(1, b.x - a.x);
      return a.y + (b.y - a.y) * t;
    }
  }
  return pts[pts.length - 1].y;
}

function classifyWind(angleDeg: number): { category: WindCategory; label: string; factor: number } {
  // Angle in compass degrees: 0 = North, 90 = East (upstream), 180 = South, 270 = West (downstream)
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const eastComp = Math.cos(rad); // +1 = pure East (tailwind), -1 = pure West (headwind)
  if (eastComp >= 0.45) {
    return { category: 'tailwind', label: 'East Tailwind', factor: 1.0 + eastComp * 0.65 };
  }
  if (eastComp <= -0.35) {
    return { category: 'headwind', label: 'West Headwind', factor: Math.max(0.22, 0.55 + eastComp * 0.35) };
  }
  return { category: 'crosswind', label: angleDeg < 180 ? 'North Crosswind' : 'South Crosswind', factor: 0.78 };
}

export class LoireScene extends Phaser.Scene {
  public readonly bus = new EventEmitter();

  public screen: GameScreen = 'title';
  public paused = false;
  public granary = 78;
  public deliveries = 0;
  public quota = 6;
  public coins = 40;
  public totalCoinsEarned = 40;
  public cratesRescued = 0;
  public score = 0;

  public selectedLane = 1;
  public overloadEnabled = false;
  public grainCooldown = 0;
  public livestockCooldown = 0;
  public escortCooldown = 0;

  public upgrades: UpgradeState = {
    hullLevel: 0,
    sounderLevel: 0,
    mooringLevel: 0,
    signalLevel: 0,
  };

  public hazard: HazardType = 'clear';
  public hazardTimer = 0;
  private nextHazardCooldown = 16;
  private nextHazardType: 'fog' | 'flood' = 'fog';
  private floodCrateTimer = 0;

  public wind: WindState = {
    angleDeg: 90,
    strength: 1.35,
    category: 'tailwind',
    label: 'East Tailwind',
    nextAngleDeg: 255,
    timeToShift: 12,
  };

  private seenTopics = new Set<ContextTopic>();
  private nextEntityId = 1;
  private hudEmitAccum = 0;
  private elapsedTime = 0;

  // World display objects
  private laneGraphics!: Phaser.GameObjects.Graphics;
  private barges: BargeEntity[] = [];
  private bastilles: BastilleEntity[] = [];
  private escorts: EscortEntity[] = [];
  private snags: SnagEntity[] = [];
  private patrols: PatrolEntity[] = [];
  private crates: CrateEntity[] = [];
  private arrows: ArrowEntity[] = [];
  private waterStreaks: WaterStreak[] = [];
  private windRibbons: WindRibbon[] = [];
  private fogClouds: Phaser.GameObjects.Ellipse[] = [];
  private fogOverlayAlpha = 0;
  private attractBarges: { sprite: Phaser.GameObjects.Image; lane: number; x: number; speed: number }[] = [];

  private resizeHandler?: (gameSize: Phaser.Structs.Size) => void;

  constructor() {
    super('LoireScene');
  }

  public preload(): void {
    this.load.image('map_loire', 'assets/backgrounds/loire_map.png');
    this.load.image('barge_grain', 'assets/sprites/barge_grain.png');
    this.load.image('barge_livestock', 'assets/sprites/barge_livestock.png');
    this.load.image('escort_ferry', 'assets/sprites/escort_ferry.png');
    this.load.image('bastille', 'assets/sprites/bastille.png');
    this.load.image('snag', 'assets/sprites/snag.png');
    this.load.image('patrol_boat', 'assets/sprites/patrol_boat.png');
    this.load.image('supply_crate', 'assets/sprites/supply_crate.png');
  }

  public create(): void {
    this.resetInternalArrays();

    // Background illustrated parchment map
    const mapImg = this.add.image(MAP_W / 2, MAP_H / 2, 'map_loire').setDepth(0);
    mapImg.setDisplaySize(MAP_W, MAP_H);

    // Channel guide graphics
    this.laneGraphics = this.add.graphics().setDepth(2);
    this.drawChannelGuides();

    // Diegetic map location labels
    this.createMapLabel(245, 705, 'STAGING WHARF', '#2b1a0c');
    this.createMapLabel(1805, 420, 'ORLÉANS GRANARY', '#7c2324');

    // Animated water current streaks
    for (let i = 0; i < 26; i++) {
      const x = Phaser.Math.Between(240, 1780);
      const lane = i % 3;
      const y = sampleLaneY(lane, x) + Phaser.Math.Between(-18, 18);
      const rect = this.add.rectangle(x, y, Phaser.Math.Between(22, 46), 3, 0xeff8f7, 0.35).setDepth(3);
      this.waterStreaks.push({ x, y, speed: Phaser.Math.Between(28, 52), rect });
    }

    // Wind ribbons
    for (let i = 0; i < 14; i++) {
      const x = Phaser.Math.Between(220, 1820);
      const y = Phaser.Math.Between(220, 820);
      const line = this.add.rectangle(x, y, 54, 2.5, 0xfff8e6, 0.32).setDepth(19);
      this.windRibbons.push({
        x,
        y,
        life: Phaser.Math.FloatBetween(0, 2.2),
        maxLife: 2.2,
        line,
      });
    }

    // Create Snags along channels (strategic obstacles to steer around)
    this.createSnags();

    // Create Patrol Boats
    this.createPatrols();

    // Create Ring-Fortified Bastilles
    this.createBastilles();

    // Create Fog Bank clouds (hidden until fog hazard triggers)
    this.createFogClouds();

    // Create ambient barges for title screen live backdrop
    this.createAttractBarges();

    // Camera responsive fit
    this.fitCamera(this.scale.width, this.scale.height);
    this.resizeHandler = (gameSize: Phaser.Structs.Size) => {
      this.fitCamera(gameSize.width, gameSize.height);
    };
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    // Keyboard shortcuts for desktop accessibility
    this.input.keyboard?.on('keydown-ONE', () => this.setSelectedLane(0));
    this.input.keyboard?.on('keydown-TWO', () => this.setSelectedLane(1));
    this.input.keyboard?.on('keydown-THREE', () => this.setSelectedLane(2));
    this.input.keyboard?.on('keydown-G', () => this.dispatchBarge('grain'));
    this.input.keyboard?.on('keydown-L', () => this.dispatchBarge('livestock'));
    this.input.keyboard?.on('keydown-E', () => this.dispatchEscortAuto());

    this.emitHud();
    this.bus.emit('ready');
  }

  private resetInternalArrays(): void {
    this.barges = [];
    this.bastilles = [];
    this.escorts = [];
    this.snags = [];
    this.patrols = [];
    this.crates = [];
    this.arrows = [];
    this.waterStreaks = [];
    this.windRibbons = [];
    this.fogClouds = [];
    this.attractBarges = [];
  }

  private createMapLabel(x: number, y: number, text: string, color: string): void {
    const bg = this.add.rectangle(x, y, text.length * 11 + 26, 30, 0xf6ebd2, 0.88).setDepth(4);
    bg.setStrokeStyle(2, 0x7c5b34);
    this.add
      .text(x, y, text, {
        fontFamily: 'MedievalSharp, Georgia, serif',
        fontSize: '18px',
        color,
        fontStyle: 'bold',
      })
      .setOrigin(0.5)
      .setDepth(5);
  }

  private createSnags(): void {
    const defs = [
      { lane: 1, x: 580 },
      { lane: 0, x: 870 },
      { lane: 2, x: 1180 },
      { lane: 1, x: 1475 },
    ];
    for (const d of defs) {
      const y = sampleLaneY(d.lane, d.x);
      const sonarRing = this.add.circle(d.x, y, 42, 0xf0c96e, 0).setStrokeStyle(3, 0xf0c96e, 0.85).setDepth(18).setVisible(false);
      const sprite = this.add.image(d.x, y, 'snag').setScale(0.32).setDepth(6);
      this.snags.push({ lane: d.lane, x: d.x, y, sprite, sonarRing });
    }
  }

  private createPatrols(): void {
    const defs = [
      { lane: 0, minX: 1080, maxX: 1520, speed: 52 },
      { lane: 2, minX: 740, maxX: 1120, speed: 46 },
    ];
    for (const d of defs) {
      const startX = (d.minX + d.maxX) * 0.5;
      const y = sampleLaneY(d.lane, startX);
      const sonarRing = this.add.circle(startX, y, 46, 0xd94345, 0).setStrokeStyle(3, 0xd94345, 0.9).setDepth(18).setVisible(false);
      const sprite = this.add.image(startX, y, 'patrol_boat').setScale(0.38).setDepth(9);
      this.patrols.push({
        lane: d.lane,
        x: startX,
        y,
        dir: -1,
        minX: d.minX,
        maxX: d.maxX,
        speed: d.speed,
        sprite,
        sonarRing,
        attackCooldown: 0,
      });
    }
  }

  private createBastilles(): void {
    for (const cfg of BASTILLES) {
      const rangeRing = this.add
        .circle(cfg.x, cfg.y, cfg.range, 0x9e2a2b, 0.08)
        .setStrokeStyle(3, 0x9e2a2b, 0.55)
        .setDepth(4);

      const sprite = this.add
        .image(cfg.x, cfg.y, 'bastille')
        .setScale(0.56)
        .setDepth(11)
        .setInteractive({ useHandCursor: true });

      const labelY = cfg.bank === 'north' ? cfg.y - 84 : cfg.y + 84;
      const label = this.add
        .text(cfg.x, labelY, cfg.name, {
          fontFamily: 'MedievalSharp, Georgia, serif',
          fontSize: '16px',
          color: '#2b1a0c',
          backgroundColor: '#f6ebd2cc',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5)
        .setDepth(12);

      const statusText = this.add
        .text(cfg.x, cfg.y + (cfg.bank === 'north' ? 74 : -74), 'TAP FOR ESCORT', {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '12px',
          fontStyle: 'bold',
          color: '#fff6e5',
          backgroundColor: '#9e2a2bdd',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5)
        .setDepth(12);

      const entity: BastilleEntity = {
        config: cfg,
        sprite,
        rangeRing,
        label,
        statusText,
        fireCooldown: 0.6,
        screenedTimer: 0,
      };

      sprite.on('pointerdown', () => {
        if (this.screen !== 'playing' || this.paused) return;
        this.dispatchEscortTo(entity);
      });

      this.bastilles.push(entity);
    }
  }

  private createFogClouds(): void {
    const positions = [
      { x: 760, y: 500, w: 340, h: 190 },
      { x: 960, y: 565, w: 380, h: 210 },
      { x: 1140, y: 485, w: 360, h: 190 },
      { x: 1320, y: 555, w: 370, h: 205 },
      { x: 1040, y: 525, w: 460, h: 220 },
    ];
    for (const p of positions) {
      const cloud = this.add.ellipse(p.x, p.y, p.w, p.h, 0xe8ecec, 0).setDepth(16);
      this.fogClouds.push(cloud);
    }
  }

  private createAttractBarges(): void {
    const configs = [
      { lane: 0, x: 460, key: 'barge_grain', speed: 48 },
      { lane: 1, x: 980, key: 'barge_livestock', speed: 40 },
      { lane: 2, x: 1420, key: 'barge_grain', speed: 52 },
    ];
    for (const c of configs) {
      const y = sampleLaneY(c.lane, c.x);
      const sprite = this.add.image(c.x, y, c.key).setScale(c.key === 'barge_grain' ? 0.44 : 0.46).setDepth(8);
      this.attractBarges.push({ sprite, lane: c.lane, x: c.x, speed: c.speed });
    }
  }

  private drawChannelGuides(): void {
    this.laneGraphics.clear();
    for (let l = 0; l < RIVER_LANES.length; l++) {
      const pts = RIVER_LANES[l];
      const isSelected = l === this.selectedLane && this.screen === 'playing';
      const color = isSelected ? 0xfff3c4 : 0xd6ece9;
      const alpha = isSelected ? 0.72 : 0.28;
      const width = isSelected ? 5 : 2.5;
      this.laneGraphics.lineStyle(width, color, alpha);
      this.laneGraphics.beginPath();
      this.laneGraphics.moveTo(pts[0].x, pts[0].y);
      for (let i = 1; i < pts.length; i++) {
        this.laneGraphics.lineTo(pts[i].x, pts[i].y);
      }
      this.laneGraphics.strokePath();
    }
  }

  public fitCamera(width: number, height: number): void {
    if (!this.cameras?.main || width <= 0 || height <= 0) return;
    const cam = this.cameras.main;
    let zoom: number;
    if (width >= height) {
      // Landscape / desktop: fill screen cleanly, keeping river & bastilles centered
      zoom = Math.max(width / MAP_W, height / MAP_H);
      // Avoid over-cropping horizontally on very narrow-height landscape
      const minHorizontalZoom = width / (MAP_W * 0.96);
      zoom = Math.min(zoom, Math.max(minHorizontalZoom, height / MAP_H));
    } else {
      // Portrait phone: show full river span horizontally with parchment bleed top/bottom
      zoom = width / (MAP_W * 0.92);
    }
    cam.setZoom(zoom);
    cam.centerOn(MAP_W / 2, MAP_H / 2 + 12);
  }

  public startNewRun(): void {
    // Clear previous run entities
    for (const b of this.barges) {
      b.sprite.destroy();
      b.hpBg.destroy();
      b.hpFill.destroy();
      b.badgeText.destroy();
    }
    for (const e of this.escorts) e.sprite.destroy();
    for (const c of this.crates) {
      c.sprite.destroy();
      c.ring.destroy();
    }
    for (const a of this.arrows) a.gfx.destroy();
    for (const ab of this.attractBarges) ab.sprite.setVisible(false);

    this.barges = [];
    this.escorts = [];
    this.crates = [];
    this.arrows = [];

    for (const bst of this.bastilles) {
      bst.screenedTimer = 0;
      bst.fireCooldown = 0.6;
      this.updateBastilleVisual(bst);
    }

    this.screen = 'playing';
    this.paused = false;
    this.granary = 78;
    this.deliveries = 0;
    this.quota = 6;
    this.coins = 40;
    this.totalCoinsEarned = 40;
    this.cratesRescued = 0;
    this.score = 0;
    this.selectedLane = 1;
    this.overloadEnabled = false;
    this.grainCooldown = 0;
    this.livestockCooldown = 0;
    this.escortCooldown = 0;
    this.upgrades = {
      hullLevel: 0,
      sounderLevel: 0,
      mooringLevel: 0,
      signalLevel: 0,
    };

    this.hazard = 'clear';
    this.hazardTimer = 0;
    this.nextHazardCooldown = 17;
    this.nextHazardType = 'fog';
    this.fogOverlayAlpha = 0;
    for (const c of this.fogClouds) c.setAlpha(0);

    // Start with a favorable East Tailwind so the player's first dispatch feels great!
    this.wind = {
      angleDeg: 90,
      strength: 1.4,
      category: 'tailwind',
      label: 'East Tailwind',
      nextAngleDeg: 255,
      timeToShift: 13,
    };

    this.drawChannelGuides();
    this.emitHud();
  }

  public setSelectedLane(lane: number): void {
    this.selectedLane = Math.max(0, Math.min(2, lane));
    this.drawChannelGuides();
    gameAudio.playSfx('click', { volume: 0.45 });
    this.emitHud();
  }

  public toggleOverload(): void {
    this.overloadEnabled = !this.overloadEnabled;
    gameAudio.playSfx('click', { volume: 0.55 });
    if (this.overloadEnabled) {
      this.triggerContextTopic('contraband_overload');
    }
    this.emitHud();
  }

  public dispatchBarge(type: CargoType): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    if (type === 'grain' && this.grainCooldown > 0) return false;
    if (type === 'livestock' && (this.livestockCooldown > 0 || this.coins < 15)) return false;

    if (type === 'livestock') {
      this.coins -= 15;
      this.livestockCooldown = 5.5;
    } else {
      this.grainCooldown = 3.2;
    }

    const startX = 255;
    const startY = sampleLaneY(this.selectedLane, startX);
    const baseHp = type === 'livestock' ? 5 : 4;
    const maxHp = baseHp + this.upgrades.hullLevel * 2;
    const key = type === 'grain' ? 'barge_grain' : 'barge_livestock';

    const sprite = this.add
      .image(startX, startY, key)
      .setScale(type === 'grain' ? 0.46 : 0.48)
      .setDepth(10)
      .setInteractive({ useHandCursor: true });

    if (this.overloadEnabled) {
      sprite.setTint(0xffe7a8);
    }

    const hpBg = this.add.rectangle(startX, startY - 40, 56, 8, 0x2b1a0c, 0.85).setDepth(14);
    const hpFill = this.add.rectangle(startX - 27, startY - 40, 54, 6, 0x4fb37c, 1).setOrigin(0, 0.5).setDepth(15);

    const badgeText = this.add
      .text(startX, startY - 52, this.overloadEnabled ? '2× OVERLOAD' : 'TAP TO STEER', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '11px',
        fontStyle: 'bold',
        color: this.overloadEnabled ? '#fff4d2' : '#f4e7cb',
        backgroundColor: this.overloadEnabled ? '#9c6615dd' : '#264b7abb',
        padding: { x: 4, y: 1 },
      })
      .setOrigin(0.5)
      .setDepth(15);

    const barge: BargeEntity = {
      id: this.nextEntityId++,
      type,
      overloaded: this.overloadEnabled,
      lane: this.selectedLane,
      targetLane: this.selectedLane,
      x: startX,
      y: startY,
      hp: maxHp,
      maxHp,
      sprite,
      hpBg,
      hpFill,
      badgeText,
      flashTimer: 0,
      snagCooldown: 0,
      hitCount: 0,
    };

    // Tap/click any barge to shift it to the next channel around snags & patrols!
    sprite.on('pointerdown', () => {
      if (this.screen !== 'playing' || this.paused) return;
      barge.targetLane = (barge.targetLane + 1) % 3;
      barge.lane = barge.targetLane;
      gameAudio.playSfx('click', { volume: 0.5 });
      this.spawnFloatText(
        barge.x,
        barge.y - 48,
        barge.targetLane === 0 ? 'North Channel' : barge.targetLane === 1 ? 'Center Channel' : 'South Channel',
        '#fff6e0'
      );
    });

    this.barges.push(barge);
    gameAudio.playSfx('dispatch', { volume: 0.72 });
    this.emitHud();
    return true;
  }

  public getEscortMaxCooldown(): number {
    return this.upgrades.signalLevel > 0 ? 7.5 : 11.5;
  }

  public dispatchEscortAuto(): boolean {
    if (this.screen !== 'playing' || this.paused || this.escortCooldown > 0) return false;
    // Choose the unscreened bastille closest to the leading barge, or the first unscreened bastille
    let best: BastilleEntity | null = null;
    let bestDist = Infinity;
    const leadBarge = this.barges.reduce<BargeEntity | null>((acc, b) => (!acc || b.x > acc.x ? b : acc), null);
    for (const bst of this.bastilles) {
      if (bst.screenedTimer > 1) continue;
      const dist = leadBarge ? Math.abs(bst.config.x - leadBarge.x) : bst.config.x;
      if (dist < bestDist) {
        bestDist = dist;
        best = bst;
      }
    }
    if (!best) best = this.bastilles[0];
    return this.dispatchEscortTo(best);
  }

  public dispatchEscortTo(bastille: BastilleEntity): boolean {
    if (this.screen !== 'playing' || this.paused) return false;
    if (this.escortCooldown > 0) {
      this.spawnFloatText(bastille.config.x, bastille.config.y - 40, 'Escort Recharging', '#ffd6a5');
      return false;
    }

    this.escortCooldown = this.getEscortMaxCooldown();
    const start = bastille.config.roadStart;
    const sprite = this.add.image(start.x, start.y, 'escort_ferry').setScale(0.45).setDepth(13);

    this.escorts.push({
      sprite,
      targetBastille: bastille,
      x: start.x,
      y: start.y,
      startX: start.x,
      startY: start.y,
      state: 'riding',
      timer: 0,
    });

    gameAudio.playSfx('escort', { volume: 0.72 });
    this.spawnFloatText(start.x + 80, start.y - 30, `Escort to ${bastille.config.name}!`, '#dceeff');
    this.emitHud();
    return true;
  }

  public buyUpgrade(id: keyof UpgradeState): boolean {
    const cfg = UPGRADE_CONFIGS.find((u) => u.id === id);
    if (!cfg) return false;
    const current = this.upgrades[id];
    if (current >= cfg.maxLevel) return false;
    const cost = cfg.costs[current];
    if (this.coins < cost) return false;

    this.coins -= cost;
    this.upgrades[id] = current + 1;
    gameAudio.playSfx('upgrade', { volume: 0.8 });
    this.spawnFloatText(MAP_W / 2, 260, `Unlocked: ${cfg.name}!`, '#ffe38c');
    this.emitHud();
    return true;
  }

  public triggerHazard(type: HazardType): void {
    this.hazard = type;
    if (type === 'fog') {
      this.hazardTimer = 16;
      gameAudio.playSfx('alert', { volume: 0.7 });
      this.triggerContextTopic('fog_bank');
    } else if (type === 'flood') {
      this.hazardTimer = 16;
      this.floodCrateTimer = 0.4;
      gameAudio.playSfx('alert', { volume: 0.75 });
      this.triggerContextTopic('spring_flood');
    } else {
      this.hazardTimer = 0;
    }
    this.emitHud();
  }

  private triggerContextTopic(topic: ContextTopic): void {
    if (this.seenTopics.has(topic)) return;
    this.seenTopics.add(topic);
    this.bus.emit('context-topic', topic);
  }

  public update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(dt);
  }

  public stepSimulation(dt: number): void {
    if (dt <= 0) return;
    this.elapsedTime += dt;

    // Ambient water & wind visuals always animate when not paused
    if (!this.paused) {
      this.updateWaterAndWindVisuals(dt);
    }

    if (this.screen === 'title') {
      for (const ab of this.attractBarges) {
        ab.sprite.setVisible(true);
        ab.x += ab.speed * dt;
        if (ab.x > 1790) ab.x = 250;
        ab.sprite.setPosition(ab.x, sampleLaneY(ab.lane, ab.x));
      }
      return;
    }

    if (this.screen !== 'playing' || this.paused) return;

    // Cooldowns
    this.grainCooldown = Math.max(0, this.grainCooldown - dt);
    this.livestockCooldown = Math.max(0, this.livestockCooldown - dt);
    this.escortCooldown = Math.max(0, this.escortCooldown - dt);

    // Granary burn rate (~1.85% per second — urgent yet fair for K-12 strategic pacing)
    this.granary = Math.max(0, this.granary - 1.85 * dt);
    if (this.granary <= 0) {
      this.finishGame('gameover');
      return;
    }

    // Wind shifts
    this.updateWind(dt);

    // Hazards (Fog Bank & Spring Snowmelt Flood)
    this.updateHazards(dt);

    // Patrol boats
    this.updatePatrols(dt);

    // Overland Escort Ferries
    this.updateEscorts(dt);

    // Bastilles & Arrows
    this.updateBastilles(dt);
    this.updateArrows(dt);

    // Flood Supply Crates
    this.updateCrates(dt);

    // Barges
    this.updateBarges(dt);

    // Emit HUD at ~12 Hz to keep DOM crisp and lightweight
    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.085) {
      this.hudEmitAccum = 0;
      this.emitHud();
    }
  }

  private updateWaterAndWindVisuals(dt: number): void {
    const floodMult = this.hazard === 'flood' ? 2.4 : 1.0;
    for (const s of this.waterStreaks) {
      s.x -= s.speed * floodMult * dt;
      if (s.x < 230) {
        s.x = 1795;
        s.y = sampleLaneY(Phaser.Math.Between(0, 2), s.x) + Phaser.Math.Between(-20, 20);
      }
      s.rect.setPosition(s.x, s.y);
      s.rect.setFillStyle(this.hazard === 'flood' ? 0xd9f3ff : 0xeff8f7, this.hazard === 'flood' ? 0.55 : 0.34);
    }

    const rad = ((this.wind.angleDeg - 90) * Math.PI) / 180;
    const wx = Math.cos(rad) * 140 * this.wind.strength;
    const wy = Math.sin(rad) * 140 * this.wind.strength;
    for (const r of this.windRibbons) {
      r.life += dt;
      r.x += wx * dt;
      r.y += wy * dt;
      if (r.life >= r.maxLife || r.x < 150 || r.x > 1900 || r.y < 150 || r.y > 880) {
        r.life = 0;
        r.x = Phaser.Math.Between(240, 1800);
        r.y = Phaser.Math.Between(220, 820);
      }
      const alpha = Math.sin((r.life / r.maxLife) * Math.PI) * 0.35;
      r.line.setPosition(r.x, r.y).setRotation(rad).setAlpha(alpha);
    }
  }

  private updateWind(dt: number): void {
    this.wind.timeToShift -= dt;
    if (this.wind.timeToShift <= 0) {
      const nextAngle = this.wind.nextAngleDeg;
      const cls = classifyWind(nextAngle);
      // Pick the following shift: alternate favorably so players always get good sail windows
      const favorablePool = [70, 85, 90, 100, 112];
      const challengingPool = [15, 165, 225, 260, 285, 340];
      const pickFavorable = cls.category !== 'tailwind' || Math.random() < 0.45;
      const pool = pickFavorable ? favorablePool : challengingPool;
      const upcoming = pool[Math.floor(Math.random() * pool.length)];

      this.wind = {
        angleDeg: nextAngle,
        strength: Number(Phaser.Math.FloatBetween(0.95, 1.5).toFixed(2)),
        category: cls.category,
        label: cls.label,
        nextAngleDeg: upcoming,
        timeToShift: Phaser.Math.Between(10, 14),
      };
      gameAudio.playSfx('wind', { volume: 0.55 });
    }
  }

  private updateHazards(dt: number): void {
    if (this.hazard === 'clear') {
      this.nextHazardCooldown -= dt;
      if (this.nextHazardCooldown <= 0) {
        this.triggerHazard(this.nextHazardType);
        this.nextHazardType = this.nextHazardType === 'fog' ? 'flood' : 'fog';
        this.nextHazardCooldown = 19;
      }
    } else {
      this.hazardTimer -= dt;
      if (this.hazard === 'flood') {
        this.floodCrateTimer -= dt;
        if (this.floodCrateTimer <= 0 && this.crates.length < 3) {
          this.spawnFloodCrate();
          this.floodCrateTimer = 4.2;
        }
      }
      if (this.hazardTimer <= 0) {
        this.hazard = 'clear';
        this.hazardTimer = 0;
      }
    }

    // Smooth fog cloud fade & visibility obscuring
    const targetAlpha = this.hazard === 'fog' ? 0.86 : 0;
    this.fogOverlayAlpha += (targetAlpha - this.fogOverlayAlpha) * Math.min(1, dt * 2.5);
    for (let i = 0; i < this.fogClouds.length; i++) {
      const c = this.fogClouds[i];
      c.setAlpha(this.fogOverlayAlpha);
      if (this.fogOverlayAlpha > 0.02) {
        c.x += Math.sin(this.elapsedTime * 0.7 + i) * 14 * dt;
      }
    }

    // In fog, snags and patrol boats inside x=[650..1450] fade out unless Lead-Line Sounder is owned
    const inFogZone = (x: number) => this.fogOverlayAlpha > 0.4 && x > 640 && x < 1460;
    const hasSounder = this.upgrades.sounderLevel > 0;

    for (const s of this.snags) {
      const hidden = inFogZone(s.x) && !hasSounder;
      s.sprite.setAlpha(hidden ? 0.08 : 1);
      s.sonarRing.setVisible(inFogZone(s.x) && hasSounder);
      if (s.sonarRing.visible) {
        const pulse = 0.85 + 0.2 * Math.sin(this.elapsedTime * 6);
        s.sonarRing.setScale(pulse);
      }
    }

    for (const p of this.patrols) {
      const hidden = inFogZone(p.x) && !hasSounder;
      p.sprite.setAlpha(hidden ? 0.1 : 1);
      p.sonarRing.setVisible(inFogZone(p.x) && hasSounder).setPosition(p.x, p.y);
      if (p.sonarRing.visible) {
        const pulse = 0.85 + 0.2 * Math.sin(this.elapsedTime * 6 + 1);
        p.sonarRing.setScale(pulse);
      }
    }
  }

  private spawnFloodCrate(): void {
    const lane = Phaser.Math.Between(0, 2);
    const startX = Phaser.Math.Between(1250, 1680);
    const startY = sampleLaneY(lane, startX);
    const baseSpeed = this.upgrades.mooringLevel > 0 ? 48 : 96;

    const ring = this.add.circle(startX, startY, 44, 0x3c8c68, 0.16).setStrokeStyle(3, 0xffe48f, 0.95).setDepth(13);
    const sprite = this.add
      .image(startX, startY, 'supply_crate')
      .setScale(0.36)
      .setDepth(14)
      .setInteractive({ useHandCursor: true });

    const crate: CrateEntity = {
      id: this.nextEntityId++,
      x: startX,
      y: startY,
      speed: baseSpeed,
      sprite,
      ring,
      bobPhase: Math.random() * Math.PI * 2,
    };

    sprite.on('pointerdown', () => {
      if (this.screen !== 'playing' || this.paused) return;
      this.rescueCrate(crate);
    });

    this.crates.push(crate);
  }

  private rescueCrate(crate: CrateEntity): void {
    const idx = this.crates.indexOf(crate);
    if (idx === -1) return;
    this.crates.splice(idx, 1);

    const coinReward = this.upgrades.mooringLevel > 0 ? 35 : 20;
    this.coins += coinReward;
    this.totalCoinsEarned += coinReward;
    this.granary = Math.min(100, this.granary + 9);
    this.cratesRescued += 1;
    this.score += 65;

    gameAudio.playSfx('crate', { volume: 0.78 });
    this.spawnFloatText(crate.x, crate.y - 24, `CRATE SAVED! +9% Food +${coinReward} Coin`, '#d8ffe8');
    crate.sprite.destroy();
    crate.ring.destroy();
    this.checkUpgradeNotice();
    this.emitHud();
  }

  private updateCrates(dt: number): void {
    for (let i = this.crates.length - 1; i >= 0; i--) {
      const c = this.crates[i];
      c.x -= c.speed * dt;
      c.bobPhase += dt * 4.5;
      const bobY = Math.sin(c.bobPhase) * 4;
      c.sprite.setPosition(c.x, c.y + bobY);
      c.ring.setPosition(c.x, c.y + bobY).setScale(0.92 + Math.sin(c.bobPhase) * 0.1);
      if (c.x < 215) {
        this.spawnFloatText(265, c.y - 20, 'Crate Swept Away!', '#ffb4a2');
        c.sprite.destroy();
        c.ring.destroy();
        this.crates.splice(i, 1);
      }
    }
  }

  private updatePatrols(dt: number): void {
    for (const p of this.patrols) {
      p.x += p.dir * p.speed * dt;
      if (p.x <= p.minX) {
        p.x = p.minX;
        p.dir = 1;
      } else if (p.x >= p.maxX) {
        p.x = p.maxX;
        p.dir = -1;
      }
      p.y = sampleLaneY(p.lane, p.x);
      p.sprite.setPosition(p.x, p.y).setFlipX(p.dir > 0);
      p.attackCooldown = Math.max(0, p.attackCooldown - dt);
    }
  }

  private updateEscorts(dt: number): void {
    const screenDuration = this.upgrades.signalLevel > 0 ? 14 : 10;
    for (let i = this.escorts.length - 1; i >= 0; i--) {
      const e = this.escorts[i];
      const tx = e.targetBastille.config.x - 65;
      const ty = e.targetBastille.config.y;

      if (e.state === 'riding') {
        const dx = tx - e.x;
        const dy = ty - e.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 14) {
          e.state = 'screening';
          e.timer = screenDuration;
          e.targetBastille.screenedTimer = screenDuration;
          this.updateBastilleVisual(e.targetBastille);
          this.spawnFloatText(e.targetBastille.config.x, e.targetBastille.config.y - 50, 'BASTILLE SCREENED!', '#c9e8ff');
        } else {
          const step = 300 * dt;
          e.x += (dx / dist) * step;
          e.y += (dy / dist) * step;
          e.sprite.setPosition(e.x, e.y).setFlipX(false);
        }
      } else if (e.state === 'screening') {
        e.timer -= dt;
        e.sprite.setPosition(tx + Math.sin(this.elapsedTime * 3) * 8, ty);
        if (e.timer <= 0) {
          e.state = 'returning';
        }
      } else {
        const dx = e.startX - e.x;
        const dy = e.startY - e.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 18) {
          e.sprite.destroy();
          this.escorts.splice(i, 1);
        } else {
          const step = 320 * dt;
          e.x += (dx / dist) * step;
          e.y += (dy / dist) * step;
          e.sprite.setPosition(e.x, e.y).setFlipX(true);
        }
      }
    }
  }

  private updateBastilleVisual(bst: BastilleEntity): void {
    if (bst.screenedTimer > 0) {
      bst.rangeRing.setFillStyle(0x264b7a, 0.09).setStrokeStyle(3, 0x3b78bd, 0.75);
      bst.statusText.setText(`SCREENED (${Math.ceil(bst.screenedTimer)}s)`).setStyle({ backgroundColor: '#264b7add' });
    } else {
      bst.rangeRing.setFillStyle(0x9e2a2b, 0.08).setStrokeStyle(3, 0x9e2a2b, 0.55);
      bst.statusText.setText('TAP FOR ESCORT').setStyle({ backgroundColor: '#9e2a2bdd' });
    }
  }

  private updateBastilles(dt: number): void {
    for (const bst of this.bastilles) {
      if (bst.screenedTimer > 0) {
        bst.screenedTimer = Math.max(0, bst.screenedTimer - dt);
        this.updateBastilleVisual(bst);
        continue;
      }

      bst.fireCooldown = Math.max(0, bst.fireCooldown - dt);
      // Find barge in range
      let target: BargeEntity | null = null;
      let bestDist = Infinity;
      for (const b of this.barges) {
        const d = Math.hypot(b.x - bst.config.x, b.y - bst.config.y);
        if (d <= bst.config.range && d < bestDist) {
          bestDist = d;
          target = b;
        }
      }

      if (target) {
        this.triggerContextTopic('bastille_threat');
        if (bst.fireCooldown <= 0) {
          bst.fireCooldown = 2.05;
          this.fireArrow(bst, target);
        }
      }
    }
  }

  private fireArrow(bst: BastilleEntity, target: BargeEntity): void {
    const dx = target.x - bst.config.x;
    const dy = target.y - bst.config.y;
    const dist = Math.max(1, Math.hypot(dx, dy));
    const speed = 380;
    const angle = Math.atan2(dy, dx);
    const gfx = this.add
      .rectangle(bst.config.x, bst.config.y, 18, 4, 0x3a1c0a, 1)
      .setStrokeStyle(1, 0xffd166)
      .setRotation(angle)
      .setDepth(17);

    this.arrows.push({
      x: bst.config.x,
      y: bst.config.y,
      vx: (dx / dist) * speed,
      vy: (dy / dist) * speed,
      targetId: target.id,
      life: 1.2,
      gfx,
    });
  }

  private updateArrows(dt: number): void {
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const a = this.arrows[i];
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      a.life -= dt;
      a.gfx.setPosition(a.x, a.y);

      const target = this.barges.find((b) => b.id === a.targetId);
      if (target && Math.hypot(target.x - a.x, target.y - a.y) < 34) {
        this.damageBarge(target, 1, 'Archer Hit!');
        a.gfx.destroy();
        this.arrows.splice(i, 1);
        continue;
      }

      if (a.life <= 0) {
        a.gfx.destroy();
        this.arrows.splice(i, 1);
      }
    }
  }

  private damageBarge(barge: BargeEntity, amount: number, reason: string): void {
    barge.hp = Math.max(0, barge.hp - amount);
    barge.hitCount += 1;
    barge.flashTimer = 0.18;
    barge.sprite.setTint(0xff5a52).setTintMode(Phaser.TintModes.FILL);
    gameAudio.playSfx('hit', { volume: 0.72 });
    this.spawnFloatText(barge.x, barge.y - 36, `-${amount} Hull (${reason})`, '#ffd0c4');
  }

  private updateBarges(dt: number): void {
    const windCls = classifyWind(this.wind.angleDeg);
    const floodDrag = this.hazard === 'flood' ? 0.82 : 1.0;

    for (let i = this.barges.length - 1; i >= 0; i--) {
      const b = this.barges[i];

      const baseSpeed = b.type === 'livestock' ? 84 : 102;
      const overloadPenalty = b.overloaded ? 0.7 : 1.0;
      const speed = baseSpeed * windCls.factor * this.wind.strength * overloadPenalty * floodDrag;

      b.x += speed * dt;
      const targetY = sampleLaneY(b.targetLane, b.x);
      b.y += (targetY - b.y) * Math.min(1, dt * 6.5);

      b.sprite.setPosition(b.x, b.y);
      const bobAngle = Math.sin(this.elapsedTime * 3.8 + b.id) * 0.04;
      b.sprite.setRotation(bobAngle);

      // Update HP bar & label
      b.hpBg.setPosition(b.x, b.y - 40);
      const ratio = Math.max(0, b.hp / b.maxHp);
      b.hpFill.setPosition(b.x - 27, b.y - 40).setDisplaySize(54 * ratio, 6);
      b.hpFill.setFillStyle(ratio > 0.5 ? 0x4fb37c : ratio > 0.25 ? 0xe0a136 : 0xd94345);
      b.badgeText.setPosition(b.x, b.y - 53);

      // Restore damage flash
      if (b.flashTimer > 0) {
        b.flashTimer -= dt;
        if (b.flashTimer <= 0) {
          b.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
          if (b.overloaded) b.sprite.setTint(0xffe7a8);
        }
      }

      // Snag collision check
      b.snagCooldown = Math.max(0, b.snagCooldown - dt);
      if (b.snagCooldown <= 0) {
        for (const s of this.snags) {
          if (Math.hypot(b.x - s.x, b.y - s.y) < 42) {
            b.snagCooldown = 1.6;
            this.damageBarge(b, 1, 'River Snag!');
            break;
          }
        }
      }

      // Rival patrol collision check
      for (const p of this.patrols) {
        if (p.attackCooldown <= 0 && Math.hypot(b.x - p.x, b.y - p.y) < 52) {
          p.attackCooldown = 2.0;
          this.damageBarge(b, 1, 'River Patrol!');
        }
      }

      // Sunk check
      if (b.hp <= 0) {
        this.spawnFloatText(b.x, b.y - 20, 'Barge Sunk!', '#ff9c94');
        this.destroyBargeAt(i);
        continue;
      }

      // Delivered to Orléans!
      if (b.x >= 1775) {
        this.completeDelivery(b);
        this.destroyBargeAt(i);
      }
    }
  }

  private destroyBargeAt(index: number): void {
    const b = this.barges[index];
    b.sprite.destroy();
    b.hpBg.destroy();
    b.hpFill.destroy();
    b.badgeText.destroy();
    this.barges.splice(index, 1);
  }

  private completeDelivery(b: BargeEntity): void {
    const baseFood = b.type === 'livestock' ? 34 : 22;
    const foodGain = baseFood + (b.overloaded ? 10 : 0);
    const baseCoin = b.type === 'livestock' ? 55 : 35;
    const coinGain = b.overloaded ? baseCoin * 2 : baseCoin;

    this.granary = Math.min(100, this.granary + foodGain);
    this.coins += coinGain;
    this.totalCoinsEarned += coinGain;
    this.deliveries += 1;
    this.score += 150 + coinGain * 2 + (b.hitCount === 0 ? 50 : 0);

    gameAudio.playSfx('deliver', { volume: 0.85 });
    this.spawnFloatText(
      1740,
      b.y - 36,
      `DELIVERED! +${foodGain}% Food • +${coinGain} Coin`,
      '#fff2b2'
    );

    this.checkUpgradeNotice();

    if (this.deliveries >= this.quota) {
      this.finishGame('victory');
      return;
    }

    this.emitHud();
  }

  private checkUpgradeNotice(): void {
    if (this.canAffordAnyUpgrade()) {
      this.triggerContextTopic('upgrades_ready');
    }
  }

  public canAffordAnyUpgrade(): boolean {
    return UPGRADE_CONFIGS.some((cfg) => {
      const lvl = this.upgrades[cfg.id];
      return lvl < cfg.maxLevel && this.coins >= cfg.costs[lvl];
    });
  }

  private finishGame(result: 'victory' | 'gameover'): void {
    this.screen = result;
    this.paused = true;
    this.emitHud();
    this.bus.emit('game-ended', {
      result,
      score: this.score,
      deliveries: this.deliveries,
      totalCoinsEarned: this.totalCoinsEarned,
      cratesRescued: this.cratesRescued,
    });
  }

  private spawnFloatText(x: number, y: number, text: string, color: string): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: 'MedievalSharp, Georgia, serif',
        fontSize: '20px',
        color,
        stroke: '#2b1a0c',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(25);

    this.tweens.add({
      targets: t,
      y: y - 48,
      alpha: 0,
      duration: 1350,
      ease: 'Cubic.easeOut',
      onComplete: () => t.destroy(),
    });
  }

  public getHudSnapshot(): HudSnapshot {
    return {
      screen: this.screen,
      granary: this.granary,
      deliveries: this.deliveries,
      quota: this.quota,
      coins: this.coins,
      totalCoinsEarned: this.totalCoinsEarned,
      cratesRescued: this.cratesRescued,
      score: this.score,
      hazard: this.hazard,
      hazardTimer: this.hazardTimer,
      wind: { ...this.wind },
      selectedLane: this.selectedLane,
      overloadEnabled: this.overloadEnabled,
      grainCooldown: this.grainCooldown,
      livestockCooldown: this.livestockCooldown,
      escortCooldown: this.escortCooldown,
      escortMaxCooldown: this.getEscortMaxCooldown(),
      upgrades: { ...this.upgrades },
      paused: this.paused,
      canAffordAnyUpgrade: this.canAffordAnyUpgrade(),
    };
  }

  public getActiveBargeCount(): number {
    return this.barges.length;
  }

  public getLeadBargePos(): Point2D {
    if (this.barges.length === 0) return { x: 255, y: 552 };
    const lead = this.barges[this.barges.length - 1];
    return { x: Math.round(lead.x), y: Math.round(lead.y) };
  }

  public emitHud(): void {
    this.bus.emit('hud-update', this.getHudSnapshot());
  }
}

import Phaser from 'phaser';
import {
  ARCHER_POSITIONS_X,
  GRAVITY,
  PX_PER_YARD,
  RIDGE_CREST_X,
  RIDGE_TOP_Y,
  STAKES_X,
  TENT_X,
  VALLEY_FLOOR_Y,
  VALLEY_START_X,
  WAGON_X,
  WORLD_HEIGHT,
  WORLD_WIDTH,
  getGroundSlopeAngle,
  getGroundY,
  getLaunchSpeed,
  getWindAccel,
  sampleTrajectory,
} from '../terrain';
import type {
  ArrowEntity,
  EducationPopupId,
  EnemyEntity,
  EnemyKind,
  GameScreen,
  GameStateSnapshot,
  MedalId,
  SupplyPacket,
  SupplyRateMode,
  WeatherState,
} from '../types';
import type { CrecyAudio } from '../audio';

interface WaveConfig {
  wave: number;
  title: string;
  crossbowmen: number;
  cavalry: number;
  spawnInterval: number;
  windMps: number;
  rain: boolean;
}

const WAVES: WaveConfig[] = [
  {
    wave: 1,
    title: 'Wave 1: Scouting Skirmishers',
    crossbowmen: 4,
    cavalry: 0,
    spawnInterval: 3.1,
    windMps: 0,
    rain: false,
  },
  {
    wave: 2,
    title: 'Wave 2: Genoese Crossbow Advance',
    crossbowmen: 5,
    cavalry: 2,
    spawnInterval: 2.6,
    windMps: -4.5, // Headwind!
    rain: false,
  },
  {
    wave: 3,
    title: 'Wave 3: First Cavalry Charge',
    crossbowmen: 3,
    cavalry: 5,
    spawnInterval: 2.3,
    windMps: 3.5, // Tailwind!
    rain: false,
  },
  {
    wave: 4,
    title: 'Wave 4: The Crécy Squall',
    crossbowmen: 5,
    cavalry: 5,
    spawnInterval: 2.2,
    windMps: -5.5,
    rain: true,
  },
  {
    wave: 5,
    title: 'Wave 5: Grand Assault on the Ridge',
    crossbowmen: 6,
    cavalry: 7,
    spawnInterval: 1.9,
    windMps: -6.5,
    rain: true,
  },
];

const SUPPLY_CONFIG: Record<
  SupplyRateMode,
  { interval: number; arrowsPerTrip: number; label: string }
> = {
  slow: { interval: 4.8, arrowsPerTrip: 8, label: 'Slow' },
  steady: { interval: 2.7, arrowsPerTrip: 12, label: 'Steady' },
  surge: { interval: 1.45, arrowsPerTrip: 16, label: 'Surge' },
};

export interface SceneCallbacks {
  onStateChange: (snapshot: GameStateSnapshot) => void;
  onToast: (message: string) => void;
  onRunEnded: (victory: boolean, snapshot: GameStateSnapshot) => void;
}

export class CrecyScene extends Phaser.Scene {
  private audio!: CrecyAudio;
  private callbacks!: SceneCallbacks;

  // World layers & graphics
  private bgImage!: Phaser.GameObjects.Image;
  private terrainGfx!: Phaser.GameObjects.Graphics;
  private arcGfx!: Phaser.GameObjects.Graphics;
  private arrowGfx!: Phaser.GameObjects.Graphics;
  private rainGfx!: Phaser.GameObjects.Graphics;
  private supplyGfx!: Phaser.GameObjects.Graphics;
  private labelGroup: Phaser.GameObjects.Text[] = [];

  // Static / semi-static world sprites
  private wagonSprite!: Phaser.GameObjects.Image;
  private tentSprite!: Phaser.GameObjects.Image;
  private stakesSprite!: Phaser.GameObjects.Image;
  private stakesBarBg!: Phaser.GameObjects.Rectangle;
  private stakesBarFill!: Phaser.GameObjects.Rectangle;
  private archerSprites: Phaser.GameObjects.Image[] = [];
  private archerRecoil: number[] = [0, 0, 0];

  // Dynamic entities
  private enemies: EnemyEntity[] = [];
  private arrows: ArrowEntity[] = [];
  private supplyPackets: SupplyPacket[] = [];
  private rainDrops: Array<{ x: number; y: number; len: number; spd: number }> = [];
  private nextEnemyId = 1;

  // Simulation state
  private screen: GameScreen = 'title';
  private paused = false;
  private score = 0;
  private waveIndex = 0;
  private spawnQueue: EnemyKind[] = [];
  private spawnTimer = 0;
  private waveClearDelay = 0;

  // Player controls & ballistics
  private angleDeg = 34;
  private drawWeightLb = 105;
  private fireCooldown = 0;
  private supplyRate: SupplyRateMode = 'steady';
  private supplySpawnTimer = 0;
  private quiverArrows = 48;
  private readonly maxQuiverArrows = 72;
  private wagonArrows = 12 * 24; // 12 sheaves (288 arrows)
  private everRanDry = false;

  // Weather & Shelter Tent
  private windMps = 0;
  private weather: WeatherState = 'clear';
  private bowstringTension = 100;
  private tentUnlocked = false;
  private tentActive = false;
  private tentTimeLeft = 0;
  private tentCooldown = 0;
  private usedTentInRain = false;

  // Stakes fortification
  private stakesHp = 100;
  private readonly stakesMaxHp = 100;

  // Telemetry & Medals
  private simTime = 0;
  private volleyTimestamps: number[] = []; // timestamps of individual arrows loosed
  private cadencePerMin = 0;
  private peakCadence = 0;
  private arrowsLoosed = 0;
  private arrowsHit = 0;
  private enemiesDefeated = 0;
  private medals: Set<MedalId> = new Set();

  // Educational popups & tutorial
  private tutorialStep = 0;
  private activePopup: EducationPopupId | null = null;
  private seenPopups: Set<EducationPopupId> = new Set();

  // Input helpers
  private isDraggingAim = false;
  private cursors?: Phaser.Types.Input.Keyboard.CursorKeys;
  private spaceKey?: Phaser.Input.Keyboard.Key;
  private keyCooldown = 0;
  private uiSyncAccum = 0;
  private prevGamepadFire = false;
  private prevGamepadSupply = false;
  private prevGamepadTent = false;

  // Cached trajectory metrics
  private ridgeBonusYards = 0;
  private predictedRangeYards = 0;

  constructor() {
    super('CrecyScene');
  }

  configure(audio: CrecyAudio, callbacks: SceneCallbacks): void {
    this.audio = audio;
    this.callbacks = callbacks;
  }

  preload(): void {
    this.load.image('bg_parchment', 'assets/backgrounds/crecy_parchment_bg.png');
    this.load.image('archer', 'assets/sprites/english_archer.png');
    this.load.image('wagon', 'assets/sprites/supply_wagon.png');
    this.load.image('stakes', 'assets/sprites/wooden_stakes.png');
    this.load.image('tent', 'assets/sprites/shelter_tent.png');
    this.load.image('cavalry', 'assets/sprites/enemy_cavalry.png');
    this.load.image('crossbowman', 'assets/sprites/enemy_crossbowman.png');
    this.load.image('medal', 'assets/sprites/medal_honor.png');
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#eadbc0');

    // Background parchment illustration
    this.bgImage = this.add.image(WORLD_WIDTH * 0.5, WORLD_HEIGHT * 0.45, 'bg_parchment');
    this.bgImage.setDisplaySize(WORLD_WIDTH + 120, WORLD_HEIGHT + 120);
    this.bgImage.setDepth(0);

    // Terrain elevation diagram
    this.terrainGfx = this.add.graphics().setDepth(2);
    this.drawParchmentTerrainDiagram();

    // Supply chain graphics (dashed line + animated sheaf packets)
    this.supplyGfx = this.add.graphics().setDepth(5);

    // Supply Wagon
    const wagonY = getGroundY(WAGON_X);
    this.wagonSprite = this.add
      .image(WAGON_X, wagonY + 8, 'wagon')
      .setOrigin(0.5, 1)
      .setScale(0.38)
      .setDepth(6);

    // Shelter Tent (hidden until deployed)
    const tentY = getGroundY(TENT_X);
    this.tentSprite = this.add
      .image(TENT_X, tentY + 12, 'tent')
      .setOrigin(0.5, 1)
      .setScale(0.52)
      .setDepth(6.5)
      .setVisible(false)
      .setAlpha(0.92);

    // English Longbowmen line
    this.archerSprites = ARCHER_POSITIONS_X.map((ax) => {
      const ay = getGroundY(ax);
      return this.add
        .image(ax, ay + 6, 'archer')
        .setOrigin(0.5, 1)
        .setScale(0.36)
        .setDepth(7);
    });

    // Prepared Wooden Stakes at the ridge crest
    const stakesY = getGroundY(STAKES_X);
    this.stakesSprite = this.add
      .image(STAKES_X, stakesY + 14, 'stakes')
      .setOrigin(0.5, 1)
      .setScale(0.42)
      .setRotation(0.18)
      .setDepth(8);

    this.stakesBarBg = this.add
      .rectangle(STAKES_X, stakesY - 78, 66, 8, 0x2c2015, 0.78)
      .setDepth(12);
    this.stakesBarFill = this.add
      .rectangle(STAKES_X - 32, stakesY - 78, 64, 6, 0x5c8056, 1)
      .setOrigin(0, 0.5)
      .setDepth(12.1);

    // Trajectory arc preview & live arrows
    this.arcGfx = this.add.graphics().setDepth(14);
    this.arrowGfx = this.add.graphics().setDepth(15);
    this.rainGfx = this.add.graphics().setDepth(20);

    // Initialize rain particles pool
    this.rainDrops = [];
    for (let i = 0; i < 95; i++) {
      this.rainDrops.push({
        x: Math.random() * WORLD_WIDTH,
        y: Math.random() * WORLD_HEIGHT,
        len: 16 + Math.random() * 16,
        spd: 520 + Math.random() * 220,
      });
    }

    // Direct canvas drag-to-aim interaction
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      this.audio?.unlockAndStartBgm();
      if (this.screen !== 'playing' || this.paused || this.activePopup) return;
      this.isDraggingAim = true;
      this.aimFromWorldPoint(pointer.worldX, pointer.worldY);
    });
    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDraggingAim || this.screen !== 'playing' || this.paused || this.activePopup) return;
      this.aimFromWorldPoint(pointer.worldX, pointer.worldY);
    });
    this.input.on('pointerup', () => {
      this.isDraggingAim = false;
    });

    // Keyboard controls
    if (this.input.keyboard) {
      this.cursors = this.input.keyboard.createCursorKeys();
      this.spaceKey = this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE);
    }

    // Responsive scale management
    this.scale.on('resize', this.handleResize, this);
    this.events.once('shutdown', () => {
      this.scale.off('resize', this.handleResize, this);
    });
    this.handleResize(this.scale.gameSize);

    // Reset state cleanly for title backdrop preview
    this.resetStateForScreen('title');
    this.redrawTrajectoryPreview();
    this.emitSnapshot();
  }

  private handleResize(gameSize: Phaser.Structs.Size): void {
    if (!this.cameras || !this.cameras.main) return;
    const w = Math.max(320, gameSize.width);
    const h = Math.max(240, gameSize.height);
    const cam = this.cameras.main;

    // Account for top HUD and bottom ordnance bar so the ridge & valley sit squarely in view
    const isPortrait = h > w * 1.05;
    const usableH = isPortrait ? h * 0.66 : h * 0.74;
    const viewSpanW = isPortrait ? 1320 : WORLD_WIDTH;
    const zoomX = w / viewSpanW;
    const zoomY = usableH / (WORLD_HEIGHT - 80);
    const zoom = Math.max(0.28, Math.min(zoomX, zoomY));

    cam.setZoom(zoom);
    const centerX = isPortrait ? 780 : WORLD_WIDTH * 0.5;
    const centerY = isPortrait ? WORLD_HEIGHT * 0.52 : WORLD_HEIGHT * 0.49;
    cam.centerOn(centerX, centerY);
  }

  private drawParchmentTerrainDiagram(): void {
    const g = this.terrainGfx;
    g.clear();
    this.labelGroup.forEach((t) => t.destroy());
    this.labelGroup = [];

    // 1. Subtle elevation horizontal grid lines (parchment drafting lines)
    g.lineStyle(1, 0x8a7052, 0.25);
    const elevMarks = [
      { y: VALLEY_FLOOR_Y, label: '0m Valley' },
      { y: VALLEY_FLOOR_Y - 70, label: '+10m' },
      { y: VALLEY_FLOOR_Y - 140, label: '+20m' },
      { y: VALLEY_FLOOR_Y - 210, label: '+30m' },
      { y: RIDGE_TOP_Y, label: '+42m' },
    ];
    for (const mark of elevMarks) {
      g.beginPath();
      g.moveTo(40, mark.y);
      g.lineTo(WORLD_WIDTH - 30, mark.y);
      g.strokePath();

      const lbl = this.add
        .text(14, mark.y - 8, mark.label, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          color: '#5c4732',
          fontStyle: 'bold',
        })
        .setDepth(4);
      this.labelGroup.push(lbl);
    }

    // 2. Watercolor earth cross-section polygon
    g.fillStyle(0xc8b288, 0.78);
    g.beginPath();
    g.moveTo(-400, WORLD_HEIGHT + 260);
    g.lineTo(-400, getGroundY(0));
    for (let x = 0; x <= WORLD_WIDTH; x += 16) {
      g.lineTo(x, getGroundY(x));
    }
    g.lineTo(WORLD_WIDTH + 400, getGroundY(WORLD_WIDTH));
    g.lineTo(WORLD_WIDTH + 400, WORLD_HEIGHT + 260);
    g.closePath();
    g.fillPath();

    // Deeper subsoil watercolor band
    g.fillStyle(0xb0966b, 0.48);
    g.beginPath();
    g.moveTo(-400, WORLD_HEIGHT + 260);
    g.lineTo(-400, getGroundY(0) + 46);
    for (let x = 0; x <= WORLD_WIDTH; x += 24) {
      g.lineTo(x, getGroundY(x) + 46);
    }
    g.lineTo(WORLD_WIDTH + 400, getGroundY(WORLD_WIDTH) + 46);
    g.lineTo(WORLD_WIDTH + 400, WORLD_HEIGHT + 260);
    g.closePath();
    g.fillPath();

    // Soft sage-green grass top stroke
    g.lineStyle(9, 0x7c8f62, 0.65);
    g.beginPath();
    for (let x = 0; x <= WORLD_WIDTH; x += 14) {
      const y = getGroundY(x);
      if (x === 0) g.moveTo(x, y + 3);
      else g.lineTo(x, y + 3);
    }
    g.strokePath();

    // Crisp sepia ink terrain contour line
    g.lineStyle(3, 0x3b2a1a, 0.92);
    g.beginPath();
    for (let x = 0; x <= WORLD_WIDTH; x += 10) {
      const y = getGroundY(x);
      if (x === 0) g.moveTo(x, y);
      else g.lineTo(x, y);
    }
    g.strokePath();

    // Architectural cross-hatching under the steep ridge slope
    g.lineStyle(1.2, 0x5c4630, 0.32);
    for (let x = 360; x <= 740; x += 20) {
      const y = getGroundY(x);
      g.beginPath();
      g.moveTo(x, y + 6);
      g.lineTo(x - 18, y + 38);
      g.strokePath();
    }

    // Distance yardage markers along the valley floor
    const originX = ARCHER_POSITIONS_X[1];
    for (let yd = 50; yd <= 250; yd += 50) {
      const mx = originX + yd * PX_PER_YARD;
      if (mx > WORLD_WIDTH - 40) break;
      const my = getGroundY(mx);
      g.lineStyle(2, 0x4a3623, 0.75);
      g.beginPath();
      g.moveTo(mx, my);
      g.lineTo(mx, my + 16);
      g.strokePath();

      const lbl = this.add
        .text(mx, my + 20, `${yd} yd`, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '14px',
          color: '#3e2d1c',
          fontStyle: 'bold',
        })
        .setOrigin(0.5, 0)
        .setDepth(4);
      this.labelGroup.push(lbl);
    }

    // Diagram annotations
    const annoStyle: Phaser.Types.GameObjects.Text.TextStyle = {
      fontFamily: 'Spectral, Georgia, serif',
      fontSize: '15px',
      color: '#3b2919',
      fontStyle: 'bold',
    };
    this.labelGroup.push(
      this.add.text(WAGON_X, getGroundY(WAGON_X) + 22, 'Supply Wagon', annoStyle).setOrigin(0.5, 0).setDepth(4),
      this.add.text(290, getGroundY(290) + 22, 'English Ridge Line', annoStyle).setOrigin(0.5, 0).setDepth(4),
      this.add.text(STAKES_X - 24, getGroundY(STAKES_X) + 34, 'Prepared Stakes', annoStyle).setOrigin(0.5, 0).setDepth(4),
      this.add
        .text(460, 520, 'Steep Ridge Slope\n(Extends Range)', {
          ...annoStyle,
          fontSize: '13px',
          color: '#5a432b',
          align: 'center',
        })
        .setOrigin(0.5, 0)
        .setDepth(4)
    );
  }

  private resetStateForScreen(targetScreen: GameScreen): void {
    // Clear dynamic entities
    this.enemies.forEach((e) => {
      e.sprite.destroy();
      e.hpBarBg.destroy();
      e.hpBarFill.destroy();
    });
    this.enemies = [];
    this.arrows = [];
    this.supplyPackets = [];
    this.volleyTimestamps = [];
    this.nextEnemyId = 1;

    this.screen = targetScreen;
    this.paused = false;
    this.score = 0;
    this.waveIndex = 0;
    this.spawnQueue = [];
    this.spawnTimer = 1.2;
    this.waveClearDelay = 0;

    this.angleDeg = 34;
    this.drawWeightLb = 105;
    this.fireCooldown = 0;
    this.supplyRate = 'steady';
    this.supplySpawnTimer = 1.2;
    this.quiverArrows = 48;
    this.wagonArrows = 12 * 24;
    this.everRanDry = false;

    this.windMps = 0;
    this.weather = 'clear';
    this.bowstringTension = 100;
    this.tentUnlocked = false;
    this.tentActive = false;
    this.tentTimeLeft = 0;
    this.tentCooldown = 0;
    this.usedTentInRain = false;
    this.tentSprite?.setVisible(false);

    this.stakesHp = this.stakesMaxHp;
    this.stakesSprite?.setAlpha(1);
    this.updateStakesBar();

    this.simTime = 0;
    this.cadencePerMin = 0;
    this.peakCadence = 0;
    this.arrowsLoosed = 0;
    this.arrowsHit = 0;
    this.enemiesDefeated = 0;
    this.medals.clear();
    this.seenPopups.clear();
    this.activePopup = null;
    this.tutorialStep = targetScreen === 'playing' ? 0 : -1;

    this.audio?.setRainAmbience(false);
    this.arrowGfx?.clear();
    this.rainGfx?.clear();
    this.supplyGfx?.clear();

    if (targetScreen === 'playing') {
      this.startWave(0);
    }
  }

  startGame(): void {
    this.audio?.unlockAndStartBgm();
    this.audio?.playClick();
    this.resetStateForScreen('playing');
    this.emitSnapshot();
  }

  restartGame(): void {
    this.startGame();
  }

  setPaused(p: boolean): void {
    this.paused = p;
    this.emitSnapshot();
  }

  setAim(angleDeg: number, drawWeightLb: number): void {
    this.angleDeg = Math.max(12, Math.min(68, Math.round(angleDeg)));
    this.drawWeightLb = Math.max(65, Math.min(140, Math.round(drawWeightLb / 5) * 5));
    this.redrawTrajectoryPreview();
    this.emitSnapshot();
  }

  private aimFromWorldPoint(wx: number, wy: number): void {
    const startX = ARCHER_POSITIONS_X[1];
    const startY = getGroundY(startX) - 48;
    const dx = Math.max(60, wx - startX);
    const dy = startY - wy;
    // Map cursor position smoothly to elevation angle and draw weight
    const rawAngle = (Math.atan2(dy + dx * 0.36, dx) * 180) / Math.PI;
    const clampedAngle = Math.max(14, Math.min(66, rawAngle));
    const distNorm = Math.max(0, Math.min(1, (dx - 160) / 1080));
    const draw = 65 + distNorm * 75;
    this.setAim(clampedAngle, draw);
  }

  setSupplyRate(mode: SupplyRateMode): void {
    this.audio?.unlockAndStartBgm();
    this.audio?.playClick();
    this.supplyRate = mode;
    this.emitSnapshot();
  }

  deployTent(): boolean {
    this.audio?.unlockAndStartBgm();
    if (this.screen !== 'playing' || !this.tentUnlocked || this.tentActive || this.tentCooldown > 0) {
      return false;
    }
    this.tentActive = true;
    this.tentTimeLeft = 14;
    this.tentSprite.setVisible(true);
    this.audio?.playTentDeploy();
    if (this.weather === 'rain' && !this.usedTentInRain) {
      this.usedTentInRain = true;
      this.awardMedal('dry_strings');
    }
    this.callbacks?.onToast('Shelter Tent Deployed — Bowstrings Drying Rapidly!');
    this.emitSnapshot();
    return true;
  }

  advanceTutorial(): void {
    this.audio?.playClick();
    if (this.tutorialStep < 0) return;
    if (this.tutorialStep >= 3) {
      this.tutorialStep = -1;
    } else {
      this.tutorialStep += 1;
    }
    this.emitSnapshot();
  }

  skipTutorial(): void {
    this.audio?.playClick();
    this.tutorialStep = -1;
    this.emitSnapshot();
  }

  dismissPopup(): void {
    this.audio?.playClick();
    this.activePopup = null;
    this.emitSnapshot();
  }

  private triggerPopup(id: EducationPopupId): void {
    if (this.seenPopups.has(id)) return;
    this.seenPopups.add(id);
    this.activePopup = id;
    this.emitSnapshot();
  }

  private awardMedal(id: MedalId): void {
    if (this.medals.has(id)) return;
    this.medals.add(id);
    this.score += 250;
    this.audio?.playMedal();
    this.callbacks?.onToast('Historical Honor Medal Earned!');
    if (id === 'steady_cadence') {
      this.triggerPopup('honor_medal');
    }
    this.emitSnapshot();
  }

  fireVolley(): boolean {
    this.audio?.unlockAndStartBgm();
    if (this.screen !== 'playing' || this.paused || this.activePopup) return false;
    if (this.fireCooldown > 0) return false;

    const arrowsToFire = Math.min(3, this.quiverArrows);
    if (arrowsToFire <= 0) {
      this.everRanDry = true;
      this.callbacks?.onToast('Quivers Empty! Increase Wagon Supply Rate.');
      this.triggerPopup('resupply_low');
      return false;
    }

    // Auto-complete final tutorial step on first volley
    if (this.tutorialStep === 3) {
      this.tutorialStep = -1;
    }

    this.quiverArrows -= arrowsToFire;
    if (this.quiverArrows === 0) {
      this.everRanDry = true;
    }
    this.fireCooldown = 0.72;
    this.audio?.playBowVolley();

    const baseSpeed = getLaunchSpeed(this.drawWeightLb, this.bowstringTension);
    const baseRad = (this.angleDeg * Math.PI) / 180;

    for (let i = 0; i < arrowsToFire; i++) {
      const ax = ARCHER_POSITIONS_X[i % ARCHER_POSITIONS_X.length];
      const ay = getGroundY(ax) - 48;
      // Tight historical volley spread
      const angleJitter = (i - 1) * 0.022 + (Math.random() - 0.5) * 0.015;
      const speedJitter = 1 + (Math.random() - 0.5) * 0.035;
      const vx = Math.cos(baseRad + angleJitter) * baseSpeed * speedJitter;
      const vy = -Math.sin(baseRad + angleJitter) * baseSpeed * speedJitter;
      const dmg = Math.round(28 + (this.drawWeightLb - 65) * 0.32 * (this.bowstringTension / 100));

      this.arrows.push({
        x: ax + 14,
        y: ay,
        vx,
        vy,
        damage: dmg,
        stuck: false,
        stuckTimer: 0,
        angle: Math.atan2(vy, vx),
        trail: [{ x: ax + 14, y: ay }],
      });
      this.archerRecoil[i % this.archerRecoil.length] = 1;
      this.arrowsLoosed += 1;
      this.volleyTimestamps.push(this.simTime);
    }

    if (this.quiverArrows <= 12 && this.wagonArrows > 0) {
      this.triggerPopup('resupply_low');
    }

    this.updateCadenceMetric();
    this.emitSnapshot();
    return true;
  }

  private startWave(index: number): void {
    this.waveIndex = index;
    const cfg = WAVES[index];
    this.windMps = cfg.windMps;
    this.weather = cfg.rain ? 'rain' : 'clear';
    this.audio?.setRainAmbience(cfg.rain);

    // Build interleaved enemy spawn queue
    const queue: EnemyKind[] = [];
    const maxLen = Math.max(cfg.crossbowmen, cfg.cavalry);
    for (let i = 0; i < maxLen; i++) {
      if (i < cfg.crossbowmen) queue.push('crossbowman');
      if (i < cfg.cavalry) queue.push('cavalry');
    }
    this.spawnQueue = queue;
    this.spawnTimer = 1.4;

    this.callbacks?.onToast(cfg.title);

    // Contextual K-12 educational popups when new mechanics debut
    if (cfg.wave === 2) {
      this.triggerPopup('wind_drift');
    } else if (cfg.wave === 4) {
      this.tentUnlocked = true;
      this.triggerPopup('rainstorm');
    }

    this.redrawTrajectoryPreview();
    this.emitSnapshot();
  }

  private spawnEnemy(kind: EnemyKind): void {
    const startX = WORLD_WIDTH - 25;
    const startY = getGroundY(startX);
    const isCav = kind === 'cavalry';
    const maxHp = isCav ? 88 : 48;
    const speed = isCav ? 62 : 34;

    const sprite = this.add
      .image(startX, startY + 6, isCav ? 'cavalry' : 'crossbowman')
      .setOrigin(0.5, 1)
      .setScale(isCav ? 0.42 : 0.36)
      .setDepth(9);

    const hpBarBg = this.add
      .rectangle(startX, startY - (isCav ? 98 : 88), 50, 7, 0x2c2015, 0.78)
      .setDepth(11);
    const hpBarFill = this.add
      .rectangle(startX - 24, startY - (isCav ? 98 : 88), 48, 5, 0xa8382f, 1)
      .setOrigin(0, 0.5)
      .setDepth(11.1);

    this.enemies.push({
      id: this.nextEnemyId++,
      kind,
      x: startX,
      y: startY,
      hp: maxHp,
      maxHp,
      speed,
      hitRadius: isCav ? 44 : 34,
      scoreValue: isCav ? 150 : 90,
      atStakes: false,
      attackTimer: 0,
      hitFlash: 0,
      bobPhase: Math.random() * Math.PI * 2,
      sprite,
      hpBarBg,
      hpBarFill,
    });
  }

  private spawnFloatingText(x: number, y: number, text: string, color = '#8f2d26'): void {
    const t = this.add
      .text(x, y, text, {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color,
        stroke: '#f6edd9',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setDepth(22);

    this.tweens.add({
      targets: t,
      y: y - 42,
      alpha: 0,
      duration: 950,
      ease: 'Cubic.easeOut',
      onComplete: () => t.destroy(),
    });
  }

  private updateStakesBar(): void {
    const pct = Math.max(0, this.stakesHp / this.stakesMaxHp);
    this.stakesBarFill.width = 64 * pct;
    this.stakesBarFill.fillColor = pct > 0.5 ? 0x5c8056 : pct > 0.25 ? 0xc28b2c : 0xa8382f;
  }

  private updateCadenceMetric(): void {
    // Rolling 20-second window scaled to arrows/minute
    const cutoff = this.simTime - 20;
    while (this.volleyTimestamps.length > 0 && this.volleyTimestamps[0] < cutoff) {
      this.volleyTimestamps.shift();
    }
    const windowSec = Math.max(6, Math.min(20, this.simTime || 6));
    this.cadencePerMin = Math.round((this.volleyTimestamps.length / windowSec) * 60);
    if (this.cadencePerMin > this.peakCadence) {
      this.peakCadence = this.cadencePerMin;
    }
    if (this.cadencePerMin >= 28 && this.arrowsLoosed >= 12) {
      this.awardMedal('steady_cadence');
    }
  }

  update(_time: number, deltaMs: number): void {
    const dt = Math.min(0.05, deltaMs / 1000);
    this.pollKeyboardAndGamepad(dt);
    this.stepSimulation(dt);
  }

  private pollKeyboardAndGamepad(dt: number): void {
    if (this.screen !== 'playing' || this.paused || this.activePopup) return;

    // Keyboard aim & fire
    let angleDelta = 0;
    let drawDelta = 0;
    if (this.cursors?.up?.isDown) angleDelta += 32 * dt;
    if (this.cursors?.down?.isDown) angleDelta -= 32 * dt;
    if (this.cursors?.right?.isDown) drawDelta += 45 * dt;
    if (this.cursors?.left?.isDown) drawDelta -= 45 * dt;

    // Hardware gamepad support
    const pads = navigator.getGamepads ? navigator.getGamepads() : [];
    const pad = pads?.[0];
    if (pad) {
      const axX = Math.abs(pad.axes[0] || 0) > 0.22 ? pad.axes[0] : 0;
      const axY = Math.abs(pad.axes[1] || 0) > 0.22 ? pad.axes[1] : 0;
      angleDelta -= axY * 36 * dt;
      drawDelta += axX * 50 * dt;

      const fireBtn = Boolean(pad.buttons[0]?.pressed || pad.buttons[7]?.pressed);
      if (fireBtn && !this.prevGamepadFire) this.fireVolley();
      this.prevGamepadFire = fireBtn;

      const supplyBtn = Boolean(pad.buttons[2]?.pressed);
      if (supplyBtn && !this.prevGamepadSupply) {
        const order: SupplyRateMode[] = ['slow', 'steady', 'surge'];
        const next = order[(order.indexOf(this.supplyRate) + 1) % order.length];
        this.setSupplyRate(next);
      }
      this.prevGamepadSupply = supplyBtn;

      const tentBtn = Boolean(pad.buttons[3]?.pressed);
      if (tentBtn && !this.prevGamepadTent) this.deployTent();
      this.prevGamepadTent = tentBtn;
    }

    if (Math.abs(angleDelta) > 0.01 || Math.abs(drawDelta) > 0.01) {
      this.angleDeg = Math.max(12, Math.min(68, this.angleDeg + angleDelta));
      this.drawWeightLb = Math.max(65, Math.min(140, this.drawWeightLb + drawDelta));
      this.redrawTrajectoryPreview();
    }

    if (this.keyCooldown > 0) this.keyCooldown -= dt;
    if (this.spaceKey && Phaser.Input.Keyboard.JustDown(this.spaceKey) && this.keyCooldown <= 0) {
      this.fireVolley();
      this.keyCooldown = 0.15;
    }
  }

  /**
   * Deterministic simulation tick (also invoked directly by window.game.sim(seconds)).
   */
  stepSimulation(dt: number): void {
    // Animate archers recoil even in idle
    for (let i = 0; i < this.archerSprites.length; i++) {
      if (this.archerRecoil[i] > 0) {
        this.archerRecoil[i] = Math.max(0, this.archerRecoil[i] - dt * 4.5);
        this.archerSprites[i].setRotation(-this.archerRecoil[i] * 0.14);
      }
    }

    if (this.screen !== 'playing' || this.paused || this.activePopup) {
      this.redrawTrajectoryPreview();
      return;
    }

    this.simTime += dt;
    if (this.fireCooldown > 0) this.fireCooldown = Math.max(0, this.fireCooldown - dt);

    // 1. Weather, Bowstring Tension & Shelter Tent
    if (this.tentActive) {
      this.tentTimeLeft -= dt;
      if (this.tentTimeLeft <= 0) {
        this.tentActive = false;
        this.tentTimeLeft = 0;
        this.tentCooldown = 10;
        this.tentSprite.setVisible(false);
      }
    } else if (this.tentCooldown > 0) {
      this.tentCooldown = Math.max(0, this.tentCooldown - dt);
    }

    if (this.weather === 'rain') {
      if (this.tentActive) {
        // Shelter tent dries bowstrings rapidly!
        this.bowstringTension = Math.min(100, this.bowstringTension + 16 * dt);
      } else {
        // Rain lowers bowstring tension down to ~55%
        this.bowstringTension = Math.max(55, this.bowstringTension - 7.5 * dt);
        if (this.bowstringTension < 84 && this.tentUnlocked && !this.seenPopups.has('shelter_tent')) {
          this.triggerPopup('shelter_tent');
        }
      }
    } else {
      // Dry air naturally restores tension
      this.bowstringTension = Math.min(100, this.bowstringTension + 9 * dt);
    }

    // 2. Wagon-to-Line Sheaf-Arrow Resupply Chain
    const supCfg = SUPPLY_CONFIG[this.supplyRate];
    this.supplySpawnTimer -= dt;
    if (
      this.supplySpawnTimer <= 0 &&
      this.wagonArrows > 0 &&
      this.quiverArrows < this.maxQuiverArrows
    ) {
      this.supplySpawnTimer = supCfg.interval;
      const amount = Math.min(supCfg.arrowsPerTrip, this.wagonArrows);
      this.wagonArrows -= amount;
      this.supplyPackets.push({ t: 0, arrows: amount });
    }

    for (let i = this.supplyPackets.length - 1; i >= 0; i--) {
      const p = this.supplyPackets[i];
      p.t += dt * (this.supplyRate === 'surge' ? 0.95 : this.supplyRate === 'steady' ? 0.65 : 0.45);
      if (p.t >= 1) {
        const added = Math.min(p.arrows, this.maxQuiverArrows - this.quiverArrows);
        this.quiverArrows += added;
        // Return overflow to wagon
        this.wagonArrows += p.arrows - added;
        this.audio?.playSupplyArrival();
        this.spawnFloatingText(ARCHER_POSITIONS_X[0], RIDGE_TOP_Y - 75, `+${added} Arrows`, '#4a6648');
        this.supplyPackets.splice(i, 1);
      }
    }
    this.drawSupplyChain();

    // 3. Wave Spawning
    const waveCfg = WAVES[this.waveIndex];
    if (this.spawnQueue.length > 0) {
      this.spawnTimer -= dt;
      if (this.spawnTimer <= 0) {
        const nextKind = this.spawnQueue.shift()!;
        this.spawnEnemy(nextKind);
        this.spawnTimer = waveCfg.spawnInterval;
      }
    } else if (this.enemies.length === 0) {
      this.waveClearDelay += dt;
      if (this.waveClearDelay >= 1.8) {
        this.waveClearDelay = 0;
        if (this.waveIndex + 1 < WAVES.length) {
          // Resupply wagon gets a fresh sheaf between waves
          this.wagonArrows += 24;
          this.startWave(this.waveIndex + 1);
        } else {
          // Victory!
          this.awardMedal('ridge_keeper');
          if (!this.everRanDry) {
            this.awardMedal('master_quartermaster');
          }
          this.finishRun(true);
          return;
        }
      }
    }

    // 4. Update Arrows & Collisions
    const axWind = getWindAccel(this.windMps);
    for (let i = this.arrows.length - 1; i >= 0; i--) {
      const a = this.arrows[i];
      if (a.stuck) {
        a.stuckTimer -= dt;
        if (a.stuckTimer <= 0) this.arrows.splice(i, 1);
        continue;
      }

      a.vx += axWind * dt;
      a.vy += GRAVITY * dt;
      a.x += a.vx * dt;
      a.y += a.vy * dt;
      a.angle = Math.atan2(a.vy, a.vx);
      a.trail.push({ x: a.x, y: a.y });
      if (a.trail.length > 7) a.trail.shift();

      // Check enemy hit
      let hitEnemy = false;
      for (let j = this.enemies.length - 1; j >= 0; j--) {
        const e = this.enemies[j];
        const centerY = e.y - (e.kind === 'cavalry' ? 46 : 42);
        const dx = a.x - e.x;
        const dy = a.y - centerY;
        if (dx * dx + dy * dy <= e.hitRadius * e.hitRadius) {
          e.hp -= a.damage;
          e.hitFlash = 0.14;
          e.sprite.setTint(0xffffff).setTintMode(Phaser.TintModes.FILL);
          this.arrowsHit += 1;
          this.audio?.playArmorHit();
          this.spawnFloatingText(e.x, centerY - 28, `-${a.damage}`, '#8f2d26');

          if (e.hp <= 0) {
            this.score += e.scoreValue;
            this.enemiesDefeated += 1;
            this.spawnFloatingText(e.x, centerY - 52, `+${e.scoreValue}`, '#b07d24');
            e.sprite.destroy();
            e.hpBarBg.destroy();
            e.hpBarFill.destroy();
            this.enemies.splice(j, 1);
          }
          this.arrows.splice(i, 1);
          hitEnemy = true;
          break;
        }
      }
      if (hitEnemy) continue;

      // Ground impact
      const gy = getGroundY(a.x);
      if (a.y >= gy) {
        a.y = gy;
        a.stuck = true;
        a.stuckTimer = 2.6;
      } else if (a.x > WORLD_WIDTH + 90 || a.x < -60) {
        this.arrows.splice(i, 1);
      }
    }

    // 5. Update Advancing Enemies & Prepared Wooden Stakes
    for (let i = this.enemies.length - 1; i >= 0; i--) {
      const e = this.enemies[i];
      if (e.hitFlash > 0) {
        e.hitFlash -= dt;
        if (e.hitFlash <= 0) {
          e.sprite.clearTint().setTintMode(Phaser.TintModes.MULTIPLY);
        }
      }

      // Slope slows uphill movement!
      const slopeMult = e.x < VALLEY_START_X ? 0.62 : 1.0;
      const stopX = STAKES_X + 46;

      if (e.x > stopX) {
        e.x -= e.speed * slopeMult * dt;
        e.y = getGroundY(e.x);
        e.bobPhase += dt * (e.kind === 'cavalry' ? 11 : 7);
        e.sprite.setPosition(e.x, e.y + 6 + Math.sin(e.bobPhase) * 2.5);
        e.sprite.setRotation(getGroundSlopeAngle(e.x) * 0.45);
      } else {
        // Reached the prepared wooden stakes!
        if (!e.atStakes) {
          e.atStakes = true;
          // Cavalry impale themselves on angled wooden stakes for heavy recoil damage!
          if (e.kind === 'cavalry') {
            e.hp -= 36;
            this.audio?.playStakeHit();
            this.spawnFloatingText(STAKES_X + 18, getGroundY(STAKES_X) - 70, 'STAKES HOLD! -36', '#4a6648');
            if (e.hp <= 0) {
              this.score += e.scoreValue;
              this.enemiesDefeated += 1;
              e.sprite.destroy();
              e.hpBarBg.destroy();
              e.hpBarFill.destroy();
              this.enemies.splice(i, 1);
              continue;
            }
          }
        }
        e.attackTimer += dt;
        if (e.attackTimer >= 1.35) {
          e.attackTimer = 0;
          const stakeDmg = e.kind === 'cavalry' ? 9 : 5;
          this.stakesHp = Math.max(0, this.stakesHp - stakeDmg);
          this.audio?.playStakeHit();
          this.updateStakesBar();
          if (this.stakesHp <= 0) {
            this.finishRun(false);
            return;
          }
        }
      }

      // Sync HP bar
      const barY = e.y - (e.kind === 'cavalry' ? 98 : 88);
      e.hpBarBg.setPosition(e.x, barY);
      e.hpBarFill.setPosition(e.x - 24, barY);
      e.hpBarFill.width = Math.max(0, (e.hp / e.maxHp) * 48);
    }

    // 6. Render Arrows, Rain, and Trajectory Arc
    this.drawArrows();
    this.drawRain(dt);
    this.redrawTrajectoryPreview();
    this.updateCadenceMetric();

    // Throttle DOM HUD updates to ~10 Hz
    this.uiSyncAccum += dt;
    if (this.uiSyncAccum >= 0.1) {
      this.uiSyncAccum = 0;
      this.emitSnapshot();
    }
  }

  private drawSupplyChain(): void {
    const g = this.supplyGfx;
    g.clear();

    // Dashed ink supply route from Wagon to Archers
    const y1 = getGroundY(WAGON_X) - 24;
    const y2 = getGroundY(ARCHER_POSITIONS_X[0]) - 24;
    g.lineStyle(2, 0x6e5335, 0.45);
    const steps = 10;
    for (let i = 0; i < steps; i += 2) {
      const t0 = i / steps;
      const t1 = Math.min(1, (i + 1) / steps);
      g.beginPath();
      g.moveTo(WAGON_X + 35 + (ARCHER_POSITIONS_X[0] - WAGON_X - 55) * t0, y1 + (y2 - y1) * t0);
      g.lineTo(WAGON_X + 35 + (ARCHER_POSITIONS_X[0] - WAGON_X - 55) * t1, y1 + (y2 - y1) * t1);
      g.strokePath();
    }

    // Moving sheaf-arrow bundles along the supply line
    for (const p of this.supplyPackets) {
      const px = WAGON_X + 35 + (ARCHER_POSITIONS_X[0] - WAGON_X - 55) * p.t;
      const py = y1 + (y2 - y1) * p.t - Math.sin(p.t * Math.PI) * 18;
      g.fillStyle(0xb07d24, 1);
      g.lineStyle(2, 0x2c2015, 1);
      g.fillRoundedRect(px - 10, py - 6, 20, 12, 3);
      g.strokeRoundedRect(px - 10, py - 6, 20, 12, 3);
      // Tiny feather fletching accent
      g.fillStyle(0x8f2d26, 1);
      g.fillCircle(px + 8, py, 3);
    }
  }

  private drawArrows(): void {
    const g = this.arrowGfx;
    g.clear();

    for (const a of this.arrows) {
      // Soft ink motion trail
      if (!a.stuck && a.trail.length > 1) {
        g.lineStyle(1.5, 0x5c4632, 0.35);
        g.beginPath();
        g.moveTo(a.trail[0].x, a.trail[0].y);
        for (let k = 1; k < a.trail.length; k++) {
          g.lineTo(a.trail[k].x, a.trail[k].y);
        }
        g.strokePath();
      }

      const len = 24;
      const dx = Math.cos(a.angle) * len;
      const dy = Math.sin(a.angle) * len;

      // Wooden shaft
      g.lineStyle(2.5, 0x2c2015, a.stuck ? 0.65 : 1);
      g.beginPath();
      g.moveTo(a.x - dx, a.y - dy);
      g.lineTo(a.x, a.y);
      g.strokePath();

      // Crimson fletching
      g.lineStyle(2.5, 0x8f2d26, a.stuck ? 0.6 : 1);
      g.beginPath();
      g.moveTo(a.x - dx, a.y - dy);
      g.lineTo(a.x - dx * 0.72, a.y - dy * 0.72);
      g.strokePath();
    }
  }

  private drawRain(dt: number): void {
    const g = this.rainGfx;
    g.clear();
    if (this.weather !== 'rain') return;

    // Subtle cool slate storm wash over the parchment sky
    g.fillStyle(0x3b5870, 0.14);
    g.fillRect(0, 0, WORLD_WIDTH, WORLD_HEIGHT);

    // Slanted ink rain streaks
    g.lineStyle(1.5, 0x3b5870, 0.55);
    const windSlant = this.windMps * 12;
    for (const d of this.rainDrops) {
      d.y += d.spd * dt;
      d.x += windSlant * dt;
      if (d.y > WORLD_HEIGHT) {
        d.y = -20;
        d.x = Math.random() * WORLD_WIDTH;
      }
      if (d.x < 0) d.x += WORLD_WIDTH;
      if (d.x > WORLD_WIDTH) d.x -= WORLD_WIDTH;
      g.beginPath();
      g.moveTo(d.x, d.y);
      g.lineTo(d.x + windSlant * 0.04, d.y + d.len);
      g.strokePath();
    }
  }

  private redrawTrajectoryPreview(): void {
    const g = this.arcGfx;
    g.clear();

    const startX = ARCHER_POSITIONS_X[1] + 14;
    const startY = getGroundY(ARCHER_POSITIONS_X[1]) - 48;

    // 1. If wind is active, draw a faint no-wind reference arc so students visually see Wind Drift!
    if (Math.abs(this.windMps) >= 0.5) {
      const calmArc = sampleTrajectory(
        startX,
        startY,
        this.angleDeg,
        this.drawWeightLb,
        this.bowstringTension,
        0
      );
      g.fillStyle(0x5a4632, 0.28);
      for (let i = 1; i < calmArc.points.length; i += 2) {
        g.fillCircle(calmArc.points[i].x, calmArc.points[i].y, 2.5);
      }
    }

    // 2. Live wind-adjusted parabolic arc
    const arc = sampleTrajectory(
      startX,
      startY,
      this.angleDeg,
      this.drawWeightLb,
      this.bowstringTension,
      this.windMps
    );
    this.predictedRangeYards = arc.rangeYards;
    this.ridgeBonusYards = arc.ridgeBonusYards;

    const arcColor = this.weather === 'rain' && !this.tentActive ? 0x3b5870 : 0x8f2d26;
    g.fillStyle(arcColor, 0.85);
    for (let i = 1; i < arc.points.length; i += 2) {
      const pt = arc.points[i];
      g.fillCircle(pt.x, pt.y, i % 4 === 1 ? 3.8 : 2.6);
    }

    // Landing target reticle on ground
    g.lineStyle(2.5, arcColor, 0.9);
    g.strokeCircle(arc.landingX, arc.landingY, 16);
    g.beginPath();
    g.moveTo(arc.landingX - 22, arc.landingY);
    g.lineTo(arc.landingX + 22, arc.landingY);
    g.strokePath();
  }

  private finishRun(victory: boolean): void {
    this.screen = victory ? 'victory' : 'gameover';
    this.audio?.setRainAmbience(false);
    const snap = this.getStateSnapshot();
    this.emitSnapshot();
    this.callbacks?.onRunEnded(victory, snap);
  }

  getStateSnapshot(): GameStateSnapshot {
    return {
      screen: this.screen,
      score: this.score,
      lives: Math.ceil(this.stakesHp / 20),
      wave: this.waveIndex + 1,
      maxWaves: WAVES.length,
      angleDeg: Math.round(this.angleDeg),
      drawWeightLb: Math.round(this.drawWeightLb),
      supplyRate: this.supplyRate,
      quiverArrows: this.quiverArrows,
      maxQuiverArrows: this.maxQuiverArrows,
      wagonSheaves: Math.ceil(this.wagonArrows / 24),
      cadencePerMin: this.cadencePerMin,
      peakCadence: this.peakCadence,
      windMps: this.windMps,
      weather: this.weather,
      bowstringTension: Math.round(this.bowstringTension),
      tentUnlocked: this.tentUnlocked,
      tentActive: this.tentActive,
      tentTimeLeft: Math.ceil(this.tentTimeLeft),
      tentCooldown: Math.ceil(this.tentCooldown),
      stakesHp: Math.round(this.stakesHp),
      stakesMaxHp: this.stakesMaxHp,
      ridgeBonusYards: this.ridgeBonusYards,
      predictedRangeYards: this.predictedRangeYards,
      medals: Array.from(this.medals),
      arrowsLoosed: this.arrowsLoosed,
      arrowsHit: this.arrowsHit,
      enemiesDefeated: this.enemiesDefeated,
      tutorialStep: this.tutorialStep,
      activePopup: this.activePopup,
      paused: this.paused,
      player: {
        x: ARCHER_POSITIONS_X[1],
        y: getGroundY(ARCHER_POSITIONS_X[1]),
        angleDeg: Math.round(this.angleDeg),
        drawWeightLb: Math.round(this.drawWeightLb),
      },
    };
  }

  private emitSnapshot(): void {
    this.callbacks?.onStateChange(this.getStateSnapshot());
  }
}

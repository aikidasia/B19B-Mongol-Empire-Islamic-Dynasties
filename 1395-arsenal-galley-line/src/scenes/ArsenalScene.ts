import Phaser from 'phaser';
import { shipyardAudio } from '../audio';
import { SHIFTS } from '../content';
import { gameEvents } from '../events';
import { EduTipId, GameScreen, HudSnapshot, ShiftConfig, StationIndex } from '../types';

const WORLD_W = 1280;
const WORLD_H = 720;
const CANAL_Y = 368;
const CANAL_HALF_H = 104;
const ENTRY_X = -110;
const EXIT_X = WORLD_W + 120;
const GATE_HALF_WIDTH = 96;
const SWEET_SPOT_HALF = 40;
const MAX_LIVES = 3;
const CART_COOLDOWN_SEC = 10;

interface StationVisual {
  index: StationIndex;
  x: number;
  label: string;
  keyHint: string;
  gantry: Phaser.GameObjects.Image;
  supplyIcon: Phaser.GameObjects.Sprite | null;
  hitZone: Phaser.GameObjects.Zone;
  labelBg: Phaser.GameObjects.Rectangle;
  labelText: Phaser.GameObjects.Text;
  stagedBadge: Phaser.GameObjects.Container;
  active: boolean;
}

interface GalleyActor {
  id: number;
  x: number;
  y: number;
  bobPhase: number;
  stage: number; // 0..3
  requiredStages: [boolean, boolean, boolean];
  fittedStages: [boolean, boolean, boolean];
  missedFlags: [boolean, boolean, boolean];
  isRefit: boolean;
  isExpress: boolean;
  speedMultiplier: number;
  qualityApproved: boolean;
  sprite: Phaser.GameObjects.Sprite;
  badgeContainer: Phaser.GameObjects.Container;
  badgeSlots: Phaser.GameObjects.Rectangle[];
  badgeSlotTexts: Phaser.GameObjects.Text[];
  tagText: Phaser.GameObjects.Text;
  sealBadge: Phaser.GameObjects.Text;
}

interface FloatingCallout {
  text: Phaser.GameObjects.Text;
  vy: number;
  life: number;
  maxLife: number;
}

interface RingBurst {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  color: number;
  life: number;
  maxLife: number;
}

export class ArsenalScene extends Phaser.Scene {
  // Visual layers
  private bgImage!: Phaser.GameObjects.Image;
  private waterTile!: Phaser.GameObjects.TileSprite;
  private blueprintGfx!: Phaser.GameObjects.Graphics;
  private gateGfx!: Phaser.GameObjects.Graphics;
  private wakeGfx!: Phaser.GameObjects.Graphics;
  private stations: StationVisual[] = [];
  private galleys: GalleyActor[] = [];
  private demoGalleys: Array<{ sprite: Phaser.GameObjects.Sprite; x: number; speed: number; phase: number }> = [];
  private callouts: FloatingCallout[] = [];
  private rings: RingBurst[] = [];

  // Simulation state
  public screen: GameScreen = 'title';
  public shiftIndex = 0;
  public score = 0;
  public completed = 0;
  public lives = MAX_LIVES;
  public streak = 0;
  public bestStreak = 0;
  public elapsedSeconds = 0;
  public speedFast = false;

  private totalAttempts = 0;
  private goodAttempts = 0;
  private nextGalleyId = 1;
  private spawnTimer = 0;
  private cartCooldown = 0;
  private stationStaged: [boolean, boolean, boolean] = [false, false, false];
  private stationFlash: [number, number, number, number] = [0, 0, 0, 0];
  private seenTips = new Set<EduTipId>();
  private externalPauseLock = false;
  private statusText = 'Watch the canal — dispatch parts as each galley enters its matching gate!';
  private statusTimer = 0;
  private hudEmitAccum = 0;
  private prevGamepadButtons: boolean[] = [];

  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'ArsenalScene' });
  }

  preload(): void {
    this.load.image('arsenal_bg', 'assets/backgrounds/arsenal_blueprint_bg.png');
    this.load.image('canal_water', 'assets/backgrounds/canal_water_tile.png');
    this.load.image('station_gantry', 'assets/sprites/station_gantry.png');
    this.load.spritesheet('galley_stages', 'assets/sprites/galley_stages_4x1.png', {
      frameWidth: 512,
      frameHeight: 512
    });
    this.load.spritesheet('supply_parts', 'assets/sprites/supply_parts_4x1.png', {
      frameWidth: 256,
      frameHeight: 256
    });
  }

  create(): void {
    // Reset per-run collections on scene restart
    this.stations = [];
    this.galleys = [];
    this.demoGalleys = [];
    this.callouts = [];
    this.rings = [];
    this.screen = 'title';
    this.externalPauseLock = false;

    // 1. Background blueprint plate
    this.bgImage = this.add.image(WORLD_W / 2, WORLD_H / 2, 'arsenal_bg');
    this.bgImage.setDisplaySize(WORLD_W, WORLD_H);
    this.bgImage.setDepth(0);

    // 2. Scrolling animated Adriatic water inside canal channel
    this.waterTile = this.add.tileSprite(WORLD_W / 2, CANAL_Y, 2200, CANAL_HALF_H * 2, 'canal_water');
    this.waterTile.setTileScale(0.35, 0.35);
    this.waterTile.setAlpha(0.42);
    this.waterTile.setDepth(1);

    // 3. Graphics layers (blueprint markings, wakes, gate brackets/rings)
    this.blueprintGfx = this.add.graphics().setDepth(2);
    this.wakeGfx = this.add.graphics().setDepth(3);
    this.gateGfx = this.add.graphics().setDepth(8);

    // 4. Create the 4 stations (Station 4 activates in Shift 3)
    this.createStations();
    this.layoutStationsForShift(SHIFTS[0]);
    this.drawBlueprintMarkings(SHIFTS[0]);

    // 5. Title-screen background demo galleys
    this.spawnDemoGalleys();

    // 6. Keyboard controls
    this.bindKeyboard();

    // 7. Responsive camera layout
    this.updateCameraLayout();
    this.resizeHandler = () => this.updateCameraLayout();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    // 8. Preload audio assets in background
    void shipyardAudio.preload();

    this.emitHudSnapshot();
    gameEvents.emit('sceneReady');
  }

  private createStations(): void {
    const defs: Array<{ index: StationIndex; label: string; keyHint: string; partFrame: number | null }> = [
      { index: 0, label: 'I. TIMBER RIBS', keyHint: '1', partFrame: 0 },
      { index: 1, label: 'II. RIGGING & SAIL', keyHint: '2', partFrame: 1 },
      { index: 2, label: 'III. OARS & RATIONS', keyHint: '3', partFrame: 2 },
      { index: 3, label: 'IV. QUALITY SEAL', keyHint: '4', partFrame: null }
    ];

    for (const def of defs) {
      const gantry = this.add
        .image(0, CANAL_Y - CANAL_HALF_H - 58, 'station_gantry')
        .setScale(0.56)
        .setDepth(5);

      let supplyIcon: Phaser.GameObjects.Sprite | null = null;
      if (def.partFrame !== null) {
        supplyIcon = this.add
          .sprite(0, CANAL_Y - CANAL_HALF_H - 52, 'supply_parts', def.partFrame)
          .setScale(0.28)
          .setDepth(6);
      }

      const labelBg = this.add
        .rectangle(0, CANAL_Y + CANAL_HALF_H + 26, 174, 28, 0xf6eedb, 0.94)
        .setStrokeStyle(2, 0x1e4b6e, 1)
        .setDepth(9);

      const labelText = this.add
        .text(0, CANAL_Y + CANAL_HALF_H + 26, def.label, {
          fontFamily: '"Spectral", serif',
          fontSize: '14px',
          fontStyle: 'bold',
          color: '#1e4b6e'
        })
        .setOrigin(0.5)
        .setDepth(10);

      // Staged supply cart badge
      const stagedBg = this.add
        .rectangle(0, 0, 96, 22, 0x2c7a52, 0.95)
        .setStrokeStyle(1.5, 0xe7c16a, 1);
      const stagedTxt = this.add
        .text(0, 0, 'CART STAGED', {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: '11px',
          color: '#ffffff'
        })
        .setOrigin(0.5);
      const stagedBadge = this.add
        .container(0, CANAL_Y - CANAL_HALF_H - 6, [stagedBg, stagedTxt])
        .setDepth(11)
        .setVisible(false);

      // Direct-tap interactive hit zone over the canal gate
      const hitZone = this.add
        .zone(0, CANAL_Y, GATE_HALF_WIDTH * 2, CANAL_HALF_H * 2 + 70)
        .setInteractive({ useHandCursor: true })
        .setDepth(12);

      hitZone.on('pointerdown', () => {
        if (this.screen === 'playing' && !this.externalPauseLock) {
          this.dispatchStation(def.index);
        }
      });

      this.stations.push({
        index: def.index,
        x: 0,
        label: def.label,
        keyHint: def.keyHint,
        gantry,
        supplyIcon,
        hitZone,
        labelBg,
        labelText,
        stagedBadge,
        active: def.index < 3
      });
    }
  }

  private layoutStationsForShift(shift: ShiftConfig): void {
    const xs = shift.hasQualityGate ? [245, 515, 785, 1055] : [300, 640, 980, 1080];
    this.stations.forEach((st, i) => {
      st.active = i < 3 || shift.hasQualityGate;
      st.x = xs[i];
      st.gantry.setPosition(st.x, CANAL_Y - CANAL_HALF_H - 58).setVisible(st.active);
      if (st.supplyIcon) {
        st.supplyIcon.setPosition(st.x + 36, CANAL_Y - CANAL_HALF_H - 50).setVisible(st.active);
      }
      st.labelBg.setPosition(st.x, CANAL_Y + CANAL_HALF_H + 26).setVisible(st.active);
      st.labelText.setPosition(st.x, CANAL_Y + CANAL_HALF_H + 26).setVisible(st.active);
      st.stagedBadge.setPosition(st.x, CANAL_Y - CANAL_HALF_H - 8);
      st.hitZone.setPosition(st.x, CANAL_Y);
      if (st.active) {
        st.hitZone.setInteractive({ useHandCursor: true });
      } else {
        st.hitZone.disableInteractive();
      }
    });
  }

  private drawBlueprintMarkings(shift: ShiftConfig): void {
    const g = this.blueprintGfx;
    g.clear();

    // Subtle canal edge blueprint borders
    g.lineStyle(2, 0xf6eedb, 0.55);
    g.lineBetween(0, CANAL_Y - CANAL_HALF_H, WORLD_W, CANAL_Y - CANAL_HALF_H);
    g.lineBetween(0, CANAL_Y + CANAL_HALF_H, WORLD_W, CANAL_Y + CANAL_HALF_H);

    // Center flow guide line (dashed)
    g.lineStyle(1.5, 0xd8eef8, 0.35);
    for (let x = 20; x < WORLD_W - 20; x += 36) {
      g.lineBetween(x, CANAL_Y, x + 18, CANAL_Y);
    }

    // Flow directional chevrons
    g.lineStyle(2, 0xe7c16a, 0.45);
    const chevronXs = shift.hasQualityGate ? [115, 380, 650, 920, 1185] : [130, 470, 810, 1150];
    for (const cx of chevronXs) {
      g.beginPath();
      g.moveTo(cx - 10, CANAL_Y - 12);
      g.lineTo(cx + 4, CANAL_Y);
      g.lineTo(cx - 10, CANAL_Y + 12);
      g.strokePath();
    }
  }

  private spawnDemoGalleys(): void {
    this.clearDemoGalleys();
    const configs = [
      { x: 220, stage: 0 },
      { x: 600, stage: 1 },
      { x: 960, stage: 2 },
      { x: 1240, stage: 3 }
    ];
    for (const cfg of configs) {
      const sp = this.add
        .sprite(cfg.x, CANAL_Y, 'galley_stages', cfg.stage)
        .setScale(0.42)
        .setDepth(6);
      this.demoGalleys.push({
        sprite: sp,
        x: cfg.x,
        speed: 48,
        phase: Math.random() * Math.PI * 2
      });
    }
  }

  private clearDemoGalleys(): void {
    for (const d of this.demoGalleys) {
      d.sprite.destroy();
    }
    this.demoGalleys = [];
  }

  private bindKeyboard(): void {
    const kb = this.input.keyboard;
    if (!kb) return;

    kb.on('keydown-ONE', () => this.handleKeyDispatch(0));
    kb.on('keydown-A', () => this.handleKeyDispatch(0));
    kb.on('keydown-TWO', () => this.handleKeyDispatch(1));
    kb.on('keydown-S', () => this.handleKeyDispatch(1));
    kb.on('keydown-THREE', () => this.handleKeyDispatch(2));
    kb.on('keydown-D', () => this.handleKeyDispatch(2));
    kb.on('keydown-FOUR', () => this.handleKeyDispatch(3));
    kb.on('keydown-F', () => this.handleKeyDispatch(3));
    kb.on('keydown-Q', () => {
      if (this.screen === 'playing' && !this.externalPauseLock) {
        this.triggerPreStageCart();
      }
    });
    kb.on('keydown-SPACE', () => {
      if (this.screen === 'playing' && !this.externalPauseLock) {
        this.smartDispatch();
      }
    });
  }

  private handleKeyDispatch(idx: StationIndex): void {
    if (this.screen === 'playing' && !this.externalPauseLock) {
      this.dispatchStation(idx);
    }
  }

  private updateCameraLayout(): void {
    const cam = this.cameras.main;
    if (!cam) return;
    const vw = this.scale.width;
    const vh = this.scale.height;
    if (vw <= 0 || vh <= 0) return;

    // Fit full 1280x720 world width cleanly while respecting tall portrait or wide landscape
    const zoomX = vw / WORLD_W;
    const zoomY = vh / WORLD_H;
    // Fit full 1280px canal width on portrait phones; fit full 1280x720 world on landscape
    const isPortrait = vh > vw;
    const zoom = isPortrait ? zoomX : Math.min(zoomX, zoomY);
    cam.setZoom(Math.max(0.26, zoom));
    cam.centerOn(WORLD_W / 2, WORLD_H / 2);
  }

  // --- Public Control API ---

  public startShift(shiftIdx = 0): void {
    this.clearDemoGalleys();
    this.clearActiveGalleys();
    this.clearVfx();

    this.shiftIndex = Phaser.Math.Clamp(shiftIdx, 0, SHIFTS.length - 1);
    const shift = this.getCurrentShift();

    this.screen = 'playing';
    this.completed = 0;
    this.lives = MAX_LIVES;
    this.streak = 0;
    this.bestStreak = 0;
    this.elapsedSeconds = 0;
    this.totalAttempts = 0;
    this.goodAttempts = 0;
    if (this.shiftIndex === 0) {
      this.score = 0;
    }
    this.cartCooldown = 0;
    this.stationStaged = [false, false, false];
    this.stationFlash = [0, 0, 0, 0];
    this.spawnTimer = 0.6; // First hull arrives right away!

    this.layoutStationsForShift(shift);
    this.drawBlueprintMarkings(shift);
    this.updateStagedBadges();

    this.setStatus(`${shift.name} — Assemble ${shift.quota} Venetian galleys!`);
    shipyardAudio.unlockAndStartBgm();

    // Spawn first galley quickly so the player has immediate action
    this.spawnGalley();
    this.spawnTimer = shift.spawnInterval;

    if (shift.introTip && !this.seenTips.has(shift.introTip)) {
      this.seenTips.add(shift.introTip);
      gameEvents.emit('showEduTip', shift.introTip);
    }

    this.emitHudSnapshot();
  }

  public returnToTitle(): void {
    this.clearActiveGalleys();
    this.clearVfx();
    this.screen = 'title';
    this.externalPauseLock = false;
    this.layoutStationsForShift(SHIFTS[0]);
    this.drawBlueprintMarkings(SHIFTS[0]);
    this.spawnDemoGalleys();
    this.emitHudSnapshot();
  }

  public setExternalPause(paused: boolean): void {
    this.externalPauseLock = paused;
  }

  public pauseGame(): void {
    if (this.screen === 'playing') {
      this.screen = 'paused';
      this.emitHudSnapshot();
    }
  }

  public resumeGame(): void {
    if (this.screen === 'paused') {
      this.screen = 'playing';
      this.emitHudSnapshot();
    }
  }

  public toggleSpeed(): void {
    this.speedFast = !this.speedFast;
    shipyardAudio.playSfx('click');
    this.setStatus(this.speedFast ? 'Canal current boosted to 1.5× Flow!' : 'Canal current returned to 1× Normal Flow.');
    this.emitHudSnapshot();
  }

  public getCurrentShift(): ShiftConfig {
    return SHIFTS[this.shiftIndex] ?? SHIFTS[0];
  }

  public getActiveGalleyCount(): number {
    return this.galleys.length;
  }

  public getLeadGalleyPosition(): { x: number; y: number } {
    if (this.galleys.length > 0) {
      return { x: Math.round(this.galleys[0].x), y: Math.round(this.galleys[0].y) };
    }
    return { x: WORLD_W / 2, y: CANAL_Y };
  }

  // --- Core Gameplay Actions ---

  public smartDispatch(): boolean {
    // Pick the active station that currently has a matching galley closest to its center
    let bestIdx: StationIndex | null = null;
    let bestDist = Infinity;

    for (const st of this.stations) {
      if (!st.active) continue;
      const candidate = this.findMatchingGalleyInGate(st.index);
      if (candidate) {
        const d = Math.abs(candidate.x - st.x);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = st.index;
        }
      }
    }

    if (bestIdx !== null) {
      return this.dispatchStation(bestIdx);
    }

    // Fallback: if any galley is in any gate, give helpful feedback
    for (const st of this.stations) {
      if (!st.active) continue;
      const anyHull = this.galleys.find((g) => Math.abs(g.x - st.x) <= GATE_HALF_WIDTH);
      if (anyHull) {
        return this.dispatchStation(st.index);
      }
    }

    this.setStatus('Wait for a galley hull to enter a glowing blueprint gate!');
    shipyardAudio.playSfx('miss', { volume: 0.45 });
    return false;
  }

  public dispatchStation(stationIdx: StationIndex, fromAutoCart = false): boolean {
    if (this.screen !== 'playing' || (this.externalPauseLock && !fromAutoCart)) return false;
    const st = this.stations[stationIdx];
    if (!st || !st.active) return false;

    this.stationFlash[stationIdx] = 0.28;
    this.totalAttempts++;

    // Find galleys inside this gate
    const inGate = this.galleys
      .filter((g) => Math.abs(g.x - st.x) <= GATE_HALF_WIDTH)
      .sort((a, b) => Math.abs(a.x - st.x) - Math.abs(b.x - st.x));

    if (inGate.length === 0) {
      this.streak = 0;
      shipyardAudio.playSfx('miss');
      this.spawnCallout(st.x, CANAL_Y - 56, 'EMPTY GATE!', '#b5322a');
      this.setStatus('No hull in that gate yet — wait until a galley floats between the brackets.');
      this.emitHudSnapshot();
      return false;
    }

    const hull = inGate[0];

    // Station 3 (index 3) is the Shift 3 Quality Control Gate!
    if (stationIdx === 3) {
      const isComplete = hull.stage >= 3;
      if (isComplete && !hull.qualityApproved) {
        hull.qualityApproved = true;
        this.goodAttempts++;
        this.streak++;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        const bonus = 200 + Math.min(this.streak * 15, 120);
        this.score += bonus;
        hull.sealBadge.setVisible(true);
        shipyardAudio.playSfx('approve');
        this.spawnRing(hull.x, hull.y, 0xe7c16a);
        this.spawnCallout(hull.x, hull.y - 68, `SEAL APPROVED! +${bonus}`, '#2c7a52');
        this.setStatus('Quality Gate passed! Venetians trust the Arsenal Seal.');
        this.animateHullPop(hull);
        this.emitHudSnapshot();
        return true;
      } else if (!isComplete) {
        this.streak = 0;
        shipyardAudio.playSfx('miss');
        this.spawnCallout(hull.x, hull.y - 68, 'INCOMPLETE HULL!', '#b5322a');
        this.setStatus('Cannot stamp an incomplete hull — it is missing earlier parts!');
        this.emitHudSnapshot();
        return false;
      } else {
        this.spawnCallout(hull.x, hull.y - 68, 'ALREADY SEALED', '#1e4b6e');
        return false;
      }
    }

    // Assembly Stations 0, 1, 2
    // Check if this stage is already fitted
    if (hull.fittedStages[stationIdx]) {
      this.streak = 0;
      shipyardAudio.playSfx('miss');
      this.spawnCallout(hull.x, hull.y - 64, 'ALREADY FITTED!', '#b5322a');
      this.setStatus(
        hull.isRefit && stationIdx === 0
          ? 'Refit Hull already has oak ribs! Skip Station 1 and fit Rigging at Station 2.'
          : 'That component is already installed on this hull!'
      );
      this.emitHudSnapshot();
      return false;
    }

    // Check sequential order: previous required stages must be fitted first
    if (stationIdx === 1 && !hull.fittedStages[0]) {
      this.streak = 0;
      shipyardAudio.playSfx('miss');
      this.spawnCallout(hull.x, hull.y - 64, 'NEEDS RIBS FIRST!', '#b5322a');
      this.setStatus('Sequence rule: Install Timber Ribs (Station 1) before Rigging & Sail!');
      this.emitHudSnapshot();
      return false;
    }
    if (stationIdx === 2 && (!hull.fittedStages[0] || !hull.fittedStages[1])) {
      this.streak = 0;
      shipyardAudio.playSfx('miss');
      this.spawnCallout(hull.x, hull.y - 64, 'NEEDS SAIL FIRST!', '#b5322a');
      this.setStatus('Sequence rule: Fit Rigging & Sail (Station 2) before loading Oars & Rations!');
      this.emitHudSnapshot();
      return false;
    }

    // Valid installation!
    const dist = Math.abs(hull.x - st.x);
    const isPerfect = fromAutoCart || dist <= SWEET_SPOT_HALF;
    hull.fittedStages[stationIdx] = true;
    hull.stage = Math.max(hull.stage, stationIdx + 1);
    hull.sprite.setFrame(hull.stage);
    this.updateGalleyOrderBadge(hull);

    this.goodAttempts++;
    this.streak++;
    this.bestStreak = Math.max(this.bestStreak, this.streak);

    const basePts = isPerfect ? 150 : 100;
    const streakBonus = Math.min((this.streak - 1) * 15, 105);
    const totalPts = basePts + streakBonus;
    this.score += totalPts;

    // Play matched station sound
    const sfx = stationIdx === 0 ? 'timber' : stationIdx === 1 ? 'sail' : 'rations';
    shipyardAudio.playSfx(sfx, { jitter: 0.06 });

    // Visual part drop from overhead gantry onto hull
    this.animatePartDrop(st.x, CANAL_Y - CANAL_HALF_H - 42, hull, stationIdx);
    this.animateHullPop(hull);
    this.spawnRing(hull.x, hull.y, isPerfect ? 0xe7c16a : 0x2e78a8);

    const msg = fromAutoCart
      ? `STAGED FIT! +${totalPts}`
      : isPerfect
        ? `PERFECT FIT! +${totalPts}`
        : `FITTED! +${totalPts}`;
    this.spawnCallout(hull.x, hull.y - 64, msg, isPerfect ? '#b84a32' : '#1e4b6e');

    if (hull.stage === 3) {
      this.setStatus('Galley fully outfitted — floating toward the Adriatic Lagoon!');
    } else {
      const nextName = hull.stage === 1 ? 'Station 2 (Rigging & Sail)' : 'Station 3 (Oars & Rations)';
      this.setStatus(`Great fit! Next up for this hull: ${nextName}.`);
    }

    // Trigger contextual educational pop-up on first time fitting each station
    const tipMap: Record<number, EduTipId> = {
      0: 'standardization',
      1: 'lateen_sail',
      2: 'sea_biscuit'
    };
    const tipId = tipMap[stationIdx];
    if (tipId && !this.seenTips.has(tipId)) {
      this.seenTips.add(tipId);
      gameEvents.emit('showEduTip', tipId);
    }

    this.emitHudSnapshot();
    return true;
  }

  public triggerPreStageCart(): boolean {
    const shift = this.getCurrentShift();
    if (this.screen !== 'playing' || !shift.hasPreStageCart || this.cartCooldown > 0) {
      return false;
    }

    // Choose the best station to stage: prefer one with an approaching hull that needs it, else first unstaged
    let targetIdx: 0 | 1 | 2 | null = null;
    for (let i = 0 as 0 | 1 | 2; i < 3; i = (i + 1) as 0 | 1 | 2) {
      if (this.stationStaged[i]) continue;
      const stX = this.stations[i].x;
      const approaching = this.galleys.some(
        (g) => !g.fittedStages[i] && g.x < stX + 20 && g.x > stX - 300
      );
      if (approaching) {
        targetIdx = i;
        break;
      }
    }
    if (targetIdx === null) {
      for (let i = 0 as 0 | 1 | 2; i < 3; i = (i + 1) as 0 | 1 | 2) {
        if (!this.stationStaged[i]) {
          targetIdx = i;
          break;
        }
      }
    }

    if (targetIdx === null) return false;

    this.stationStaged[targetIdx] = true;
    this.cartCooldown = CART_COOLDOWN_SEC;
    this.updateStagedBadges();
    shipyardAudio.playSfx('click', { rate: 1.15 });
    this.spawnCallout(this.stations[targetIdx].x, CANAL_Y - CANAL_HALF_H - 22, 'CART STAGED!', '#2c7a52');
    this.setStatus(`Pre-staged supply cart at Station ${targetIdx + 1} — next matching hull auto-fits!`);
    this.emitHudSnapshot();
    return true;
  }

  private updateStagedBadges(): void {
    for (let i = 0; i < 3; i++) {
      this.stations[i]?.stagedBadge.setVisible(this.stationStaged[i]);
    }
  }

  // --- Simulation Loop & Deterministic sim(seconds) ---

  update(_time: number, delta: number): void {
    const dt = Math.min(delta / 1000, 0.05);
    this.pollHardwareGamepad();
    this.stepSimulation(dt);
  }

  public sim(seconds: number): void {
    const step = 1 / 60;
    let remaining = Math.max(0, seconds);
    while (remaining > 0.0001) {
      const dt = Math.min(step, remaining);
      this.stepSimulation(dt);
      remaining -= dt;
    }
    this.emitHudSnapshot();
  }

  private stepSimulation(dt: number): void {
    // Animate water gently even on title screen
    const flowMul = this.screen === 'playing' && !this.externalPauseLock ? (this.speedFast ? 1.5 : 1.0) : 0.45;
    this.waterTile.tilePositionX -= 42 * flowMul * dt;

    if (this.screen === 'title') {
      this.updateDemoGalleys(dt);
      this.drawGateOverlays();
      return;
    }

    if (this.screen !== 'playing' || this.externalPauseLock) {
      this.drawGateOverlays();
      return;
    }

    const shift = this.getCurrentShift();
    const speedFactor = this.speedFast ? 1.5 : 1.0;

    this.elapsedSeconds += dt;

    if (this.cartCooldown > 0) {
      this.cartCooldown = Math.max(0, this.cartCooldown - dt);
    }

    for (let i = 0; i < 4; i++) {
      if (this.stationFlash[i] > 0) {
        this.stationFlash[i] = Math.max(0, this.stationFlash[i] - dt);
      }
    }

    // Spawn timer
    this.spawnTimer -= dt * speedFactor;
    const neededRemaining = shift.quota - this.completed;
    const maxConcurrent = Math.max(1, Math.min(3, neededRemaining + 1));
    if (this.spawnTimer <= 0 && this.galleys.length < maxConcurrent) {
      // Ensure spacing from most recently spawned hull
      const leftmost = this.galleys.reduce((min, g) => Math.min(min, g.x), Infinity);
      if (leftmost > 175) {
        this.spawnGalley();
        this.spawnTimer = shift.spawnInterval;
      }
    }

    // Move galleys & handle auto-staged carts + missed station markers + exit
    const toRemove: GalleyActor[] = [];
    for (const hull of this.galleys) {
      hull.x += shift.baseSpeed * hull.speedMultiplier * speedFactor * dt;
      hull.bobPhase += dt * 3.1;
      hull.y = CANAL_Y + Math.sin(hull.bobPhase) * 3.5;

      hull.sprite.setPosition(hull.x, hull.y);
      hull.badgeContainer.setPosition(hull.x, hull.y - 54);

      // Check Pre-Staged Cart auto-fit at sweet spot
      for (let s = 0 as 0 | 1 | 2; s < 3; s = (s + 1) as 0 | 1 | 2) {
        if (!this.stationStaged[s]) continue;
        const stX = this.stations[s].x;
        const canFit =
          !hull.fittedStages[s] &&
          (s === 0 || (s === 1 && hull.fittedStages[0]) || (s === 2 && hull.fittedStages[0] && hull.fittedStages[1]));
        if (canFit && Math.abs(hull.x - stX) <= 18) {
          this.stationStaged[s] = false;
          this.updateStagedBadges();
          this.dispatchStation(s, true);
        }
      }

      // Mark missed stations visually once hull drifts past gate
      for (let s = 0; s < 3; s++) {
        if (!hull.fittedStages[s] && !hull.missedFlags[s] && hull.x > this.stations[s].x + GATE_HALF_WIDTH + 10) {
          hull.missedFlags[s] = true;
          this.updateGalleyOrderBadge(hull);
          this.spawnCallout(this.stations[s].x, CANAL_Y - 40, 'MISSED GATE!', '#b5322a');
          shipyardAudio.playSfx('miss', { volume: 0.6 });
          this.streak = 0;
        }
      }

      if (hull.x >= EXIT_X) {
        toRemove.push(hull);
      }
    }

    for (const hull of toRemove) {
      this.handleGalleyExit(hull);
    }

    this.updateWakes();
    this.updateCalloutsAndRings(dt);
    this.drawGateOverlays();

    if (this.statusTimer > 0) {
      this.statusTimer -= dt;
    }

    this.hudEmitAccum += dt;
    if (this.hudEmitAccum >= 0.1) {
      this.hudEmitAccum = 0;
      this.emitHudSnapshot();
    }
  }

  private updateDemoGalleys(dt: number): void {
    this.wakeGfx.clear();
    for (const d of this.demoGalleys) {
      d.x += d.speed * dt;
      d.phase += dt * 2.5;
      if (d.x > WORLD_W + 130) {
        d.x = -130;
      }
      const y = CANAL_Y + Math.sin(d.phase) * 3;
      d.sprite.setPosition(d.x, y);
      this.drawWakeAt(d.x - 56, y);
    }
  }

  private spawnGalley(): void {
    const shift = this.getCurrentShift();
    const id = this.nextGalleyId++;
    const isRefit = shift.allowRefitOrders && id % 3 === 0;
    const isExpress = shift.id >= 2 && id % 4 === 0 && !isRefit;

    const startStage = isRefit ? 1 : 0;
    const sprite = this.add
      .sprite(ENTRY_X, CANAL_Y, 'galley_stages', startStage)
      .setScale(0.42)
      .setDepth(6);

    // Order Tag above hull showing [1] [2] [3]
    const slotW = 24;
    const slotGap = 5;
    const totalW = slotW * 3 + slotGap * 2 + 12;
    const panelBg = this.add
      .rectangle(0, 0, totalW, 28, 0xf6eedb, 0.94)
      .setStrokeStyle(1.5, 0x1e4b6e, 1);

    const badgeSlots: Phaser.GameObjects.Rectangle[] = [];
    const badgeSlotTexts: Phaser.GameObjects.Text[] = [];
    for (let i = 0; i < 3; i++) {
      const sx = -29 + i * (slotW + slotGap);
      const rect = this.add.rectangle(sx, 0, slotW, 20, 0xffffff, 1).setStrokeStyle(1.5, 0x1e4b6e, 1);
      const txt = this.add
        .text(sx, 0, String(i + 1), {
          fontFamily: '"Varela Round", sans-serif',
          fontSize: '12px',
          color: '#1e4b6e'
        })
        .setOrigin(0.5);
      badgeSlots.push(rect);
      badgeSlotTexts.push(txt);
    }

    const tagLabel = isRefit ? 'REFIT' : isExpress ? 'EXPRESS' : '';
    const tagText = this.add
      .text(0, -21, tagLabel, {
        fontFamily: '"Varela Round", sans-serif',
        fontSize: '11px',
        color: '#ffffff',
        backgroundColor: isRefit ? '#2c7a52' : '#b84a32',
        padding: { left: 5, right: 5, top: 1, bottom: 1 }
      })
      .setOrigin(0.5)
      .setVisible(tagLabel.length > 0);

    const sealBadge = this.add
      .text(56, 0, '★', {
        fontFamily: '"Spectral", serif',
        fontSize: '18px',
        color: '#c49234',
        stroke: '#2a2118',
        strokeThickness: 3
      })
      .setOrigin(0.5)
      .setVisible(false);

    const badgeContainer = this.add
      .container(ENTRY_X, CANAL_Y - 54, [panelBg, ...badgeSlots, ...badgeSlotTexts, tagText, sealBadge])
      .setDepth(10);

    const actor: GalleyActor = {
      id,
      x: ENTRY_X,
      y: CANAL_Y,
      bobPhase: Math.random() * Math.PI * 2,
      stage: startStage,
      requiredStages: [!isRefit, true, true],
      fittedStages: [isRefit, false, false],
      missedFlags: [false, false, false],
      isRefit,
      isExpress,
      speedMultiplier: isExpress ? 1.18 : 1.0,
      qualityApproved: false,
      sprite,
      badgeContainer,
      badgeSlots,
      badgeSlotTexts,
      tagText,
      sealBadge
    };

    this.updateGalleyOrderBadge(actor);
    this.galleys.push(actor);
  }

  private updateGalleyOrderBadge(hull: GalleyActor): void {
    for (let i = 0; i < 3; i++) {
      const rect = hull.badgeSlots[i];
      const txt = hull.badgeSlotTexts[i];
      if (hull.fittedStages[i]) {
        rect.setFillStyle(0x2c7a52, 1).setStrokeStyle(1.5, 0x1c5437, 1);
        txt.setText('✓').setColor('#ffffff');
      } else if (hull.missedFlags[i]) {
        rect.setFillStyle(0xb5322a, 1).setStrokeStyle(1.5, 0x731d18, 1);
        txt.setText('×').setColor('#ffffff');
      } else {
        rect.setFillStyle(0xfffaf0, 1).setStrokeStyle(1.5, 0x1e4b6e, 1);
        txt.setText(String(i + 1)).setColor('#1e4b6e');
      }
    }
  }

  private handleGalleyExit(hull: GalleyActor): void {
    const idx = this.galleys.indexOf(hull);
    if (idx !== -1) this.galleys.splice(idx, 1);

    const isComplete = hull.stage >= 3;
    hull.sprite.destroy();
    hull.badgeContainer.destroy();

    const shift = this.getCurrentShift();

    if (isComplete) {
      this.completed++;
      const launchBonus = hull.qualityApproved ? 150 : 100;
      this.score += launchBonus;
      shipyardAudio.playSfx('bell');
      shipyardAudio.playSfx('splash', { volume: 0.45 });
      this.spawnCallout(WORLD_W - 140, CANAL_Y - 56, `GALLEY LAUNCHED! +${launchBonus}`, '#2c7a52');
      this.setStatus(`Galley #${this.completed} launched into the Adriatic Lagoon!`);

      if (this.completed >= shift.quota) {
        this.screen = 'shift_complete';
        this.clearActiveGalleys();
        this.emitHudSnapshot();
        gameEvents.emit('shiftComplete', {
          shiftIndex: this.shiftIndex,
          completed: this.completed,
          quota: shift.quota,
          elapsedSeconds: this.elapsedSeconds,
          score: this.score,
          accuracy: this.computeAccuracy(),
          isFinalVictory: this.shiftIndex >= SHIFTS.length - 1
        });
        return;
      }
    } else {
      this.lives = Math.max(0, this.lives - 1);
      this.streak = 0;
      shipyardAudio.playSfx('miss');
      this.spawnCallout(WORLD_W - 160, CANAL_Y - 56, 'SENT TO REWORK! -1 SEAL', '#b5322a');
      this.setStatus('Incomplete hull diverted to Rework Dock! Watch all 3 gates.');

      if (this.lives <= 0) {
        this.screen = 'gameover';
        this.clearActiveGalleys();
        this.emitHudSnapshot();
        gameEvents.emit('gameOver', {
          shiftIndex: this.shiftIndex,
          completed: this.completed,
          quota: shift.quota,
          elapsedSeconds: this.elapsedSeconds,
          score: this.score,
          accuracy: this.computeAccuracy()
        });
        return;
      }
    }

    this.emitHudSnapshot();
  }

  private findMatchingGalleyInGate(stationIdx: StationIndex): GalleyActor | null {
    const st = this.stations[stationIdx];
    if (!st || !st.active) return null;

    for (const hull of this.galleys) {
      if (Math.abs(hull.x - st.x) > GATE_HALF_WIDTH) continue;
      if (stationIdx === 3) {
        if (hull.stage >= 3 && !hull.qualityApproved) return hull;
      } else if (stationIdx === 0) {
        if (!hull.fittedStages[0]) return hull;
      } else if (stationIdx === 1) {
        if (hull.fittedStages[0] && !hull.fittedStages[1]) return hull;
      } else if (stationIdx === 2) {
        if (hull.fittedStages[0] && hull.fittedStages[1] && !hull.fittedStages[2]) return hull;
      }
    }
    return null;
  }

  private drawGateOverlays(): void {
    const g = this.gateGfx;
    g.clear();

    for (const st of this.stations) {
      if (!st.active) continue;
      const match = this.screen === 'playing' ? this.findMatchingGalleyInGate(st.index) : null;
      const inSweet = match ? Math.abs(match.x - st.x) <= SWEET_SPOT_HALF : false;
      const flash = this.stationFlash[st.index] > 0;

      const left = st.x - GATE_HALF_WIDTH;
      const right = st.x + GATE_HALF_WIDTH;
      const top = CANAL_Y - CANAL_HALF_H + 8;
      const bottom = CANAL_Y + CANAL_HALF_H - 8;

      // Subtle shaded gate zone fill
      const fillColor = flash
        ? 0xe7c16a
        : inSweet
          ? 0xe7c16a
          : match
            ? 0xf6eedb
            : st.index === 3
              ? 0xc49234
              : 0x1e4b6e;
      const fillAlpha = flash ? 0.28 : inSweet ? 0.22 : match ? 0.14 : 0.08;
      g.fillStyle(fillColor, fillAlpha);
      g.fillRect(left, top, GATE_HALF_WIDTH * 2, bottom - top);

      // Corner blueprint brackets
      const strokeColor = inSweet ? 0xe7c16a : match ? 0xf6eedb : st.index === 3 ? 0xe7c16a : 0xaad5ec;
      const strokeAlpha = match || flash ? 0.95 : 0.65;
      const strokeW = inSweet ? 3.5 : match ? 3 : 2;
      g.lineStyle(strokeW, strokeColor, strokeAlpha);

      const arm = 20;
      // Top-left
      g.lineBetween(left, top + arm, left, top);
      g.lineBetween(left, top, left + arm, top);
      // Top-right
      g.lineBetween(right - arm, top, right, top);
      g.lineBetween(right, top, right, top + arm);
      // Bottom-left
      g.lineBetween(left, bottom - arm, left, bottom);
      g.lineBetween(left, bottom, left + arm, bottom);
      // Bottom-right
      g.lineBetween(right - arm, bottom, right, bottom);
      g.lineBetween(right, bottom, right, bottom - arm);

      // Center Sweet-Spot sightline
      g.lineStyle(inSweet ? 2.5 : 1.5, inSweet ? 0xffdd75 : 0xf6eedb, inSweet ? 0.95 : 0.4);
      g.lineBetween(st.x, top + 6, st.x, top + 24);
      g.lineBetween(st.x, bottom - 24, st.x, bottom - 6);
    }

    // Draw expanding compass ring bursts
    for (const r of this.rings) {
      const progress = 1 - r.life / r.maxLife;
      const rad = Phaser.Math.Linear(r.radius, r.maxRadius, progress);
      const alpha = Math.max(0, 1 - progress);
      g.lineStyle(3, r.color, alpha);
      g.strokeCircle(r.x, r.y, rad);
    }
  }

  private updateWakes(): void {
    this.wakeGfx.clear();
    for (const hull of this.galleys) {
      this.drawWakeAt(hull.x - 58, hull.y);
    }
  }

  private drawWakeAt(x: number, y: number): void {
    const g = this.wakeGfx;
    g.lineStyle(2, 0xdff4ff, 0.36);
    g.beginPath();
    g.moveTo(x, y - 6);
    g.lineTo(x - 36, y - 20);
    g.moveTo(x, y + 6);
    g.lineTo(x - 36, y + 20);
    g.strokePath();
  }

  private animatePartDrop(fromX: number, fromY: number, hull: GalleyActor, partFrame: number): void {
    const flying = this.add
      .sprite(fromX, fromY, 'supply_parts', partFrame)
      .setScale(0.32)
      .setDepth(14);
    this.tweens.add({
      targets: flying,
      x: hull.x,
      y: hull.y,
      scale: 0.16,
      alpha: 0.2,
      duration: 210,
      ease: 'Cubic.easeIn',
      onComplete: () => flying.destroy()
    });
  }

  private animateHullPop(hull: GalleyActor): void {
    this.tweens.add({
      targets: hull.sprite,
      scaleX: 0.47,
      scaleY: 0.47,
      duration: 95,
      yoyo: true,
      ease: 'Quad.easeOut'
    });
  }

  private spawnRing(x: number, y: number, color: number): void {
    this.rings.push({ x, y, radius: 18, maxRadius: 72, color, life: 0.35, maxLife: 0.35 });
  }

  private spawnCallout(x: number, y: number, label: string, colorHex: string): void {
    const txt = this.add
      .text(x, y, label, {
        fontFamily: '"Spectral", serif',
        fontSize: '18px',
        fontStyle: 'bold',
        color: '#fffaf0',
        stroke: colorHex,
        strokeThickness: 5
      })
      .setOrigin(0.5)
      .setDepth(20);

    this.callouts.push({ text: txt, vy: -42, life: 0.95, maxLife: 0.95 });
  }

  private updateCalloutsAndRings(dt: number): void {
    for (let i = this.callouts.length - 1; i >= 0; i--) {
      const c = this.callouts[i];
      c.life -= dt;
      c.text.y += c.vy * dt;
      c.text.setAlpha(Math.max(0, c.life / c.maxLife));
      if (c.life <= 0) {
        c.text.destroy();
        this.callouts.splice(i, 1);
      }
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.life -= dt;
      if (r.life <= 0) {
        this.rings.splice(i, 1);
      }
    }
  }

  private clearActiveGalleys(): void {
    for (const hull of this.galleys) {
      hull.sprite.destroy();
      hull.badgeContainer.destroy();
    }
    this.galleys = [];
  }

  private clearVfx(): void {
    for (const c of this.callouts) c.text.destroy();
    this.callouts = [];
    this.rings = [];
  }

  private setStatus(msg: string): void {
    this.statusText = msg;
    this.statusTimer = 4.0;
  }

  private computeAccuracy(): number {
    if (this.totalAttempts === 0) return 100;
    return Math.round((this.goodAttempts / this.totalAttempts) * 100);
  }

  private pollHardwareGamepad(): void {
    if (this.screen !== 'playing' || this.externalPauseLock) return;
    if (typeof navigator === 'undefined' || !navigator.getGamepads) return;
    const pads = navigator.getGamepads();
    const pad = pads?.[0];
    if (!pad) return;

    // Map A/B/X/Y (buttons 0, 1, 2, 3) to Stations 1/2/3/4 and RB (5) to Pre-Stage Cart
    const mapping: Array<{ btn: number; action: () => void }> = [
      { btn: 2, action: () => this.dispatchStation(0) }, // X -> Station 1
      { btn: 0, action: () => this.dispatchStation(1) }, // A -> Station 2
      { btn: 1, action: () => this.dispatchStation(2) }, // B -> Station 3
      { btn: 3, action: () => this.dispatchStation(3) }, // Y -> Station 4
      { btn: 5, action: () => this.triggerPreStageCart() } // RB -> Pre-Stage
    ];

    for (const m of mapping) {
      const pressed = Boolean(pad.buttons[m.btn]?.pressed);
      const wasPressed = Boolean(this.prevGamepadButtons[m.btn]);
      if (pressed && !wasPressed) {
        m.action();
      }
      this.prevGamepadButtons[m.btn] = pressed;
    }
  }

  public emitHudSnapshot(): void {
    const shift = this.getCurrentShift();
    const stationReady: [boolean, boolean, boolean, boolean] = [
      Boolean(this.findMatchingGalleyInGate(0)),
      Boolean(this.findMatchingGalleyInGate(1)),
      Boolean(this.findMatchingGalleyInGate(2)),
      Boolean(this.findMatchingGalleyInGate(3))
    ];

    const snapshot: HudSnapshot = {
      screen: this.screen,
      shiftIndex: this.shiftIndex,
      shiftName: `SHIFT ${shift.id}`,
      completed: this.completed,
      quota: shift.quota,
      elapsedSeconds: this.elapsedSeconds,
      score: this.score,
      streak: this.streak,
      bestStreak: this.bestStreak,
      lives: this.lives,
      maxLives: MAX_LIVES,
      accuracy: this.computeAccuracy(),
      speedFast: this.speedFast,
      hasPreStageCart: shift.hasPreStageCart,
      cartCooldown: this.cartCooldown,
      hasQualityGate: shift.hasQualityGate,
      stationReady,
      stationStaged: [...this.stationStaged] as [boolean, boolean, boolean],
      statusText: this.statusText
    };

    gameEvents.emit('hudUpdate', snapshot);
  }
}

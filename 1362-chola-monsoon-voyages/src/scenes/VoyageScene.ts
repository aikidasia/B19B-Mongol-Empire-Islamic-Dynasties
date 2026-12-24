import Phaser from 'phaser';
import {
  EDU_POPUPS,
  LANDMASSES,
  PORTS,
  RIVERS,
  SHOALS,
  TUTORIAL_STEPS,
  VOYAGE_CONTRACTS,
  WORLD_H,
  WORLD_W,
} from '../data/bayOfBengal';
import { AudioController } from '../systems/audio';
import { WeatherSystem } from '../systems/weather';
import { FleetState, GameStateSnapshot, Vec2, VoyageContract } from '../types';
import { HudController } from '../ui/hud';

interface WindStreamParticle {
  x: number;
  y: number;
  age: number;
  maxAge: number;
  speedScale: number;
  length: number;
}

interface WakeDot {
  x: number;
  y: number;
  alpha: number;
  radius: number;
}

export class VoyageScene extends Phaser.Scene {
  private audio!: AudioController;
  private hud!: HudController;
  private weather!: WeatherSystem;

  private oceanTile!: Phaser.GameObjects.TileSprite;
  private depthRingsGfx!: Phaser.GameObjects.Graphics;
  private windGfx!: Phaser.GameObjects.Graphics;
  private routeGfx!: Phaser.GameObjects.Graphics;
  private wakeGfx!: Phaser.GameObjects.Graphics;
  private beaconGfx!: Phaser.GameObjects.Graphics;
  private shipSprite!: Phaser.GameObjects.Image;

  private screenState: 'title' | 'playing' | 'gameover' = 'title';
  private paused = false;
  private modalPaused = false;
  private simSpeed: 1 | 2 = 1;

  private tutorialActive = false;
  private tutorialStep = 0;

  private voyageIndex = 0;
  private voyagesCompleted = 0;
  private gold = 0;
  private reputation = 0;
  private activeContract: VoyageContract = VOYAGE_CONTRACTS[0];

  private fleet: FleetState = {
    x: 410,
    y: 825,
    heading: -0.34,
    speed: 0,
    water: 100,
    hull: 100,
    rationing: false,
    windAlignment: 'tailwind',
    refilling: false,
    inShallow: false,
  };

  private waypoints: Vec2[] = [];
  private isDraggingRoute = false;
  private lastDragPt: Vec2 | null = null;
  private windParticles: WindStreamParticle[] = [];
  private wakeDots: WakeDot[] = [];
  private wakeSpawnAcc = 0;
  private animTime = 0;
  private shallowDamageCooldown = 0;
  private refillSfxCooldown = 0;
  private hudSyncAcc = 0;

  private seenPopups = new Set<string>();
  private keys!: {
    W: Phaser.Input.Keyboard.Key;
    A: Phaser.Input.Keyboard.Key;
    S: Phaser.Input.Keyboard.Key;
    D: Phaser.Input.Keyboard.Key;
    UP: Phaser.Input.Keyboard.Key;
    DOWN: Phaser.Input.Keyboard.Key;
    LEFT: Phaser.Input.Keyboard.Key;
    RIGHT: Phaser.Input.Keyboard.Key;
    SPACE: Phaser.Input.Keyboard.Key;
  };

  private resizeHandler?: () => void;

  constructor() {
    super({ key: 'VoyageScene' });
  }

  public bindExternalSystems(audio: AudioController, hud: HudController): void {
    this.audio = audio;
    this.hud = hud;
  }

  public preload(): void {
    this.load.image('ocean_chart', 'assets/backgrounds/ocean_chart_tile.png');
    this.load.image('chola_ship', 'assets/sprites/chola_ship.png');
    this.load.image('port_coromandel', 'assets/sprites/port_coromandel.png');
    this.load.image('port_srivijaya', 'assets/sprites/port_srivijaya.png');
    this.load.image('river_mouth', 'assets/sprites/river_mouth.png');
    this.load.image('compass_rose', 'assets/sprites/compass_rose.png');
  }

  public create(): void {
    this.weather = new WeatherSystem(4); // Start in May (SW Monsoon)
    this.waypoints = [];
    this.wakeDots = [];
    this.windParticles = [];
    this.seenPopups.clear();

    this.cameras.main.setBounds(0, 0, WORLD_W, WORLD_H);

    // 1. Seamless tiling ocean chart backdrop
    this.oceanTile = this.add
      .tileSprite(WORLD_W / 2, WORLD_H / 2, WORLD_W, WORLD_H, 'ocean_chart')
      .setDepth(0);

    // 2. Ornate compass rose watermark in central-south bay
    this.add
      .image(740, 955, 'compass_rose')
      .setScale(0.72)
      .setAlpha(0.52)
      .setDepth(2);

    // 3. Dynamic bronze depth rings layer (under coastlines & sprites)
    this.depthRingsGfx = this.add.graphics().setDepth(3);

    // 4. Static Bay of Bengal landmasses & cartographic labels
    this.drawLandmasses();

    // 5. Animated wind streamlines layer
    this.windGfx = this.add.graphics().setDepth(6);
    this.initWindParticles();

    // 6. Ports & River Mouth markers
    this.placeChartMarkers();

    // 7. Pulsing destination beacon + waypoint route + wake
    this.beaconGfx = this.add.graphics().setDepth(9);
    this.routeGfx = this.add.graphics().setDepth(10);
    this.wakeGfx = this.add.graphics().setDepth(11);

    // 8. Player Chola trading ship sprite (256x256, faces north => rotation = heading + PI/2)
    this.shipSprite = this.add
      .image(this.fleet.x, this.fleet.y, 'chola_ship')
      .setScale(0.29)
      .setDepth(15);

    // Input setup
    this.setupInput();

    // Responsive camera framing
    this.applyResponsiveZoom();
    this.resizeHandler = () => this.applyResponsiveZoom();
    this.scale.on('resize', this.resizeHandler);
    this.events.once('shutdown', () => {
      if (this.resizeHandler) {
        this.scale.off('resize', this.resizeHandler);
      }
    });

    // Center camera on the Bay of Bengal for the live animated title screen
    this.cameras.main.centerOn(920, 720);

    // Notify HUD that scene is ready
    this.hud.setStartReady(true);
    this.syncHudImmediate();
  }

  private drawLandmasses(): void {
    const gfx = this.add.graphics().setDepth(5);

    for (const land of LANDMASSES) {
      // Soft outer coastal drop tint
      gfx.fillStyle(0x16444b, 0.32);
      gfx.beginPath();
      land.points.forEach((p, idx) => {
        if (idx === 0) gfx.moveTo(p.x + 5, p.y + 6);
        else gfx.lineTo(p.x + 5, p.y + 6);
      });
      gfx.closePath();
      gfx.fillPath();

      // Warm parchment-ochre land fill
      gfx.fillStyle(0xc5aa7c, 0.94);
      gfx.beginPath();
      land.points.forEach((p, idx) => {
        if (idx === 0) gfx.moveTo(p.x, p.y);
        else gfx.lineTo(p.x, p.y);
      });
      gfx.closePath();
      gfx.fillPath();

      // Subtle inner sage-green highland tint
      gfx.lineStyle(9, 0x8f9a6b, 0.32);
      gfx.strokePath();

      // Crisp burnished bronze & dark ink coastline
      gfx.lineStyle(3.2, 0x6b4720, 0.95);
      gfx.strokePath();
      gfx.lineStyle(1.2, 0xe8be74, 0.55);
      gfx.strokePath();

      if (land.name && land.labelPos) {
        this.add
          .text(land.labelPos.x, land.labelPos.y, land.name, {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '18px',
            fontStyle: 'bold',
            color: '#422c14',
            stroke: '#e8d7b7',
            strokeThickness: 3,
          })
          .setOrigin(0.5)
          .setDepth(7)
          .setAlpha(0.88);
      }
    }

    // Engraved sea title across the open central bay
    this.add
      .text(775, 420, 'B A Y   O F   B E N G A L', {
        fontFamily: 'Spectral, Georgia, serif',
        fontSize: '26px',
        fontStyle: 'bold',
        color: '#e6c586',
        stroke: '#0d2a30',
        strokeThickness: 4,
      })
      .setOrigin(0.5)
      .setAlpha(0.52)
      .setDepth(4);
  }

  private placeChartMarkers(): void {
    // Ports
    for (const port of PORTS) {
      const texKey = port.kind === 'coromandel' ? 'port_coromandel' : 'port_srivijaya';
      this.add.image(port.x, port.y, texKey).setScale(0.32).setDepth(8);

      const labelOffsetY = port.kind === 'coromandel' ? 46 : 48;
      this.add
        .text(port.x, port.y + labelOffsetY, port.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '15px',
          fontStyle: 'bold',
          color: '#f8edd8',
          backgroundColor: 'rgba(13, 38, 44, 0.84)',
          padding: { x: 6, y: 2 },
        })
        .setOrigin(0.5)
        .setDepth(12);
    }

    // Tropical River Mouths (Fresh-Water Stops)
    for (const river of RIVERS) {
      this.add.image(river.x, river.y, 'river_mouth').setScale(0.28).setDepth(8);
      this.add
        .text(river.x, river.y + 40, river.name, {
          fontFamily: 'Spectral, Georgia, serif',
          fontSize: '13px',
          fontStyle: 'bold',
          color: '#aaf2fa',
          backgroundColor: 'rgba(12, 42, 48, 0.82)',
          padding: { x: 5, y: 2 },
        })
        .setOrigin(0.5)
        .setDepth(12);
    }

    // Optional labels on major shoals
    for (const shoal of SHOALS) {
      if (shoal.label) {
        this.add
          .text(shoal.x, shoal.y + shoal.baseRadius + 14, shoal.label, {
            fontFamily: 'Spectral, Georgia, serif',
            fontSize: '12px',
            fontStyle: 'italic',
            color: '#f2d08e',
            stroke: '#0c2329',
            strokeThickness: 3,
          })
          .setOrigin(0.5)
          .setAlpha(0.85)
          .setDepth(7);
      }
    }
  }

  private initWindParticles(): void {
    this.windParticles = [];
    for (let i = 0; i < 88; i++) {
      this.windParticles.push({
        x: Math.random() * WORLD_W,
        y: Math.random() * WORLD_H,
        age: Math.random() * 3.0,
        maxAge: 2.2 + Math.random() * 1.8,
        speedScale: 0.8 + Math.random() * 0.45,
        length: 26 + Math.random() * 24,
      });
    }
  }

  private setupInput(): void {
    if (this.input.keyboard) {
      this.keys = {
        W: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.W),
        A: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.A),
        S: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.S),
        D: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.D),
        UP: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.UP),
        DOWN: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.DOWN),
        LEFT: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.LEFT),
        RIGHT: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.RIGHT),
        SPACE: this.input.keyboard.addKey(Phaser.Input.Keyboard.KeyCodes.SPACE),
      };
      this.keys.SPACE.on('down', () => {
        if (this.screenState === 'playing' && !this.modalPaused) {
          this.togglePause();
        }
      });
    }

    // Pointer click / tap / drag to plot course waypoints
    this.input.on('pointerdown', (pointer: Phaser.Input.Pointer) => {
      if (this.screenState !== 'playing' || this.modalPaused) return;
      this.audio.unlockAndLoad();

      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const clampedX = Phaser.Math.Clamp(worldPt.x, 40, WORLD_W - 40);
      const clampedY = Phaser.Math.Clamp(worldPt.y, 40, WORLD_H - 40);

      // Snap to port or river if tapped near one
      const snapped = this.snapToLandmark(clampedX, clampedY);
      this.waypoints = [snapped];
      this.isDraggingRoute = true;
      this.lastDragPt = snapped;
      this.audio.playSailUnfurl();
    });

    this.input.on('pointermove', (pointer: Phaser.Input.Pointer) => {
      if (!this.isDraggingRoute || !pointer.isDown || this.screenState !== 'playing') return;
      const worldPt = this.cameras.main.getWorldPoint(pointer.x, pointer.y);
      const clampedX = Phaser.Math.Clamp(worldPt.x, 40, WORLD_W - 40);
      const clampedY = Phaser.Math.Clamp(worldPt.y, 40, WORLD_H - 40);

      if (
        this.lastDragPt &&
        Phaser.Math.Distance.Between(this.lastDragPt.x, this.lastDragPt.y, clampedX, clampedY) > 75 &&
        this.waypoints.length < 10
      ) {
        const pt = { x: clampedX, y: clampedY };
        this.waypoints.push(pt);
        this.lastDragPt = pt;
      }
    });

    this.input.on('pointerup', () => {
      this.isDraggingRoute = false;
      this.lastDragPt = null;
    });
  }

  private snapToLandmark(x: number, y: number): Vec2 {
    for (const p of PORTS) {
      if (Phaser.Math.Distance.Between(x, y, p.x, p.y) < 72) {
        return { x: p.x, y: p.y };
      }
    }
    for (const r of RIVERS) {
      if (Phaser.Math.Distance.Between(x, y, r.x, r.y) < 68) {
        return { x: r.x, y: r.y };
      }
    }
    return { x, y };
  }

  private applyResponsiveZoom(): void {
    const w = this.scale.width || window.innerWidth;
    const h = this.scale.height || window.innerHeight;
    // Show a comfortable span of the Bay of Bengal while always filling 100% of the viewport (no letterbox bars on portrait phones)
    const minFillZoom = Math.max(w / WORLD_W, h / WORLD_H);
    const desiredZoom = Math.min(w / 1380, h / 820);
    const zoom = Phaser.Math.Clamp(Math.max(desiredZoom, minFillZoom), 0.48, 1.05);
    this.cameras.main.setZoom(zoom);
  }

  // ---------- PUBLIC ACTIONS ----------

  public startNewGame(showTutorial = true): void {
    this.audio.unlockAndLoad();
    this.audio.playSailUnfurl();

    this.screenState = 'playing';
    this.paused = false;
    this.modalPaused = false;
    this.simSpeed = 1;
    this.voyageIndex = 0;
    this.voyagesCompleted = 0;
    this.gold = 0;
    this.reputation = 0;
    this.activeContract = VOYAGE_CONTRACTS[0];
    this.seenPopups.clear();
    this.weather.reset(4); // May — SW Monsoon blowing NE

    const startPort = PORTS.find((p) => p.id === this.activeContract.fromPortId) || PORTS[0];
    this.fleet = {
      x: startPort.x + 48,
      y: startPort.y - 6,
      heading: -0.34,
      speed: 0,
      water: 100,
      hull: 100,
      rationing: false,
      windAlignment: 'tailwind',
      refilling: false,
      inShallow: false,
    };
    this.waypoints = [];
    this.wakeDots = [];
    this.shallowDamageCooldown = 0;

    this.hud.showPlayingHud();

    if (showTutorial) {
      this.tutorialActive = true;
      this.tutorialStep = 0;
      this.hud.showTutorialStep(0);
      this.focusTutorialCamera(0);
    } else {
      this.tutorialActive = false;
      this.hud.hideTutorial();
      this.cameras.main.startFollow(this.shipSprite, true, 0.08, 0.08);
    }

    this.syncHudImmediate();
  }

  public advanceTutorial(): void {
    this.audio.playUiClick();
    this.tutorialStep += 1;
    if (this.tutorialStep >= TUTORIAL_STEPS.length) {
      this.finishTutorial();
    } else {
      this.hud.showTutorialStep(this.tutorialStep);
      this.focusTutorialCamera(this.tutorialStep);
    }
  }

  public finishTutorial(): void {
    this.audio.playSailUnfurl();
    this.tutorialActive = false;
    this.hud.hideTutorial();
    this.cameras.main.startFollow(this.shipSprite, true, 0.08, 0.08);
    this.hud.showToast('Fair winds! Chart a course northeast toward Kedah Guild.');
  }

  private focusTutorialCamera(stepIdx: number): void {
    const step = TUTORIAL_STEPS[stepIdx];
    this.cameras.main.stopFollow();
    if (step?.focusPos) {
      this.cameras.main.pan(step.focusPos.x, step.focusPos.y, 550, 'Sine.easeInOut');
    } else {
      this.cameras.main.pan(this.fleet.x, this.fleet.y, 450, 'Sine.easeInOut');
    }
  }

  public toggleRation(): void {
    this.audio.playUiClick();
    this.fleet.rationing = !this.fleet.rationing;
    this.hud.showToast(
      this.fleet.rationing
        ? 'Water Rationing ON — water use halved, rowing slower.'
        : 'Water Rationing OFF — full crew rations restored.'
    );
    this.syncHudImmediate();
  }

  public toggleSpeed(): void {
    this.audio.playUiClick();
    this.simSpeed = this.simSpeed === 1 ? 2 : 1;
    this.syncHudImmediate();
  }

  public togglePause(): void {
    this.audio.playUiClick();
    this.paused = !this.paused;
    this.syncHudImmediate();
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.syncHudImmediate();
  }

  public openGlossary(): void {
    this.audio.playUiClick();
    this.modalPaused = true;
    this.hud.showGlossary();
  }

  public closeModal(): void {
    this.audio.playUiClick();
    this.modalPaused = false;
  }

  public triggerCalmForTest(): void {
    this.weather.forceSuddenCalm(10.5);
    this.triggerEduPopupOnce('calm');
    this.syncHudImmediate();
  }

  // ---------- MAIN LOOP ----------

  public update(_time: number, delta: number): void {
    const rawDt = Math.min(delta / 1000, 0.05);
    this.stepSimulation(rawDt);
  }

  public stepSimulation(rawDt: number): void {
    this.animTime += rawDt;

    // Even on title screen, animate ocean wind streamlines and depth rings so the chart is alive!
    if (this.screenState !== 'playing') {
      this.weather.update(rawDt * 0.5, false);
      this.updateWindParticles(rawDt);
      this.renderDynamicLayers();
      return;
    }

    const simActive = !this.paused && !this.modalPaused && !this.tutorialActive;
    const dt = simActive ? rawDt * this.simSpeed : 0;

    if (dt > 0) {
      // 1. Update seasonal weather, calms, and tides
      const weatherEvents = this.weather.update(dt, true);
      if (weatherEvents.calmStarted) {
        this.audio.playAlertChime();
        this.hud.showToast('Sudden Calm! Wind has dropped — consider Water Rationing.');
        this.triggerEduPopupOnce('calm');
      } else if (weatherEvents.calmEnded) {
        this.audio.playWindGust();
        this.hud.showToast('The monsoon breeze has returned! Sails filling.');
      }
      if (weatherEvents.monsoonReversed) {
        this.audio.playWindGust();
        this.hud.showToast(`Seasonal Shift: ${this.weather.state.phaseLabel} (${this.weather.state.windDirectionText})`);
        this.triggerEduPopupOnce('monsoon_reversal');
      }

      // 2. Update fleet navigation & physics
      this.updateFleet(dt);

      // 3. Check river mouths, shallow draft hazards, and target port docking
      this.checkWorldInteractions(dt);
    }

    // Visual animations (wind streamlines & wake)
    this.updateWindParticles(simActive ? rawDt * this.simSpeed : rawDt * 0.25);
    this.updateWake(simActive ? dt : 0);
    this.renderDynamicLayers();

    // Sync ship sprite transform + subtle bobbing
    const bob = Math.sin(this.animTime * 3.1) * 1.4;
    this.shipSprite.setPosition(this.fleet.x, this.fleet.y + bob);
    this.shipSprite.setRotation(this.fleet.heading + Math.PI / 2);

    // Subtle visual tint on tailwind / shallow hit
    if (this.fleet.inShallow) {
      this.shipSprite.setTint(0xffaa88);
    } else if (this.fleet.refilling) {
      this.shipSprite.setTint(0xa8f5ff);
    } else {
      this.shipSprite.clearTint();
    }

    this.hudSyncAcc += rawDt;
    if (this.hudSyncAcc >= 0.12) {
      this.hudSyncAcc = 0;
      this.syncHudImmediate();
    }
  }

  private updateFleet(dt: number): void {
    // Check keyboard helm override
    let keyX = 0;
    let keyY = 0;
    if (this.keys) {
      if (this.keys.A.isDown || this.keys.LEFT.isDown) keyX -= 1;
      if (this.keys.D.isDown || this.keys.RIGHT.isDown) keyX += 1;
      if (this.keys.W.isDown || this.keys.UP.isDown) keyY -= 1;
      if (this.keys.S.isDown || this.keys.DOWN.isDown) keyY += 1;
    }

    let wantsMove = false;
    let targetAngle = this.fleet.heading;

    if (keyX !== 0 || keyY !== 0) {
      // Direct helm cancels waypoint route
      this.waypoints = [];
      targetAngle = Math.atan2(keyY, keyX);
      wantsMove = true;
    } else if (this.waypoints.length > 0) {
      const wp = this.waypoints[0];
      const dist = Phaser.Math.Distance.Between(this.fleet.x, this.fleet.y, wp.x, wp.y);
      if (dist < 22) {
        this.waypoints.shift();
      }
      if (this.waypoints.length > 0) {
        const nextWp = this.waypoints[0];
        targetAngle = Math.atan2(nextWp.y - this.fleet.y, nextWp.x - this.fleet.x);
        wantsMove = true;
      }
    }

    if (wantsMove) {
      // Smoothly turn rudder toward desired heading
      const diff = Phaser.Math.Angle.Wrap(targetAngle - this.fleet.heading);
      const turnRate = 3.2 * dt;
      this.fleet.heading += Phaser.Math.Clamp(diff, -turnRate, turnRate);
    }

    // Wind alignment dot product
    const hx = Math.cos(this.fleet.heading);
    const hy = Math.sin(this.fleet.heading);
    const w = this.weather.state;
    const dot = hx * w.windDirX + hy * w.windDirY;

    let windMultiplier = 1.0;
    let waterDrainMult = 1.0;

    if (w.isCalm) {
      this.fleet.windAlignment = 'calm';
      windMultiplier = this.fleet.rationing ? 0.24 : 0.36; // Slow oar rowing during calm
      waterDrainMult = 1.15;
    } else if (dot > 0.35) {
      this.fleet.windAlignment = 'tailwind';
      windMultiplier = 1.52;
      waterDrainMult = 0.85;
    } else if (dot < -0.35) {
      this.fleet.windAlignment = 'headwind';
      windMultiplier = 0.48;
      waterDrainMult = 1.55;
    } else {
      this.fleet.windAlignment = 'crosswind';
      windMultiplier = 1.02;
      waterDrainMult = 1.0;
    }

    if (this.fleet.rationing) {
      waterDrainMult *= 0.5;
      if (!w.isCalm) {
        windMultiplier *= 0.85;
      }
    }

    if (this.fleet.inShallow) {
      windMultiplier *= 0.55;
    }

    const baseSpeed = 88; // world units per second
    const targetSpeed = wantsMove ? baseSpeed * windMultiplier : 0;
    this.fleet.speed = Phaser.Math.Linear(this.fleet.speed, targetSpeed, Math.min(1, dt * 4.5));

    const nextX = Phaser.Math.Clamp(this.fleet.x + hx * this.fleet.speed * dt, 30, WORLD_W - 30);
    const nextY = Phaser.Math.Clamp(this.fleet.y + hy * this.fleet.speed * dt, 30, WORLD_H - 30);

    // Keep ship off solid land polygons
    if (!this.isPointOnLand(nextX, nextY)) {
      this.fleet.x = nextX;
      this.fleet.y = nextY;
    } else {
      // Try sliding along X or Y separately
      if (!this.isPointOnLand(nextX, this.fleet.y)) {
        this.fleet.x = nextX;
      } else if (!this.isPointOnLand(this.fleet.x, nextY)) {
        this.fleet.y = nextY;
      } else {
        this.fleet.speed *= 0.2;
      }
    }

    // Drain fresh water over time (faster when moving or fighting headwinds)
    const baseWaterDrain = wantsMove ? 2.15 : 0.75;
    if (!this.fleet.refilling) {
      this.fleet.water = Math.max(0, this.fleet.water - baseWaterDrain * waterDrainMult * dt);
    }

    if (this.fleet.water <= 0) {
      this.triggerGameOver('water');
    }
  }

  private checkWorldInteractions(dt: number): void {
    // 1. Fresh-Water River Mouths
    let nearRiver = false;
    for (const river of RIVERS) {
      const dist = Phaser.Math.Distance.Between(this.fleet.x, this.fleet.y, river.x, river.y);
      if (dist <= river.refillRadius) {
        nearRiver = true;
        if (this.fleet.water < 100) {
          this.fleet.water = Math.min(100, this.fleet.water + 34 * dt);
          this.refillSfxCooldown -= dt;
          if (this.refillSfxCooldown <= 0) {
            this.refillSfxCooldown = 1.1;
            this.audio.playWaterRefill();
            this.hud.showToast(`Refilling fresh water at ${river.name}!`, 2000);
          }
        }
        break;
      }
    }
    this.fleet.refilling = nearRiver;

    // 2. Shallow Draft Hazards (Bronze Depth Rings — wider & dangerous at Low Tide!)
    const tideFactor = 1 - this.weather.state.tideLevel; // 1.0 at lowest tide, 0.0 at high tide
    let hitShallow = false;
    for (const shoal of SHOALS) {
      const activeRadius = shoal.baseRadius * (0.78 + tideFactor * 0.34);
      const dist = Phaser.Math.Distance.Between(this.fleet.x, this.fleet.y, shoal.x, shoal.y);
      if (dist <= activeRadius) {
        // At High Tide, outer edge is safe; inner core or Low Tide scrapes the hull
        if (this.weather.state.isLowTide || dist <= shoal.baseRadius * 0.62) {
          hitShallow = true;
          break;
        }
      }
    }
    this.fleet.inShallow = hitShallow;

    if (this.shallowDamageCooldown > 0) {
      this.shallowDamageCooldown -= dt;
    }

    if (hitShallow && this.shallowDamageCooldown <= 0) {
      this.shallowDamageCooldown = 1.15;
      const dmg = this.weather.state.isLowTide ? 14 : 7;
      this.fleet.hull = Math.max(0, this.fleet.hull - dmg);
      this.audio.playHullScrape();
      this.cameras.main.shake(160, 0.005);
      this.hud.showToast('Shallow reef scraped your hull! Avoid pale bronze rings at Low Tide.', 2800);
      this.triggerEduPopupOnce('low_tide');

      if (this.fleet.hull <= 0) {
        this.triggerGameOver('hull');
        return;
      }
    }

    // 3. Target Port Docking
    const targetPort = PORTS.find((p) => p.id === this.activeContract.toPortId);
    if (targetPort) {
      const dist = Phaser.Math.Distance.Between(this.fleet.x, this.fleet.y, targetPort.x, targetPort.y);
      if (dist <= targetPort.dockRadius) {
        this.completeCurrentVoyage(targetPort.name);
      }
    }
  }

  private completeCurrentVoyage(portName: string): void {
    this.audio.playPortFanfare();
    this.voyagesCompleted += 1;
    this.gold += this.activeContract.rewardGold;
    this.reputation += 100;

    // Resupply water & repair hull in harbor
    this.fleet.water = 100;
    this.fleet.hull = Math.min(100, this.fleet.hull + 45);
    this.waypoints = [];

    const justFinishedId = this.activeContract.id;

    // Advance to next contract (or loop new seasonal trade contracts after Voyage 3)
    if (this.voyageIndex < VOYAGE_CONTRACTS.length - 1) {
      this.voyageIndex += 1;
      this.activeContract = VOYAGE_CONTRACTS[this.voyageIndex];
    } else {
      // Alternate Coromandel <-> Srivijaya endless trade contracts
      const atEast = this.activeContract.toPortId === 'kedah' || this.activeContract.toPortId === 'palembang' || this.activeContract.toPortId === 'temasek';
      const nextFrom = this.activeContract.toPortId;
      const nextTo = atEast ? 'kaveripattinam' : 'temasek';
      this.activeContract = {
        id: this.voyagesCompleted + 1,
        fromPortId: nextFrom,
        toPortId: nextTo,
        title: atEast
          ? `Voyage ${this.voyagesCompleted + 1}: Return to Kaveripattinam`
          : `Voyage ${this.voyagesCompleted + 1}: Malacca Strait Guild Run`,
        cargo: atEast ? 'Sandalwood, Cloves & Silk' : 'Chola Textiles & Pearls',
        idealPhase: atEast ? 'ne_monsoon' : 'sw_monsoon',
        rewardGold: 400,
        hint: atEast
          ? 'Ride the Northeast Monsoon southwest across the Bay of Bengal!'
          : 'Ride the Southwest Monsoon northeast toward the Malacca Strait!',
      };
    }

    // Pop up educational milestone or Grand Expedition victory
    if (justFinishedId === 1 && !this.seenPopups.has('trade_guild')) {
      this.triggerEduPopupOnce('trade_guild');
    } else if (justFinishedId === 3 && this.voyagesCompleted === 3) {
      this.modalPaused = true;
      this.hud.showVictory(this.gold, this.voyagesCompleted);
    } else {
      this.hud.showToast(
        `Arrived at ${portName}! +${this.activeContract.rewardGold} Gold. Water & hull resupplied!`,
        3800
      );
    }

    this.syncHudImmediate();
  }

  private triggerGameOver(reason: 'water' | 'hull'): void {
    this.screenState = 'gameover';
    this.paused = true;
    this.audio.playAlertChime();
    this.hud.showGameOver(reason, this.gold, this.voyagesCompleted);
    this.syncHudImmediate();
  }

  private triggerEduPopupOnce(key: string): void {
    if (this.seenPopups.has(key)) return;
    const spec = EDU_POPUPS[key];
    if (!spec) return;
    this.seenPopups.add(key);
    this.modalPaused = true;
    this.hud.showEduPopup(spec);
  }

  // ---------- DYNAMIC RENDERING ----------

  private updateWindParticles(dt: number): void {
    const w = this.weather.state;
    const speed = w.isCalm ? 12 : 120 * w.windSpeed;
    for (const p of this.windParticles) {
      p.age += dt;
      p.x += w.windDirX * speed * p.speedScale * dt;
      p.y += w.windDirY * speed * p.speedScale * dt;

      if (p.age >= p.maxAge || p.x < -60 || p.x > WORLD_W + 60 || p.y < -60 || p.y > WORLD_H + 60) {
        p.x = Math.random() * WORLD_W;
        p.y = Math.random() * WORLD_H;
        p.age = 0;
        p.maxAge = 2.0 + Math.random() * 1.8;
      }
    }
  }

  private updateWake(dt: number): void {
    if (dt > 0 && this.fleet.speed > 18) {
      this.wakeSpawnAcc += dt;
      if (this.wakeSpawnAcc >= 0.08) {
        this.wakeSpawnAcc = 0;
        const backX = this.fleet.x - Math.cos(this.fleet.heading) * 26;
        const backY = this.fleet.y - Math.sin(this.fleet.heading) * 26;
        this.wakeDots.push({
          x: backX + (Math.random() - 0.5) * 6,
          y: backY + (Math.random() - 0.5) * 6,
          alpha: 0.65,
          radius: 4.5,
        });
      }
    }
    for (let i = this.wakeDots.length - 1; i >= 0; i--) {
      const dot = this.wakeDots[i];
      dot.alpha -= dt * 0.42;
      dot.radius += dt * 4.5;
      if (dot.alpha <= 0) {
        this.wakeDots.splice(i, 1);
      }
    }
  }

  private renderDynamicLayers(): void {
    const w = this.weather.state;

    // 1. Bronze Depth Rings (shift to a lighter pale-gold shade at Low Tide!)
    this.depthRingsGfx.clear();
    const tideFactor = 1 - w.tideLevel; // 1 = Low Tide, 0 = High Tide
    // Interpolate ring color from deep burnished bronze (High Tide) to bright pale gold (Low Tide)
    const ringColor = Phaser.Display.Color.Interpolate.ColorWithColor(
      Phaser.Display.Color.ValueToColor(0x8a5d29),
      Phaser.Display.Color.ValueToColor(0xf6d88e),
      100,
      Math.round(tideFactor * 100)
    );
    const ringHex = Phaser.Display.Color.GetColor(ringColor.r, ringColor.g, ringColor.b);
    const ringAlpha = 0.46 + tideFactor * 0.44;

    for (const shoal of SHOALS) {
      const outerR = shoal.baseRadius * (0.78 + tideFactor * 0.34);
      const midR = outerR * 0.68;
      const innerR = outerR * 0.38;

      // Subtle shallow sand glow fill during Low Tide
      this.depthRingsGfx.fillStyle(ringHex, 0.1 + tideFactor * 0.18);
      this.depthRingsGfx.fillCircle(shoal.x, shoal.y, outerR);

      // Concentric bronze depth rings
      this.depthRingsGfx.lineStyle(2.8, ringHex, ringAlpha);
      this.depthRingsGfx.strokeCircle(shoal.x, shoal.y, outerR);
      this.depthRingsGfx.lineStyle(2.0, ringHex, ringAlpha * 0.88);
      this.depthRingsGfx.strokeCircle(shoal.x, shoal.y, midR);
      this.depthRingsGfx.lineStyle(1.5, ringHex, ringAlpha * 0.72);
      this.depthRingsGfx.strokeCircle(shoal.x, shoal.y, innerR);
    }

    // Also draw subtle coastal bronze depth contour halo around river mouths
    for (const river of RIVERS) {
      this.depthRingsGfx.lineStyle(1.8, 0x6ce0eb, 0.35 + 0.15 * Math.sin(this.animTime * 2.5));
      this.depthRingsGfx.strokeCircle(river.x, river.y, river.refillRadius * 0.78);
    }

    // 2. Animated Seasonal Wind Streamlines & Arrowheads
    this.windGfx.clear();
    const windAlphaBase = w.isCalm ? 0.16 : 0.64;
    const windColor = w.phase === 'sw_monsoon' ? 0xf5d68e : w.phase === 'ne_monsoon' ? 0xa3eef5 : 0xe5cfa7;

    for (const p of this.windParticles) {
      const lifeRatio = Math.sin((p.age / p.maxAge) * Math.PI);
      const alpha = windAlphaBase * lifeRatio;
      if (alpha <= 0.03) continue;

      const tailX = p.x - w.windDirX * p.length;
      const tailY = p.y - w.windDirY * p.length;

      this.windGfx.lineStyle(2.4, windColor, alpha);
      this.windGfx.beginPath();
      this.windGfx.moveTo(tailX, tailY);
      this.windGfx.lineTo(p.x, p.y);
      this.windGfx.strokePath();

      // Tiny arrowhead at tip
      if (!w.isCalm) {
        const ang = Math.atan2(w.windDirY, w.windDirX);
        const headLen = 7.5;
        this.windGfx.beginPath();
        this.windGfx.moveTo(p.x, p.y);
        this.windGfx.lineTo(p.x - Math.cos(ang - 0.5) * headLen, p.y - Math.sin(ang - 0.5) * headLen);
        this.windGfx.moveTo(p.x, p.y);
        this.windGfx.lineTo(p.x - Math.cos(ang + 0.5) * headLen, p.y - Math.sin(ang + 0.5) * headLen);
        this.windGfx.strokePath();
      }
    }

    // 3. Destination Port Pulsing Beacon
    this.beaconGfx.clear();
    const targetPort = PORTS.find((p) => p.id === this.activeContract.toPortId);
    if (targetPort) {
      const pulse = (this.animTime * 0.85) % 1;
      const r = 34 + pulse * 38;
      this.beaconGfx.lineStyle(3, 0xf7d683, (1 - pulse) * 0.85);
      this.beaconGfx.strokeCircle(targetPort.x, targetPort.y, r);
      this.beaconGfx.lineStyle(2, 0xf7d683, 0.7);
      this.beaconGfx.strokeCircle(targetPort.x, targetPort.y, 44);
    }

    // 4. Plotted Waypoint Route Line
    this.routeGfx.clear();
    if (this.waypoints.length > 0) {
      this.routeGfx.lineStyle(2.5, 0xf4d284, 0.8);
      this.routeGfx.beginPath();
      this.routeGfx.moveTo(this.fleet.x, this.fleet.y);
      for (const wp of this.waypoints) {
        this.routeGfx.lineTo(wp.x, wp.y);
      }
      this.routeGfx.strokePath();

      for (const wp of this.waypoints) {
        this.routeGfx.fillStyle(0xf4d284, 0.9);
        this.routeGfx.fillCircle(wp.x, wp.y, 5.5);
        this.routeGfx.lineStyle(1.5, 0x1e1307, 0.85);
        this.routeGfx.strokeCircle(wp.x, wp.y, 5.5);
      }
    }

    // 5. Ship Wake Foam
    this.wakeGfx.clear();
    const wakeColor = this.fleet.windAlignment === 'tailwind' ? 0xf6e2ad : 0xd2f4f7;
    for (const dot of this.wakeDots) {
      this.wakeGfx.lineStyle(1.6, wakeColor, dot.alpha);
      this.wakeGfx.strokeCircle(dot.x, dot.y, dot.radius);
    }
  }

  private isPointOnLand(x: number, y: number): boolean {
    for (const land of LANDMASSES) {
      if (this.pointInPolygon(x, y, land.points)) {
        return true;
      }
    }
    return false;
  }

  private pointInPolygon(x: number, y: number, poly: Vec2[]): boolean {
    let inside = false;
    for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
      const xi = poly[i].x;
      const yi = poly[i].y;
      const xj = poly[j].x;
      const yj = poly[j].y;
      const intersect =
        yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi + 0.00001) + xi;
      if (intersect) inside = !inside;
    }
    return inside;
  }

  private syncHudImmediate(): void {
    if (!this.hud || !this.weather) return;
    this.hud.updateHud(
      this.weather.state,
      this.fleet,
      this.activeContract,
      this.gold,
      this.voyagesCompleted,
      this.paused,
      this.simSpeed
    );
  }

  public getStateSnapshot(): GameStateSnapshot {
    return {
      screen: this.screenState,
      score: this.gold,
      lives: this.fleet.hull > 0 && this.fleet.water > 0 ? 1 : 0,
      voyageIndex: this.voyageIndex,
      voyagesCompleted: this.voyagesCompleted,
      reputation: this.reputation,
      paused: this.paused || this.modalPaused,
      simSpeed: this.simSpeed,
      tutorialActive: this.tutorialActive,
      tutorialStep: this.tutorialStep,
      player: {
        x: Math.round(this.fleet.x),
        y: Math.round(this.fleet.y),
        water: Math.round(this.fleet.water),
        hull: Math.round(this.fleet.hull),
        rationing: this.fleet.rationing,
        windAlignment: this.fleet.windAlignment,
      },
      weather: {
        month: this.weather ? this.weather.state.monthName : 'May',
        phase: this.weather ? this.weather.state.phase : 'sw_monsoon',
        isCalm: this.weather ? this.weather.state.isCalm : false,
        isLowTide: this.weather ? this.weather.state.isLowTide : false,
      },
      targetPortId: this.activeContract.toPortId,
    };
  }
}

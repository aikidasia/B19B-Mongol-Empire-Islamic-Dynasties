import EventEmitter from 'eventemitter3';
import {
  CONCEPTS,
  STORM_PHASES,
  TOTAL_STORM_DURATION,
  TUTORIAL_STEPS,
  WORLD_HEIGHT,
  WORLD_WIDTH
} from '../data/concepts';
import {
  ConceptId,
  OrderScope,
  ScreenState,
  ShipEntity,
  ShipOrder,
  SimSnapshot
} from '../types';
import {
  DEEP_CHANNEL_SPOTS,
  getCurrentVector,
  getTyphoonEyePosition,
  getWaterDepth,
  getWindVector,
  ISLAND_CENTER,
  isOnKyushuLand,
  isOnTakashimaLand,
  LEEWARD_COVE_SPOTS
} from './mapModel';

export interface SimEvents {
  stateChanged: (snap: SimSnapshot) => void;
  conceptTriggered: (conceptId: ConceptId) => void;
  alert: (message: string, severity: 'info' | 'warn' | 'danger') => void;
  sfx: (key: string) => void;
  phaseChanged: (phaseIndex: number, phaseName: string) => void;
  gameOver: (snap: SimSnapshot) => void;
}

export class FleetSimulation extends EventEmitter<SimEvents> {
  public screen: ScreenState = 'title';
  public time = 0;
  public duration = TOTAL_STORM_DURATION;
  public speedMultiplier = 1;
  public paused = true;

  public ships: ShipEntity[] = [];
  public selectedShipId = 'river-1';
  public orderScope: OrderScope = 'selected';

  // Instrument states
  public barometerDriftHpa = 0;
  public barometerNeedsCalibration = false;
  private nextBarometerDriftTime = 16;

  public currentsUnlocked = false;
  public currentsOverlayOn = false;

  public compassUnlocked = false;
  public compassErrorDeg = 0;
  public compassNeedsAlignment = false;
  private nextCompassDriftTime = 84;

  // Educational progression
  public tutorialActive = false;
  public tutorialStep = 0;
  public activeConcept: ConceptId | null = null;
  private seenConcepts = new Set<ConceptId>();
  private resumeAfterModal = false;

  // Metrics
  public shoalGroundings = 0;
  public capsizes = 0;
  public forecastAccuracy = 100;
  private accuracyPenaltyAccum = 0;
  private calibrationBonus = 0;
  private currentPhaseIndex = 0;
  private lastWindGustSfxTime = -10;

  constructor() {
    super();
    this.resetFleet();
  }

  public resetFleet(): void {
    this.time = 0;
    this.speedMultiplier = 1;
    this.currentPhaseIndex = 0;
    this.barometerDriftHpa = 0;
    this.barometerNeedsCalibration = false;
    this.nextBarometerDriftTime = 16;
    this.currentsUnlocked = false;
    this.currentsOverlayOn = false;
    this.compassUnlocked = false;
    this.compassErrorDeg = 0;
    this.compassNeedsAlignment = false;
    this.nextCompassDriftTime = 84;
    this.shoalGroundings = 0;
    this.capsizes = 0;
    this.forecastAccuracy = 100;
    this.accuracyPenaltyAccum = 0;
    this.calibrationBonus = 0;
    this.activeConcept = null;
    this.seenConcepts.clear();
    this.orderScope = 'selected';
    this.lastWindGustSfxTime = -10;

    // 6 Flat-Bottomed River Craft + 4 Deep-Draft Seagoing Ships
    const initialSpecs: Array<{
      id: string;
      name: string;
      hullType: 'river_craft' | 'seagoing';
      x: number;
      y: number;
    }> = [
      { id: 'river-1', name: 'River Barge #1', hullType: 'river_craft', x: 350, y: 495 },
      { id: 'river-2', name: 'River Barge #2', hullType: 'river_craft', x: 420, y: 555 },
      { id: 'river-3', name: 'River Barge #3', hullType: 'river_craft', x: 545, y: 515 },
      { id: 'river-4', name: 'River Barge #4', hullType: 'river_craft', x: 640, y: 475 },
      { id: 'river-5', name: 'River Barge #5', hullType: 'river_craft', x: 310, y: 380 },
      { id: 'river-6', name: 'River Barge #6', hullType: 'river_craft', x: 590, y: 425 },
      { id: 'sea-1', name: 'Seagoing Junk #1', hullType: 'seagoing', x: 665, y: 325 },
      { id: 'sea-2', name: 'Seagoing Junk #2', hullType: 'seagoing', x: 750, y: 385 },
      { id: 'sea-3', name: 'Seagoing Junk #3', hullType: 'seagoing', x: 705, y: 265 },
      { id: 'sea-4', name: 'Seagoing Junk #4', hullType: 'seagoing', x: 830, y: 345 }
    ];

    this.ships = initialSpecs.map((spec) => {
      const isRiver = spec.hullType === 'river_craft';
      return {
        id: spec.id,
        name: spec.name,
        hullType: spec.hullType,
        x: spec.x,
        y: spec.y,
        vx: 0,
        vy: 0,
        heading: -0.65,
        targetX: spec.x,
        targetY: spec.y,
        order: 'anchor',
        status: 'afloat',
        draftMeters: isRiver ? 1.8 : 5.2,
        windage: isRiver ? 1.85 : 0.92,
        keelStability: isRiver ? 0.44 : 0.92,
        stability: 100,
        waterDepth: getWaterDepth(spec.x, spec.y),
        shelterFactor: 0,
        driftVx: 0,
        driftVy: 0,
        warningText: ''
      };
    });

    this.selectedShipId = 'river-1';
  }

  public startRun(skipTutorial = false): void {
    this.resetFleet();
    this.screen = 'playing';

    if (skipTutorial) {
      this.tutorialActive = false;
      this.tutorialStep = TUTORIAL_STEPS.length;
      this.paused = false;
    } else {
      this.tutorialActive = true;
      this.tutorialStep = 0;
      this.paused = true;
    }

    this.emit('stateChanged', this.getSnapshot());
  }

  public advanceTutorial(): void {
    if (!this.tutorialActive) return;
    this.emit('sfx', 'ui_click');
    this.tutorialStep += 1;
    if (this.tutorialStep >= TUTORIAL_STEPS.length) {
      this.tutorialActive = false;
      this.paused = false;
      this.triggerConcept('isobars');
    }
    this.emit('stateChanged', this.getSnapshot());
  }

  public skipTutorial(): void {
    this.emit('sfx', 'ui_click');
    this.tutorialActive = false;
    this.tutorialStep = TUTORIAL_STEPS.length;
    this.paused = false;
    this.emit('stateChanged', this.getSnapshot());
  }

  public triggerConcept(conceptId: ConceptId): void {
    if (this.seenConcepts.has(conceptId) || this.screen !== 'playing') return;
    if (!CONCEPTS[conceptId]) return;
    this.seenConcepts.add(conceptId);
    this.activeConcept = conceptId;
    this.resumeAfterModal = !this.paused;
    this.paused = true;
    this.emit('sfx', 'popup_chime');
    this.emit('conceptTriggered', conceptId);
    this.emit('stateChanged', this.getSnapshot());
  }

  public dismissConcept(): void {
    if (!this.activeConcept) return;
    this.emit('sfx', 'ui_click');
    this.activeConcept = null;
    if (this.resumeAfterModal && !this.tutorialActive) {
      this.paused = false;
    }
    this.emit('stateChanged', this.getSnapshot());
  }

  public setSpeed(multiplier: number): void {
    this.emit('sfx', 'ui_click');
    if (multiplier <= 0) {
      this.paused = true;
    } else {
      this.speedMultiplier = multiplier;
      if (!this.tutorialActive && !this.activeConcept) {
        this.paused = false;
      }
    }
    this.emit('stateChanged', this.getSnapshot());
  }

  public setOrderScope(scope: OrderScope): void {
    this.orderScope = scope;
    this.emit('sfx', 'ui_click');
    this.emit('stateChanged', this.getSnapshot());
  }

  public selectShip(shipId: string): void {
    const found = this.ships.find((s) => s.id === shipId);
    if (!found) return;
    this.selectedShipId = found.id;
    this.emit('sfx', 'ui_click');
    this.emit('stateChanged', this.getSnapshot());
  }

  public issueOrder(order: ShipOrder, explicitScope?: OrderScope): void {
    const scope = explicitScope ?? this.orderScope;
    const selected = this.ships.find((s) => s.id === this.selectedShipId) ?? this.ships[0];
    if (!selected) return;

    const targets = this.ships.filter((s) => {
      if (s.status !== 'afloat') return false;
      if (scope === 'all') return true;
      if (scope === 'class') return s.hullType === selected.hullType;
      return s.id === selected.id;
    });

    if (targets.length === 0) return;

    targets.forEach((ship, idx) => {
      ship.order = order;
      const shipIdx = this.ships.indexOf(ship);
      if (order === 'shelter') {
        const spot = LEEWARD_COVE_SPOTS[(shipIdx + idx) % LEEWARD_COVE_SPOTS.length];
        ship.targetX = spot.x;
        ship.targetY = spot.y;
      } else if (order === 'channel') {
        const spot = DEEP_CHANNEL_SPOTS[(shipIdx + idx) % DEEP_CHANNEL_SPOTS.length];
        ship.targetX = spot.x;
        ship.targetY = spot.y;
      } else {
        ship.targetX = ship.x;
        ship.targetY = ship.y;
      }
    });

    this.emit('sfx', 'warning_bell');
    const orderLabel =
      order === 'shelter'
        ? 'Seek Leeward Shelter'
        : order === 'channel'
          ? 'Hold Deep Channel'
          : 'Drop Heavy Anchor';
    const scopeLabel =
      scope === 'all'
        ? 'entire fleet'
        : scope === 'class'
          ? selected.hullType === 'river_craft'
            ? 'all River Craft'
            : 'all Seagoing Ships'
          : selected.name;
    this.emit('alert', `Storm Warning issued to ${scopeLabel}: ${orderLabel}`, 'info');
    this.emit('stateChanged', this.getSnapshot());
  }

  public calibrateBarometer(): void {
    if (!this.barometerNeedsCalibration) {
      this.emit('sfx', 'ui_click');
      return;
    }
    this.barometerDriftHpa = 0;
    this.barometerNeedsCalibration = false;
    this.calibrationBonus += 3;
    this.nextBarometerDriftTime = this.time + 26 + (this.currentPhaseIndex === 2 ? -5 : 0);
    this.emit('sfx', 'calibrate');
    this.emit('alert', 'Barometer recalibrated! Isobar pressure forecast restored.', 'info');
    this.emit('stateChanged', this.getSnapshot());
  }

  public toggleCurrentsOverlay(): void {
    this.currentsOverlayOn = !this.currentsOverlayOn;
    this.emit('sfx', 'ui_click');
    this.emit('stateChanged', this.getSnapshot());
  }

  public alignCompass(): void {
    if (!this.compassNeedsAlignment) {
      this.emit('sfx', 'ui_click');
      return;
    }
    this.compassErrorDeg = 0;
    this.compassNeedsAlignment = false;
    this.calibrationBonus += 4;
    this.nextCompassDriftTime = this.time + 18;
    this.emit('sfx', 'calibrate');
    this.emit('alert', 'Magnetic compass aligned to True North! Drift vectors restored.', 'info');
    this.emit('stateChanged', this.getSnapshot());
  }

  public getCurrentPhase() {
    for (let i = STORM_PHASES.length - 1; i >= 0; i--) {
      if (this.time >= STORM_PHASES[i].startTime) {
        return STORM_PHASES[i];
      }
    }
    return STORM_PHASES[0];
  }

  public step(dtSeconds: number, forceStep = false): void {
    if (this.screen !== 'playing') return;
    if (this.paused && !forceStep) return;

    const dt = Math.min(0.1, Math.max(0, dtSeconds)) * (forceStep ? 1 : this.speedMultiplier);
    if (dt <= 0) return;

    this.time = Math.min(this.duration, this.time + dt);
    const phase = this.getCurrentPhase();

    // Check phase transitions
    if (phase.index !== this.currentPhaseIndex) {
      this.currentPhaseIndex = phase.index;
      this.emit('phaseChanged', phase.index, phase.name);
      this.emit('sfx', 'wind_gust');
      if (phase.index === 1) {
        this.currentsUnlocked = true;
        this.currentsOverlayOn = true;
        this.triggerConcept('ocean_currents');
      } else if (phase.index === 2) {
        this.compassUnlocked = true;
        this.compassNeedsAlignment = true;
        this.compassErrorDeg = 26;
        this.triggerConcept('magnetic_compass');
      }
    }

    // Trigger Phase 1 concepts organically
    if (this.time >= 6 && !this.seenConcepts.has('wind_shelter')) {
      this.triggerConcept('wind_shelter');
    } else if (this.time >= 14 && !this.seenConcepts.has('draft_shoals')) {
      this.triggerConcept('draft_shoals');
    }

    // Barometer calibration drift
    if (!this.barometerNeedsCalibration && this.time >= this.nextBarometerDriftTime) {
      this.barometerNeedsCalibration = true;
      this.barometerDriftHpa = 11 + this.currentPhaseIndex * 4;
      this.emit('alert', 'Rapid pressure drop! Click "Calibrate Barometer" to fix gauge drift.', 'warn');
    }

    // Compass magnetic drift in Phase 3
    if (
      this.compassUnlocked &&
      !this.compassNeedsAlignment &&
      this.time >= this.nextCompassDriftTime
    ) {
      this.compassNeedsAlignment = true;
      this.compassErrorDeg = (Math.sin(this.time) >= 0 ? 1 : -1) * 28;
      this.emit('alert', 'Storm squall scrambled magnetic bearings! Click "Align Compass".', 'warn');
    }

    // Accuracy degradation if instruments stay uncalibrated
    if (this.barometerNeedsCalibration) {
      this.accuracyPenaltyAccum += dt * 0.55;
    }
    if (this.compassNeedsAlignment) {
      this.accuracyPenaltyAccum += dt * 0.75;
    }
    this.forecastAccuracy = Math.max(
      35,
      Math.min(100, Math.round(100 - this.accuracyPenaltyAccum + this.calibrationBonus))
    );

    // Ambient wind gust sound occasionally during strong phases
    if (phase.index >= 1 && this.time - this.lastWindGustSfxTime > 17) {
      this.lastWindGustSfxTime = this.time;
      this.emit('sfx', 'wind_gust');
    }

    // Update ships
    const progress01 = this.time / this.duration;
    const eye = getTyphoonEyePosition(progress01);
    const windKnotsNow = this.getInterpolatedWindKnots();
    const currentStrengthNow = this.getInterpolatedCurrentStrength();

    for (const ship of this.ships) {
      if (ship.status !== 'afloat') {
        ship.vx = 0;
        ship.vy = 0;
        ship.driftVx = 0;
        ship.driftVy = 0;
        continue;
      }

      const wind = getWindVector(ship.x, ship.y, eye.x, eye.y, windKnotsNow);
      const current = getCurrentVector(ship.x, ship.y, this.time, currentStrengthNow);
      ship.shelterFactor = wind.shelter;

      // Anchor resistance
      const anchorFactor = ship.order === 'anchor' ? 0.34 : 0.75;

      // Wind push scaled by hull windage (flat-bottomed river craft drift much harder!)
      const windPushX = wind.vx * 0.36 * ship.windage * anchorFactor;
      const windPushY = wind.vy * 0.36 * ship.windage * anchorFactor;

      // Ocean current push
      const currPushX = current.vx * 0.72 * (ship.order === 'anchor' ? 0.45 : 0.9);
      const currPushY = current.vy * 0.72 * (ship.order === 'anchor' ? 0.45 : 0.9);

      // Steering propulsion toward target zone when ordered to shelter or deep channel
      let steerX = 0;
      let steerY = 0;
      if (ship.order === 'shelter' || ship.order === 'channel') {
        const dx = ship.targetX - ship.x;
        const dy = ship.targetY - ship.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 14) {
          const baseSpeed = ship.hullType === 'seagoing' ? 42 : 34;
          // Compass error slightly deflects navigation in Phase 3
          const errRad = (this.compassErrorDeg * Math.PI) / 180;
          const rawAngle = Math.atan2(dy, dx) + errRad * 0.45;
          steerX = Math.cos(rawAngle) * baseSpeed;
          steerY = Math.sin(rawAngle) * baseSpeed;
        }
      }

      // Gentle island land avoidance repulsion so steering ships curve cleanly around cliffs
      const relIx = ship.x - ISLAND_CENTER.x;
      const relIy = ship.y - ISLAND_CENTER.y;
      const distI = Math.hypot(relIx, relIy);
      if (distI < 125 && distI > 1 && ship.order !== 'anchor') {
        const coveDist = Math.hypot(ship.x - (ISLAND_CENTER.x + 72), ship.y - (ISLAND_CENTER.y - 60));
        if (coveDist > 68) {
          const push = ((125 - distI) / 125) * 34;
          steerX += (relIx / distI) * push;
          steerY += (relIy / distI) * push;
        }
      }

      ship.driftVx = windPushX + currPushX;
      ship.driftVy = windPushY + currPushY;

      const totalVx = ship.driftVx + steerX;
      const totalVy = ship.driftVy + steerY;

      ship.vx = ship.vx * 0.8 + totalVx * 0.2;
      ship.vy = ship.vy * 0.8 + totalVy * 0.2;

      const nextX = Math.max(48, Math.min(WORLD_WIDTH - 48, ship.x + ship.vx * dt));
      const nextY = Math.max(64, Math.min(WORLD_HEIGHT - 54, ship.y + ship.vy * dt));

      // Keep off solid island/mainland cliffs (treat cliff hit as shoal grounding if pushed hard)
      if (!isOnTakashimaLand(nextX, nextY) && !isOnKyushuLand(nextX, nextY)) {
        ship.x = nextX;
        ship.y = nextY;
      }

      const speed = Math.hypot(ship.vx, ship.vy);
      if (speed > 4) {
        const targetAngle = Math.atan2(ship.vy, ship.vx);
        let diff = targetAngle - ship.heading;
        while (diff > Math.PI) diff -= Math.PI * 2;
        while (diff < -Math.PI) diff += Math.PI * 2;
        ship.heading += diff * Math.min(1, dt * 3.5);
      }

      // Water depth & shoal grounding check
      ship.waterDepth = getWaterDepth(ship.x, ship.y);
      ship.warningText = '';

      if (ship.waterDepth < ship.draftMeters + 0.15) {
        ship.status = 'grounded';
        ship.stability = 0;
        ship.warningText = 'GROUNDED';
        this.shoalGroundings += 1;
        this.emit('sfx', 'shoal_crunch');
        this.emit(
          'alert',
          `${ship.name} (${ship.draftMeters.toFixed(1)}m draft) ran aground on a ${ship.waterDepth.toFixed(1)}m shoal!`,
          'danger'
        );
        continue;
      } else if (ship.waterDepth < ship.draftMeters + 1.6) {
        ship.warningText = 'SHOAL!';
      }

      // Hull stability / capsize physics
      // Exposed high wind stresses flat-bottomed river craft severely; leeward shelter recovers stability!
      const effectiveWind = wind.speedKnots;
      const safeThreshold = ship.hullType === 'river_craft' ? 30 : 72;
      if (effectiveWind > safeThreshold) {
        const excess = effectiveWind - safeThreshold;
        const drainRate = (excess * 0.145 * ship.windage) / ship.keelStability;
        const anchorMitigation = ship.order === 'anchor' ? 0.72 : 1.0;
        ship.stability = Math.max(0, ship.stability - drainRate * anchorMitigation * dt);
        if (ship.stability < 45 && !ship.warningText) {
          ship.warningText = 'CAPSIZE RISK';
        }
      } else {
        // Recover stability slowly in calm/sheltered waters
        ship.stability = Math.min(100, ship.stability + dt * 4.5);
      }

      if (ship.stability <= 0) {
        ship.status = 'capsized';
        ship.warningText = 'CAPSIZED';
        this.capsizes += 1;
        this.emit('sfx', 'capsize_splash');
        this.emit(
          'alert',
          `${ship.name} capsized in ${Math.round(effectiveWind)} kt typhoon gusts!`,
          'danger'
        );
      }
    }

    // Check end-of-storm or all-ships-lost
    const aliveCount = this.ships.filter((s) => s.status === 'afloat').length;
    if (this.time >= this.duration || aliveCount === 0) {
      this.screen = 'gameover';
      this.paused = true;
      const snap = this.getSnapshot();
      this.emit('gameOver', snap);
      this.emit('stateChanged', snap);
      return;
    }

    this.emit('stateChanged', this.getSnapshot());
  }

  public getInterpolatedPressure(): number {
    const p = this.time / this.duration;
    // Smooth drop from 1006 hPa down to 944 hPa
    return Math.round((1006 - p * 62) * 10) / 10;
  }

  public getInterpolatedWindKnots(): number {
    const p = this.time / this.duration;
    return 24 + p * 76;
  }

  public getInterpolatedCurrentStrength(): number {
    if (this.time < 38) return 0.1;
    const t = Math.min(1, (this.time - 38) / 52);
    return 0.1 + t * 0.95;
  }

  public getSnapshot(): SimSnapshot {
    const phase = this.getCurrentPhase();
    const progress01 = this.time / this.duration;
    const eye = getTyphoonEyePosition(progress01);
    const centralPressure = this.getInterpolatedPressure();
    const displayedPressure = Math.round((centralPressure + this.barometerDriftHpa) * 10) / 10;

    const shipsTotal = this.ships.length;
    const shipsAfloat = this.ships.filter((s) => s.status === 'afloat').length;
    const riverShips = this.ships.filter((s) => s.hullType === 'river_craft');
    const seaShips = this.ships.filter((s) => s.hullType === 'seagoing');
    const riverAfloat = riverShips.filter((s) => s.status === 'afloat').length;
    const seagoingAfloat = seaShips.filter((s) => s.status === 'afloat').length;
    const fleetSurvivalPct = Math.round((shipsAfloat / Math.max(1, shipsTotal)) * 100);
    const score = Math.round(fleetSurvivalPct * 10 + this.forecastAccuracy * 5);

    return {
      screen: this.screen,
      time: this.time,
      duration: this.duration,
      phaseIndex: phase.index,
      phaseName: phase.name,
      speedMultiplier: this.speedMultiplier,
      paused: this.paused,
      centralPressureHpa: centralPressure,
      displayedPressureHpa: displayedPressure,
      barometerDriftHpa: this.barometerDriftHpa,
      barometerNeedsCalibration: this.barometerNeedsCalibration,
      currentsUnlocked: this.currentsUnlocked,
      currentsOverlayOn: this.currentsOverlayOn,
      compassUnlocked: this.compassUnlocked,
      compassErrorDeg: this.compassErrorDeg,
      compassNeedsAlignment: this.compassNeedsAlignment,
      cloudObscuration: phase.cloudObscuration,
      eyeX: eye.x,
      eyeY: eye.y,
      windKnots: Math.round(this.getInterpolatedWindKnots()),
      fleetSurvivalPct,
      shipsAfloat,
      shipsTotal,
      riverAfloat,
      riverTotal: riverShips.length,
      seagoingAfloat,
      seagoingTotal: seaShips.length,
      shoalGroundings: this.shoalGroundings,
      capsizes: this.capsizes,
      forecastAccuracy: this.forecastAccuracy,
      selectedShipId: this.selectedShipId,
      orderScope: this.orderScope,
      tutorialActive: this.tutorialActive,
      tutorialStep: this.tutorialStep,
      activeConcept: this.activeConcept,
      score
    };
  }
}

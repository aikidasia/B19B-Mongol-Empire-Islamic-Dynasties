import { CARGO_PROFILES, LAZARETTO_POS, ORIGIN_PORTS, PORTS, RAGUSA_POS, SHIP_NAMES } from './data';
import {
  BillOfHealth,
  CargoType,
  ConceptId,
  ForecastResult,
  InfectionState,
  MapPoint,
  PortId,
  Ship,
  SimState,
  WorkflowId,
} from './types';

export interface SimCallbacks {
  onShipArrived?: (ship: Ship) => void;
  onInfectionDetected?: (ship: Ship) => void;
  onOutbreakInCity?: () => void;
  onWorkflowUnlocked?: (id: WorkflowId) => void;
  onConceptTriggered?: (id: ConceptId) => void;
  onActionFeedback?: () => void;
}

const MONTH_NAMES = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

export function formatCalendarDate(day: number): string {
  // Starts Oct 1, 1347
  const totalDays = Math.max(0, Math.floor(day) - 1);
  const startMonthIndex = 9; // Oct (0-indexed)
  const monthOffset = Math.floor(totalDays / 30);
  const year = 1347 + Math.floor((startMonthIndex + monthOffset) / 12);
  const month = MONTH_NAMES[(startMonthIndex + monthOffset) % 12];
  return `${month} ${year}`;
}

/** Deterministic-ish seeded PRNG for consistent testing & play */
class Rng {
  private seed: number;
  constructor(seed = 134701) {
    this.seed = seed >>> 0;
  }
  next(): number {
    let t = (this.seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }
  range(min: number, max: number): number {
    return min + this.next() * (max - min);
  }
  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.next() * arr.length)];
  }
}

export function getPortCurrentRisk(portId: PortId, day: number): number {
  const port = PORTS[portId];
  if (!port || portId === 'ragusa') return 0;
  // Bell-shaped plague wave traveling west across 1347-1348
  const dist = (day - port.peakDay) / 34;
  const wave = Math.exp(-0.5 * dist * dist);
  return Math.min(0.88, Math.max(0.06, port.baseRisk * (0.35 + 0.85 * wave)));
}

export function getShipMapPos(ship: Ship): MapPoint {
  const port = PORTS[ship.origin];
  if (ship.status === 'sailing') {
    return samplePolyline(port.routeToRagusa, ship.voyageProgress);
  }
  if (ship.status === 'arrived' || ship.status === 'quarantine') {
    // Spread anchored ships cleanly around Lazaretto outer anchorage
    const angle = (ship.anchorSlot % 8) * (Math.PI / 4) + 0.35;
    const radius = 0.022 + Math.floor(ship.anchorSlot / 8) * 0.015;
    return {
      u: LAZARETTO_POS.u + Math.cos(angle) * radius * 0.9,
      v: LAZARETTO_POS.v + Math.sin(angle) * radius * 1.15,
    };
  }
  if (ship.status === 'cleared') {
    const t = Math.min(1, ship.departTimer / 1.5);
    return {
      u: LAZARETTO_POS.u + (RAGUSA_POS.u - LAZARETTO_POS.u) * t,
      v: LAZARETTO_POS.v + (RAGUSA_POS.v - LAZARETTO_POS.v) * t,
    };
  }
  // turned_away: sail back out into the Adriatic
  const t = Math.min(1, ship.departTimer / 1.8);
  return {
    u: LAZARETTO_POS.u - 0.055 * t,
    v: LAZARETTO_POS.v + 0.065 * t,
  };
}

export function samplePolyline(points: MapPoint[], t: number): MapPoint {
  if (points.length === 0) return { u: 0.5, v: 0.5 };
  if (points.length === 1 || t <= 0) return points[0];
  if (t >= 1) return points[points.length - 1];

  let totalLen = 0;
  const segLens: number[] = [];
  for (let i = 0; i < points.length - 1; i++) {
    const dx = points[i + 1].u - points[i].u;
    const dy = points[i + 1].v - points[i].v;
    const len = Math.hypot(dx, dy);
    segLens.push(len);
    totalLen += len;
  }

  let target = t * totalLen;
  for (let i = 0; i < segLens.length; i++) {
    if (target <= segLens[i] || i === segLens.length - 1) {
      const localT = segLens[i] > 0 ? target / segLens[i] : 0;
      return {
        u: points[i].u + (points[i + 1].u - points[i].u) * localT,
        v: points[i].v + (points[i + 1].v - points[i].v) * localT,
      };
    }
    target -= segLens[i];
  }
  return points[points.length - 1];
}

export function computeForecast(state: SimState, policyDays: number): ForecastResult {
  // Empirical epidemiological detection curve:
  // 0d catches ~0%, 15d catches ~48%, 30d (Trentino) catches ~88%, 40d (Quarantine) catches ~97%
  const catchRate = policyDays <= 0 ? 0.05 : 1 - Math.exp(-Math.pow(policyDays / 18.5, 1.45));
  const avgOriginRisk =
    ORIGIN_PORTS.reduce((sum, p) => sum + getPortCurrentRisk(p, state.day + 15), 0) / ORIGIN_PORTS.length;

  const outbreakRiskPct = Math.round(Math.min(96, Math.max(2, (1 - catchRate) * avgOriginRisk * 145 + (state.citySymptomatic > 25 ? 18 : 0))));
  const cargoRelief = state.unlockedWorkflows.includes('cargo_separation') ? 0.68 : 1.0;
  const tradeDisruptionPct = Math.round(Math.min(72, Math.max(0, (policyDays / 45) * 54 * cargoRelief)));

  let summary = '';
  if (policyDays === 0) {
    summary = 'Open port maximizes trade and grain flow, but hidden incubating plague will slip into Ragusa unchecked.';
  } else if (policyDays < 18) {
    summary = 'Short hold catches early fevers, but slower shipboard rat-flea-crew chains will still breach the harbor.';
  } else if (policyDays <= 33) {
    summary =
      "Dubrovnik's ~30-day trentino catches most onboard outbreaks while keeping vital grain and spice trade alive.";
  } else if (policyDays <= 42) {
    summary =
      "Venice's ~40-day quarantine stops nearly all hidden transmission, at the cost of slower supplies and revenue.";
  } else {
    summary = 'Extended 45-day hold offers maximum containment, but risks severe supply shortages without Cargo Separation.';
  }

  // Project 30 future days from current city metrics
  const projectedIncubating: number[] = [];
  const projectedSymptomatic: number[] = [];
  const projectedFood: number[] = [];
  const projectedTrade: number[] = [];

  let inc = state.cityIncubating;
  let sym = state.citySymptomatic;
  let food = state.foodSupply;
  let trade = state.tradeVolume;

  // Expected new leaked cases per day based on catchRate
  const dailyLeak = (1 - catchRate) * avgOriginRisk * 5.2;
  const targetTrade = Math.max(22, 92 - tradeDisruptionPct * 1.05);
  const dailyFoodDelta = (targetTrade - 56) * 0.045;

  for (let d = 1; d <= 30; d++) {
    const newSecondary = (sym * 0.045 + inc * 0.025) * (1 - Math.min(0.65, policyDays / 70));
    const becameSym = inc * 0.17;
    const resolved = sym * 0.14;
    inc = Math.max(0, inc + dailyLeak + newSecondary - becameSym);
    sym = Math.max(0, sym + becameSym - resolved);
    trade = trade + (targetTrade - trade) * 0.12;
    food = Math.max(5, Math.min(100, food + dailyFoodDelta));

    projectedIncubating.push(Math.round(inc));
    projectedSymptomatic.push(Math.round(sym));
    projectedFood.push(Math.round(food));
    projectedTrade.push(Math.round(trade));
  }

  return {
    policyDays,
    outbreakRiskPct,
    tradeDisruptionPct,
    summary,
    projectedIncubating,
    projectedSymptomatic,
    projectedFood,
    projectedTrade,
  };
}

export class Simulation {
  state: SimState;
  private rng = new Rng(134710);
  private callbacks: SimCallbacks;
  private calloutId = 1;

  constructor(callbacks: SimCallbacks = {}) {
    this.callbacks = callbacks;
    this.state = this.createInitialState('title');
    this.seedInitialShips();
  }

  createInitialState(screen: SimState['screen']): SimState {
    return {
      screen,
      day: 1,
      dayFraction: 0,
      speed: 1,
      paused: false,
      endlessMode: false,
      campaignTargetDays: 120,

      policyDays: 30,
      autoApplyPolicy: true,
      policyHistorySum: 30,
      policyHistoryCount: 1,

      cityPopulation: 10000,
      cityIncubating: 0,
      citySymptomatic: 0,
      cityRecovered: 0,
      cityDeaths: 0,
      peakSymptomatic: 0,
      foodSupply: 86,
      treasury: 1200,
      tradeVolume: 74,
      reputation: 82,

      shipsCleared: 0,
      shipsQuarantined: 0,
      shipsTurnedAway: 0,
      outbreaksCaughtInHold: 0,
      outbreaksLeaked: 0,

      nextShipId: 1,
      ships: [],
      selectedShipId: null,
      spawnCooldownDays: 2.2,
      history: [
        {
          day: 1,
          cityIncubating: 0,
          citySymptomatic: 0,
          cityDeaths: 0,
          foodSupply: 86,
          tradeVolume: 74,
          treasury: 1200,
          policyDays: 30,
        },
      ],
      callouts: [],

      unlockedWorkflows: [],
      unlockedConcepts: [],
      pendingConceptQueue: [],
      activeConcept: null,
      tutorialActive: false,
      tutorialStep: 0,
      endReason: '',
      score: 0,
    };
  }

  reset(startTutorial = true): void {
    this.rng = new Rng(134710 + Math.floor(Math.random() * 999));
    this.state = this.createInitialState('playing');
    this.state.tutorialActive = startTutorial;
    this.state.tutorialStep = 0;
    this.state.paused = startTutorial;
    this.seedInitialShips();
  }

  private seedInitialShips(): void {
    // Seed 3 ships already sailing across the Mediterranean so the map is alive immediately
    const initialSpecs: Array<{ origin: PortId; progress: number; infected: boolean; cargo: CargoType }> = [
      { origin: 'venice', progress: 0.72, infected: false, cargo: 'Grain' },
      { origin: 'constantinople', progress: 0.45, infected: true, cargo: 'Spices' },
      { origin: 'alexandria', progress: 0.25, infected: false, cargo: 'Silk & Cloth' },
    ];
    for (const spec of initialSpecs) {
      const ship = this.createShip(spec.origin, spec.infected, spec.cargo);
      ship.voyageProgress = spec.progress;
      this.state.ships.push(ship);
    }
  }

  private createShip(origin: PortId, forceInfected?: boolean, forceCargo?: CargoType): Ship {
    const port = PORTS[origin];
    const risk = getPortCurrentRisk(origin, this.state.day);
    const isInfected = forceInfected !== undefined ? forceInfected : this.rng.next() < risk;
    const cargo = forceCargo ?? this.rng.pick(port.preferredCargos);
    const profile = CARGO_PROFILES[cargo];

    let trueState: InfectionState = 'healthy';
    let daysUntilSymptoms = 999;
    let billOfHealth: BillOfHealth = 'Clean';

    if (isInfected) {
      // Model realistic onboard incubation + secondary rat-flea-crew chains (4 to 38 days)
      const roll = this.rng.next();
      if (roll < 0.22) {
        trueState = 'symptomatic';
        daysUntilSymptoms = 0;
      } else if (roll < 0.85) {
        trueState = 'incubating';
        daysUntilSymptoms = Math.round(this.rng.range(4, 27));
      } else {
        // Rare long secondary chain caught by 40-day Venetian quarantine!
        trueState = 'incubating';
        daysUntilSymptoms = Math.round(this.rng.range(29, 38));
      }

      if (risk > 0.55 && this.rng.next() < 0.55) {
        billOfHealth = 'Plague Reported';
      } else if (this.rng.next() < 0.5) {
        billOfHealth = 'Suspect';
      } else {
        billOfHealth = 'Unverified';
      }
    } else {
      if (risk > 0.5 && this.rng.next() < 0.35) {
        billOfHealth = 'Unverified';
      } else {
        billOfHealth = 'Clean';
      }
    }

    const id = this.state.nextShipId++;
    const name = SHIP_NAMES[(id - 1) % SHIP_NAMES.length];
    const slot = this.findFreeAnchorSlot();

    return {
      id,
      name,
      origin,
      cargo,
      cargoValue: Math.round(profile.value * this.rng.range(0.9, 1.15)),
      foodBonus: profile.food,
      crewCount: Math.round(this.rng.range(16, 36)),
      billOfHealth,
      status: 'sailing',
      voyageProgress: 0,
      voyageDurationDays: port.voyageDays,
      trueState,
      daysUntilSymptoms,
      daysHeld: 0,
      targetHoldDays: this.state.policyDays,
      inspected: false,
      symptomsDetected: false,
      cargoUnloaded: false,
      anchorSlot: slot,
      departTimer: 0,
    };
  }

  private findFreeAnchorSlot(): number {
    const used = new Set(
      this.state.ships
        .filter((s) => s.status === 'arrived' || s.status === 'quarantine')
        .map((s) => s.anchorSlot)
    );
    for (let i = 0; i < 16; i++) {
      if (!used.has(i)) return i;
    }
    return 0;
  }

  setPolicyDays(days: number): void {
    const clamped = Math.max(0, Math.min(45, Math.round(days)));
    this.state.policyDays = clamped;
    if (clamped === 30) {
      this.triggerConcept('trentino');
    } else if (clamped === 40) {
      this.triggerConcept('quarantine');
    }
  }

  triggerConcept(id: ConceptId): void {
    if (this.state.unlockedConcepts.includes(id)) return;
    this.state.unlockedConcepts.push(id);
    if (this.state.screen !== 'playing') return;

    // Don't interrupt active tutorial; queue it for right after
    if (this.state.tutorialActive || this.state.activeConcept !== null) {
      if (!this.state.pendingConceptQueue.includes(id)) {
        this.state.pendingConceptQueue.push(id);
      }
      return;
    }

    this.state.activeConcept = id;
    this.callbacks.onConceptTriggered?.(id);
  }

  dismissActiveConcept(): void {
    this.state.activeConcept = null;
    if (!this.state.tutorialActive && this.state.pendingConceptQueue.length > 0) {
      const next = this.state.pendingConceptQueue.shift()!;
      this.state.activeConcept = next;
      this.callbacks.onConceptTriggered?.(next);
    }
  }

  flushPendingConcept(): void {
    if (!this.state.tutorialActive && this.state.activeConcept === null && this.state.pendingConceptQueue.length > 0) {
      const next = this.state.pendingConceptQueue.shift()!;
      this.state.activeConcept = next;
      this.callbacks.onConceptTriggered?.(next);
    }
  }

  addCallout(u: number, v: number, text: string, color: string): void {
    this.state.callouts.push({
      id: this.calloutId++,
      u,
      v,
      text,
      color,
      life: 0,
      maxLife: 2.2,
    });
  }

  // --- Player Ship Actions ---
  inspectShip(shipId: number): void {
    const ship = this.state.ships.find((s) => s.id === shipId);
    if (!ship) return;
    ship.inspected = true;
    this.triggerConcept('bill_of_health');
    if (this.state.unlockedWorkflows.includes('symptom_screening') && ship.trueState === 'symptomatic') {
      ship.symptomsDetected = true;
      const pos = getShipMapPos(ship);
      this.addCallout(pos.u, pos.v, 'Fever Detected!', '#9e2a2b');
      this.callbacks.onInfectionDetected?.(ship);
    } else {
      this.callbacks.onActionFeedback?.();
    }
  }

  holdShipInQuarantine(shipId: number, holdDays?: number): void {
    const ship = this.state.ships.find((s) => s.id === shipId);
    if (!ship || (ship.status !== 'arrived' && ship.status !== 'quarantine')) return;
    ship.status = 'quarantine';
    ship.targetHoldDays = Math.max(1, holdDays ?? Math.max(10, this.state.policyDays));
    this.state.shipsQuarantined++;
    const pos = getShipMapPos(ship);
    this.addCallout(pos.u, pos.v, `Held ${ship.targetHoldDays}d`, '#b86b14');
    this.triggerConcept('incubation_period');
    this.callbacks.onActionFeedback?.();
  }

  unloadCargoOnly(shipId: number): void {
    const ship = this.state.ships.find((s) => s.id === shipId);
    if (!ship || ship.cargoUnloaded || !this.state.unlockedWorkflows.includes('cargo_separation')) return;
    if (ship.status !== 'quarantine' && ship.status !== 'arrived') return;

    ship.cargoUnloaded = true;
    const partialDucats = Math.round(ship.cargoValue * 0.8);
    this.state.treasury += partialDucats;
    this.state.foodSupply = Math.min(100, this.state.foodSupply + ship.foodBonus * 0.85);
    this.state.tradeVolume = Math.min(100, this.state.tradeVolume + 8);
    const pos = getShipMapPos(ship);
    this.addCallout(pos.u, pos.v, `Cargo +${partialDucats}d`, '#1f5c6e');
    this.callbacks.onActionFeedback?.();
  }

  clearShipToDock(shipId: number): void {
    const ship = this.state.ships.find((s) => s.id === shipId);
    if (!ship || (ship.status !== 'arrived' && ship.status !== 'quarantine')) return;
    ship.status = 'cleared';
    ship.departTimer = 0;
    this.state.shipsCleared++;

    if (!ship.cargoUnloaded) {
      this.state.treasury += ship.cargoValue;
      this.state.foodSupply = Math.min(100, this.state.foodSupply + ship.foodBonus);
      this.state.tradeVolume = Math.min(100, this.state.tradeVolume + 11);
      ship.cargoUnloaded = true;
    }
    this.state.reputation = Math.min(100, this.state.reputation + 2);

    const pos = getShipMapPos(ship);
    if (ship.trueState === 'incubating' || ship.trueState === 'symptomatic') {
      // Infected ship enters Ragusa!
      const seeded = ship.trueState === 'symptomatic' ? 28 : 16;
      this.state.cityIncubating += seeded;
      this.state.outbreaksLeaked++;
      this.addCallout(pos.u, pos.v, 'Hidden Plague Entered!', '#9e2a2b');
      this.triggerConcept('asymptomatic');
      this.callbacks.onOutbreakInCity?.();
    } else {
      this.addCallout(pos.u, pos.v, `+${ship.cargoValue} Ducats`, '#2a6847');
      this.callbacks.onActionFeedback?.();
    }

    if (this.state.selectedShipId === shipId) {
      this.state.selectedShipId = null;
    }
  }

  turnAwayShip(shipId: number): void {
    const ship = this.state.ships.find((s) => s.id === shipId);
    if (!ship || (ship.status !== 'arrived' && ship.status !== 'quarantine')) return;
    ship.status = 'turned_away';
    ship.departTimer = 0;
    this.state.shipsTurnedAway++;
    this.state.reputation = Math.max(0, this.state.reputation - (ship.symptomsDetected ? 1 : 6));
    this.state.tradeVolume = Math.max(10, this.state.tradeVolume - 6);

    const pos = getShipMapPos(ship);
    if (ship.symptomsDetected || ship.trueState !== 'healthy') {
      this.addCallout(pos.u, pos.v, 'Outbreak Blocked!', '#2a6847');
    } else {
      this.addCallout(pos.u, pos.v, 'Turned Away', '#5c4631');
      this.triggerConcept('trade_disruption');
    }
    this.callbacks.onActionFeedback?.();

    if (this.state.selectedShipId === shipId) {
      this.state.selectedShipId = null;
    }
  }

  /** Advance simulation by dt real seconds */
  step(dtSeconds: number): void {
    // Update floating callouts even when paused
    for (const c of this.state.callouts) {
      c.life += dtSeconds;
    }
    this.state.callouts = this.state.callouts.filter((c) => c.life < c.maxLife);

    // On title screen, gently animate ships sailing for a living background!
    if (this.state.screen === 'title') {
      for (const ship of this.state.ships) {
        ship.voyageProgress += dtSeconds * 0.025;
        if (ship.voyageProgress >= 0.96) {
          ship.voyageProgress = 0.05;
        }
      }
      return;
    }

    if (this.state.screen !== 'playing') return;
    if (this.state.paused || this.state.tutorialActive || this.state.activeConcept !== null) return;

    // 1x speed = 1.6 simulation days per second (crisp, engaging pacing)
    const daysDelta = dtSeconds * 1.6 * this.state.speed;

    // Update departing ships smoothly
    for (const ship of this.state.ships) {
      if (ship.status === 'cleared' || ship.status === 'turned_away') {
        ship.departTimer += dtSeconds;
      }
    }
    this.state.ships = this.state.ships.filter(
      (s) => !((s.status === 'cleared' || s.status === 'turned_away') && s.departTimer >= 1.8)
    );

    // Advance sailing ships continuously for smooth 60fps map motion
    for (const ship of this.state.ships) {
      if (ship.status === 'sailing') {
        ship.voyageProgress += daysDelta / Math.max(3, ship.voyageDurationDays);
        if (ship.voyageProgress >= 1) {
          ship.voyageProgress = 1;
          this.handleShipArrival(ship);
        }
      }
    }

    // Spawn new merchant ships along Mediterranean lanes
    this.state.spawnCooldownDays -= daysDelta;
    if (this.state.spawnCooldownDays <= 0 && this.state.ships.length < 11) {
      const origin = this.rng.pick(ORIGIN_PORTS);
      const ship = this.createShip(origin);
      this.state.ships.push(ship);
      this.state.spawnCooldownDays = this.rng.range(3.6, 5.4);
    }

    // Discrete daily simulation ticks
    this.state.dayFraction += daysDelta;
    while (this.state.dayFraction >= 1) {
      this.state.dayFraction -= 1;
      this.advanceOneDay();
      if (this.state.screen !== 'playing') break;
    }
  }

  private handleShipArrival(ship: Ship): void {
    ship.status = 'arrived';
    ship.anchorSlot = this.findFreeAnchorSlot();
    ship.targetHoldDays = this.state.policyDays;
    this.callbacks.onShipArrived?.(ship);

    // Trigger Bill of Health concept on first arrival
    this.triggerConcept('bill_of_health');

    if (this.state.unlockedWorkflows.includes('symptom_screening') && ship.trueState === 'symptomatic') {
      ship.symptomsDetected = true;
      ship.inspected = true;
      const pos = getShipMapPos(ship);
      this.addCallout(pos.u, pos.v, 'Symptomatic Crew!', '#9e2a2b');
      this.callbacks.onInfectionDetected?.(ship);
    }

    if (this.state.autoApplyPolicy) {
      if (ship.symptomsDetected) {
        // Hold visibly ill ship for player decision or turn away safely
        ship.status = 'quarantine';
        ship.targetHoldDays = Math.max(30, this.state.policyDays);
      } else if (this.state.policyDays === 0) {
        this.clearShipToDock(ship.id);
      } else {
        ship.status = 'quarantine';
        ship.targetHoldDays = this.state.policyDays;
        this.state.shipsQuarantined++;
      }
    }
  }

  private advanceOneDay(): void {
    this.state.day += 1;
    this.state.policyHistorySum += this.state.policyDays;
    this.state.policyHistoryCount += 1;

    // 1. Progressive realistic port-health workflow unlocks
    this.checkWorkflowUnlocks();

    // 2. Progress quarantined ships
    for (const ship of this.state.ships) {
      if (ship.status === 'quarantine') {
        ship.daysHeld += 1;

        // Hidden incubation progresses while held!
        if (ship.trueState === 'incubating') {
          ship.daysUntilSymptoms -= 1;
          if (ship.daysUntilSymptoms <= 0) {
            ship.trueState = 'symptomatic';
            ship.symptomsDetected = true;
            this.state.outbreaksCaughtInHold++;
            const pos = getShipMapPos(ship);
            this.addCallout(pos.u, pos.v, 'Outbreak Caught in Hold!', '#9e2a2b');
            this.triggerConcept('incubation_period');
            this.callbacks.onInfectionDetected?.(ship);
          }
        }

        // If ship finishes its hold cleanly with no detected symptoms, auto-clear if autoApplyPolicy
        if (ship.daysHeld >= ship.targetHoldDays) {
          if (ship.symptomsDetected) {
            // Auto-turn away infected vessel after quarantine confirms plague
            if (this.state.autoApplyPolicy && ship.daysHeld >= ship.targetHoldDays + 2) {
              this.turnAwayShip(ship.id);
            }
          } else if (this.state.autoApplyPolicy) {
            this.clearShipToDock(ship.id);
          }
        }
      }
    }

    // 3. City SEIR epidemic step
    const prevSym = this.state.citySymptomatic;
    const newSecondary = this.state.citySymptomatic * 0.055 + this.state.cityIncubating * 0.015;
    const becomingSymptomatic = this.state.cityIncubating * 0.19;
    const dailyResolved = this.state.citySymptomatic * 0.14;
    const dailyDeaths = dailyResolved * 0.38;
    const dailyRecovered = dailyResolved - dailyDeaths;

    this.state.cityIncubating = Math.max(0, this.state.cityIncubating + newSecondary - becomingSymptomatic);
    this.state.citySymptomatic = Math.max(0, this.state.citySymptomatic + becomingSymptomatic - dailyResolved);
    this.state.cityDeaths += dailyDeaths;
    this.state.cityRecovered += dailyRecovered;

    if (this.state.cityIncubating < 0.4) this.state.cityIncubating = 0;
    if (this.state.citySymptomatic < 0.4) this.state.citySymptomatic = 0;

    if (this.state.citySymptomatic > this.state.peakSymptomatic) {
      this.state.peakSymptomatic = Math.round(this.state.citySymptomatic);
    }

    if (prevSym < 15 && this.state.citySymptomatic >= 15) {
      this.triggerConcept('asymptomatic');
    }

    // 4. City food supply, trade volume & treasury upkeep
    const heldCount = this.state.ships.filter((s) => s.status === 'quarantine').length;
    // Daily city food consumption
    this.state.foodSupply = Math.max(0, Math.min(100, this.state.foodSupply - 1.38));
    // Daily Lazaretto guard & physician upkeep
    const upkeep = 14 + heldCount * 3;
    this.state.treasury = Math.max(0, this.state.treasury - upkeep);
    // Natural decay of rolling trade volume index
    this.state.tradeVolume = Math.max(8, this.state.tradeVolume - 1.35);

    if (this.state.foodSupply < 52) {
      this.triggerConcept('trade_disruption');
    }

    // 5. Compute composite Magistrate Score
    const healthScore = Math.max(0, 1000 - Math.round(this.state.cityDeaths * 2.5 + this.state.citySymptomatic * 1.5));
    const economyScore = Math.round(this.state.foodSupply * 4 + Math.min(600, this.state.treasury * 0.25));
    const catchBonus = this.state.outbreaksCaughtInHold * 75;
    this.state.score = Math.max(0, healthScore + economyScore + catchBonus);

    // 6. Record daily history snapshot for line graphs
    this.state.history.push({
      day: this.state.day,
      cityIncubating: Math.round(this.state.cityIncubating),
      citySymptomatic: Math.round(this.state.citySymptomatic),
      cityDeaths: Math.round(this.state.cityDeaths),
      foodSupply: Math.round(this.state.foodSupply),
      tradeVolume: Math.round(this.state.tradeVolume),
      treasury: Math.round(this.state.treasury),
      policyDays: this.state.policyDays,
    });
    if (this.state.history.length > 180) {
      this.state.history.shift();
    }

    // 7. Check Win / Loss conditions
    const totalCasualties = this.state.cityDeaths + this.state.citySymptomatic;
    if (totalCasualties >= 2200) {
      this.state.screen = 'gameover';
      this.state.endReason =
        'Plague overwhelmed Ragusa. Too many hidden incubating carriers entered the harbor before symptoms could appear.';
      return;
    }
    if (this.state.foodSupply <= 0) {
      this.state.screen = 'gameover';
      this.state.endReason =
        'Ragusa ran out of vital grain and food supplies! Excessive trade disruption starved the city.';
      return;
    }
    if (!this.state.endlessMode && this.state.day >= this.state.campaignTargetDays) {
      this.state.screen = 'victory';
      this.state.endReason =
        'You guided Ragusa safely through the 120-day 1347–1348 plague wave, balancing public health with maritime survival!';
    }
  }

  private checkWorkflowUnlocks(): void {
    const unlocks: Array<{ day: number; id: WorkflowId }> = [
      { day: 15, id: 'origin_alerts' },
      { day: 35, id: 'symptom_screening' },
      { day: 60, id: 'cargo_separation' },
    ];
    for (const u of unlocks) {
      if (this.state.day >= u.day && !this.state.unlockedWorkflows.includes(u.id)) {
        this.state.unlockedWorkflows.push(u.id);
        this.callbacks.onWorkflowUnlocked?.(u.id);
        this.triggerConcept(u.id);
      }
    }
  }
}

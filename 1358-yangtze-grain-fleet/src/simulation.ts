import EventEmitter from 'eventemitter3';
import {
  BargeEntity,
  BargeType,
  CanalEdge,
  CanalNode,
  ConceptId,
  EdgeId,
  LockGateEntity,
  LockId,
  LockMode,
  NodeId,
  ScreenMode,
  SeasonId,
  SimulationSnapshot,
} from './types';
import {
  BARGE_SPECS,
  DAYS_PER_SECOND,
  DREDGE_COST,
  DREDGE_DURATION_SEC,
  MAX_DAYS,
  createInitialEdges,
  createInitialLocks,
  createInitialNodes,
  findBestRoute,
  getSeasonForDay,
  samplePolyline,
} from './data/mapData';

export interface SimulationEvents {
  stateChanged: () => void;
  bargeDispatched: (barge: BargeEntity) => void;
  bargeDelivered: (payload: {
    barge: BargeEntity;
    city: CanalNode;
    grainAdded: number;
    silverEarned: number;
    onTimeBonus: boolean;
  }) => void;
  bargeFloodDamaged: (barge: BargeEntity) => void;
  lockCycled: (lock: LockGateEntity) => void;
  canalBlocked: (edge: CanalEdge) => void;
  dredgeStarted: (edge: CanalEdge) => void;
  dredgeCompleted: (edge: CanalEdge) => void;
  seasonChanged: (season: SeasonId) => void;
  conceptTriggered: (concept: ConceptId) => void;
  toast: (message: string) => void;
  campaignEnded: (payload: { victory: boolean; failedCity: string | null }) => void;
}

const CITY_IDS: NodeId[] = ['jiankang', 'chuzhou', 'runzhou'];
const PADDY_IDS: NodeId[] = ['suzhou', 'hangzhou'];

export class CanalSimulation extends EventEmitter<SimulationEvents> {
  public screen: ScreenMode = 'title';
  public victory = false;
  public failedCity: string | null = null;

  public nodes: Record<NodeId, CanalNode>;
  public edges: Record<EdgeId, CanalEdge>;
  public locks: Record<LockId, LockGateEntity>;
  public barges: BargeEntity[] = [];

  public dayFloat = 1;
  public season: SeasonId = 'spring';
  public silver = 120;
  public totalSilverEarned = 0;
  public deliveries = 0;
  public score = 0;

  public selectedBarge: BargeType = 'light';
  public selectedPaddy: NodeId | null = null;
  public paused = false;
  public speedMultiplier = 1;

  public tutorialActive = false;
  public tutorialStep = 0; // 0: dispatch, 1: cycle lock, 2: complete delivery, 3: done
  public activeConcept: ConceptId | null = null;
  public seenConcepts = new Set<ConceptId>();

  private nextBargeId = 1;
  private stipendAccumulator = 0;
  private triggeredSiltDays = new Set<number>();
  private demoSpawnTimer = 0;

  constructor() {
    super();
    this.nodes = createInitialNodes();
    this.edges = createInitialEdges();
    this.locks = createInitialLocks(this.edges);
    this.spawnDemoBarges();
  }

  /**
   * Populate gentle ambient barges on the title screen so the live map feels alive.
   */
  private spawnDemoBarges(): void {
    this.barges = [];
    this.createBargeInternal('suzhou', 'jiankang', 'light', 0.25);
    this.createBargeInternal('hangzhou', 'runzhou', 'heavy', 0.45);
    this.createBargeInternal('suzhou', 'chuzhou', 'light', 0.65);
  }

  private createBargeInternal(
    origin: NodeId,
    destination: NodeId,
    type: BargeType,
    initialProgress = 0
  ): BargeEntity | null {
    const route = findBestRoute(origin, destination, this.edges, this.locks);
    if (!route || route.length === 0) return null;
    const spec = BARGE_SPECS[type];
    const firstEdge = this.edges[route[0]];
    const startSample = samplePolyline(firstEdge.waypoints, initialProgress);
    const barge: BargeEntity = {
      id: this.nextBargeId++,
      type,
      origin,
      destination,
      routeEdges: route,
      edgeIndex: 0,
      edgeProgress: initialProgress,
      x: startSample.x,
      y: startSample.y,
      angle: startSample.angle,
      grainAmount: spec.grainAmount,
      silverReward: spec.silverReward,
      waitingAtLock: null,
      floodDamaged: false,
      floodWarningTimer: 0,
    };
    this.barges.push(barge);
    return barge;
  }

  public startCampaign(withTutorial = true): void {
    this.screen = 'playing';
    this.victory = false;
    this.failedCity = null;
    this.nodes = createInitialNodes();
    this.edges = createInitialEdges();
    this.locks = createInitialLocks(this.edges);
    this.barges = [];
    this.nextBargeId = 1;

    this.dayFloat = 1;
    this.season = 'spring';
    this.silver = 120;
    this.totalSilverEarned = 0;
    this.deliveries = 0;
    this.score = 0;
    this.selectedBarge = 'light';
    this.selectedPaddy = null;
    this.paused = false;
    this.speedMultiplier = 1;
    this.stipendAccumulator = 0;
    this.triggeredSiltDays.clear();
    this.seenConcepts.clear();
    this.activeConcept = null;

    this.tutorialActive = withTutorial;
    this.tutorialStep = withTutorial ? 0 : 3;

    this.emit('seasonChanged', 'spring');
    this.emit('stateChanged');
  }

  public setSelectedBarge(type: BargeType): void {
    if (this.selectedBarge === type) return;
    this.selectedBarge = type;
    if (type === 'heavy' && this.screen === 'playing' && !this.tutorialActive) {
      this.triggerConceptOnce('barge_tonnage');
    }
    this.emit('stateChanged');
  }

  public setSelectedPaddy(paddyId: NodeId | null): void {
    this.selectedPaddy = paddyId;
    this.emit('stateChanged');
  }

  public togglePause(): void {
    if (this.screen !== 'playing' || this.activeConcept) return;
    this.paused = !this.paused;
    this.emit('stateChanged');
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emit('stateChanged');
  }

  public toggleSpeed(): void {
    this.speedMultiplier = this.speedMultiplier === 1 ? 2 : 1;
    this.emit('stateChanged');
  }

  public skipTutorial(): void {
    if (!this.tutorialActive) return;
    this.tutorialActive = false;
    this.tutorialStep = 3;
    this.emit('toast', 'Tutorial skipped — full canal command active!');
    this.emit('stateChanged');
  }

  public dismissConcept(): void {
    if (!this.activeConcept) return;
    this.activeConcept = null;
    this.paused = false;
    this.emit('stateChanged');
  }

  public triggerConceptOnce(concept: ConceptId): void {
    if (this.seenConcepts.has(concept)) return;
    if (this.screen !== 'playing') return;
    this.seenConcepts.add(concept);
    this.activeConcept = concept;
    this.paused = true;
    this.emit('conceptTriggered', concept);
    this.emit('stateChanged');
  }

  public cycleLock(lockId: LockId): LockMode | null {
    const lock = this.locks[lockId];
    if (!lock) return null;
    const order: LockMode[] = ['open', 'timed', 'closed'];
    const idx = order.indexOf(lock.mode);
    lock.mode = order[(idx + 1) % order.length];
    lock.cycleTimer = 0;
    lock.isPassable = lock.mode === 'open' || lock.mode === 'timed';

    this.emit('lockCycled', lock);

    const modeName =
      lock.mode === 'open'
        ? 'OPEN (Instant Pass)'
        : lock.mode === 'timed'
          ? 'TIMED CYCLE (Safe in Floods)'
          : 'CLOSED (Halted)';
    this.emit('toast', `${lock.name}: ${modeName}`);

    if (this.tutorialActive && this.tutorialStep === 1) {
      this.tutorialStep = 2;
      // Ensure the tutorial barge can finish cleanly
      if (lock.mode === 'closed') {
        lock.mode = 'timed';
        lock.isPassable = true;
      }
      this.emit('toast', 'Great! Lock set to Timed Cycle — watch your barge deliver!');
    } else if (!this.tutorialActive) {
      this.triggerConceptOnce('lock_gates');
    }

    this.emit('stateChanged');
    return lock.mode;
  }

  public dredgeCanal(edgeId: EdgeId): boolean {
    const edge = this.edges[edgeId];
    if (!edge || !edge.blocked || edge.dredgingProgress > 0) return false;
    if (this.silver < DREDGE_COST) {
      this.emit('toast', `Need ${DREDGE_COST} Silver to dredge ${edge.name}.`);
      return false;
    }
    this.silver -= DREDGE_COST;
    edge.dredgingProgress = 0.01;
    this.emit('dredgeStarted', edge);
    this.emit('toast', `Emergency dredging started on ${edge.name} (-${DREDGE_COST} Ag)`);
    this.emit('stateChanged');
    return true;
  }

  public dispatchToCity(
    cityId: NodeId,
    overrideBarge?: BargeType,
    overridePaddy?: NodeId | null
  ): boolean {
    if (this.screen !== 'playing') return false;
    const city = this.nodes[cityId];
    if (!city || city.role !== 'city') return false;

    const bargeType = overrideBarge ?? this.selectedBarge;
    const spec = BARGE_SPECS[bargeType];

    if (this.silver < spec.cost) {
      this.emit('toast', `Not enough Silver (${spec.cost} Ag needed for ${spec.label}).`);
      return false;
    }

    // Choose origin paddy: explicit selection or best available shortest route
    const candidatePaddies: NodeId[] =
      overridePaddy && this.nodes[overridePaddy]?.role === 'paddy'
        ? [overridePaddy]
        : this.selectedPaddy
          ? [this.selectedPaddy]
          : this.pickOrderedPaddies(cityId);

    let chosenOrigin: NodeId | null = null;
    let chosenRoute: EdgeId[] | null = null;

    for (const pId of candidatePaddies) {
      const paddy = this.nodes[pId];
      if ((paddy.dispatchCooldown ?? 0) > 0.05) continue;
      const route = findBestRoute(pId, cityId, this.edges, this.locks);
      if (route) {
        chosenOrigin = pId;
        chosenRoute = route;
        break;
      }
    }

    if (!chosenOrigin || !chosenRoute) {
      // Check if all paddies are on brief cooldown vs blocked
      const anyOnCooldown = PADDY_IDS.some((p) => (this.nodes[p].dispatchCooldown ?? 0) > 0.05);
      if (anyOnCooldown) {
        this.emit('toast', 'Loading rice sacks at the wharf... ready in a moment!');
      } else {
        this.emit('toast', `No open route to ${city.name}! Dredge a blocked canal.`);
      }
      return false;
    }

    const barge = this.createBargeInternal(chosenOrigin, cityId, bargeType, 0);
    if (!barge) return false;

    this.silver -= spec.cost;
    this.nodes[chosenOrigin].dispatchCooldown = 1.65;
    this.selectedPaddy = null;

    this.emit('bargeDispatched', barge);

    if (this.tutorialActive && this.tutorialStep === 0) {
      this.tutorialStep = 1;
      this.emit('toast', 'Barge dispatched! Now click the West Lock Gate to schedule it.');
    }

    this.emit('stateChanged');
    return true;
  }

  private pickOrderedPaddies(cityId: NodeId): NodeId[] {
    if (cityId === 'jiankang') return ['suzhou', 'hangzhou'];
    if (cityId === 'runzhou') return ['hangzhou', 'suzhou'];
    // For Chuzhou (center), pick whichever paddy is off cooldown or alternating
    const suzCd = this.nodes.suzhou.dispatchCooldown ?? 0;
    const hanCd = this.nodes.hangzhou.dispatchCooldown ?? 0;
    return suzCd <= hanCd ? ['suzhou', 'hangzhou'] : ['hangzhou', 'suzhou'];
  }

  public getPreviewRoute(cityId: NodeId): EdgeId[] | null {
    const origins = this.selectedPaddy
      ? [this.selectedPaddy]
      : this.pickOrderedPaddies(cityId);
    for (const p of origins) {
      const route = findBestRoute(p, cityId, this.edges, this.locks);
      if (route) return route;
    }
    return null;
  }

  public step(rawDt: number): void {
    const dt = Math.min(0.1, Math.max(0, rawDt));
    if (dt <= 0) return;

    // Title screen ambient demo animation
    if (this.screen === 'title') {
      this.stepDemo(dt);
      return;
    }

    if (this.screen !== 'playing' || this.paused) {
      return;
    }

    const simDt = dt * this.speedMultiplier;
    const seasonCfg = getSeasonForDay(Math.floor(this.dayFloat));

    // Advance lock timers
    for (const lock of Object.values(this.locks)) {
      if (lock.mode === 'open') {
        lock.isPassable = true;
      } else if (lock.mode === 'closed') {
        lock.isPassable = false;
      } else {
        lock.cycleTimer = (lock.cycleTimer + simDt) % lock.cyclePeriod;
        // Passable for the first 58% of each timed cycle
        lock.isPassable = lock.cycleTimer < lock.cyclePeriod * 0.58;
      }
    }

    // Advance paddy cooldowns
    for (const pId of PADDY_IDS) {
      const p = this.nodes[pId];
      if ((p.dispatchCooldown ?? 0) > 0) {
        p.dispatchCooldown = Math.max(0, (p.dispatchCooldown ?? 0) - simDt);
      }
    }

    // Advance dredging progress
    for (const edge of Object.values(this.edges)) {
      if (edge.blocked && edge.dredgingProgress > 0) {
        edge.dredgingProgress += simDt / DREDGE_DURATION_SEC;
        if (edge.dredgingProgress >= 1) {
          edge.blocked = false;
          edge.dredgingProgress = 0;
          this.score += 60;
          this.emit('dredgeCompleted', edge);
          this.emit('toast', `${edge.name} cleared and navigable!`);
        }
      }
    }

    // Advance barges
    this.stepBarges(simDt, seasonCfg.id);

    // During tutorial steps 0-2, freeze day clock and city depletion so learners aren't pressured
    if (this.tutorialActive && this.tutorialStep < 3) {
      this.emit('stateChanged');
      return;
    }

    // Passive imperial tax stipend (+3 Silver every 5s so players never soft-lock)
    this.stipendAccumulator += simDt;
    if (this.stipendAccumulator >= 5.0) {
      this.stipendAccumulator -= 5.0;
      this.silver += 4;
    }

    // Advance campaign day & check season transitions
    const prevDay = Math.floor(this.dayFloat);
    this.dayFloat = Math.min(MAX_DAYS, this.dayFloat + simDt * DAYS_PER_SECOND);
    const currDay = Math.floor(this.dayFloat);

    if (currDay !== prevDay) {
      this.onDayAdvanced(currDay);
    }

    // Deplete city granaries
    for (const cId of CITY_IDS) {
      const city = this.nodes[cId];
      const rate = (city.depletionRate ?? 1.5) * seasonCfg.consumptionMult;
      city.granary = Math.max(0, (city.granary ?? 0) - rate * simDt);
      if (city.granary <= 0) {
        this.endCampaign(false, city.name);
        return;
      }
    }

    // Check victory
    if (this.dayFloat >= MAX_DAYS) {
      this.endCampaign(true, null);
      return;
    }

    this.emit('stateChanged');
  }

  private stepDemo(dt: number): void {
    for (let i = this.barges.length - 1; i >= 0; i--) {
      const b = this.barges[i];
      const edge = this.edges[b.routeEdges[b.edgeIndex]];
      const speed = BARGE_SPECS[b.type].baseSpeed * 0.65;
      b.edgeProgress += (speed * dt) / Math.max(1, edge.length);
      if (b.edgeProgress >= 1) {
        b.edgeIndex++;
        b.edgeProgress = 0;
        if (b.edgeIndex >= b.routeEdges.length) {
          this.barges.splice(i, 1);
          continue;
        }
      }
      const currEdge = this.edges[b.routeEdges[b.edgeIndex]];
      const sample = samplePolyline(currEdge.waypoints, b.edgeProgress);
      b.x = sample.x;
      b.y = sample.y;
      b.angle = sample.angle;
    }

    this.demoSpawnTimer += dt;
    if (this.demoSpawnTimer >= 3.2 && this.barges.length < 4) {
      this.demoSpawnTimer = 0;
      const origins: NodeId[] = ['suzhou', 'hangzhou'];
      const dests: NodeId[] = ['jiankang', 'chuzhou', 'runzhou'];
      const origin = origins[Math.floor(Math.random() * origins.length)];
      const dest = dests[Math.floor(Math.random() * dests.length)];
      const type: BargeType = Math.random() > 0.5 ? 'heavy' : 'light';
      this.createBargeInternal(origin, dest, type, 0);
    }
  }

  private stepBarges(dt: number, seasonId: SeasonId): void {
    for (let i = this.barges.length - 1; i >= 0; i--) {
      const barge = this.barges[i];
      const edgeId = barge.routeEdges[barge.edgeIndex];
      const edge = this.edges[edgeId];
      const spec = BARGE_SPECS[barge.type];

      if (barge.floodWarningTimer > 0) {
        barge.floodWarningTimer = Math.max(0, barge.floodWarningTimer - dt);
      }

      // If current edge became blocked ahead of barge, pause until dredged
      if (edge.blocked && barge.edgeProgress < 0.45) {
        continue;
      }

      let speed = spec.baseSpeed;
      if (seasonId === 'summer') {
        speed *= barge.floodDamaged ? 0.55 : 1.12;
      } else if (seasonId === 'autumn') {
        speed *= spec.lowWaterFactor;
      } else if (seasonId === 'winter') {
        speed *= 0.96;
      }

      const prevT = barge.edgeProgress;
      let nextT = prevT + (speed * dt) / Math.max(1, edge.length);

      // Lock gate interaction
      barge.waitingAtLock = null;
      if (edge.lockId) {
        const lock = this.locks[edge.lockId];
        const stopT = Math.max(0.05, lock.t - 0.1);
        if (prevT <= stopT && nextT >= stopT) {
          if (!lock.isPassable) {
            nextT = stopT;
            barge.waitingAtLock = lock.id;
          } else if (
            seasonId === 'summer' &&
            lock.mode === 'open' &&
            spec.floodRiskOpenLock &&
            !barge.floodDamaged
          ) {
            // Heavy barge entered an open lock during flood surge!
            barge.floodDamaged = true;
            barge.floodWarningTimer = 2.8;
            barge.grainAmount = Math.round(barge.grainAmount * 0.72);
            this.emit('bargeFloodDamaged', barge);
            this.emit(
              'toast',
              `Flood surge damaged a Heavy Barge at ${lock.name}! Use Timed Cycle locks.`
            );
          }
        }
      }

      barge.edgeProgress = nextT;

      if (barge.edgeProgress >= 1) {
        barge.edgeIndex++;
        barge.edgeProgress = 0;
        if (barge.edgeIndex >= barge.routeEdges.length) {
          this.completeDelivery(barge);
          this.barges.splice(i, 1);
          continue;
        }
      }

      const activeEdge = this.edges[barge.routeEdges[barge.edgeIndex]];
      const sample = samplePolyline(activeEdge.waypoints, barge.edgeProgress);
      barge.x = sample.x;
      barge.y = sample.y;
      barge.angle = sample.angle;
    }
  }

  private completeDelivery(barge: BargeEntity): void {
    const city = this.nodes[barge.destination];
    const before = city.granary ?? 0;
    const maxG = city.maxGranary ?? 100;
    const grainAdded = barge.grainAmount;
    city.granary = Math.min(maxG, before + grainAdded);
    city.deliveriesReceived = (city.deliveriesReceived ?? 0) + 1;

    const onTimeBonus = before < 35;
    const silverEarned = barge.silverReward + (onTimeBonus ? 10 : 0);
    this.silver += silverEarned;
    this.totalSilverEarned += silverEarned;
    this.deliveries += 1;
    this.score += grainAdded * 4 + silverEarned * 2;

    this.emit('bargeDelivered', {
      barge,
      city,
      grainAdded,
      silverEarned,
      onTimeBonus,
    });

    if (this.tutorialActive && this.tutorialStep === 2) {
      this.tutorialStep = 3;
      this.tutorialActive = false;
      this.emit(
        'toast',
        'Tutorial complete! Keep all three fortified cities supplied across all four seasons.'
      );
      this.triggerConceptOnce('barge_tonnage');
    }
  }

  private onDayAdvanced(currDay: number): void {
    const newSeasonCfg = getSeasonForDay(currDay);
    if (newSeasonCfg.id !== this.season) {
      this.season = newSeasonCfg.id;
      this.score += 150;
      this.emit('seasonChanged', this.season);

      if (this.season === 'summer') {
        this.triggerConceptOnce('flood_surge');
      } else if (this.season === 'autumn') {
        this.triggerConceptOnce('low_water_bottlenecks');
      }
    }

    // Scheduled historical siltation / flood debris events
    if (currDay === 40 && !this.triggeredSiltDays.has(40)) {
      this.triggeredSiltDays.add(40);
      this.blockCanal('zhenjiang_jiankang');
    } else if (currDay === 74 && !this.triggeredSiltDays.has(74)) {
      this.triggeredSiltDays.add(74);
      this.blockCanal('yangzhou_runzhou');
    } else if (currDay === 102 && !this.triggeredSiltDays.has(102)) {
      this.triggeredSiltDays.add(102);
      this.blockCanal('huaiyin_chuzhou');
    }
  }

  private blockCanal(edgeId: EdgeId): void {
    const edge = this.edges[edgeId];
    if (!edge || edge.blocked) return;
    edge.blocked = true;
    edge.dredgingProgress = 0;
    this.emit('canalBlocked', edge);
    this.emit(
      'toast',
      `Alert: Silt & flood debris blocked ${edge.name}! Click it to dredge (${DREDGE_COST} Ag).`
    );
    this.triggerConceptOnce('emergency_dredging');
  }

  private endCampaign(victory: boolean, failedCity: string | null): void {
    this.screen = 'gameover';
    this.victory = victory;
    this.failedCity = failedCity;
    if (victory) {
      const avgGranary =
        CITY_IDS.reduce((acc, id) => acc + (this.nodes[id].granary ?? 0), 0) /
        CITY_IDS.length;
      this.score += Math.round(avgGranary * 10 + this.silver * 3);
    }
    this.emit('campaignEnded', { victory, failedCity });
    this.emit('stateChanged');
  }

  public getSnapshot(): SimulationSnapshot {
    const lowestGranary = Math.round(
      Math.min(...CITY_IDS.map((id) => this.nodes[id].granary ?? 0))
    );
    const blockedCanals = Object.values(this.edges).filter((e) => e.blocked).length;
    return {
      screen: this.screen,
      victory: this.victory,
      failedCity: this.failedCity,
      score: Math.round(this.score),
      lives: this.screen === 'gameover' && !this.victory ? 0 : 1,
      day: Math.min(MAX_DAYS, Math.floor(this.dayFloat)),
      maxDays: MAX_DAYS,
      season: this.season,
      silver: Math.floor(this.silver),
      totalSilverEarned: Math.floor(this.totalSilverEarned),
      deliveries: this.deliveries,
      selectedBarge: this.selectedBarge,
      selectedPaddy: this.selectedPaddy,
      paused: this.paused,
      speedMultiplier: this.speedMultiplier,
      tutorialActive: this.tutorialActive,
      tutorialStep: this.tutorialStep,
      activeConcept: this.activeConcept,
      player: {
        activeBarges: this.barges.length,
        blockedCanals,
        lowestGranary,
      },
    };
  }
}

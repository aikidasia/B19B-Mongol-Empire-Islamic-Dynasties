import EventEmitter from 'eventemitter3';
import {
  CONCEPT_POPUPS,
  createInitialColumns,
  createInitialOases,
  createInitialPatrols,
  createInitialSandstorms,
  getColumnPosition,
  interpolateWaypoints,
  MAX_CAMPAIGN_DAYS,
  TARGET_WINDOW_END,
  TARGET_WINDOW_START,
  TUTORIAL_STEPS,
} from '../data/campaignData';
import {
  BorderPatrol,
  CampaignEventLog,
  CampaignSnapshot,
  ColumnId,
  ColumnState,
  ConceptPopupData,
  ConceptPopupId,
  GameScreen,
  OasisNode,
  PaceMode,
  SandstormZone,
  ScoutDispatch,
} from '../types';

export interface EngineEvents {
  change: (snapshot: CampaignSnapshot) => void;
  sfx: (key: 'click' | 'day_advance' | 'dispatch' | 'water' | 'sandstorm' | 'patrol' | 'victory' | 'defeat') => void;
  waterRefill: (payload: { columnId: ColumnId; oasisId: string; amount: number }) => void;
}

export class CampaignEngine extends EventEmitter<EngineEvents> {
  private screen: GameScreen = 'title';
  private day = 1;
  private selectedColumnId: ColumnId = 'center';
  private columns: ColumnState[] = [];
  private oases: OasisNode[] = [];
  private dispatches: ScoutDispatch[] = [];
  private sandstorms: SandstormZone[] = [];
  private patrols: BorderPatrol[] = [];
  private seenPopups = new Set<ConceptPopupId>();
  private popupQueue: ConceptPopupId[] = [];
  private activePopup: ConceptPopupData | null = null;
  private tutorialStep: number | null = null;
  private ledgerOpen = false;
  private score = 0;
  private endReason = '';
  private endSummary = '';
  private recentLog: CampaignEventLog[] = [];
  private dispatchesUsedToday = 0;
  private readonly maxDispatchesPerDay = 2;
  private dispatchCounter = 0;
  private simAccumulator = 0;

  constructor() {
    super();
    this.resetData();
  }

  private resetData(): void {
    this.day = 1;
    this.selectedColumnId = 'center';
    this.columns = createInitialColumns();
    this.oases = createInitialOases();
    this.dispatches = [];
    this.sandstorms = createInitialSandstorms();
    this.patrols = createInitialPatrols();
    this.seenPopups.clear();
    this.popupQueue = [];
    this.activePopup = null;
    this.ledgerOpen = false;
    this.score = 0;
    this.endReason = '';
    this.endSummary = '';
    this.dispatchesUsedToday = 0;
    this.recentLog = [
      {
        day: 1,
        title: 'Campaign Launched',
        detail: 'Three independent columns depart across the Kyzylkum Desert toward the River Flank Crossing.',
        severity: 'info',
      },
    ];
    this.recomputeProjections();
  }

  public startNewCampaign(showTutorial = true): void {
    this.resetData();
    this.screen = 'playing';
    this.tutorialStep = showTutorial ? 0 : null;
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public replayCampaign(): void {
    this.startNewCampaign(false);
  }

  public selectColumn(id: ColumnId): void {
    if (this.selectedColumnId === id) return;
    this.selectedColumnId = id;
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public setColumnPace(id: ColumnId, pace: PaceMode): void {
    if (this.screen !== 'playing') return;
    const col = this.columns.find((c) => c.id === id);
    if (!col || col.arrivedDay !== null) return;
    col.pace = pace;
    this.recomputeProjections();
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public toggleRationing(id: ColumnId): void {
    if (this.screen !== 'playing') return;
    const col = this.columns.find((c) => c.id === id);
    if (!col || col.arrivedDay !== null) return;
    col.rationing = !col.rationing;
    if (col.rationing) {
      this.queueConceptPopup('water_rationing');
    }
    this.recomputeProjections();
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public openTutorial(): void {
    this.tutorialStep = 0;
    this.ledgerOpen = false;
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public advanceTutorial(): void {
    if (this.tutorialStep === null) return;
    this.emit('sfx', 'click');
    if (this.tutorialStep + 1 < TUTORIAL_STEPS.length) {
      this.tutorialStep += 1;
    } else {
      this.tutorialStep = null;
      this.flushPopupQueue();
    }
    this.emitChange();
  }

  public skipTutorial(): void {
    this.tutorialStep = null;
    this.emit('sfx', 'click');
    this.flushPopupQueue();
    this.emitChange();
  }

  public triggerConceptPopup(id: ConceptPopupId, force = false): void {
    if (!force && this.seenPopups.has(id)) return;
    this.seenPopups.add(id);
    if (this.tutorialStep !== null || this.activePopup !== null) {
      if (!this.popupQueue.includes(id)) {
        this.popupQueue.push(id);
      }
      return;
    }
    this.activePopup = CONCEPT_POPUPS[id];
    this.emitChange();
  }

  private queueConceptPopup(id: ConceptPopupId): void {
    this.triggerConceptPopup(id, false);
  }

  public dismissPopup(): void {
    this.activePopup = null;
    this.emit('sfx', 'click');
    this.flushPopupQueue();
    this.emitChange();
  }

  private flushPopupQueue(): void {
    if (this.tutorialStep !== null || this.activePopup !== null) return;
    const nextId = this.popupQueue.shift();
    if (nextId) {
      this.activePopup = CONCEPT_POPUPS[nextId];
    }
  }

  public setLedgerOpen(open: boolean): void {
    this.ledgerOpen = open;
    this.emit('sfx', 'click');
    this.emitChange();
  }

  public getNextUnscoutedOasis(columnId: ColumnId): OasisNode | null {
    return (
      this.oases.find((o) => o.columnId === columnId && !o.visited && !o.scouted) ??
      this.oases.find((o) => o.columnId === columnId && !o.visited && !o.bonusUnlocked) ??
      null
    );
  }

  public estimateInterceptRisk(fromPos: { x: number; y: number }, toPos: { x: number; y: number }): 'low' | 'moderate' | 'high' {
    let minDist = 999;
    for (const p of this.patrols) {
      // Sample midpoint and destination
      const midX = (fromPos.x + toPos.x) * 0.5;
      const midY = (fromPos.y + toPos.y) * 0.5;
      const dMid = Math.hypot(p.pos.x - midX, p.pos.y - midY);
      const dTo = Math.hypot(p.pos.x - toPos.x, p.pos.y - toPos.y);
      minDist = Math.min(minDist, dMid, dTo);
    }
    if (minDist < 0.095) return 'high';
    if (minDist < 0.17) return 'moderate';
    return 'low';
  }

  public sendScoutDispatch(fromColumnId: ColumnId, kind: 'scout_oasis' | 'sync_relay'): boolean {
    if (this.screen !== 'playing') return false;
    if (this.dispatchesUsedToday >= this.maxDispatchesPerDay) return false;

    const fromCol = this.columns.find((c) => c.id === fromColumnId);
    if (!fromCol || fromCol.arrivedDay !== null) return false;

    const fromPos = getColumnPosition(fromCol);
    let targetId = '';
    let toPos = { x: 0.5, y: 0.5 };

    if (kind === 'scout_oasis') {
      const oasis = this.getNextUnscoutedOasis(fromColumnId);
      if (!oasis) return false;
      targetId = oasis.id;
      toPos = { ...oasis.pos };
    } else {
      // Sync relay to the column furthest in projected arrival from fromCol
      const others = this.columns.filter((c) => c.id !== fromColumnId && c.arrivedDay === null);
      if (others.length === 0) return false;
      others.sort(
        (a, b) =>
          Math.abs(b.projectedArrivalDay - fromCol.projectedArrivalDay) -
          Math.abs(a.projectedArrivalDay - fromCol.projectedArrivalDay)
      );
      const targetCol = others[0];
      targetId = targetCol.id;
      toPos = getColumnPosition(targetCol);
    }

    const risk = this.estimateInterceptRisk(fromPos, toPos);
    const dispatch: ScoutDispatch = {
      id: `disp_${++this.dispatchCounter}`,
      fromColumnId,
      kind,
      targetId,
      fromPos,
      toPos,
      daysTotal: 1,
      daysElapsed: 0,
      status: 'en_route',
      interceptRisk: risk,
    };

    this.dispatches.push(dispatch);
    this.dispatchesUsedToday += 1;
    this.pushLog(
      kind === 'scout_oasis' ? 'Oasis Scout Sent' : 'Sync Relay Dispatched',
      `${fromCol.shortName} sent a relay rider (${risk} patrol risk).`,
      'info'
    );
    this.queueConceptPopup('scout_dispatch');
    this.emit('sfx', 'dispatch');
    this.emitChange();
    return true;
  }

  public advanceDay(): void {
    if (this.screen !== 'playing') return;
    if (this.tutorialStep !== null) {
      this.tutorialStep = null;
    }

    this.day += 1;
    this.dispatchesUsedToday = 0;

    // 1. Move border patrols along their routes
    for (const patrol of this.patrols) {
      patrol.phase = (patrol.phase + 0.24) % 1;
      const loop = [...patrol.route, patrol.route[0]];
      patrol.pos = interpolateWaypoints(loop, patrol.phase);
    }

    // 2. Check active sandstorms
    const activeStorms = this.sandstorms.filter((s) => this.day >= s.startDay && this.day <= s.endDay);
    const warningStorms = this.sandstorms.filter((s) => this.day === s.warningDay);

    if (warningStorms.length > 0) {
      this.pushLog(
        'Sandstorm Forecast',
        `${warningStorms[0].name} approaches tomorrow! Consider holding affected columns to save water.`,
        'warn'
      );
    }
    if (activeStorms.length > 0) {
      this.emit('sfx', 'sandstorm');
      this.queueConceptPopup('sandstorm');
      this.pushLog(
        'Sandstorm Sweeps Dunes',
        `${activeStorms[0].name} reduces march speed and increases water loss unless sheltered.`,
        'danger'
      );
    }

    // 3. Resolve en-route scout dispatches
    for (const d of this.dispatches) {
      if (d.status !== 'en_route') continue;
      d.daysElapsed += 1;
      if (d.daysElapsed >= d.daysTotal) {
        // Deterministic patrol interception check based on risk & day
        const intercepted =
          d.interceptRisk === 'high' ||
          (d.interceptRisk === 'moderate' && (this.day + this.dispatchCounter) % 3 === 0);

        if (intercepted) {
          d.status = 'intercepted';
          this.emit('sfx', 'patrol');
          this.queueConceptPopup('border_patrol');
          this.pushLog(
            'Relay Intercepted!',
            'A roving border patrol forced our relay rider to turn back. Wait for patrols to shift!',
            'danger'
          );
        } else {
          d.status = 'completed';
          if (d.kind === 'scout_oasis') {
            const oasis = this.oases.find((o) => o.id === d.targetId);
            if (oasis) {
              oasis.scouted = true;
              if (!oasis.bonusUnlocked) {
                oasis.bonusUnlocked = true;
                const bonus = Math.round(oasis.maxCapacity * 0.2);
                oasis.maxCapacity += bonus;
                oasis.remainingWater += bonus;
              }
              this.score += 75;
              this.pushLog(
                'Oasis Scouted',
                `${oasis.name} surveyed! Exact water confirmed (${oasis.remainingWater} units) with hidden cistern bonus.`,
                'good'
              );
            }
          } else {
            const targetCol = this.columns.find((c) => c.id === d.targetId);
            const fromCol = this.columns.find((c) => c.id === d.fromColumnId);
            if (targetCol && fromCol) {
              targetCol.syncBonusDays = 2;
              fromCol.syncBonusDays = 2;
              targetCol.morale = Math.min(100, targetCol.morale + 10);
              fromCol.morale = Math.min(100, fromCol.morale + 8);
              this.score += 80;
              this.pushLog(
                'Columns Synchronized',
                `Relay rider linked ${fromCol.shortName} & ${targetCol.shortName} (+morale & steady march for 2 days).`,
                'good'
              );
            }
          }
        }
      }
    }
    // Keep only recent dispatches for visual trails
    this.dispatches = this.dispatches.filter((d) => d.status === 'en_route' || d.daysElapsed <= 1);

    // 4. Advance each column
    let anyWaterRefill = false;
    let anyPatrolDelay = false;

    for (const col of this.columns) {
      const inStorm = activeStorms.some((s) => s.affectedColumns.includes(col.id)) && col.arrivedDay === null;
      col.inSandstorm = inStorm;
      col.delayedByPatrol = false;

      if (col.arrivedDay !== null) {
        // Waiting at convergence staging point burns small standby water
        const standbyWater = col.rationing ? 4 : 6;
        col.water = Math.max(0, col.water - standbyWater);
        continue;
      }

      const { speed, waterUse, moraleDelta } = this.computeDailyRates(col, inStorm);
      const prevProgress = col.progress;

      // Check border patrol proximity near eastern desert
      const posBefore = getColumnPosition(col);
      let actualSpeed = speed;
      if (col.pace !== 'hold') {
        for (const p of this.patrols) {
          if (Math.hypot(p.pos.x - posBefore.x, p.pos.y - posBefore.y) < p.dangerRadius) {
            actualSpeed *= 0.72;
            col.delayedByPatrol = true;
            anyPatrolDelay = true;
          }
        }
      }

      col.distanceTraveled = Math.min(col.totalDistance, col.distanceTraveled + actualSpeed);
      col.progress = col.distanceTraveled / col.totalDistance;
      col.water = Math.max(0, col.water - waterUse);
      col.morale = Math.max(30, Math.min(100, col.morale + moraleDelta));
      if (col.syncBonusDays > 0) col.syncBonusDays -= 1;

      // Check Oasis replenishment when crossing or resting at an oasis
      for (const oasis of this.oases) {
        if (oasis.columnId !== col.id || oasis.remainingWater <= 0) continue;
        const crossed = prevProgress < oasis.routeProgress && col.progress >= oasis.routeProgress;
        const nearby = Math.abs(col.progress - oasis.routeProgress) <= 0.06;
        if (crossed || nearby) {
          oasis.scouted = true;
          oasis.visited = true;
          const needed = col.maxWater - col.water;
          if (needed > 0) {
            const drawn = Math.min(needed, oasis.remainingWater);
            col.water += drawn;
            oasis.remainingWater -= drawn;
            anyWaterRefill = true;
            this.score += 40;
            this.emit('waterRefill', { columnId: col.id, oasisId: oasis.id, amount: Math.round(drawn) });
            this.pushLog(
              'Oasis Replenishment',
              `${col.shortName} drew +${Math.round(drawn)} water at ${oasis.name} (${Math.round(oasis.remainingWater)} left).`,
              'good'
            );
          }
        }
      }

      // Check Arrival at Convergence Crossing
      if (col.progress >= 1 && col.arrivedDay === null) {
        col.arrivedDay = this.day;
        col.pace = 'hold';
        const inWindow = this.day >= TARGET_WINDOW_START && this.day <= TARGET_WINDOW_END;
        this.pushLog(
          `${col.shortName} Reached Crossing!`,
          inWindow
            ? `Arrived on Day ${this.day} — right inside the Days ${TARGET_WINDOW_START}–${TARGET_WINDOW_END} target window!`
            : `Arrived on Day ${this.day}. Holding position at the river flank.`,
          inWindow ? 'good' : 'warn'
        );
      }
    }

    if (anyWaterRefill) {
      this.emit('sfx', 'water');
    } else if (anyPatrolDelay) {
      this.emit('sfx', 'patrol');
      this.queueConceptPopup('border_patrol');
    } else {
      this.emit('sfx', 'day_advance');
    }

    // 5. Progressive educational pop-ups on milestone days
    if (this.day === 2) {
      this.queueConceptPopup('river_boom');
    } else if (this.day === 3) {
      this.queueConceptPopup('scout_dispatch');
    } else if (this.day === 7) {
      this.queueConceptPopup('border_patrol');
    } else if (this.day === 9) {
      this.queueConceptPopup('logistics_ledger');
    }

    // Trigger water rationing tip if any column drops under 48% water
    if (this.columns.some((c) => c.water < 48 && c.arrivedDay === null)) {
      this.queueConceptPopup('water_rationing');
    }

    this.recomputeProjections();

    // 6. Check Win / Loss conditions
    this.evaluateCampaignOutcome();
    this.emitChange();
  }

  private computeDailyRates(
    col: ColumnState,
    inStorm: boolean
  ): { speed: number; waterUse: number; moraleDelta: number } {
    let baseSpeed = 0.96;
    let baseWater = 11.5;
    let moraleDelta = 0;

    if (col.pace === 'hold') {
      baseSpeed = 0;
      baseWater = 5.5;
      moraleDelta = +4;
    } else if (col.pace === 'forced') {
      baseSpeed = 1.38;
      baseWater = 16.5;
      moraleDelta = -5;
    } else {
      // normal
      baseSpeed = 0.96;
      baseWater = 11.5;
      moraleDelta = +1;
    }

    if (col.rationing) {
      baseWater *= 0.65; // Saves 35% water
      baseSpeed *= 0.88; // Slight speed trade-off
      moraleDelta -= 2;
    }

    if (col.syncBonusDays > 0 && col.pace !== 'hold') {
      baseSpeed *= 1.08;
    }

    if (inStorm) {
      if (col.pace === 'hold') {
        // Sheltering in a storm prevents extra water loss!
        moraleDelta -= 1;
      } else {
        baseSpeed *= 0.45;
        baseWater *= 1.4;
        moraleDelta -= 6;
      }
    }

    // Low morale slightly reduces march speed
    if (col.morale < 50 && col.pace !== 'hold') {
      baseSpeed *= 0.9;
    }

    return {
      speed: Number(baseSpeed.toFixed(2)),
      waterUse: Number(baseWater.toFixed(1)),
      moraleDelta,
    };
  }

  private recomputeProjections(): void {
    for (const col of this.columns) {
      const activeStorm = this.sandstorms.some(
        (s) => this.day >= s.startDay && this.day <= s.endDay && s.affectedColumns.includes(col.id)
      );
      const rates = this.computeDailyRates(col, activeStorm);
      col.dailySpeed = rates.speed;
      col.dailyWaterUse = rates.waterUse;

      if (col.arrivedDay !== null) {
        col.projectedArrivalDay = col.arrivedDay;
      } else {
        const remainingDist = Math.max(0, col.totalDistance - col.distanceTraveled);
        // If currently holding, estimate projection using normal speed after 1 hold day
        const effectiveSpeed = rates.speed > 0.05 ? rates.speed : 0.96;
        const holdOffset = col.pace === 'hold' ? 1 : 0;
        const daysNeeded = Math.ceil(remainingDist / effectiveSpeed) + holdOffset;
        col.projectedArrivalDay = Math.min(MAX_CAMPAIGN_DAYS + 2, this.day + daysNeeded);
      }
    }
  }

  private evaluateCampaignOutcome(): void {
    // Check dehydration failure
    const dryCol = this.columns.find((c) => c.water <= 0);
    if (dryCol) {
      this.screen = 'defeat';
      this.endReason = `${dryCol.name} Ran Out of Water`;
      this.endSummary = `${dryCol.name} exhausted its water reserves on Day ${this.day} before completing the desert crossing. Try toggling Water Rationing earlier, sheltering during sandstorms, or sending relay scouts to unlock hidden oasis cisterns.`;
      this.emit('sfx', 'defeat');
      return;
    }

    // Check if all 3 columns have arrived
    const allArrived = this.columns.every((c) => c.arrivedDay !== null);
    if (allArrived) {
      const arrivalDays = this.columns.map((c) => c.arrivedDay as number);
      const minDay = Math.min(...arrivalDays);
      const maxDay = Math.max(...arrivalDays);
      const spread = maxDay - minDay;
      const withinWindow = minDay >= TARGET_WINDOW_START && maxDay <= TARGET_WINDOW_END;

      if (spread <= 2 && withinWindow) {
        const avgWater = Math.round(this.columns.reduce((s, c) => s + c.water, 0) / 3);
        const syncBonus = spread === 0 ? 500 : spread === 1 ? 350 : 220;
        this.score += syncBonus + avgWater * 4;
        this.screen = 'victory';
        this.endReason = 'Synchronized Desert Convergence Achieved!';
        this.endSummary = `All three columns converged on the River Flank Crossing between Day ${minDay} and Day ${maxDay} (spread: ${spread} day${spread === 1 ? '' : 's'}) with an average of ${avgWater}% water remaining! By arriving together overland, you bypassed the fortified iron river booms and outflanked the citadel.`;
        this.emit('sfx', 'victory');
      } else {
        this.screen = 'defeat';
        this.endReason = withinWindow
          ? 'Arrival Spread Too Wide'
          : 'Missed Target Convergence Window';
        this.endSummary = `Your columns arrived between Day ${minDay} and Day ${maxDay} (a ${spread}-day gap). To bypass the fortified river line safely, all three columns must arrive inside Days ${TARGET_WINDOW_START}–${TARGET_WINDOW_END} within 2 days of each other.`;
        this.emit('sfx', 'defeat');
      }
      return;
    }

    // Check time limit exceeded
    if (this.day >= MAX_CAMPAIGN_DAYS) {
      this.screen = 'defeat';
      this.endReason = 'Campaign Window Expired';
      this.endSummary = `By Day ${MAX_CAMPAIGN_DAYS}, not all columns had reached the River Flank Crossing, giving the river garrison time to reinforce the desert side. Use Forced March carefully and coordinate oasis refills to stay on schedule.`;
      this.emit('sfx', 'defeat');
    }
  }

  private pushLog(title: string, detail: string, severity: CampaignEventLog['severity']): void {
    this.recentLog.unshift({ day: this.day, title, detail, severity });
    if (this.recentLog.length > 14) {
      this.recentLog.length = 14;
    }
  }

  public getSnapshot(): CampaignSnapshot {
    const etas = this.columns.map((c) => c.projectedArrivalDay);
    const minEta = Math.min(...etas);
    const maxEta = Math.max(...etas);
    const spread = maxEta - minEta;
    const allInWindow = etas.every((d) => d >= TARGET_WINDOW_START && d <= TARGET_WINDOW_END);

    let syncStatus: 'aligned' | 'drifting' | 'critical' = 'aligned';
    if (spread > 3 || maxEta > MAX_CAMPAIGN_DAYS || this.columns.some((c) => c.water < 25)) {
      syncStatus = 'critical';
    } else if (spread > 2 || !allInWindow) {
      syncStatus = 'drifting';
    }

    return {
      screen: this.screen,
      day: this.day,
      maxDays: MAX_CAMPAIGN_DAYS,
      targetWindowStart: TARGET_WINDOW_START,
      targetWindowEnd: TARGET_WINDOW_END,
      selectedColumnId: this.selectedColumnId,
      columns: this.columns.map((c) => ({ ...c })),
      oases: this.oases.map((o) => ({ ...o })),
      dispatches: this.dispatches.map((d) => ({ ...d })),
      sandstorms: this.sandstorms.map((s) => ({ ...s })),
      patrols: this.patrols.map((p) => ({ ...p, pos: { ...p.pos } })),
      activePopup: this.activePopup,
      tutorialStep: this.tutorialStep,
      ledgerOpen: this.ledgerOpen,
      score: this.score,
      syncSpread: spread,
      syncStatus,
      endReason: this.endReason,
      endSummary: this.endSummary,
      recentLog: [...this.recentLog],
      dispatchesAvailableToday: Math.max(0, this.maxDispatchesPerDay - this.dispatchesUsedToday),
    };
  }

  public sim(seconds: number): void {
    this.simAccumulator += seconds;
    // Allow deterministic stepping for tests when sim >= 1s during active play
    if (this.screen === 'playing' && this.simAccumulator >= 1.0) {
      const steps = Math.floor(this.simAccumulator);
      this.simAccumulator -= steps;
      for (let i = 0; i < steps; i++) {
        if (this.screen !== 'playing') break;
        this.advanceDay();
      }
    }
  }

  private emitChange(): void {
    this.emit('change', this.getSnapshot());
  }
}

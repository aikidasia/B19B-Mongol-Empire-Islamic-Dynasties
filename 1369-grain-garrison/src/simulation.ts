import EventEmitter from 'eventemitter3';
import {
  DECREES,
  EVENTS,
  GLOSSARY,
  IDEAL_VALUE,
  PILLAR_INFO,
  RANKS,
  SAFE_MAX,
  SAFE_MIN,
  SEASONS,
  WEIGHT_DEFS,
} from './data';
import {
  DecreeDef,
  EventDef,
  GameScreen,
  PanSide,
  PersistentRecords,
  PillarDelta,
  PillarId,
  PlacedWeight,
  RankDef,
  SeasonName,
  SeasonResolution,
  WeightType,
} from './types';

export const DEFAULT_RECORDS: PersistentRecords = {
  highScore: 0,
  bestSeasons: 0,
  highestRank: 'Junior Clerk',
  tutorialCompleted: false,
};

export const MAX_WEIGHTS_PER_PAN = 2;

export class GameSimulation extends EventEmitter {
  public screen: GameScreen = 'title';
  public seasonNumber = 1;
  public stability = 80;
  public treasury = 40;
  public score = 0;
  public basePillars: Record<PillarId, number> = { food: 38, tax: 54, cavalry: 26 };
  public activeEvent: EventDef | null = null;
  public activeDecrees: DecreeDef[] = [];
  public placedWeights: PlacedWeight[] = [];
  public selectedWeight: WeightType | null = null;
  public records: PersistentRecords = { ...DEFAULT_RECORDS };
  public seenConcepts = new Set<string>();
  public tutorialOpen = false;
  public paused = false;

  private uidCounter = 1;
  private rngSeed = 1369;
  private lastEventId: string | null = null;
  private collapseHistory: PillarId[] = [];
  private decreesUsedCount = 0;
  private victoryCelebrated = false;

  public hydrateRecords(raw: Partial<PersistentRecords> | null | undefined): void {
    if (!raw || typeof raw !== 'object') return;
    this.records = {
      highScore: Number.isFinite(raw.highScore) ? Number(raw.highScore) : 0,
      bestSeasons: Number.isFinite(raw.bestSeasons) ? Number(raw.bestSeasons) : 0,
      highestRank: typeof raw.highestRank === 'string' && raw.highestRank ? raw.highestRank : 'Junior Clerk',
      tutorialCompleted: Boolean(raw.tutorialCompleted),
    };
    this.emit('recordsChanged', this.records);
  }

  public startNewRun(showTutorialIfFirst = true): void {
    this.screen = 'playing';
    this.seasonNumber = 1;
    this.stability = 80;
    this.treasury = 40;
    this.score = 0;
    // Season 1 starts with an approachable, immediately clear puzzle: Cavalry is low (26), Food slightly tight (38), Tax solid (54).
    this.basePillars = { food: 38, tax: 54, cavalry: 26 };
    this.activeEvent = null;
    this.activeDecrees = [];
    this.placedWeights = [];
    this.selectedWeight = null;
    this.lastEventId = null;
    this.collapseHistory = [];
    this.decreesUsedCount = 0;
    this.victoryCelebrated = false;
    this.rngSeed = 1369 + (Date.now() % 997);

    this.emit('stateChanged');
    this.emit('runStarted', { showTutorial: showTutorialIfFirst && !this.records.tutorialCompleted });
  }

  public get year(): number {
    return Math.floor((this.seasonNumber - 1) / 4) + 1;
  }

  public get seasonName(): SeasonName {
    return SEASONS[(this.seasonNumber - 1) % 4];
  }

  public get currentRank(): RankDef {
    let best = RANKS[0];
    for (const r of RANKS) {
      if (this.seasonNumber >= r.minSeason) best = r;
    }
    return best;
  }

  public getUnlockedWeights(): WeightType[] {
    const types: WeightType[] = ['grain', 'tax', 'cavalry', 'trade', 'granary'];
    return types.filter((t) => this.seasonNumber >= WEIGHT_DEFS[t].unlockSeason);
  }

  public getUnlockedDecrees(): DecreeDef[] {
    return DECREES.filter((d) => this.seasonNumber >= d.unlockSeason);
  }

  public getAvailableWeightCount(type: WeightType): number {
    const def = WEIGHT_DEFS[type];
    if (this.seasonNumber < def.unlockSeason) return 0;
    const used = this.placedWeights.filter((w) => w.type === type).length;
    return Math.max(0, def.baseCount - used);
  }

  public getPlacementDelta(type: WeightType, pillar: PillarId, side: PanSide): PillarDelta {
    const def = WEIGHT_DEFS[type];
    const base = side === 'right' ? { ...def.boostEffect } : { ...def.easeEffect };
    // Add directional pan resonance so choosing WHICH beam pan to load matters mechanically
    const resonance = side === 'right' ? 4 : -4;
    base[pillar] += resonance;
    return base;
  }

  public getEffectivePillars(extraDelta?: PillarDelta): Record<PillarId, number> {
    const vals: Record<PillarId, number> = {
      food: this.basePillars.food,
      tax: this.basePillars.tax,
      cavalry: this.basePillars.cavalry,
    };

    if (this.activeEvent) {
      vals.food += this.activeEvent.effects.food;
      vals.tax += this.activeEvent.effects.tax;
      vals.cavalry += this.activeEvent.effects.cavalry;
    }

    for (const dec of this.activeDecrees) {
      vals.food += dec.effects.food;
      vals.tax += dec.effects.tax;
      vals.cavalry += dec.effects.cavalry;
    }

    for (const w of this.placedWeights) {
      const d = this.getPlacementDelta(w.type, w.pillar, w.side);
      vals.food += d.food;
      vals.tax += d.tax;
      vals.cavalry += d.cavalry;
    }

    if (extraDelta) {
      vals.food += extraDelta.food;
      vals.tax += extraDelta.tax;
      vals.cavalry += extraDelta.cavalry;
    }

    vals.food = Math.max(0, Math.min(100, Math.round(vals.food)));
    vals.tax = Math.max(0, Math.min(100, Math.round(vals.tax)));
    vals.cavalry = Math.max(0, Math.min(100, Math.round(vals.cavalry)));
    return vals;
  }

  public isPillarBalanced(val: number): boolean {
    return val >= SAFE_MIN && val <= SAFE_MAX;
  }

  public selectWeight(type: WeightType | null): void {
    if (type !== null && this.getAvailableWeightCount(type) <= 0) {
      this.selectedWeight = null;
    } else {
      this.selectedWeight = type;
    }
    this.emit('selectionChanged', this.selectedWeight);
  }

  public placeWeight(type: WeightType, pillar: PillarId, side: PanSide): boolean {
    if (this.screen !== 'playing') return false;
    if (this.getAvailableWeightCount(type) <= 0) return false;
    const onPan = this.placedWeights.filter((w) => w.pillar === pillar && w.side === side);
    if (onPan.length >= MAX_WEIGHTS_PER_PAN) return false;

    const placed: PlacedWeight = {
      uid: `w_${this.uidCounter++}`,
      type,
      pillar,
      side,
    };
    this.placedWeights.push(placed);
    if (this.getAvailableWeightCount(type) <= 0 && this.selectedWeight === type) {
      this.selectedWeight = null;
    }
    this.emit('weightPlaced', placed);
    this.emit('stateChanged');
    return true;
  }

  public removeWeight(uid: string): boolean {
    if (this.screen !== 'playing') return false;
    const idx = this.placedWeights.findIndex((w) => w.uid === uid);
    if (idx === -1) return false;
    const [removed] = this.placedWeights.splice(idx, 1);
    this.emit('weightRemoved', removed);
    this.emit('stateChanged');
    return true;
  }

  public clearPlacedWeights(): void {
    if (this.screen !== 'playing' || this.placedWeights.length === 0) return;
    this.placedWeights = [];
    this.selectedWeight = null;
    this.emit('weightsCleared');
    this.emit('stateChanged');
  }

  public canCastDecree(decreeId: string): { ok: boolean; reason?: string } {
    const def = DECREES.find((d) => d.id === decreeId);
    if (!def) return { ok: false, reason: 'Unknown decree' };
    if (this.seasonNumber < def.unlockSeason) return { ok: false, reason: `Unlocks Season ${def.unlockSeason}` };
    if (this.activeDecrees.some((d) => d.id === decreeId)) return { ok: false, reason: 'Active this season' };
    if (this.treasury < def.cost) return { ok: false, reason: `Needs ${def.cost} Tankas` };
    return { ok: true };
  }

  public castDecree(decreeId: string): boolean {
    if (this.screen !== 'playing') return false;
    const check = this.canCastDecree(decreeId);
    if (!check.ok) return false;
    const def = DECREES.find((d) => d.id === decreeId)!;
    this.treasury -= def.cost;
    this.activeDecrees.push(def);
    this.decreesUsedCount += 1;
    if (def.stabilityBonus) {
      this.stability = Math.min(100, this.stability + def.stabilityBonus);
    }
    this.emit('decreeCast', def);
    this.emit('stateChanged');
    return true;
  }

  public markConceptSeen(conceptId: string): boolean {
    if (this.seenConcepts.has(conceptId)) return false;
    this.seenConcepts.add(conceptId);
    return true;
  }

  public getGlossaryEntry(id: string) {
    return GLOSSARY.find((g) => g.id === id) ?? null;
  }

  public endSeason(): SeasonResolution | null {
    if (this.screen !== 'playing') return null;

    const pillars = this.getEffectivePillars();
    const ids: PillarId[] = ['food', 'tax', 'cavalry'];
    let balancedCount = 0;
    let stabilityDelta = 0;
    let scoreDelta = 0;
    const collapsedPillars: PillarId[] = [];

    for (const id of ids) {
      const v = pillars[id];
      if (v >= SAFE_MIN && v <= SAFE_MAX) {
        balancedCount += 1;
        stabilityDelta += 4;
        scoreDelta += 100;
        if (v >= 42 && v <= 58) {
          scoreDelta += 35; // Sweet spot bonus
        }
      } else {
        const dist = v < SAFE_MIN ? SAFE_MIN - v : v - SAFE_MAX;
        if (v <= 0 || v >= 100) {
          collapsedPillars.push(id);
          this.collapseHistory.push(id);
          stabilityDelta -= 32;
        } else {
          stabilityDelta -= Math.round(9 + dist * 0.45);
        }
      }
    }

    if (balancedCount === 3) {
      scoreDelta += 75; // Full equilibrium bonus
    }

    const treasuryDelta = this.isPillarBalanced(pillars.tax) ? 18 : pillars.tax < SAFE_MIN ? 6 : 10;

    this.stability = Math.max(0, Math.min(100, this.stability + stabilityDelta));
    this.treasury = Math.max(0, this.treasury + treasuryDelta);
    this.score += scoreDelta;

    const prevRank = this.currentRank;
    const completedSeason = this.seasonNumber;
    const completedYear = this.year;
    const completedSeasonName = this.seasonName;

    // Check collapse / game over
    let gameOver = false;
    let collapseReason: string | undefined;
    if (this.stability <= 0) {
      gameOver = true;
      collapseReason =
        collapsedPillars.length > 0
          ? `${PILLAR_INFO[collapsedPillars[0]].label} collapsed completely, overwhelming Realm Stability.`
          : 'Repeated imbalances across the three economic beams exhausted Realm Stability.';
    } else if (collapsedPillars.length >= 2) {
      gameOver = true;
      collapseReason = `Two pillars (${collapsedPillars.map((p) => PILLAR_INFO[p].shortLabel).join(' & ')}) collapsed simultaneously.`;
    }

    let promotedTo: RankDef | undefined;
    let newEvent: EventDef | undefined;
    let victoryMilestone = false;

    if (!gameOver) {
      this.seasonNumber += 1;
      const nextRank = this.currentRank;
      if (nextRank.title !== prevRank.title) {
        promotedTo = nextRank;
        this.treasury += nextRank.treasuryBonus;
        this.score += 250;
        if (nextRank.minSeason >= 12 && !this.victoryCelebrated) {
          victoryMilestone = true;
          this.victoryCelebrated = true;
        }
      }

      // Carry 55% of current balance + 45% drift toward 50 for realistic seasonal continuity
      this.basePillars = {
        food: Math.round(pillars.food * 0.55 + IDEAL_VALUE * 0.45),
        tax: Math.round(pillars.tax * 0.55 + IDEAL_VALUE * 0.45),
        cavalry: Math.round(pillars.cavalry * 0.55 + IDEAL_VALUE * 0.45),
      };
      this.placedWeights = [];
      this.activeDecrees = [];
      this.selectedWeight = null;

      // Pick next dynamic frontier event
      newEvent = this.pickNextEvent();
      this.activeEvent = newEvent;
    } else {
      this.screen = 'gameover';
    }

    // Update persistent records
    let recordsUpdated = false;
    if (this.score > this.records.highScore) {
      this.records.highScore = this.score;
      recordsUpdated = true;
    }
    if (completedSeason > this.records.bestSeasons) {
      this.records.bestSeasons = completedSeason;
      recordsUpdated = true;
    }
    const rankOrder = RANKS.map((r) => r.title);
    if (rankOrder.indexOf(this.currentRank.title) > rankOrder.indexOf(this.records.highestRank)) {
      this.records.highestRank = this.currentRank.title;
      recordsUpdated = true;
    }
    if (recordsUpdated) {
      this.emit('recordsChanged', this.records);
    }

    const lessonNote = this.buildLessonNote(pillars, balancedCount);
    const resolution: SeasonResolution = {
      seasonNumber: completedSeason,
      year: completedYear,
      seasonName: completedSeasonName,
      pillarValues: pillars,
      balancedCount,
      collapsedPillars,
      stabilityDelta,
      treasuryDelta,
      scoreDelta,
      promotedTo,
      newEvent,
      lessonNote,
      gameOver,
      victoryMilestone,
      collapseReason,
    };

    this.emit('seasonResolved', resolution);
    this.emit('stateChanged');
    return resolution;
  }

  public getEndOfRunTakeaways(): string[] {
    const notes: string[] = [];
    if (this.collapseHistory.includes('food')) {
      notes.push('Urban Food & Price Controls: Keeping staple food prices within a fair band protects city families without bankrupting farmers.');
    }
    if (this.collapseHistory.includes('tax')) {
      notes.push('Iqta Taxation: Public revenue must be steady enough to fund services, yet fair enough that taxpayers and local leaders cooperate.');
    }
    if (this.collapseHistory.includes('cavalry')) {
      notes.push('Frontier Logistics: Defense spending carries an opportunity cost—every crate sent to the border draws grain and silver from cities.');
    }
    if (this.decreesUsedCount > 0) {
      notes.push(`Emergency Policy Tools: You issued ${this.decreesUsedCount} Royal Decree${this.decreesUsedCount > 1 ? 's' : ''}, showing how reserves and audits cushion sudden shocks.`);
    }
    if (notes.length < 3) {
      notes.push('Interconnected Systems: In both medieval sultanates and modern budgets, changing one pillar always ripples into the others.');
    }
    if (notes.length < 3) {
      notes.push('Equilibrium Thinking: Sustainable balance (30–70) beats extremes—neither shortages nor overextension can last for long.');
    }
    return notes.slice(0, 3);
  }

  private nextRand(): number {
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  private pickNextEvent(): EventDef {
    const eligible = EVENTS.filter(
      (e) => (e.minSeason ?? 1) <= this.seasonNumber && e.id !== this.lastEventId
    );
    const pool = eligible.length > 0 ? eligible : EVENTS;
    const idx = Math.floor(this.nextRand() * pool.length);
    const chosen = pool[idx];
    this.lastEventId = chosen.id;
    return chosen;
  }

  private buildLessonNote(pillars: Record<PillarId, number>, balancedCount: number): string {
    if (balancedCount === 3) {
      return 'Full Equilibrium! All three beams stayed in the 30–70 zone—cities are fed, iqta taxes flow smoothly, and Indus garrisons stand ready.';
    }
    if (pillars.food < SAFE_MIN) {
      return 'City grain prices climbed too high. Releasing Grain Sacks or issuing a Fixed Grain Ceiling helps restore affordability.';
    }
    if (pillars.food > SAFE_MAX) {
      return 'Grain prices dropped too low for farmers to profit. Easing price controls (− Ease pan) keeps harvests sustainable.';
    }
    if (pillars.tax < SAFE_MIN) {
      return 'Provincial tax revenue fell short. Placing a Silver Tanka Seal or running an Iqta Tax Audit rebuilds the treasury.';
    }
    if (pillars.tax > SAFE_MAX) {
      return 'Heavy tax pressure stirred provincial discontent. Easing tax weights prevents noble rebellion.';
    }
    if (pillars.cavalry < SAFE_MIN) {
      return 'Frontier garrisons ran low on horses and fodder. Bolstering Cavalry Supply keeps trade routes safe.';
    }
    return 'Over-funding frontier garrisons strained the interior economy. Balance defense with food and tax health.';
  }
}

export const sim = new GameSimulation();

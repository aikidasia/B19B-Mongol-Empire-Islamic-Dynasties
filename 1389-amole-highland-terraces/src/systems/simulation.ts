import EventEmitter from 'eventemitter3';
import {
  deleteState,
  loadState,
  registerAutoSave,
  saveState,
} from '@pillowfort/web-kit/platform';
import {
  ARCHIVE_TIERS,
  CONCEPT_WIZARDS,
  CROPS,
  SEASONS,
  TOLL_CONFIG,
  TUTORIAL_STEPS,
} from '../data/education';
import type {
  ActiveEventType,
  CaravanState,
  ConceptWizard,
  CropType,
  ElevationZone,
  LedgerEntry,
  PlotState,
  SaveSnapshot,
  SeasonId,
  SimulationState,
  TollLevel,
} from '../types';

export interface FloatingFeedback {
  x: number;
  y: number;
  text: string;
  color: string;
}

const SAVE_KEY = 'amole_highlands_save_v1';
const HIGH_SCORE_KEY = 'amole_highlands_high_score';

const INITIAL_PLOTS: Array<{ id: number; name: string; zone: ElevationZone; x: number; y: number }> = [
  // Lower Valley (Warm, river-fed, ideal for Coffee)
  { id: 0, name: 'Riverbend Slope', zone: 'valley', x: 255, y: 735 },
  { id: 1, name: 'Emerald Meadow', zone: 'valley', x: 445, y: 845 },
  { id: 2, name: 'West Creek Terrace', zone: 'valley', x: 350, y: 465 },
  // Mid-Terrace (Sunlit stone terraces, ideal for Teff)
  { id: 3, name: 'Upper Step Terrace', zone: 'terrace', x: 840, y: 295 },
  { id: 4, name: 'Heartland Terrace', zone: 'terrace', x: 985, y: 455 },
  { id: 5, name: 'South Ridge Terrace', zone: 'terrace', x: 1140, y: 775 },
  // High Plateau (Cool sandstone mesa, ideal for Barley)
  { id: 6, name: 'North Mesa Field', zone: 'plateau', x: 1355, y: 185 },
  { id: 7, name: 'East Highland Ridge', zone: 'plateau', x: 1755, y: 365 },
  { id: 8, name: 'Sunstone Tableland', zone: 'plateau', x: 1815, y: 665 },
];

export const LANDMARKS = {
  granary: { x: 605, y: 575, label: 'Granary Storehouse' },
  pass: { x: 1475, y: 485, label: 'Stone-Arch Pass' },
  archive: { x: 1625, y: 175, label: 'Rock-Hewn Archive' },
};

export const CARAVAN_NAMES = [
  'Afar Salt Train',
  'Lasta Highland Merchants',
  'Tana Spice Caravan',
  'Shoa Weaver Guild',
  'Simien Grain Traders',
];

export class HighlandSim extends EventEmitter {
  public state: SimulationState;
  public highScore = 0;
  public hasSavedRun = false;

  private nextCaravanId = 1;
  private nextLedgerId = 1;
  private caravanSpawnTimer = 4.5;
  private consumptionTimer = 0;
  private rngState = 1389;
  private unsubAutoSave: (() => void) | null = null;
  private modalPauseDepth = 0;

  constructor() {
    super();
    this.state = this.createFreshState();
  }

  private createFreshState(): SimulationState {
    const plots: PlotState[] = INITIAL_PLOTS.map((p) => ({
      ...p,
      crop: null,
      progress: 0,
      ready: false,
      waterStress: false,
    }));

    // Pre-plant two starter crops so the plateau looks alive and players can harvest soon!
    plots[3].crop = 'teff';
    plots[3].progress = 0.55;
    plots[0].crop = 'coffee';
    plots[0].progress = 0.35;

    return {
      screen: 'title',
      paused: false,
      speedMultiplier: 1,
      year: 1,
      maxYears: 3,
      seasonIndex: 0,
      season: 'bega',
      seasonTimer: 0,
      seasonDuration: 30,

      amole: 65,
      granary: 88,
      granaryCapacity: 120,
      reserveRatioTarget: 0.3,
      stability: 84,
      score: 0,
      archiveTier: 0,
      tollLevel: 'fair',
      starvationTicks: 0,

      stockpile: { coffee: 1, teff: 1, barley: 0 },
      plots,
      caravans: [],
      ledger: [
        {
          id: 0,
          year: 1,
          season: 'bega',
          label: 'Provincial Charter Treasury',
          amount: 65,
          category: 'trade',
        },
      ],
      totalIncome: 65,
      totalExpense: 0,

      activeEvent: 'none',
      eventTimer: 0,
      eventLabel: '',
      passBlocked: false,

      tutorialActive: true,
      tutorialStep: 0,
      seenConcepts: [],
      harvestCount: 0,
      caravansPassed: 0,
      totalTollsCollected: 0,
    };
  }

  async initStorage(): Promise<void> {
    this.highScore = await loadState<number>(HIGH_SCORE_KEY, 0);
    const saved = await loadState<SaveSnapshot | null>(SAVE_KEY, null);
    this.hasSavedRun = Boolean(saved && typeof saved === 'object' && Number.isFinite(saved.year));

    this.unsubAutoSave = registerAutoSave(
      () => {
        if (this.state.screen === 'playing') {
          return {
            [HIGH_SCORE_KEY]: Math.max(this.highScore, Math.floor(this.state.score)),
            [SAVE_KEY]: this.buildSaveSnapshot(),
          };
        }
        return {
          [HIGH_SCORE_KEY]: Math.max(this.highScore, Math.floor(this.state.score)),
        };
      },
      { intervalMs: 12000 },
    );
  }

  buildSaveSnapshot(): SaveSnapshot {
    const s = this.state;
    return {
      schemaVersion: 1,
      year: s.year,
      seasonIndex: s.seasonIndex,
      seasonTimer: Math.round(s.seasonTimer * 10) / 10,
      amole: Math.round(s.amole),
      granary: Math.round(s.granary),
      granaryCapacity: s.granaryCapacity,
      stability: Math.round(s.stability),
      score: Math.round(s.score),
      archiveTier: s.archiveTier,
      tollLevel: s.tollLevel,
      stockpile: { ...s.stockpile },
      plots: s.plots.map((p) => ({
        id: p.id,
        crop: p.crop,
        progress: Math.round(p.progress * 100) / 100,
        ready: p.ready,
      })),
      tutorialActive: s.tutorialActive,
      tutorialStep: s.tutorialStep,
      seenConcepts: [...s.seenConcepts],
      harvestCount: s.harvestCount,
      caravansPassed: s.caravansPassed,
      totalTollsCollected: s.totalTollsCollected,
      totalIncome: s.totalIncome,
      totalExpense: s.totalExpense,
    };
  }

  async continueSavedGame(): Promise<boolean> {
    const raw = await loadState<SaveSnapshot | null>(SAVE_KEY, null);
    if (!raw || typeof raw !== 'object') return false;

    const fresh = this.createFreshState();
    fresh.screen = 'playing';
    fresh.year = Number.isFinite(raw.year) ? Math.max(1, Math.min(fresh.maxYears, raw.year)) : 1;
    fresh.seasonIndex = Number.isFinite(raw.seasonIndex) ? Math.max(0, Math.min(3, raw.seasonIndex)) : 0;
    fresh.season = SEASONS[fresh.seasonIndex].id;
    fresh.seasonTimer = Number.isFinite(raw.seasonTimer) ? raw.seasonTimer : 0;
    fresh.amole = Number.isFinite(raw.amole) ? Math.max(0, raw.amole) : fresh.amole;
    fresh.granary = Number.isFinite(raw.granary) ? Math.max(0, raw.granary) : fresh.granary;
    fresh.granaryCapacity = Number.isFinite(raw.granaryCapacity) ? raw.granaryCapacity : fresh.granaryCapacity;
    fresh.stability = Number.isFinite(raw.stability) ? Math.max(0, Math.min(100, raw.stability)) : fresh.stability;
    fresh.score = Number.isFinite(raw.score) ? raw.score : 0;
    fresh.archiveTier = Number.isFinite(raw.archiveTier) ? Math.max(0, Math.min(3, raw.archiveTier)) : 0;
    fresh.tollLevel = raw.tollLevel === 'low' || raw.tollLevel === 'high' ? raw.tollLevel : 'fair';
    if (raw.stockpile) {
      fresh.stockpile = {
        coffee: Number.isFinite(raw.stockpile.coffee) ? raw.stockpile.coffee : 0,
        teff: Number.isFinite(raw.stockpile.teff) ? raw.stockpile.teff : 0,
        barley: Number.isFinite(raw.stockpile.barley) ? raw.stockpile.barley : 0,
      };
    }
    if (Array.isArray(raw.plots)) {
      for (const savedPlot of raw.plots) {
        const target = fresh.plots.find((p) => p.id === savedPlot.id);
        if (target) {
          target.crop = savedPlot.crop ?? null;
          target.progress = Number.isFinite(savedPlot.progress) ? savedPlot.progress : 0;
          target.ready = Boolean(savedPlot.ready);
        }
      }
    }
    fresh.tutorialActive = Boolean(raw.tutorialActive);
    fresh.tutorialStep = Number.isFinite(raw.tutorialStep) ? raw.tutorialStep : 0;
    fresh.seenConcepts = Array.isArray(raw.seenConcepts) ? [...raw.seenConcepts] : [];
    fresh.harvestCount = Number.isFinite(raw.harvestCount) ? raw.harvestCount : 0;
    fresh.caravansPassed = Number.isFinite(raw.caravansPassed) ? raw.caravansPassed : 0;
    fresh.totalTollsCollected = Number.isFinite(raw.totalTollsCollected) ? raw.totalTollsCollected : 0;
    fresh.totalIncome = Number.isFinite(raw.totalIncome) ? raw.totalIncome : fresh.amole;
    fresh.totalExpense = Number.isFinite(raw.totalExpense) ? raw.totalExpense : 0;

    this.state = fresh;
    this.caravanSpawnTimer = 3.5;
    this.consumptionTimer = 0;
    this.modalPauseDepth = 0;
    this.emit('stateChanged', this.state);
    return true;
  }

  startNewGame(skipTutorial = false): void {
    this.state = this.createFreshState();
    this.state.screen = 'playing';
    this.state.tutorialActive = !skipTutorial;
    this.state.tutorialStep = 0;
    this.caravanSpawnTimer = 4.0;
    this.consumptionTimer = 0;
    this.modalPauseDepth = 0;
    this.nextCaravanId = 1;
    this.nextLedgerId = 1;
    void deleteState(SAVE_KEY);
    this.emit('stateChanged', this.state);
  }

  private rand(): number {
    this.rngState = (this.rngState * 1664525 + 1013904223) % 4294967296;
    return this.rngState / 4294967296;
  }

  setModalPaused(isPaused: boolean): void {
    this.modalPauseDepth = Math.max(0, this.modalPauseDepth + (isPaused ? 1 : -1));
    this.emit('stateChanged', this.state);
  }

  togglePause(): void {
    if (this.state.screen !== 'playing') return;
    this.state.paused = !this.state.paused;
    this.emit('stateChanged', this.state);
  }

  toggleSpeed(): void {
    this.state.speedMultiplier = this.state.speedMultiplier === 1 ? 2 : 1;
    this.emit('stateChanged', this.state);
  }

  advanceTutorial(): void {
    if (!this.state.tutorialActive) return;
    if (this.state.tutorialStep < TUTORIAL_STEPS.length - 1) {
      this.state.tutorialStep += 1;
    } else {
      this.state.tutorialActive = false;
    }
    this.emit('stateChanged', this.state);
  }

  skipTutorial(): void {
    this.state.tutorialActive = false;
    this.emit('stateChanged', this.state);
  }

  private maybeShowConcept(conceptId: string): void {
    if (this.state.seenConcepts.includes(conceptId)) return;
    const wizard: ConceptWizard | undefined = CONCEPT_WIZARDS[conceptId];
    if (!wizard) return;
    this.state.seenConcepts.push(conceptId);
    this.emit('conceptWizard', wizard);
  }

  private addLedger(
    label: string,
    amount: number,
    category: LedgerEntry['category'],
  ): void {
    const entry: LedgerEntry = {
      id: this.nextLedgerId++,
      year: this.state.year,
      season: this.state.season,
      label,
      amount,
      category,
    };
    this.state.ledger.unshift(entry);
    if (this.state.ledger.length > 28) {
      this.state.ledger.pop();
    }
    if (amount >= 0) this.state.totalIncome += amount;
    else this.state.totalExpense += Math.abs(amount);
  }

  getCropMarketPrice(crop: CropType): number {
    const seasonInfo = SEASONS[this.state.seasonIndex];
    let price = CROPS[crop].basePrice * seasonInfo.priceMultiplier[crop];
    if (this.state.activeEvent === 'jubilee') {
      price *= 1.5;
    }
    return Math.round(price);
  }

  getZoneYieldMultiplier(zone: ElevationZone, crop: CropType): number {
    if (CROPS[crop].idealZone === zone) return 1.4;
    if (crop === 'coffee' && zone === 'plateau') return 0.65;
    if (crop === 'barley' && zone === 'valley') return 0.8;
    return 1.0;
  }

  plantPlot(plotId: number, crop: CropType): boolean {
    const plot = this.state.plots.find((p) => p.id === plotId);
    if (!plot || plot.crop !== null) return false;
    const info = CROPS[crop];
    if (this.state.amole < info.seedCost) {
      this.emit('sfx', 'alert');
      return false;
    }

    this.state.amole -= info.seedCost;
    plot.crop = crop;
    plot.progress = 0;
    plot.ready = false;
    plot.waterStress = false;
    this.addLedger(`Planted ${info.name} (${plot.name})`, -info.seedCost, 'farm');

    this.emit('sfx', 'plant');
    this.emit('floatingText', {
      x: plot.x,
      y: plot.y - 36,
      text: `-${info.seedCost} Amole`,
      color: '#ffe3a3',
    } as FloatingFeedback);

    if (this.state.tutorialActive && this.state.tutorialStep === 0) {
      this.state.tutorialStep = 1;
    }

    this.emit('stateChanged', this.state);
    return true;
  }

  harvestPlot(plotId: number): boolean {
    const plot = this.state.plots.find((p) => p.id === plotId);
    if (!plot || !plot.crop || !plot.ready) return false;

    const crop = plot.crop;
    const info = CROPS[crop];
    const zoneMult = this.getZoneYieldMultiplier(plot.zone, crop);
    const monsoonBonus = this.state.season === 'kiremt' && crop === 'barley' ? 1.25 : 1.0;
    const yieldUnits = Math.max(1, Math.round(2 * zoneMult * monsoonBonus));

    this.state.stockpile[crop] += yieldUnits;
    this.state.harvestCount += 1;

    // Auto-route a small grain tithe to the Granary when harvesting Teff/Barley if Granary < 85%
    let granaryAdded = 0;
    if (info.granaryValue > 0 && this.state.granary < this.state.granaryCapacity * 0.85) {
      granaryAdded = Math.min(
        this.state.granaryCapacity - this.state.granary,
        Math.round(info.granaryValue * 0.65),
      );
      this.state.granary += granaryAdded;
    }

    this.state.score += 18 * yieldUnits + (CROPS[crop].idealZone === plot.zone ? 12 : 0);
    plot.crop = null;
    plot.progress = 0;
    plot.ready = false;
    plot.waterStress = false;

    this.emit('sfx', 'harvest');
    this.emit('floatingText', {
      x: plot.x,
      y: plot.y - 40,
      text: granaryAdded > 0 ? `+${yieldUnits} ${info.name.split(' ')[1] || info.name} (+${granaryAdded} Food)` : `+${yieldUnits} ${info.name}`,
      color: '#d9ffba',
    } as FloatingFeedback);

    this.emit('stateChanged', this.state);
    return true;
  }

  harvestAll(): number {
    let count = 0;
    for (const p of this.state.plots) {
      if (p.ready && this.harvestPlot(p.id)) {
        count++;
      }
    }
    return count;
  }

  sellCrop(crop: CropType, amount: number): boolean {
    const available = this.state.stockpile[crop];
    const qty = Math.min(available, Math.max(0, amount));
    if (qty <= 0) return false;

    const unitPrice = this.getCropMarketPrice(crop);
    const total = unitPrice * qty;
    this.state.stockpile[crop] -= qty;
    this.state.amole += total;
    this.state.score += total;

    const isJubilee = this.state.activeEvent === 'jubilee';
    this.addLedger(
      `Sold ${qty} ${CROPS[crop].name}${isJubilee ? ' (Jubilee +50%)' : ''}`,
      total,
      isJubilee ? 'jubilee' : 'trade',
    );
    this.emit('sfx', 'amole');
    this.emit('floatingText', {
      x: LANDMARKS.pass.x,
      y: LANDMARKS.pass.y - 55,
      text: `+${total} Amole`,
      color: '#ffe07d',
    } as FloatingFeedback);
    this.emit('stateChanged', this.state);
    return true;
  }

  storeGrainInGranary(crop: 'teff' | 'barley'): boolean {
    if (this.state.stockpile[crop] <= 0) return false;
    if (this.state.granary >= this.state.granaryCapacity) return false;

    this.state.stockpile[crop] -= 1;
    const food = CROPS[crop].granaryValue;
    this.state.granary = Math.min(this.state.granaryCapacity, this.state.granary + food);
    this.state.stability = Math.min(100, this.state.stability + 3);
    this.state.score += 15;

    this.emit('sfx', 'harvest');
    this.emit('floatingText', {
      x: LANDMARKS.granary.x,
      y: LANDMARKS.granary.y - 50,
      text: `+${food} Granary Food`,
      color: '#d9ffba',
    } as FloatingFeedback);
    this.emit('stateChanged', this.state);
    return true;
  }

  buyEmergencyGrain(): boolean {
    const cost = 18;
    const food = 28;
    if (this.state.amole < cost) {
      this.emit('sfx', 'alert');
      return false;
    }
    this.state.amole -= cost;
    this.state.granary = Math.min(this.state.granaryCapacity, this.state.granary + food);
    this.state.stability = Math.min(100, this.state.stability + 6);
    this.state.starvationTicks = 0;
    this.addLedger('Emergency Relief Grain Purchase', -cost, 'relief');
    this.emit('sfx', 'amole');
    this.emit('floatingText', {
      x: LANDMARKS.granary.x,
      y: LANDMARKS.granary.y - 50,
      text: `+${food} Relief Food`,
      color: '#b8f7ff',
    } as FloatingFeedback);
    this.emit('stateChanged', this.state);
    return true;
  }

  distributeEmergencyRations(): boolean {
    if (this.state.granary < 15) return false;
    this.state.granary = Math.max(0, this.state.granary - 15);
    this.state.stability = Math.min(100, this.state.stability + 14);
    this.state.score += 25;
    this.emit('sfx', 'archive');
    this.emit('floatingText', {
      x: LANDMARKS.granary.x,
      y: LANDMARKS.granary.y - 55,
      text: 'Rations Distributed (+14% Stability)',
      color: '#d9ffba',
    } as FloatingFeedback);
    this.emit('stateChanged', this.state);
    return true;
  }

  setTollLevel(level: TollLevel): void {
    this.state.tollLevel = level;
    if (this.state.tutorialActive && this.state.tutorialStep === 2) {
      this.state.tutorialStep = 3;
    }
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  clearPassDisruption(): boolean {
    if (!this.state.passBlocked) return false;
    const cost = 15;
    if (this.state.amole < cost) {
      this.emit('sfx', 'alert');
      return false;
    }
    this.state.amole -= cost;
    this.state.passBlocked = false;
    if (this.state.activeEvent === 'disruption') {
      this.state.activeEvent = 'none';
      this.state.eventTimer = 0;
      this.state.eventLabel = '';
    }
    this.state.stability = Math.min(100, this.state.stability + 5);
    this.state.score += 35;
    this.addLedger('Cleared Highland Pass Rockslide', -cost, 'relief');
    this.emit('sfx', 'amole');
    this.emit('floatingText', {
      x: LANDMARKS.pass.x,
      y: LANDMARKS.pass.y - 55,
      text: 'Pass Cleared!',
      color: '#d9ffba',
    } as FloatingFeedback);
    this.emit('stateChanged', this.state);
    return true;
  }

  upgradeArchive(): boolean {
    const nextTier = this.state.archiveTier + 1;
    if (nextTier >= ARCHIVE_TIERS.length) return false;
    const tierInfo = ARCHIVE_TIERS[nextTier];
    if (this.state.amole < tierInfo.cost) {
      this.emit('sfx', 'alert');
      return false;
    }
    this.state.amole -= tierInfo.cost;
    this.state.archiveTier = nextTier;
    this.addLedger(`Archive: ${tierInfo.name}`, -tierInfo.cost, 'archive');

    if (nextTier === 1) {
      this.state.score += 80;
      this.state.stability = Math.min(100, this.state.stability + 5);
    } else if (nextTier === 2) {
      this.state.score += 140;
      this.state.stability = Math.min(100, this.state.stability + 12);
    } else if (nextTier === 3) {
      this.state.score += 250;
      this.state.granaryCapacity += 40;
      this.state.stability = Math.min(100, this.state.stability + 10);
    }

    this.emit('sfx', 'archive');
    this.emit('floatingText', {
      x: LANDMARKS.archive.x,
      y: LANDMARKS.archive.y - 50,
      text: `Archive Tier ${nextTier}!`,
      color: '#ffe07d',
    } as FloatingFeedback);

    this.maybeShowConcept('first_archive');
    this.saveCheckpoint();
    this.emit('stateChanged', this.state);
    return true;
  }

  triggerEvent(ev: ActiveEventType): void {
    this.state.activeEvent = ev;
    if (ev === 'monsoon') {
      this.state.eventTimer = 24;
      this.state.eventLabel = 'Kiremt Monsoon Downpour: High Plateau Barley +25%, Valley Coffee slowed!';
      this.emit('sfx', 'monsoon');
      this.maybeShowConcept('first_monsoon');
    } else if (ev === 'jubilee') {
      this.state.eventTimer = 22;
      this.state.eventLabel = 'Market Jubilee! All crop sale prices +50% amole!';
      this.emit('sfx', 'jubilee');
      this.maybeShowConcept('first_jubilee');
    } else if (ev === 'disruption') {
      this.state.eventTimer = 25;
      this.state.passBlocked = true;
      this.state.eventLabel = 'Pass Rockslide! Caravans slowed — spend 15 Amole at Pass to clear.';
      this.emit('sfx', 'alert');
      this.maybeShowConcept('first_disruption');
    } else if (ev === 'shortage') {
      this.state.eventTimer = 18;
      this.state.eventLabel = 'Low Granary Reserve (<30%)! Store grain or buy relief food.';
      this.emit('sfx', 'alert');
      this.maybeShowConcept('first_shortage');
    } else {
      this.state.eventTimer = 0;
      this.state.eventLabel = '';
      this.state.passBlocked = false;
    }
    this.emit('stateChanged', this.state);
  }

  private spawnCaravan(): void {
    const name = CARAVAN_NAMES[Math.floor(this.rand() * CARAVAN_NAMES.length)];
    const caravan: CaravanState = {
      id: this.nextCaravanId++,
      t: 0,
      speed: 0.055 + this.rand() * 0.015,
      tollPaid: false,
      carriesGrain: this.rand() > 0.4,
      name,
    };
    this.state.caravans.push(caravan);
    this.emit('sfx', 'caravan');
  }

  private advanceSeason(): void {
    this.state.seasonIndex += 1;
    if (this.state.seasonIndex >= SEASONS.length) {
      this.state.seasonIndex = 0;
      this.state.year += 1;
      this.state.score += 120 + Math.round(this.state.stability);
      this.saveCheckpoint();

      if (this.state.year > this.state.maxYears) {
        this.state.year = this.state.maxYears;
        this.state.screen = 'victory';
        this.state.score += Math.round(this.state.amole * 2 + this.state.granary * 2 + this.state.archiveTier * 100);
        this.highScore = Math.max(this.highScore, Math.round(this.state.score));
        void saveState(HIGH_SCORE_KEY, this.highScore);
        void deleteState(SAVE_KEY);
        this.emit('sfx', 'jubilee');
        this.emit('stateChanged', this.state);
        return;
      }
    }

    this.state.season = SEASONS[this.state.seasonIndex].id;
    this.state.seasonTimer = 0;

    // Trigger signature seasonal events
    if (this.state.season === 'kiremt') {
      this.triggerEvent('monsoon');
    } else if (this.state.season === 'tseday') {
      this.triggerEvent('jubilee');
    } else if (this.state.season === 'bega' && this.state.year >= 2 && this.rand() < 0.65) {
      this.triggerEvent('disruption');
    } else if (this.state.activeEvent === 'monsoon' || this.state.activeEvent === 'jubilee') {
      this.triggerEvent('none');
    }

    this.saveCheckpoint();
    this.emit('stateChanged', this.state);
  }

  private saveCheckpoint(): void {
    this.highScore = Math.max(this.highScore, Math.round(this.state.score));
    void saveState(HIGH_SCORE_KEY, this.highScore);
    if (this.state.screen === 'playing') {
      void saveState(SAVE_KEY, this.buildSaveSnapshot());
    }
  }

  step(rawDt: number, ignoreModalPause = false): void {
    // Even on title screen, keep decorative caravans moving gently across the plateau
    if (this.state.screen === 'title') {
      this.stepAmbientCaravans(rawDt);
      return;
    }

    if (this.state.screen !== 'playing') return;
    if (this.state.paused) return;
    if (!ignoreModalPause && this.modalPauseDepth > 0) return;

    const dt = Math.min(rawDt, 0.25) * this.state.speedMultiplier;

    // 1. Season clock
    this.state.seasonTimer += dt;
    if (this.state.seasonTimer >= this.state.seasonDuration) {
      this.advanceSeason();
      if (this.state.screen !== 'playing') return;
    }

    // 2. Active event timer
    if (this.state.activeEvent !== 'none' && this.state.eventTimer > 0) {
      this.state.eventTimer -= dt;
      if (this.state.eventTimer <= 0) {
        this.state.activeEvent = 'none';
        this.state.passBlocked = false;
        this.state.eventLabel = '';
      }
    }

    // 3. Crop growth across elevation zones
    const isBelg = this.state.season === 'belg';
    const isKiremt = this.state.season === 'kiremt' || this.state.activeEvent === 'monsoon';
    for (const plot of this.state.plots) {
      if (!plot.crop || plot.ready) continue;
      const info = CROPS[plot.crop];
      let rate = 1 / info.growSeconds;

      // Elevation match speeds growth
      if (info.idealZone === plot.zone) rate *= 1.18;
      if (isBelg) rate *= 1.15;

      // Monsoon microclimate effects
      plot.waterStress = false;
      if (isKiremt) {
        if (plot.crop === 'coffee' && plot.zone === 'valley') {
          const penalty = this.state.archiveTier >= 3 ? 0.8 : 0.6;
          rate *= penalty;
          plot.waterStress = true;
        } else if (plot.crop === 'barley' && plot.zone === 'plateau') {
          rate *= 1.25;
        }
      }

      plot.progress = Math.min(1, plot.progress + dt * rate);
      if (plot.progress >= 1) {
        plot.ready = true;
      }
    }

    // 4. Caravan spawning and movement across Stone-Arch Pass (t ~ 0.65)
    const tollCfg = TOLL_CONFIG[this.state.tollLevel];
    const spawnRateFactor = this.state.passBlocked ? 1.85 : 1.0;
    this.caravanSpawnTimer -= dt;
    if (this.caravanSpawnTimer <= 0 && this.state.caravans.length < 3) {
      this.spawnCaravan();
      this.caravanSpawnTimer = tollCfg.caravanInterval * spawnRateFactor;
    }

    const speedMult = this.state.passBlocked ? 0.45 : 1.0;
    for (let i = this.state.caravans.length - 1; i >= 0; i--) {
      const c = this.state.caravans[i];
      c.t += dt * c.speed * speedMult;

      // Collect toll at Stone-Arch Pass (t >= 0.63)
      if (!c.tollPaid && c.t >= 0.63) {
        c.tollPaid = true;
        const fee = tollCfg.fee;
        this.state.amole += fee;
        this.state.totalTollsCollected += fee;
        this.state.caravansPassed += 1;
        this.state.score += fee * 2;
        this.state.stability = Math.max(
          0,
          Math.min(100, this.state.stability + tollCfg.stabilityDelta),
        );
        this.addLedger(`Pass Toll: ${c.name}`, fee, 'toll');
        this.emit('sfx', 'amole');
        this.emit('floatingText', {
          x: LANDMARKS.pass.x,
          y: LANDMARKS.pass.y - 48,
          text: `+${fee} Amole Toll`,
          color: '#ffe07d',
        } as FloatingFeedback);

        this.maybeShowConcept('first_caravan');
      }

      if (c.t >= 1.02) {
        this.state.caravans.splice(i, 1);
      }
    }

    // 5. Granary consumption every 10 seconds (3 times per season)
    this.consumptionTimer += dt;
    if (this.consumptionTimer >= 10) {
      this.consumptionTimer -= 10;
      const demand = 10 + (this.state.year - 1) * 2;
      this.state.granary = Math.max(0, this.state.granary - demand);

      const ratio = this.state.granary / this.state.granaryCapacity;
      if (ratio < this.state.reserveRatioTarget && this.state.granary > 0) {
        this.state.stability = Math.max(0, this.state.stability - 4);
        if (this.state.activeEvent === 'none') {
          this.triggerEvent('shortage');
        } else {
          this.maybeShowConcept('first_shortage');
        }
      } else if (this.state.granary <= 0) {
        this.state.starvationTicks += 1;
        this.state.stability = Math.max(0, this.state.stability - 15);
        this.emit('sfx', 'alert');
        this.emit('floatingText', {
          x: LANDMARKS.granary.x,
          y: LANDMARKS.granary.y - 52,
          text: 'Granary Empty!',
          color: '#ff9b91',
        } as FloatingFeedback);

        if (this.state.starvationTicks >= 3 || this.state.stability <= 0) {
          this.state.screen = 'gameover';
          void deleteState(SAVE_KEY);
          this.emit('stateChanged', this.state);
          return;
        }
      } else {
        this.state.starvationTicks = 0;
        this.state.stability = Math.min(100, this.state.stability + 1.5);
        this.state.score += 10;
      }
    }

    this.emit('tick', this.state);
  }

  private stepAmbientCaravans(dt: number): void {
    this.caravanSpawnTimer -= dt;
    if (this.caravanSpawnTimer <= 0 && this.state.caravans.length < 2) {
      this.state.caravans.push({
        id: this.nextCaravanId++,
        t: 0,
        speed: 0.05,
        tollPaid: true,
        carriesGrain: true,
        name: 'Highland Traders',
      });
      this.caravanSpawnTimer = 9;
    }
    for (let i = this.state.caravans.length - 1; i >= 0; i--) {
      this.state.caravans[i].t += dt * this.state.caravans[i].speed;
      if (this.state.caravans[i].t >= 1.02) {
        this.state.caravans.splice(i, 1);
      }
    }
  }

  dispose(): void {
    if (this.unsubAutoSave) {
      this.unsubAutoSave();
      this.unsubAutoSave = null;
    }
  }
}

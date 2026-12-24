import EventEmitter from 'eventemitter3';
import { deleteState, loadState, registerAutoSave, saveState } from '@pillowfort/web-kit/platform';
import { MAX_SEASONS, PORT_CONFIGS, SEASON_LABELS, SYSTEM_EXPLANATIONS } from '../data/gameData';
import type {
  ExplanationDialog,
  PortState,
  SavedRunData,
  SeasonLogEntry,
  SimulationState,
  TariffLevel,
  TributeLevel,
} from '../types';

const SAVE_KEY = 'archipelago_spice_envoy_run_v1';
const HIGH_SCORE_KEY = 'archipelago_spice_envoy_high_score';

export interface PortProjection {
  clovesDelta: number;
  nutmegDelta: number;
  goldDelta: number;
  riceCost: number;
  loyaltyDelta: number;
  autonomyDelta: number;
  willExpelRival: boolean;
  hasEmbargoPushback: boolean;
}

export class SimulationEngine extends EventEmitter {
  public state: SimulationState;
  private hasSavedRun = false;
  private savedRunCache: SimulationState | null = null;
  private unsubAutoSave: (() => void) | null = null;

  constructor() {
    super();
    this.state = this.createInitialState(0);
  }

  private createInitialState(highScore: number): SimulationState {
    const ports: Record<string, PortState> = {};
    for (const cfg of PORT_CONFIGS) {
      ports[cfg.id] = {
        id: cfg.id,
        name: cfg.name,
        region: cfg.region,
        rulerTitle: cfg.rulerTitle,
        isCapital: cfg.isCapital,
        specialty: cfg.specialty,
        mapX: cfg.mapX,
        mapY: cfg.mapY,
        description: cfg.description,
        loyalty: cfg.baseLoyalty,
        autonomy: cfg.baseAutonomy,
        tributeRate: 'balanced',
        riceShipment: cfg.isCapital ? 0 : 10,
        tariffLevel: 'standard',
        hasRivalPost: false,
        rivalEmbargoTurns: 0,
        compromiseActive: false,
        festivalDemand: false,
        festivalSpiceType: cfg.specialty === 'nutmeg' ? 'nutmeg' : 'cloves',
        festivalSpiceCost: 12,
        treatySignedThisSeason: false,
        rebelled: false,
      };
    }

    return {
      screen: 'title',
      season: 1,
      maxSeasons: MAX_SEASONS,
      rice: 95,
      cloves: 24,
      nutmeg: 20,
      gold: 120,
      diplomats: 2,
      maxDiplomats: 2,
      stability: 74,
      score: 0,
      highScore,
      selectedPortId: null,
      crisisActive: false,
      crisisResolvedCount: 0,
      crisisTotalDemands: 0,
      rivalsExpelledCount: 0,
      compromisesNegotiatedCount: 0,
      ports,
      ledger: [],
      seenExplanations: [],
      tutorialCompleted: false,
      victory: false,
      endReason: '',
    };
  }

  async hydrateStorage(): Promise<{ hasSavedRun: boolean }> {
    const highScore = await loadState<number>(HIGH_SCORE_KEY, 0);
    this.state.highScore = Number.isFinite(highScore) ? highScore : 0;

    const saved = await loadState<SavedRunData | null>(SAVE_KEY, null);
    if (saved && saved.schemaVersion === 1 && saved.state && saved.state.screen === 'playing') {
      this.hasSavedRun = true;
      this.savedRunCache = saved.state;
    } else {
      this.hasSavedRun = false;
      this.savedRunCache = null;
    }

    if (!this.unsubAutoSave) {
      this.unsubAutoSave = registerAutoSave(
        () => {
          if (this.state.screen === 'playing') {
            return {
              [HIGH_SCORE_KEY]: Math.max(this.state.highScore, this.state.score),
              [SAVE_KEY]: { schemaVersion: 1, state: this.state },
            };
          }
          return {
            [HIGH_SCORE_KEY]: Math.max(this.state.highScore, this.state.score),
          };
        },
        { intervalMs: 12000 }
      );
    }

    this.emit('storage-ready', { hasSavedRun: this.hasSavedRun });
    return { hasSavedRun: this.hasSavedRun };
  }

  canContinueSavedRun(): boolean {
    return this.hasSavedRun && this.savedRunCache !== null;
  }

  startNewGame(): void {
    const hs = Math.max(this.state.highScore, this.state.score);
    this.state = this.createInitialState(hs);
    this.state.screen = 'playing';
    this.hasSavedRun = false;
    this.savedRunCache = null;
    void deleteState(SAVE_KEY);
    this.recomputeStability();
    this.emit('state-changed', this.state);
    this.emit('show-tutorial');
  }

  continueSavedGame(): void {
    if (!this.savedRunCache) {
      this.startNewGame();
      return;
    }
    this.state = structuredClone(this.savedRunCache);
    this.state.screen = 'playing';
    this.state.selectedPortId = null;
    this.emit('state-changed', this.state);
  }

  completeTutorial(): void {
    this.state.tutorialCompleted = true;
    this.emit('state-changed', this.state);
  }

  selectPort(portId: string | null): void {
    if (portId !== null && !this.state.ports[portId]) return;
    this.state.selectedPortId = portId;
    this.emit('port-selected', portId);
    this.emit('state-changed', this.state);
  }

  /** Calculate the projected 1-season outcome for a single outer-island port */
  projectPort(port: PortState): PortProjection {
    if (port.isCapital || port.rebelled) {
      return {
        clovesDelta: 0,
        nutmegDelta: 0,
        goldDelta: 0,
        riceCost: 0,
        loyaltyDelta: 0,
        autonomyDelta: 0,
        willExpelRival: false,
        hasEmbargoPushback: false,
      };
    }

    const tributeMult = port.tributeRate === 'light' ? 0.7 : port.tributeRate === 'balanced' ? 1.0 : 1.45;
    const riceBonus = port.riceShipment / 10; // 0, 1, 2, 3
    const rivalPenalty = port.hasRivalPost && port.tariffLevel !== 'embargo' ? 0.55 : 1.0;

    let clovesDelta = 0;
    let nutmegDelta = 0;
    let goldDelta = Math.round((8 + riceBonus * 3) * tributeMult * rivalPenalty);

    if (port.specialty === 'cloves') {
      clovesDelta = Math.round((7 + riceBonus * 4) * tributeMult * rivalPenalty);
    } else if (port.specialty === 'nutmeg') {
      nutmegDelta = Math.round((6 + riceBonus * 4) * tributeMult * rivalPenalty);
    } else if (port.specialty === 'pepper') {
      goldDelta += Math.round((10 + riceBonus * 3) * tributeMult * rivalPenalty);
      clovesDelta += Math.round(2 * tributeMult);
    } else if (port.specialty === 'gold') {
      goldDelta += Math.round((16 + riceBonus * 4) * tributeMult * rivalPenalty);
    }

    // Tariff revenue
    if (port.tariffLevel === 'protective') goldDelta += 6;
    if (port.tariffLevel === 'embargo') goldDelta += 10;

    // Autonomy & Loyalty math
    let autonomyDelta = port.tributeRate === 'light' ? 6 : port.tributeRate === 'balanced' ? 1 : -9;
    let loyaltyDelta =
      (port.tributeRate === 'light' ? 6 : port.tributeRate === 'balanced' ? 1 : -8) +
      Math.round((port.riceShipment - 10) * 0.45);

    if (port.hasRivalPost && port.tariffLevel === 'standard') {
      loyaltyDelta -= 7;
    }

    const hasEmbargoPushback = port.tariffLevel === 'embargo' && !port.compromiseActive;
    if (hasEmbargoPushback) {
      loyaltyDelta -= 9;
      autonomyDelta -= 6;
    } else if (port.tariffLevel === 'protective' && !port.compromiseActive) {
      loyaltyDelta -= 2;
    }

    if (port.compromiseActive) {
      loyaltyDelta += 6;
      autonomyDelta += 5;
    }

    if (port.festivalDemand) {
      loyaltyDelta -= 12; // Unmet festival gift demand causes unrest!
    }

    const willExpelRival = port.hasRivalPost && port.tariffLevel === 'embargo';

    return {
      clovesDelta,
      nutmegDelta,
      goldDelta,
      riceCost: port.riceShipment,
      loyaltyDelta,
      autonomyDelta,
      willExpelRival,
      hasEmbargoPushback,
    };
  }

  getTotalCommittedRice(): number {
    let sum = 0;
    for (const p of Object.values(this.state.ports)) {
      if (!p.isCapital && !p.rebelled) sum += p.riceShipment;
    }
    return sum;
  }

  updatePortTreaty(
    portId: string,
    updates: { tributeRate?: TributeLevel; riceShipment?: number; tariffLevel?: TariffLevel }
  ): boolean {
    const port = this.state.ports[portId];
    if (!port || port.isCapital || port.rebelled) return false;

    if (updates.tributeRate) port.tributeRate = updates.tributeRate;
    if (typeof updates.riceShipment === 'number') {
      const clamped = Math.max(0, Math.min(30, Math.round(updates.riceShipment / 10) * 10));
      port.riceShipment = clamped;
    }
    if (updates.tariffLevel) port.tariffLevel = updates.tariffLevel;

    port.treatySignedThisSeason = true;
    this.emit('treaty-sealed', { portId, port });
    this.emit('state-changed', this.state);
    this.persistCheckpoint();
    return true;
  }

  sendRoyalDiplomat(portId: string): { ok: boolean; message: string } {
    const port = this.state.ports[portId];
    if (!port || port.isCapital || port.rebelled) {
      return { ok: false, message: 'Cannot send a Royal Diplomat to this port.' };
    }
    if (port.compromiseActive) {
      return { ok: false, message: `${port.name} already has a Compromise Rate in place.` };
    }
    if (this.state.diplomats <= 0) {
      return { ok: false, message: 'No Royal Diplomats left this season. Advance season to refresh.' };
    }

    this.state.diplomats -= 1;
    port.compromiseActive = true;
    port.loyalty = Math.min(100, port.loyalty + 14);
    port.autonomy = Math.min(100, port.autonomy + 12);
    this.state.compromisesNegotiatedCount += 1;
    this.state.score += 120;
    this.recomputeStability();

    this.emit('diplomat-sent', { portId, port });
    this.emit('state-changed', this.state);
    this.persistCheckpoint();
    return {
      ok: true,
      message: `Royal Diplomat negotiated a Compromise Rate in ${port.name}! Local merchants are exempt from embargo pushback.`,
    };
  }

  payFestivalGift(portId: string): { ok: boolean; message: string } {
    const port = this.state.ports[portId];
    if (!port || !port.festivalDemand) {
      return { ok: false, message: 'No active festival demand at this port.' };
    }

    const spiceType = port.festivalSpiceType;
    const cost = port.festivalSpiceCost;
    if (this.state[spiceType] < cost) {
      return {
        ok: false,
        message: `Need ${cost} ${spiceType === 'cloves' ? 'Cloves' : 'Nutmeg'} in reserve (you have ${this.state[spiceType]}).`,
      };
    }

    this.state[spiceType] -= cost;
    port.festivalDemand = false;
    port.loyalty = Math.min(100, port.loyalty + 18);
    port.autonomy = Math.min(100, port.autonomy + 6);
    this.state.crisisResolvedCount += 1;
    this.state.score += 220;
    this.recomputeStability();

    // Check if all current festival demands are resolved
    const remaining = Object.values(this.state.ports).filter((p) => p.festivalDemand).length;
    if (remaining === 0 && this.state.season >= 5) {
      this.state.crisisActive = false;
    }

    this.emit('festival-paid', { portId, port, spiceType, cost });
    this.emit('state-changed', this.state);
    this.persistCheckpoint();
    return {
      ok: true,
      message: `Delivered ${cost} ${spiceType} as Royal Festival Gifts to ${port.name}! Loyalty surged.`,
    };
  }

  advanceSeason(): void {
    if (this.state.screen !== 'playing') return;

    // 1. Java's seasonal rice harvest
    const javaHarvest = 68;
    let totalRiceSent = 0;
    let totalCloves = 0;
    let totalNutmeg = 0;
    let totalGold = 0;
    const events: string[] = [];

    // Cap rice shipments if player committed more than available
    let availableRice = this.state.rice + javaHarvest;

    for (const port of Object.values(this.state.ports)) {
      if (port.isCapital || port.rebelled) continue;

      // Ensure rice doesn't go negative
      if (port.riceShipment > availableRice) {
        port.riceShipment = Math.floor(availableRice / 10) * 10;
      }
      const proj = this.projectPort(port);
      availableRice -= proj.riceCost;
      totalRiceSent += proj.riceCost;
      totalCloves += proj.clovesDelta;
      totalNutmeg += proj.nutmegDelta;
      totalGold += proj.goldDelta;

      port.loyalty = Math.max(0, Math.min(100, port.loyalty + proj.loyaltyDelta));
      port.autonomy = Math.max(0, Math.min(100, port.autonomy + proj.autonomyDelta));
      port.treatySignedThisSeason = false;

      // Embargo drives out rival posts!
      if (proj.willExpelRival) {
        port.hasRivalPost = false;
        port.rivalEmbargoTurns += 1;
        this.state.rivalsExpelledCount += 1;
        this.state.score += 180;
        events.push(`Embargo priced rival fleet out of ${port.name}!`);
      }

      // Check rebellion threshold
      if (port.loyalty <= 18) {
        port.rebelled = true;
        events.push(`${port.name} broke away from the Mandala!`);
      }
    }

    const riceNet = javaHarvest - totalRiceSent;
    this.state.rice = Math.max(0, this.state.rice + riceNet);
    this.state.cloves = Math.max(0, this.state.cloves + totalCloves);
    this.state.nutmeg = Math.max(0, this.state.nutmeg + totalNutmeg);
    this.state.gold = Math.max(0, this.state.gold + totalGold);
    this.state.diplomats = this.state.maxDiplomats;

    // Score for steady prosperity
    this.state.score += Math.round(totalCloves * 4 + totalNutmeg * 5 + totalGold * 1.5);

    this.recomputeStability();

    const logEntry: SeasonLogEntry = {
      season: this.state.season,
      yearLabel: SEASON_LABELS[this.state.season - 1] ?? `Season ${this.state.season}`,
      riceNet,
      clovesNet: totalCloves,
      nutmegNet: totalNutmeg,
      goldNet: totalGold,
      stabilityEnd: this.state.stability,
      summary: events.length > 0 ? events.join(' ') : 'Steady monsoon trade across the archipelago.',
    };
    this.state.ledger.unshift(logEntry);

    // Check defeat conditions
    const rebelCount = Object.values(this.state.ports).filter((p) => p.rebelled).length;
    if (rebelCount >= 2 || this.state.stability <= 22) {
      this.finishGame(
        false,
        rebelCount >= 2
          ? `${rebelCount} outer-island ports broke away from the Majapahit Mandala.`
          : 'Mandala Stability fell critically low across the archipelago.'
      );
      return;
    }

    // Check victory at end of final season
    if (this.state.season >= this.state.maxSeasons) {
      const won = this.state.stability >= 50 && rebelCount === 0;
      this.finishGame(
        won,
        won
          ? 'You united the Majapahit Mandala through all 8 monsoon seasons, balancing trade, autonomy, and diplomacy!'
          : 'The 8 seasons ended, but unrest left the archipelago weakened. Try balancing tribute and compromise rates.'
      );
      return;
    }

    // Advance to next season & trigger scripted historical/educational milestones
    this.state.season += 1;
    this.triggerSeasonEvents(this.state.season);
    this.recomputeStability();

    this.emit('season-advanced', { season: this.state.season, logEntry });
    this.emit('state-changed', this.state);
    this.persistCheckpoint();
  }

  private triggerSeasonEvents(season: number): void {
    const queuedExplanations: ExplanationDialog[] = [];

    if (season === 2) {
      // Rival fleet establishes first trade posts
      this.state.ports['banda'].hasRivalPost = true;
      this.state.ports['pasai'].hasRivalPost = true;
      this.queueExplanationIfNew('rival_embargo', queuedExplanations);
    } else if (season === 3) {
      // Rival fleet pushes into Maluku; introduce Royal Diplomats & Compromise Rates
      this.state.ports['maluku'].hasRivalPost = true;
      this.queueExplanationIfNew('royal_diplomats', queuedExplanations);
    } else if (season === 4) {
      // GRAND REGIONAL FESTIVAL CRISIS!
      this.state.crisisActive = true;
      const maluku = this.state.ports['maluku'];
      const banda = this.state.ports['banda'];
      const makassar = this.state.ports['makassar'];

      if (!maluku.rebelled) {
        maluku.festivalDemand = true;
        maluku.festivalSpiceType = 'cloves';
        maluku.festivalSpiceCost = 14;
        this.state.crisisTotalDemands += 1;
      }
      if (!banda.rebelled) {
        banda.festivalDemand = true;
        banda.festivalSpiceType = 'nutmeg';
        banda.festivalSpiceCost = 12;
        banda.hasRivalPost = true;
        this.state.crisisTotalDemands += 1;
      }
      if (!makassar.rebelled) {
        makassar.hasRivalPost = true;
      }

      this.queueExplanationIfNew('festival_crisis', queuedExplanations);
    } else if (season === 5) {
      // Second wave of festival demand at Palembang if still loyal
      const palembang = this.state.ports['palembang'];
      if (!palembang.rebelled) {
        palembang.festivalDemand = true;
        palembang.festivalSpiceType = 'cloves';
        palembang.festivalSpiceCost = 14;
        this.state.crisisTotalDemands += 1;
      }
    } else if (season === 6) {
      // Festival winds down if player resolved demands
      const remaining = Object.values(this.state.ports).filter((p) => p.festivalDemand).length;
      if (remaining === 0) {
        this.state.crisisActive = false;
      }
    }

    if (queuedExplanations.length > 0) {
      this.emit('show-explanation', queuedExplanations[0]);
    }
  }

  private queueExplanationIfNew(id: string, queue: ExplanationDialog[]): void {
    if (!this.state.seenExplanations.includes(id) && SYSTEM_EXPLANATIONS[id]) {
      this.state.seenExplanations.push(id);
      queue.push(SYSTEM_EXPLANATIONS[id]);
    }
  }

  private recomputeStability(): void {
    const outer = Object.values(this.state.ports).filter((p) => !p.isCapital);
    if (outer.length === 0) return;
    let sum = 0;
    for (const p of outer) {
      if (p.rebelled) {
        sum += 0;
      } else {
        sum += p.loyalty * 0.65 + p.autonomy * 0.35;
      }
    }
    this.state.stability = Math.round(sum / outer.length);
  }

  private finishGame(victory: boolean, reason: string): void {
    this.state.screen = 'gameover';
    this.state.victory = victory;
    this.state.endReason = reason;
    if (victory) {
      this.state.score += this.state.stability * 10 + this.state.gold;
    }
    this.state.highScore = Math.max(this.state.highScore, this.state.score);
    this.state.selectedPortId = null;
    void saveState(HIGH_SCORE_KEY, this.state.highScore);
    void deleteState(SAVE_KEY);
    this.hasSavedRun = false;
    this.savedRunCache = null;

    this.emit('game-over', { victory, reason, score: this.state.score });
    this.emit('state-changed', this.state);
  }

  private persistCheckpoint(): void {
    if (this.state.screen !== 'playing') return;
    void saveState(SAVE_KEY, { schemaVersion: 1, state: this.state });
    if (this.state.score > this.state.highScore) {
      this.state.highScore = this.state.score;
      void saveState(HIGH_SCORE_KEY, this.state.highScore);
    }
  }

  getCurrentObjectiveText(): string {
    if (this.state.screen !== 'playing') return '';
    const activeFestival = Object.values(this.state.ports).filter((p) => p.festivalDemand);
    const activeRivals = Object.values(this.state.ports).filter((p) => p.hasRivalPost && !p.rebelled);
    const embargoPushback = Object.values(this.state.ports).filter(
      (p) => p.tariffLevel === 'embargo' && !p.compromiseActive && !p.rebelled
    );

    if (activeFestival.length > 0) {
      const names = activeFestival.map((p) => p.name).join(', ');
      return `<strong>Festival Crisis:</strong> Tap <strong>${names}</strong> to deliver Royal Spice Gifts, embargo rival posts, and send Royal Diplomats!`;
    }
    if (activeRivals.length > 0) {
      const names = activeRivals.map((p) => p.name).join(', ');
      return `<strong>Rival Fleet Alert:</strong> Tap <strong>${names}</strong> and raise Port Fees to <strong>Heavy Embargo (50%)</strong> to price them out.`;
    }
    if (embargoPushback.length > 0 && this.state.diplomats > 0) {
      return `<strong>Merchant Pushback:</strong> Send a <strong>Royal Diplomat</strong> to <strong>${embargoPushback[0].name}</strong> to negotiate a Compromise Rate.`;
    }
    if (this.state.season === 1) {
      return `<strong>Season 1 Goal:</strong> Tap <strong>Maluku</strong> or <strong>Banda</strong> on the map to ship Rice, set a fair Tribute, and stamp your first Treaty Seal.`;
    }
    return `<strong>Season ${this.state.season} / ${this.state.maxSeasons}:</strong> Review port treaties to balance Autonomy &amp; Tribute, then press <strong>Advance Season</strong>.`;
  }
}

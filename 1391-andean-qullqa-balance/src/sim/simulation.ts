import EventEmitter from 'eventemitter3';
import { CONCEPT_POPUPS, TUTORIAL_STEPS } from '../data/education';
import { BASE_DEMAND, MAX_SEASONS, SEASONS, TIER_ORDER } from '../data/seasons';
import {
  BalanceProjection,
  ConceptPopup,
  GameStateSnapshot,
  ResourceStock,
  ResourceType,
  ScreenMode,
  SeasonConfig,
  SeasonSummary,
  TierId,
  TierProjection,
  TierState,
  TransferEventPayload,
} from '../types';

export interface SimEvents {
  stateChanged: [GameStateSnapshot];
  transfer: [TransferEventPayload];
  seasonResolved: [SeasonSummary];
  alert: [string];
  victory: [GameStateSnapshot];
  gameover: [GameStateSnapshot];
}

export class AndeanSimulation extends EventEmitter<SimEvents> {
  private screen: ScreenMode = 'title';
  private seasonIndex = 0; // 0..9
  private score = 0;
  private zeroShortfallSeasons = 0;
  private tiers: Record<TierId, TierState>;
  private activeConcept: ConceptPopup | null = null;
  private seenConcepts = new Set<string>();
  private tutorialStepIndex = -1;
  private glossaryOpen = false;
  private famineReason: string | null = null;
  private lastSummary: SeasonSummary | null = null;

  constructor() {
    super();
    this.tiers = this.createInitialTiers();
  }

  private createInitialTiers(): Record<TierId, TierState> {
    return {
      puna: {
        id: 'puna',
        name: 'Highland Puna',
        quechuaName: '4,200m · Cold Plateau',
        altitudeLabel: 'Highland',
        specialtyLabel: 'Chuño & Wool',
        stock: { maize: 1, chuno: 4, wool: 5 },
        mitaAssigned: 1,
        stability: 85,
        lastFoodShortfall: 0,
        lastWarmthShortfall: 0,
        lastSpoiledMaize: 0,
      },
      suni: {
        id: 'suni',
        name: 'Mid-Highland Suni',
        quechuaName: '3,300m · Qullqa Hub',
        altitudeLabel: 'Midland',
        specialtyLabel: 'Qullqa Care',
        stock: { maize: 3, chuno: 3, wool: 3 },
        mitaAssigned: 2,
        stability: 85,
        lastFoodShortfall: 0,
        lastWarmthShortfall: 0,
        lastSpoiledMaize: 0,
      },
      quechua: {
        id: 'quechua',
        name: 'Lower Valley Quechua',
        quechuaName: '2,400m · Maize Terraces',
        altitudeLabel: 'Valley',
        specialtyLabel: 'Maize Harvest',
        stock: { maize: 6, chuno: 1, wool: 2 },
        mitaAssigned: 2,
        stability: 85,
        lastFoodShortfall: 0,
        lastWarmthShortfall: 0,
        lastSpoiledMaize: 0,
      },
    };
  }

  public getCurrentSeasonConfig(): SeasonConfig {
    return SEASONS[Math.min(this.seasonIndex, SEASONS.length - 1)];
  }

  public startNewGame(withTutorial = true): void {
    this.screen = 'playing';
    this.seasonIndex = 0;
    this.score = 0;
    this.zeroShortfallSeasons = 0;
    this.tiers = this.createInitialTiers();
    this.activeConcept = null;
    this.seenConcepts.clear();
    this.tutorialStepIndex = withTutorial ? 0 : -1;
    this.glossaryOpen = false;
    this.famineReason = null;
    this.lastSummary = null;
    this.emitChange();
  }

  public setGlossaryOpen(open: boolean): void {
    this.glossaryOpen = open;
    this.emitChange();
  }

  public nextTutorialStep(): void {
    if (this.tutorialStepIndex < 0) return;
    if (this.tutorialStepIndex + 1 >= TUTORIAL_STEPS.length) {
      this.tutorialStepIndex = -1;
    } else {
      this.tutorialStepIndex += 1;
    }
    this.emitChange();
  }

  public skipTutorial(): void {
    this.tutorialStepIndex = -1;
    this.emitChange();
  }

  public dismissConcept(): void {
    this.activeConcept = null;
    this.emitChange();
  }

  public getUnassignedMita(): number {
    const cfg = this.getCurrentSeasonConfig();
    const assigned = TIER_ORDER.reduce((sum, id) => sum + this.tiers[id].mitaAssigned, 0);
    return Math.max(0, cfg.totalMita - assigned);
  }

  public adjustMita(tierId: TierId, delta: number): boolean {
    if (this.screen !== 'playing') return false;
    const tier = this.tiers[tierId];
    if (delta > 0) {
      if (this.getUnassignedMita() <= 0) return false;
      tier.mitaAssigned += 1;
    } else if (delta < 0) {
      if (tier.mitaAssigned <= 0) return false;
      tier.mitaAssigned -= 1;
    } else {
      return false;
    }
    // Auto-advance tutorial step 2 -> 3 once player tries Mit'a
    if (this.tutorialStepIndex === 1) {
      this.tutorialStepIndex = 2;
    }
    this.emitChange();
    return true;
  }

  public canTransfer(from: TierId, to: TierId, resource: ResourceType): boolean {
    if (this.screen !== 'playing' || from === to) return false;
    return this.tiers[from].stock[resource] > 0;
  }

  public transferResource(from: TierId, to: TierId, resource: ResourceType, amount = 1): boolean {
    if (this.screen !== 'playing' || from === to) return false;
    const src = this.tiers[from];
    const dst = this.tiers[to];
    const actual = Math.min(amount, src.stock[resource]);
    if (actual <= 0) return false;

    src.stock[resource] -= actual;
    dst.stock[resource] += actual;

    // Auto-advance tutorial step 3 -> 4 once player redistributes a depot bin
    if (this.tutorialStepIndex === 2) {
      this.tutorialStepIndex = 3;
    }

    this.emit('transfer', { from, to, resource });
    this.emitChange();
    return true;
  }

  private computeTierProduction(tierId: TierId, cfg: SeasonConfig): ResourceStock {
    const m = this.tiers[tierId].mitaAssigned;
    if (tierId === 'quechua') {
      const rawMaize = m * 5;
      const maize = Math.floor(rawMaize * cfg.maizeHarvestMultiplier);
      return { maize, chuno: 0, wool: 0 };
    }
    if (tierId === 'suni') {
      return {
        maize: m * 1,
        chuno: m * 2,
        wool: m * 1,
      };
    }
    // Highland Puna: freeze-drying chuno & weaving llama wool
    const chunoPerWorker = 3 + cfg.chunoHarvestBonus;
    return {
      maize: 0,
      chuno: m * chunoPerWorker,
      wool: m * 3,
    };
  }

  private getMaizeSpoilageRate(cfg: SeasonConfig): number {
    if (cfg.season < 3) return 0; // Spoilage rule activates Season 3
    const suniMita = this.tiers.suni.mitaAssigned;
    if (suniMita >= 2) return 0.05;
    if (suniMita === 1) return 0.12;
    return 0.25;
  }

  public computeProjection(): BalanceProjection {
    const cfg = this.getCurrentSeasonConfig();
    const spoilageRate = this.getMaizeSpoilageRate(cfg);
    const tierProjections = {} as Record<TierId, TierProjection>;

    let totalSupply = 0;
    let totalDemand = 0;
    const deficitNotes: string[] = [];

    for (const id of TIER_ORDER) {
      const tier = this.tiers[id];
      const produced = this.computeTierProduction(id, cfg);
      const foodDemand = BASE_DEMAND[id].food + cfg.extraFoodDemand[id];
      const warmthDemand = BASE_DEMAND[id].warmth + cfg.extraWarmthDemand[id];

      const availMaize = tier.stock.maize + produced.maize;
      const availChuno = tier.stock.chuno + produced.chuno;
      const availFood = availMaize + availChuno;
      const availWool = tier.stock.wool + produced.wool;

      const foodDeficit = Math.max(0, foodDemand - availFood);
      const warmthDeficit = Math.max(0, warmthDemand - availWool);

      // Maize consumed before Chuño
      const maizeEaten = Math.min(availMaize, foodDemand);
      const remainingFoodNeed = foodDemand - maizeEaten;
      const chunoEaten = Math.min(availChuno, remainingFoodNeed);
      const woolUsed = Math.min(availWool, warmthDemand);

      const maizeAfterEat = availMaize - maizeEaten;
      const projectedSpoilage = Math.floor(maizeAfterEat * spoilageRate);
      const finalMaize = maizeAfterEat - projectedSpoilage;
      const finalChuno = availChuno - chunoEaten;
      const finalWool = availWool - woolUsed;

      const totalTierNeed = foodDemand + warmthDemand;
      const remainingTotal = finalMaize + finalChuno + finalWool;
      const bufferRatio = totalTierNeed > 0 ? Number((remainingTotal / totalTierNeed).toFixed(1)) : 2.0;

      const isDeficit = foodDeficit > 0 || warmthDeficit > 0;
      if (foodDeficit > 0) deficitNotes.push(`${tier.name.split(' ').pop()} needs +${foodDeficit} Food`);
      if (warmthDeficit > 0) deficitNotes.push(`${tier.name.split(' ').pop()} needs +${warmthDeficit} Wool`);

      totalSupply += availFood + availWool;
      totalDemand += foodDemand + warmthDemand;

      tierProjections[id] = {
        id,
        produced,
        foodDemand,
        warmthDemand,
        projectedFoodAvailable: availFood,
        projectedWoolAvailable: availWool,
        foodDeficit,
        warmthDeficit,
        netMaize: finalMaize - tier.stock.maize,
        netChuno: finalChuno - tier.stock.chuno,
        netWool: finalWool - tier.stock.wool,
        projectedSpoilage,
        bufferRatio,
        isDeficit,
      };
    }

    const totalDeficit = TIER_ORDER.reduce(
      (sum, id) => sum + tierProjections[id].foodDeficit + tierProjections[id].warmthDeficit,
      0,
    );

    // Tilt scale: negative tilts toward Deficit/Danger, 0 is balanced, positive is healthy surplus
    let tiltNormalized: number;
    let status: 'ok' | 'warn' | 'crit';
    let headline: string;

    if (totalDeficit > 0) {
      tiltNormalized = -Math.min(1, 0.35 + totalDeficit * 0.14);
      status = totalDeficit >= 4 ? 'crit' : 'warn';
      headline = `Imbalance Warning: ${deficitNotes.slice(0, 2).join(' · ')}`;
    } else {
      const surplusRatio = (totalSupply - totalDemand) / Math.max(1, totalDemand);
      tiltNormalized = Math.min(0.65, Math.max(-0.15, surplusRatio * 0.45));
      status = 'ok';
      const unassigned = this.getUnassignedMita();
      headline =
        unassigned > 0
          ? `Balanced — Assign ${unassigned} remaining Mit'a worker${unassigned > 1 ? 's' : ''} before advancing!`
          : 'Imperial Balance Stable — All provinces meet food & warmth needs!';
    }

    return {
      totalSupply,
      totalDemand,
      tiltNormalized,
      status,
      headline,
      tiers: tierProjections,
    };
  }

  public advanceSeason(): void {
    if (this.screen !== 'playing') return;
    if (this.activeConcept || this.glossaryOpen) return;

    // Close tutorial once the player advances their first season
    if (this.tutorialStepIndex >= 0) {
      this.tutorialStepIndex = -1;
    }

    const cfg = this.getCurrentSeasonConfig();
    const proj = this.computeProjection();
    const details: string[] = [];
    let anyShortfall = false;
    let totalSpoiled = 0;

    for (const id of TIER_ORDER) {
      const tier = this.tiers[id];
      const tp = proj.tiers[id];

      // Apply production & consumption
      const availMaize = tier.stock.maize + tp.produced.maize;
      const availChuno = tier.stock.chuno + tp.produced.chuno;
      const availWool = tier.stock.wool + tp.produced.wool;

      const maizeEaten = Math.min(availMaize, tp.foodDemand);
      const chunoEaten = Math.min(availChuno, tp.foodDemand - maizeEaten);
      const woolUsed = Math.min(availWool, tp.warmthDemand);

      const remainingMaize = availMaize - maizeEaten;
      const spoiled = tp.projectedSpoilage;
      totalSpoiled += spoiled;

      tier.stock.maize = Math.max(0, remainingMaize - spoiled);
      tier.stock.chuno = Math.max(0, availChuno - chunoEaten);
      tier.stock.wool = Math.max(0, availWool - woolUsed);
      tier.lastFoodShortfall = tp.foodDeficit;
      tier.lastWarmthShortfall = tp.warmthDeficit;
      tier.lastSpoiledMaize = spoiled;

      if (tp.foodDeficit > 0 || tp.warmthDeficit > 0) {
        anyShortfall = true;
        const totalMiss = tp.foodDeficit + tp.warmthDeficit;
        const penalty =
          (tp.projectedFoodAvailable === 0 && tp.foodDemand > 0) ||
          (tp.projectedWoolAvailable === 0 && tp.warmthDemand > 0)
            ? 100
            : totalMiss * 26;
        tier.stability = Math.max(0, tier.stability - penalty);
        details.push(
          `${tier.name}: Short by ${tp.foodDeficit > 0 ? `${tp.foodDeficit} Food` : ''}${tp.foodDeficit > 0 && tp.warmthDeficit > 0 ? ' & ' : ''}${tp.warmthDeficit > 0 ? `${tp.warmthDeficit} Wool` : ''} (Stability ${tier.stability}%).`,
        );
      } else {
        const bufferBonus = tp.bufferRatio >= 1.5 ? 5 : 0;
        tier.stability = Math.min(100, tier.stability + 8 + bufferBonus);
      }
    }

    if (totalSpoiled > 0) {
      details.push(`${totalSpoiled} Maize spoiled in storage (Chuño had 0 spoilage!).`);
    }

    // Check famine / collapse
    const collapsedTier = TIER_ORDER.map((id) => this.tiers[id]).find((t) => t.stability <= 0);
    if (collapsedTier) {
      this.screen = 'gameover';
      const cause =
        collapsedTier.lastFoodShortfall > 0
          ? 'ran out of food reserves (Maize & Chuño)'
          : 'ran out of Llama Wool during cold mountain weather';
      this.famineReason = `${collapsedTier.name} fell into crisis in Season ${cfg.season} (${cfg.name}) because it ${cause}. Tip: Stockpile freeze-dried Chuño in Suni and move Wool uphill before frosts!`;
      this.lastSummary = {
        season: cfg.season,
        headline: `Famine in ${collapsedTier.name}`,
        details,
        hadShortfall: true,
      };
      this.emit('gameover', this.getSnapshot());
      this.emitChange();
      return;
    }

    // Score award for surviving the season
    const avgStability = Math.round(
      TIER_ORDER.reduce((sum, id) => sum + this.tiers[id].stability, 0) / TIER_ORDER.length,
    );
    const totalReserves = TIER_ORDER.reduce(
      (sum, id) => sum + this.tiers[id].stock.maize + this.tiers[id].stock.chuno + this.tiers[id].stock.wool,
      0,
    );
    if (!anyShortfall) {
      this.zeroShortfallSeasons += 1;
      this.score += 120 + Math.round(avgStability * 0.5) + Math.min(40, totalReserves);
    } else {
      this.score += 45;
    }

    const summary: SeasonSummary = {
      season: cfg.season,
      headline: anyShortfall
        ? `Season ${cfg.season} Endured (With Shortfalls)`
        : `Season ${cfg.season} Balanced! (+${120 + Math.round(avgStability * 0.5)} pts)`,
      details: details.length > 0 ? details : ['All three ecological tiers met food and warmth demands smoothly!'],
      hadShortfall: anyShortfall,
    };
    this.lastSummary = summary;
    this.emit('seasonResolved', summary);

    // Check victory (completed Season 10)
    if (this.seasonIndex + 1 >= MAX_SEASONS) {
      this.screen = 'victory';
      this.score += avgStability * 5 + this.zeroShortfallSeasons * 50;
      this.emit('victory', this.getSnapshot());
      this.emitChange();
      return;
    }

    // Advance to next season
    this.seasonIndex += 1;
    const nextCfg = this.getCurrentSeasonConfig();

    // Trigger educational concept popup if new system unlocked
    if (nextCfg.unlockConceptId && !this.seenConcepts.has(nextCfg.unlockConceptId)) {
      const popup = CONCEPT_POPUPS[nextCfg.unlockConceptId];
      if (popup) {
        this.seenConcepts.add(nextCfg.unlockConceptId);
        this.activeConcept = popup;
      }
    }

    // Emit weather alert on crisis seasons
    if (nextCfg.weather === 'drought' || nextCfg.weather === 'frost' || nextCfg.weather === 'severe_elnino') {
      this.emit('alert', `${nextCfg.name}: ${nextCfg.weatherLabel}`);
    }

    this.emitChange();
  }

  public getRank(): string {
    const avgStability =
      TIER_ORDER.reduce((sum, id) => sum + this.tiers[id].stability, 0) / TIER_ORDER.length;
    if (this.zeroShortfallSeasons >= 9 && avgStability >= 90) return 'S · Grand Khipukamayuq';
    if (this.zeroShortfallSeasons >= 7 && avgStability >= 75) return 'A · Royal Steward';
    if (this.zeroShortfallSeasons >= 5) return 'B · Terrace Keeper';
    return 'C · Apprentice Counter';
  }

  public getSnapshot(): GameStateSnapshot {
    const cfg = this.getCurrentSeasonConfig();
    const projection = this.computeProjection();
    const imperialStability = Math.round(
      TIER_ORDER.reduce((sum, id) => sum + this.tiers[id].stability, 0) / TIER_ORDER.length,
    );
    const aliveTiers = TIER_ORDER.filter((id) => this.tiers[id].stability > 0).length;

    return {
      screen: this.screen,
      season: cfg.season,
      maxSeasons: MAX_SEASONS,
      score: this.score,
      lives: aliveTiers,
      totalMita: cfg.totalMita,
      unassignedMita: this.getUnassignedMita(),
      weather: cfg.weather,
      weatherLabel: cfg.weatherLabel,
      forecastUnlocked: cfg.season >= 4,
      bufferUnlocked: cfg.season >= 2,
      spoilageActive: cfg.season >= 3,
      imperialStability,
      zeroShortfallSeasons: this.zeroShortfallSeasons,
      tiers: {
        puna: { ...this.tiers.puna, stock: { ...this.tiers.puna.stock } },
        suni: { ...this.tiers.suni, stock: { ...this.tiers.suni.stock } },
        quechua: { ...this.tiers.quechua, stock: { ...this.tiers.quechua.stock } },
      },
      projection,
      activeConcept: this.activeConcept,
      tutorialStepIndex: this.tutorialStepIndex,
      glossaryOpen: this.glossaryOpen,
      famineReason: this.famineReason,
      lastSummary: this.lastSummary,
      player: {
        role: 'Imperial Khipukamayuq',
        rank: this.getRank(),
        seasonsSurvived: this.screen === 'victory' ? MAX_SEASONS : Math.max(0, cfg.season - 1),
      },
    };
  }

  private emitChange(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}

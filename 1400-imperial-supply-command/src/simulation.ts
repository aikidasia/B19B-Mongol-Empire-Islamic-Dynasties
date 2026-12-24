import {
  CONCEPT_POPUPS,
  ERAS,
  SEASON_INFO,
  TREATY_CONFIG,
  createInitialFactions,
  createInitialRegions,
  createInitialRoutes,
} from './data';
import type {
  ConceptPopupData,
  EraConfig,
  Faction,
  PanelId,
  Region,
  SeasonId,
  SimulationState,
  SupplyRoute,
  TreatyType,
} from './types';

const SEASON_ORDER: SeasonId[] = ['dry', 'monsoon', 'winter'];

export class ImperialSimulation {
  state: SimulationState;

  constructor() {
    this.state = this.buildFreshState();
    this.recalculateNetwork();
  }

  buildFreshState(): SimulationState {
    return {
      screen: 'title',
      activePanel: 'map',
      turn: 1,
      maxTurns: 15,
      era: 1,
      season: 'dry',
      cohesion: 80,
      gold: 220,
      score: 0,
      victory: false,
      selectedRegionId: 'valeria',
      selectedRouteId: null,
      regions: createInitialRegions(),
      routes: createInitialRoutes(),
      factions: createInitialFactions(),
      seenConcepts: [],
      pendingPopups: [],
      tutorialActive: false,
      tutorialStep: 0,
      lastTurnSummary: 'Era I begins. Inspect your supply routes and prepare reserves.',
      shipmentsSent: 0,
      upgradesBuilt: 0,
      treatiesSigned: 0,
    };
  }

  startNewCampaign(withTutorial: boolean): void {
    this.state = this.buildFreshState();
    this.state.screen = 'playing';
    this.state.tutorialActive = withTutorial;
    this.state.tutorialStep = 0;
    this.recalculateNetwork();
  }

  getCurrentEra(): EraConfig {
    return ERAS[Math.min(ERAS.length - 1, Math.max(0, this.state.era - 1))];
  }

  getRegion(id: string): Region | undefined {
    return this.state.regions.find((r) => r.id === id);
  }

  getRoute(id: string): SupplyRoute | undefined {
    return this.state.routes.find((r) => r.id === id);
  }

  getTotalGrain(): number {
    return Math.round(this.state.regions.reduce((sum, r) => sum + r.grain, 0));
  }

  getProjectedNetGold(): number {
    let net = 0;
    for (const r of this.state.regions) {
      net += r.goldIncome - r.upkeep;
    }
    for (const f of this.state.factions) {
      if (f.activeTreaty) {
        net += TREATY_CONFIG[f.activeTreaty.type].goldPerTurn;
      }
    }
    return Math.round(net);
  }

  getRegionSeasonDelta(region: Region): { prod: number; demand: number; net: number } {
    const eraCfg = this.getCurrentEra();
    const seasonCfg = SEASON_INFO[this.state.season];
    let prod = region.grainProd;
    if (this.state.season === 'monsoon' && region.terrain === 'river') {
      prod = Math.round(prod * 1.25);
    }
    if (this.state.season === 'winter') {
      prod = Math.round(prod * 0.85);
    }
    prod += region.granaryLevel * 6;

    const demand = Math.round(region.grainDemand * eraCfg.demandMultiplier * seasonCfg.demandMod);
    return { prod, demand, net: prod - demand };
  }

  recalculateNetwork(): void {
    const seasonCfg = SEASON_INFO[this.state.season];
    const eraCfg = this.getCurrentEra();

    for (const route of this.state.routes) {
      let weatherMult = seasonCfg.terrainMod[route.terrain] ?? 1.0;
      // River bridges mitigate monsoon flooding penalties
      if (route.terrain === 'river' && this.state.season === 'monsoon' && route.upgradeLevel >= 1) {
        weatherMult = Math.min(1.0, weatherMult + 0.22);
      }
      // Mountain road upgrades mitigate winter freeze
      if (route.terrain === 'mountain' && this.state.season === 'winter' && route.upgradeLevel >= 1) {
        weatherMult = Math.min(0.95, weatherMult + 0.22);
      }

      // Treaty bonus for the faction guarding this corridor
      let treatyBonus = 1.0;
      const faction = this.state.factions.find((f) => f.routeId === route.id);
      if (faction?.activeTreaty) {
        treatyBonus += TREATY_CONFIG[faction.activeTreaty.type].routeBonus;
      } else if (faction && faction.trust < 45) {
        treatyBonus -= 0.15; // Border raids reduce throughput
      }

      const upgradeMult = 1 + route.upgradeLevel * 0.45;
      route.effectiveCapacity = Math.max(
        15,
        Math.round(route.baseCapacity * upgradeMult * weatherMult * treatyBonus)
      );

      // Estimate supply load based on connected regions' demand
      const fromR = this.getRegion(route.from);
      const toR = this.getRegion(route.to);
      const combinedDemand =
        ((fromR?.grainDemand ?? 25) + (toR?.grainDemand ?? 25)) * 0.56 * eraCfg.demandMultiplier * seasonCfg.demandMod;
      route.currentLoad = Math.round(combinedDemand);

      const ratio = route.currentLoad / route.effectiveCapacity;
      if (ratio >= 0.96) {
        route.status = 'crit';
        route.attritionRate = Math.min(0.4, (ratio - 0.85) * 0.45);
      } else if (ratio >= 0.78) {
        route.status = 'warn';
        route.attritionRate = Math.max(0.04, (ratio - 0.78) * 0.25);
      } else {
        route.status = 'ok';
        route.attritionRate = 0;
      }
    }
  }

  /** Find best route attrition between two regions (direct or 2-hop via Valeria) */
  estimateShipment(fromId: string, toId: string, amount: number): {
    costGold: number;
    delivered: number;
    attritionLost: number;
    routeName: string;
  } {
    const costGold = amount <= 20 ? 15 : amount <= 40 ? 25 : 35;
    const direct = this.state.routes.find(
      (r) => (r.from === fromId && r.to === toId) || (r.from === toId && r.to === fromId)
    );
    let lossRate = 0.08;
    let routeName = 'Imperial Relay via Valeria';
    if (direct) {
      lossRate = direct.attritionRate;
      routeName = direct.name;
    } else {
      const hop1 = this.state.routes.find(
        (r) => (r.from === fromId && r.to === 'valeria') || (r.from === 'valeria' && r.to === fromId)
      );
      const hop2 = this.state.routes.find(
        (r) => (r.from === toId && r.to === 'valeria') || (r.from === 'valeria' && r.to === toId)
      );
      lossRate = Math.min(0.42, (hop1?.attritionRate ?? 0.06) + (hop2?.attritionRate ?? 0.06) + 0.04);
    }
    const attritionLost = Math.round(amount * lossRate);
    const delivered = Math.max(5, amount - attritionLost);
    return { costGold, delivered, attritionLost, routeName };
  }

  sendGrainShipment(fromId: string, toId: string, amount: number): { ok: boolean; message: string } {
    if (fromId === toId) return { ok: false, message: 'Choose two different provinces.' };
    const fromR = this.getRegion(fromId);
    const toR = this.getRegion(toId);
    if (!fromR || !toR) return { ok: false, message: 'Province not found.' };

    const est = this.estimateShipment(fromId, toId, amount);
    if (this.state.gold < est.costGold) {
      return { ok: false, message: `Need ${est.costGold}g in Treasury to hire convoy wagons.` };
    }
    if (fromR.grain < amount) {
      return { ok: false, message: `${fromR.name} only has ${Math.round(fromR.grain)} grain available.` };
    }

    this.state.gold -= est.costGold;
    fromR.grain -= amount;
    toR.grain = Math.min(toR.maxGrain, toR.grain + est.delivered);
    this.state.shipmentsSent += 1;
    this.state.score += 15;

    const lossNote = est.attritionLost > 0 ? ` (${est.attritionLost} lost to route attrition)` : ' (zero attrition!)';
    return {
      ok: true,
      message: `Delivered ${est.delivered} grain to ${toR.name}${lossNote}.`,
    };
  }

  upgradeGranary(regionId: string): { ok: boolean; message: string } {
    const region = this.getRegion(regionId);
    if (!region) return { ok: false, message: 'Province not found.' };
    if (region.granaryLevel >= 3) {
      return { ok: false, message: `${region.name} Granary is already at Grand Tier.` };
    }
    const cost = 55 + region.granaryLevel * 30;
    if (this.state.gold < cost) {
      return { ok: false, message: `Need ${cost}g to expand ${region.name}’s Granary.` };
    }
    this.state.gold -= cost;
    region.granaryLevel += 1;
    region.maxGrain += 45;
    region.stability = Math.min(100, region.stability + 6);
    this.state.upgradesBuilt += 1;
    this.state.score += 40;
    return {
      ok: true,
      message: `Expanded ${region.name} Granary to Tier ${region.granaryLevel} (+6 grain/season, +45 capacity).`,
    };
  }

  upgradeRoute(routeId: string): { ok: boolean; message: string } {
    const route = this.getRoute(routeId);
    if (!route) return { ok: false, message: 'Route not found.' };
    if (route.upgradeLevel >= 2) {
      return { ok: false, message: `${route.name} is already fully engineered!` };
    }
    const cost = route.upgradeLevel === 0 ? 60 : 90;
    if (this.state.gold < cost) {
      return { ok: false, message: `Need ${cost}g to upgrade ${route.name}.` };
    }
    this.state.gold -= cost;
    route.upgradeLevel += 1;
    this.state.upgradesBuilt += 1;
    this.state.score += 50;
    this.recalculateNetwork();

    const label =
      route.terrain === 'river'
        ? 'Stone Arch Bridge'
        : route.terrain === 'mountain'
          ? 'Reinforced Mountain Road'
          : route.terrain === 'coastal'
            ? 'Harbor Beacon & Fleet'
            : 'Paved Imperial Highway';
    return {
      ok: true,
      message: `Built ${label} on ${route.name}! Capacity is now ${route.effectiveCapacity}.`,
    };
  }

  signTreaty(factionId: string, type: TreatyType): { ok: boolean; message: string } {
    const faction = this.state.factions.find((f) => f.id === factionId);
    if (!faction) return { ok: false, message: 'Faction not found.' };
    const cfg = TREATY_CONFIG[type];
    if (this.state.gold < cfg.costGold) {
      return { ok: false, message: `Need ${cfg.costGold}g to seal ${cfg.name}.` };
    }
    if (cfg.costGrain > 0) {
      const capital = this.getRegion('valeria');
      const delta = this.getRegion('delta');
      const donor = capital && capital.grain >= cfg.costGrain ? capital : delta;
      if (!donor || donor.grain < cfg.costGrain) {
        return { ok: false, message: `Need ${cfg.costGrain} grain in Valeria or Saffron Delta for Grain Aid.` };
      }
      donor.grain -= cfg.costGrain;
    }

    this.state.gold -= cfg.costGold;
    faction.activeTreaty = { type, turnsRemaining: cfg.duration };
    faction.trust = Math.min(100, faction.trust + 16);
    this.state.treatiesSigned += 1;
    this.state.score += 35;
    this.recalculateNetwork();

    return {
      ok: true,
      message: `Sealed ${cfg.name} with ${faction.name} for ${cfg.duration} seasons!`,
    };
  }

  cancelTreaty(factionId: string): { ok: boolean; message: string } {
    const faction = this.state.factions.find((f) => f.id === factionId);
    if (!faction || !faction.activeTreaty) return { ok: false, message: 'No active treaty.' };
    faction.activeTreaty = null;
    faction.trust = Math.max(15, faction.trust - 12);
    this.recalculateNetwork();
    return { ok: true, message: `Ended treaty with ${faction.name}.` };
  }

  queueConceptOnce(conceptId: string, customPopup?: ConceptPopupData): void {
    if (this.state.seenConcepts.includes(conceptId)) return;
    const popup = customPopup ?? CONCEPT_POPUPS[conceptId];
    if (!popup) return;
    this.state.seenConcepts.push(conceptId);
    this.state.pendingPopups.push(popup);
  }

  /** Advance one season, resolve supply flow, food, treasury, treaties, and era transitions */
  advanceSeason(): { eraChanged: boolean; weatherChanged: boolean; gameEnded: boolean } {
    if (this.state.screen !== 'playing') {
      return { eraChanged: false, weatherChanged: false, gameEnded: false };
    }

    this.recalculateNetwork();

    // 1. Automatic supply redistribution along healthy routes (surplus -> deficit)
    for (const route of this.state.routes) {
      const a = this.getRegion(route.from);
      const b = this.getRegion(route.to);
      if (!a || !b) continue;
      const diff = a.grain - b.grain;
      if (Math.abs(diff) > 18) {
        const transfer = Math.min(Math.abs(diff) * 0.28, route.effectiveCapacity * 0.35);
        const delivered = transfer * (1 - route.attritionRate);
        if (diff > 0) {
          a.grain -= transfer;
          b.grain = Math.min(b.maxGrain, b.grain + delivered);
        } else {
          b.grain -= transfer;
          a.grain = Math.min(a.maxGrain, a.grain + delivered);
        }
      }
    }

    // 2. Regional production, consumption, treasury, and stability
    let starvedRegions = 0;
    let healthyRegions = 0;
    let netGold = 0;

    for (const r of this.state.regions) {
      const { net } = this.getRegionSeasonDelta(r);
      r.grain = Math.max(0, Math.min(r.maxGrain, r.grain + net));
      netGold += r.goldIncome - r.upkeep;

      if (r.grain < 8) {
        starvedRegions += 1;
        r.stability = Math.max(15, r.stability - 14);
      } else if (r.grain >= 30) {
        healthyRegions += 1;
        r.stability = Math.min(100, r.stability + 4);
      }
    }

    // 3. Diplomatic treaties tick & cohesion effects
    let treatyCohesion = 0;
    let treatyExpiredThisTurn = false;
    let borderUnrest = 0;

    for (const f of this.state.factions) {
      if (f.activeTreaty) {
        const cfg = TREATY_CONFIG[f.activeTreaty.type];
        netGold += cfg.goldPerTurn;
        treatyCohesion += cfg.cohesionBonus;
        f.trust = Math.min(100, f.trust + 3);
        f.activeTreaty.turnsRemaining -= 1;
        if (f.activeTreaty.turnsRemaining <= 0) {
          f.activeTreaty = null;
          treatyExpiredThisTurn = true;
        }
      } else {
        f.trust = Math.max(20, f.trust - 4);
        if (f.trust < 48) {
          borderUnrest += 1;
        }
      }
    }

    // 4. Route bottleneck check
    const bottlenecks = this.state.routes.filter((r) => r.status === 'crit');

    // 5. Compute Imperial Cohesion delta
    let cohesionDelta = 0;
    cohesionDelta += healthyRegions >= 5 ? 3 : 0;
    cohesionDelta -= starvedRegions * 10;
    cohesionDelta -= bottlenecks.length * 4;
    cohesionDelta -= borderUnrest * 3;
    cohesionDelta += Math.min(6, treatyCohesion);
    if (this.state.gold + netGold < 0) {
      cohesionDelta -= 8;
    }

    this.state.gold = Math.max(0, Math.round(this.state.gold + netGold));
    this.state.cohesion = Math.max(0, Math.min(100, Math.round(this.state.cohesion + cohesionDelta)));

    // Score grows with cohesion and stability
    this.state.score += Math.max(10, Math.round(this.state.cohesion * 1.5 + healthyRegions * 10));

    // Build readable turn summary
    const parts: string[] = [];
    parts.push(`Treasury ${netGold >= 0 ? '+' : ''}${Math.round(netGold)}g`);
    parts.push(`Cohesion ${cohesionDelta >= 0 ? '+' : ''}${cohesionDelta}%`);
    if (starvedRegions > 0) parts.push(`${starvedRegions} province(s) short on grain!`);
    if (bottlenecks.length > 0) parts.push(`${bottlenecks.length} route bottleneck(s)`);
    this.state.lastTurnSummary = parts.join(' • ');

    // Check Defeat
    if (this.state.cohesion <= 0) {
      this.state.screen = 'gameover';
      this.state.victory = false;
      return { eraChanged: false, weatherChanged: false, gameEnded: true };
    }

    // Check Victory (completed all 15 turns across 5 eras)
    if (this.state.turn >= this.state.maxTurns) {
      this.state.screen = 'gameover';
      this.state.victory = true;
      this.state.score += this.state.cohesion * 10 + Math.round(this.state.gold * 0.5);
      return { eraChanged: false, weatherChanged: false, gameEnded: true };
    }

    // Advance turn, season, and era
    const prevEra = this.state.era;
    this.state.turn += 1;
    this.state.season = SEASON_ORDER[(this.state.turn - 1) % SEASON_ORDER.length];
    this.state.era = Math.min(5, Math.floor((this.state.turn - 1) / 3) + 1);
    const eraChanged = this.state.era !== prevEra;

    this.recalculateNetwork();

    // Auto-triggered educational concept pop-ups
    if (this.state.season === 'monsoon') {
      this.queueConceptOnce('monsoon');
    } else if (this.state.season === 'winter') {
      this.queueConceptOnce('winter');
    }
    if (this.state.routes.some((r) => r.status === 'crit')) {
      this.queueConceptOnce('bottleneck');
    }
    if (treatyExpiredThisTurn) {
      this.queueConceptOnce('treaty_expired');
    }
    if (eraChanged) {
      const nextEra = this.getCurrentEra();
      this.queueConceptOnce(`era_${nextEra.index}`, {
        id: `era_${nextEra.index}`,
        ribbon: `Era ${nextEra.roman} Unlocked`,
        title: nextEra.name,
        bodyHtml: `${nextEra.summary}<br/><br/><em>Regional food demand has grown as your empire expands.</em>`,
        realWorldHtml: `<strong>${nextEra.realWorldTitle}:</strong> ${nextEra.realWorldText}`,
      });
    }

    return { eraChanged, weatherChanged: true, gameEnded: false };
  }

  switchPanel(panel: PanelId): void {
    this.state.activePanel = panel;
  }
}

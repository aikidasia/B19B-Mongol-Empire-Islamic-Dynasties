import EventEmitter from 'eventemitter3';
import {
  ConceptId,
  FrontierGarrison,
  ImperialRoad,
  ProjectedTurnSummary,
  RationLevel,
  RoadCondition,
  Season,
  SeasonReport,
  SimState,
  TaxLevel,
  TimarVillage,
} from '../types';

export const SEASONS: Season[] = ['Spring', 'Summer', 'Autumn', 'Winter'];
export const VICTORY_YEARS = 4; // Survive 4 full years (16 seasons -> Spring 1384)
export const COLLAPSE_THRESHOLD = 15;
export const ROTATION_COST = 20;
export const GRAIN_PURCHASE_COST = 30;
export const GRAIN_PURCHASE_AMOUNT = 45;

export function getRoadRepairCost(condition: RoadCondition): number {
  if (condition === 'worn') return 25;
  if (condition === 'washed_out') return 45;
  return 0;
}

export function createInitialState(bestScore = 0): SimState {
  const villages: TimarVillage[] = [
    {
      id: 'bursa',
      name: 'Bursa Valley',
      region: 'Bithynia',
      u: 0.68,
      v: 0.84,
      baseTax: 22,
      baseHarvest: 26,
      taxLevel: 'balanced',
      morale: 78,
      fertility: 1.0,
      connectedRoadIds: ['road_iznik_bursa', 'road_bursa_gelibolu'],
    },
    {
      id: 'iznik',
      name: 'Iznik Basin',
      region: 'Bithynia',
      u: 0.84,
      v: 0.72,
      baseTax: 18,
      baseHarvest: 24,
      taxLevel: 'balanced',
      morale: 76,
      fertility: 1.0,
      connectedRoadIds: ['road_iznik_bursa'],
    },
    {
      id: 'gelibolu',
      name: 'Gelibolu Crossing',
      region: 'Bithynia',
      u: 0.48,
      v: 0.68,
      baseTax: 20,
      baseHarvest: 18,
      taxLevel: 'balanced',
      morale: 75,
      fertility: 1.0,
      connectedRoadIds: ['road_bursa_gelibolu', 'road_gelibolu_edirne'],
    },
    {
      id: 'edirne',
      name: 'Edirne Plains',
      region: 'Rumelia',
      u: 0.46,
      v: 0.45,
      baseTax: 24,
      baseHarvest: 30,
      taxLevel: 'balanced',
      morale: 78,
      fertility: 1.0,
      connectedRoadIds: ['road_gelibolu_edirne', 'road_edirne_filibe', 'road_edirne_balkan'],
    },
    {
      id: 'filibe',
      name: 'Filibe Reach',
      region: 'Rumelia',
      u: 0.29,
      v: 0.43,
      baseTax: 18,
      baseHarvest: 28,
      taxLevel: 'balanced',
      morale: 75,
      fertility: 1.0,
      connectedRoadIds: ['road_edirne_filibe', 'road_filibe_serez'],
    },
    {
      id: 'serez',
      name: 'Serez Marches',
      region: 'Rumelia',
      u: 0.17,
      v: 0.56,
      baseTax: 19,
      baseHarvest: 22,
      taxLevel: 'balanced',
      morale: 74,
      fertility: 1.0,
      connectedRoadIds: ['road_filibe_serez'],
    },
  ];

  const roads: ImperialRoad[] = [
    {
      id: 'road_iznik_bursa',
      name: 'Bithynian Silk Road',
      fromId: 'iznik',
      toId: 'bursa',
      bridgeU: 0.76,
      bridgeV: 0.78,
      condition: 'intact',
      repairedThisSeason: false,
    },
    {
      id: 'road_bursa_gelibolu',
      name: 'Marmara Coast Road',
      fromId: 'bursa',
      toId: 'gelibolu',
      bridgeU: 0.58,
      bridgeV: 0.77,
      condition: 'worn',
      repairedThisSeason: false,
    },
    {
      id: 'road_gelibolu_edirne',
      name: 'Imperial Strait Causeway',
      fromId: 'gelibolu',
      toId: 'edirne',
      bridgeU: 0.47,
      bridgeV: 0.57,
      condition: 'intact',
      repairedThisSeason: false,
    },
    {
      id: 'road_edirne_filibe',
      name: 'Maritsa Valley Highway',
      fromId: 'edirne',
      toId: 'filibe',
      bridgeU: 0.38,
      bridgeV: 0.44,
      condition: 'worn',
      repairedThisSeason: false,
    },
    {
      id: 'road_filibe_serez',
      name: 'Via Egnatia Branch',
      fromId: 'filibe',
      toId: 'serez',
      bridgeU: 0.23,
      bridgeV: 0.50,
      condition: 'washed_out',
      repairedThisSeason: false,
    },
    {
      id: 'road_edirne_balkan',
      name: 'Balkan Frontier Road',
      fromId: 'edirne',
      toId: 'balkan_pass',
      bridgeU: 0.44,
      bridgeV: 0.33,
      condition: 'intact',
      repairedThisSeason: false,
    },
  ];

  const garrisons: FrontierGarrison[] = [
    {
      id: 'balkan_pass',
      name: 'Balkan Pass Post',
      u: 0.42,
      v: 0.21,
      readiness: 82,
      rotatedThisSeason: false,
      supplyRoadId: 'road_edirne_balkan',
    },
    {
      id: 'maritsa_ford',
      name: 'Maritsa Ford Post',
      u: 0.22,
      v: 0.24,
      readiness: 74,
      rotatedThisSeason: false,
      supplyRoadId: 'road_edirne_filibe',
    },
    {
      id: 'rhodope_watch',
      name: 'Rhodope Watch',
      u: 0.11,
      v: 0.41,
      readiness: 78,
      rotatedThisSeason: false,
      supplyRoadId: 'road_filibe_serez',
    },
  ];

  return {
    screen: 'title',
    year: 1380,
    seasonIndex: 0,
    turn: 1,
    endlessMode: false,
    treasury: 140,
    granary: 185,
    peasantMorale: 76,
    frontierSecurity: 78,
    peasantRations: 'standard',
    soldierRations: 'standard',
    guildDispatchesLeft: 2,
    blizzardActive: false,
    score: 0,
    bestScore,
    yearsCompleted: 0,
    villages,
    roads,
    garrisons,
    seenConcepts: [],
    tutorialCompleted: false,
    lastReport: null,
    endReason: '',
  };
}

export class RumeliaSimulation extends EventEmitter {
  public state: SimState;

  constructor(initialBestScore = 0) {
    super();
    this.state = createInitialState(initialBestScore);
  }

  public getSeason(): Season {
    return SEASONS[this.state.seasonIndex % 4];
  }

  public hydrate(saved: SimState, bestScore: number): void {
    const fallback = createInitialState(bestScore);
    this.state = {
      ...fallback,
      ...saved,
      bestScore: Math.max(bestScore, saved.bestScore || 0),
      treasury: Number.isFinite(saved.treasury) ? saved.treasury : fallback.treasury,
      granary: Number.isFinite(saved.granary) ? saved.granary : fallback.granary,
      peasantMorale: Number.isFinite(saved.peasantMorale) ? saved.peasantMorale : fallback.peasantMorale,
      frontierSecurity: Number.isFinite(saved.frontierSecurity) ? saved.frontierSecurity : fallback.frontierSecurity,
      villages: Array.isArray(saved.villages) && saved.villages.length === fallback.villages.length ? saved.villages : fallback.villages,
      roads: Array.isArray(saved.roads) && saved.roads.length === fallback.roads.length ? saved.roads : fallback.roads,
      garrisons: Array.isArray(saved.garrisons) && saved.garrisons.length === fallback.garrisons.length ? saved.garrisons : fallback.garrisons,
      seenConcepts: Array.isArray(saved.seenConcepts) ? saved.seenConcepts : [],
    };
    this.emit('stateChanged', this.state);
  }

  public startNewGame(): void {
    const best = this.state.bestScore;
    this.state = createInitialState(best);
    this.state.screen = 'playing';
    this.emit('stateChanged', this.state);
  }

  public resumeSavedGame(): void {
    if (this.state.screen === 'title') {
      this.state.screen = 'playing';
      this.emit('stateChanged', this.state);
    }
  }

  public continueEndless(): void {
    this.state.endlessMode = true;
    this.state.screen = 'playing';
    this.emit('stateChanged', this.state);
  }

  public markTutorialCompleted(): void {
    if (!this.state.tutorialCompleted) {
      this.state.tutorialCompleted = true;
      this.emit('stateChanged', this.state);
    }
  }

  public triggerConcept(conceptId: ConceptId): boolean {
    if (this.state.seenConcepts.includes(conceptId)) return false;
    this.state.seenConcepts.push(conceptId);
    this.emit('conceptTriggered', conceptId);
    this.emit('stateChanged', this.state);
    return true;
  }

  public setVillageTax(villageId: string, level: TaxLevel): boolean {
    if (this.state.screen !== 'playing') return false;
    const v = this.state.villages.find((item) => item.id === villageId);
    if (!v || v.taxLevel === level) return false;
    v.taxLevel = level;
    this.emit('action', { type: 'tax', villageId, level });
    this.emit('stateChanged', this.state);
    this.triggerConcept('timar_tax');
    return true;
  }

  public repairRoad(roadId: string): { ok: boolean; reason?: string; springBonus?: number } {
    if (this.state.screen !== 'playing') return { ok: false, reason: 'Not playing' };
    const road = this.state.roads.find((r) => r.id === roadId);
    if (!road) return { ok: false, reason: 'Road not found' };
    if (this.state.blizzardActive) {
      return { ok: false, reason: 'Winter blizzard has stalled bridge-building guilds.' };
    }
    if (road.condition === 'intact') {
      return { ok: false, reason: 'Road is already intact.' };
    }
    if (this.state.guildDispatchesLeft <= 0) {
      return { ok: false, reason: 'No guild crews remaining this season.' };
    }
    const cost = getRoadRepairCost(road.condition);
    if (this.state.treasury < cost) {
      return { ok: false, reason: `Requires ${cost} Akçe.` };
    }

    const wasWashedOut = road.condition === 'washed_out';
    this.state.treasury -= cost;
    this.state.guildDispatchesLeft -= 1;
    road.condition = 'intact';
    road.repairedThisSeason = true;

    // Spring recovery trade surge when restoring a washed-out route in Spring
    let springBonus = 0;
    if (wasWashedOut && this.getSeason() === 'Spring') {
      springBonus = 18;
      this.state.treasury += springBonus;
      this.state.score += 25;
    } else {
      this.state.score += 15;
    }

    this.emit('action', { type: 'repair', roadId, springBonus });
    this.emit('stateChanged', this.state);
    this.triggerConcept('roads_roi');
    return { ok: true, springBonus };
  }

  public rotateGarrison(garrisonId: string): { ok: boolean; reason?: string } {
    if (this.state.screen !== 'playing') return { ok: false, reason: 'Not playing' };
    const g = this.state.garrisons.find((item) => item.id === garrisonId);
    if (!g) return { ok: false, reason: 'Garrison not found' };
    if (g.rotatedThisSeason) return { ok: false, reason: 'Already rotated this season.' };
    if (this.state.treasury < ROTATION_COST) {
      return { ok: false, reason: `Requires ${ROTATION_COST} Akçe stipend.` };
    }

    this.state.treasury -= ROTATION_COST;
    g.readiness = 100;
    g.rotatedThisSeason = true;
    this.state.frontierSecurity = Math.min(100, this.state.frontierSecurity + 6);
    this.state.score += 12;

    this.emit('action', { type: 'rotate', garrisonId });
    this.emit('stateChanged', this.state);
    this.triggerConcept('garrison_rotation');
    return { ok: true };
  }

  public setRations(group: 'peasant' | 'soldier', level: RationLevel): boolean {
    if (this.state.screen !== 'playing') return false;
    if (group === 'peasant') {
      if (this.state.peasantRations === level) return false;
      this.state.peasantRations = level;
    } else {
      if (this.state.soldierRations === level) return false;
      this.state.soldierRations = level;
    }
    this.emit('action', { type: 'rations', group, level });
    this.emit('stateChanged', this.state);
    this.triggerConcept('granary_rationing');
    return true;
  }

  public buyEmergencyGrain(): { ok: boolean; reason?: string } {
    if (this.state.screen !== 'playing') return { ok: false, reason: 'Not playing' };
    if (this.state.treasury < GRAIN_PURCHASE_COST) {
      return { ok: false, reason: `Requires ${GRAIN_PURCHASE_COST} Akçe.` };
    }
    this.state.treasury -= GRAIN_PURCHASE_COST;
    this.state.granary += GRAIN_PURCHASE_AMOUNT;
    this.emit('action', { type: 'buyGrain' });
    this.emit('stateChanged', this.state);
    return { ok: true };
  }

  private getRoadConditionFactor(cond: RoadCondition): number {
    if (cond === 'intact') return 1.15;
    if (cond === 'worn') return 0.85;
    return 0.45;
  }

  public getVillageRoadEfficiency(village: TimarVillage): number {
    if (village.connectedRoadIds.length === 0) return 1.0;
    let sum = 0;
    for (const rId of village.connectedRoadIds) {
      const road = this.state.roads.find((r) => r.id === rId);
      sum += road ? this.getRoadConditionFactor(road.condition) : 1.0;
    }
    return sum / village.connectedRoadIds.length;
  }

  public getProjectedTurnSummary(): ProjectedTurnSummary {
    const season = this.getSeason();
    const isWinter = season === 'Winter';
    let estTax = 0;
    let effSum = 0;
    let estHarvest = 0;

    for (const v of this.state.villages) {
      const taxMult = v.taxLevel === 'low' ? 0.65 : v.taxLevel === 'balanced' ? 1.0 : 1.45;
      const roadEff = this.getVillageRoadEfficiency(v);
      effSum += roadEff;
      const moraleFactor = 0.65 + (v.morale / 100) * 0.45;
      estTax += Math.round(v.baseTax * taxMult * roadEff * moraleFactor);

      // Harvest happens in Summer (moderate) and Autumn (bumper), small foraging in Spring, none in Winter
      const seasonHarvestMult =
        season === 'Autumn' ? 1.25 : season === 'Summer' ? 0.72 : season === 'Spring' ? 0.22 : 0;
      estHarvest += Math.round(v.baseHarvest * v.fertility * seasonHarvestMult);
    }

    const peasantDemandBase = isWinter ? 64 : 38;
    const soldierDemandBase = isWinter ? 28 : 18;
    const pMult = this.state.peasantRations === 'lean' ? 0.6 : this.state.peasantRations === 'standard' ? 1.0 : 1.35;
    const sMult = this.state.soldierRations === 'lean' ? 0.55 : this.state.soldierRations === 'standard' ? 1.0 : 1.3;
    const estConsumption = Math.round(peasantDemandBase * pMult + soldierDemandBase * sMult);

    return {
      estTax,
      roadEfficiencyPct: Math.round((effSum / this.state.villages.length) * 100),
      estHarvest,
      estConsumption,
      netGrain: estHarvest - estConsumption,
      isWinter,
      blizzardStall: this.state.blizzardActive,
      guildDispatchesLeft: this.state.guildDispatchesLeft,
    };
  }

  public advanceSeason(): SeasonReport | null {
    if (this.state.screen !== 'playing') return null;

    const currentSeason = this.getSeason();
    const currentYear = this.state.year;
    const proj = this.getProjectedTurnSummary();

    const prevMorale = this.state.peasantMorale;
    const prevSecurity = this.state.frontierSecurity;

    // 1. Collect taxes & harvest
    this.state.treasury += proj.estTax;
    this.state.granary += proj.estHarvest;

    // 2. Consume granary reserves
    let grainShortage = false;
    if (this.state.granary >= proj.estConsumption) {
      this.state.granary -= proj.estConsumption;
    } else {
      grainShortage = true;
      this.state.granary = 0;
    }

    // 3. Update village morale & fertility based on taxation & peasant rations
    let moraleSum = 0;
    for (const v of this.state.villages) {
      let dm = 0;
      let df = 0;
      if (v.taxLevel === 'low') {
        dm += 5;
        df += 0.05;
      } else if (v.taxLevel === 'balanced') {
        dm += 1;
        df += 0.01;
      } else {
        dm -= 8;
        df -= 0.09;
      }

      if (this.state.peasantRations === 'full' && !grainShortage) {
        dm += 4;
        df += 0.03;
      } else if (this.state.peasantRations === 'lean') {
        dm -= currentSeason === 'Winter' ? 9 : 6;
        df -= 0.05;
      }

      if (grainShortage) {
        dm -= 12;
        df -= 0.08;
      }

      v.morale = Math.max(0, Math.min(100, Math.round(v.morale + dm)));
      v.fertility = Math.max(0.55, Math.min(1.18, Number((v.fertility + df).toFixed(2))));
      moraleSum += v.morale;
    }
    this.state.peasantMorale = Math.round(moraleSum / this.state.villages.length);

    // 4. Update frontier garrisons & security
    // Disciplined sipahi cavalry accept lean rations with minimal penalty out of loyalty!
    let readinessSum = 0;
    for (const g of this.state.garrisons) {
      let drain = currentSeason === 'Winter' ? 24 : 16;
      if (this.state.soldierRations === 'lean') {
        drain += 3; // Loyal & disciplined: very small penalty compared to peasants
      } else if (this.state.soldierRations === 'full' && !grainShortage) {
        drain -= 4;
      }
      if (grainShortage) drain += 10;

      if (!g.rotatedThisSeason) {
        g.readiness = Math.max(10, Math.min(100, g.readiness - drain));
      } else {
        g.readiness = Math.max(82, g.readiness - Math.round(drain * 0.35));
      }
      g.rotatedThisSeason = false;
      readinessSum += g.readiness;
    }
    const avgReadiness = readinessSum / this.state.garrisons.length;
    const secDrift = avgReadiness >= 70 ? 4 : avgReadiness >= 50 ? -2 : -11;
    this.state.frontierSecurity = Math.max(0, Math.min(100, Math.round(this.state.frontierSecurity + secDrift)));

    // 5. Advance calendar to next season
    const nextSeasonIdx = (this.state.seasonIndex + 1) % 4;
    const wrappedYear = nextSeasonIdx === 0;
    this.state.seasonIndex = nextSeasonIdx;
    this.state.turn += 1;
    if (wrappedYear) {
      this.state.year += 1;
      this.state.yearsCompleted += 1;
    }

    const nextSeason = this.getSeason();
    const nextBlizzard = nextSeason === 'Winter';
    this.state.blizzardActive = nextBlizzard;
    this.state.guildDispatchesLeft = nextBlizzard ? 0 : 2;

    // 6. Road weather degradation
    let washedOutCount = 0;
    let wornCount = 0;
    for (const road of this.state.roads) {
      if (road.repairedThisSeason) {
        road.repairedThisSeason = false;
        continue;
      }
      if (nextSeason === 'Spring') {
        // Spring snowmelt washes out worn roads & wears down some intact ones
        if (road.condition === 'worn') {
          road.condition = 'washed_out';
          washedOutCount++;
        } else if (road.condition === 'intact' && (this.state.turn + road.id.length) % 3 === 0) {
          road.condition = 'worn';
          wornCount++;
        }
      } else if (nextSeason === 'Winter') {
        // Early frost wears down one intact road
        if (road.condition === 'intact' && (this.state.turn + road.id.length) % 4 === 0) {
          road.condition = 'worn';
          wornCount++;
        }
      } else if (nextSeason === 'Autumn') {
        // Autumn rains wear down one intact road
        if (road.condition === 'intact' && (this.state.turn + road.id.length) % 5 === 0) {
          road.condition = 'worn';
          wornCount++;
        }
      }
    }

    // 7. Score calculation
    const seasonPoints =
      Math.round(this.state.peasantMorale * 0.6 + this.state.frontierSecurity * 0.6) +
      Math.round(proj.estTax * 0.25);
    this.state.score += seasonPoints;
    if (this.state.score > this.state.bestScore) {
      this.state.bestScore = this.state.score;
    }

    // 8. Build Season Report
    let headline = `${nextSeason}, Year ${this.state.year} begins.`;
    const notes: string[] = [];
    notes.push(`Collected +${proj.estTax} Akçe (${proj.roadEfficiencyPct}% road efficiency).`);
    if (proj.estHarvest > 0) {
      notes.push(`Harvested +${proj.estHarvest} bu; consumed -${proj.estConsumption} bu.`);
    } else {
      notes.push(`Winter granary draw: -${proj.estConsumption} bu.`);
    }
    if (grainShortage) {
      notes.push('Granary ran empty! Peasant morale and garrison readiness suffered.');
    }
    if (nextBlizzard) {
      headline = `Winter Blizzard grips Rumelia (${this.state.year})!`;
      notes.push('Bridge-building guilds are stalled until Spring. Ration the granary wisely.');
    } else if (nextSeason === 'Spring' && washedOutCount > 0) {
      headline = `Spring Thaw (${this.state.year}): ${washedOutCount} route(s) washed out!`;
      notes.push('Dispatch bridge guilds to restore trade routes for a Spring Recovery bonus.');
    } else if (wornCount > 0) {
      notes.push(`${wornCount} imperial road(s) show seasonal wear.`);
    }

    const report: SeasonReport = {
      season: currentSeason,
      year: currentYear,
      taxCollected: proj.estTax,
      roadEfficiencyPct: proj.roadEfficiencyPct,
      harvestGained: proj.estHarvest,
      grainConsumed: proj.estConsumption,
      moraleDelta: this.state.peasantMorale - prevMorale,
      securityDelta: this.state.frontierSecurity - prevSecurity,
      blizzardActive: nextBlizzard,
      headline,
      details: notes.join(' '),
    };
    this.state.lastReport = report;

    // 9. Check collapse / victory
    if (this.state.peasantMorale < COLLAPSE_THRESHOLD) {
      this.state.screen = 'gameover';
      this.state.endReason =
        'Peasant Morale collapsed below 15%. Overtaxed and underfed timar villages could no longer sustain the province.';
    } else if (this.state.frontierSecurity < COLLAPSE_THRESHOLD) {
      this.state.screen = 'gameover';
      this.state.endReason =
        'Frontier Security collapsed below 15%. Exhausted Gazi garrisons could no longer hold the Balkan passes.';
    } else if (!this.state.endlessMode && this.state.yearsCompleted >= VICTORY_YEARS) {
      this.state.screen = 'victory';
      this.state.endReason =
        `You faithfully governed Bithynia and Rumelia for ${VICTORY_YEARS} full years (1380–${this.state.year}), keeping timar harvests strong, imperial bridges open, and the Gazi frontier secure!`;
    }

    this.emit('seasonAdvanced', report);
    this.emit('stateChanged', this.state);

    // 10. Automatic educational pop-ups on key seasonal transitions
    if (this.state.screen === 'playing') {
      if (nextBlizzard) {
        this.triggerConcept('winter_blizzard');
      } else if (nextSeason === 'Spring' && this.state.year > 1380) {
        this.triggerConcept('spring_recovery');
      }
    }

    return report;
  }
}

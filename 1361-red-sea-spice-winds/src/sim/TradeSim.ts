import EventEmitter from 'eventemitter3';
import { MONTH_NAMES } from '../data/education';
import type {
  CargoLot,
  ConceptId,
  MonsoonState,
  PortStock,
  SaveData,
  ScreenMode,
  SeasonLedger,
  StormEvent,
  ToolId,
  ToolUnlocks,
  Vessel,
} from '../types';

export const PORT_CAPACITY = 120;
export const SECONDS_PER_MONTH = 5.5;

export const COSTS = {
  dhow: 45,
  caravan: 30,
  riverboat: 25,
} as const;

export const CARGO_VALUE = {
  high: 4.4, // Cloves, Cinnamon, Silk Textiles (ducats per unit)
  low: 2.3,  // Black Pepper, Raw Cotton (ducats per unit)
} as const;

export function getMonsoonForMonth(monthIndex: number): MonsoonState {
  // monthIndex: 0 = Jan ... 11 = Dec
  const m = ((monthIndex % 12) + 12) % 12;
  const nextM = (m + 1) % 12;
  const nextLabel =
    nextM >= 3 && nextM <= 8
      ? 'SW Tailwinds (+40%)'
      : nextM === 2 || nextM === 9
        ? 'Shifting Breeze (1.0×)'
        : 'NE Headwinds (0.7×)';

  if (m >= 3 && m <= 8) {
    // Apr - Sep: Southwest Monsoon pushes dhows north into the Red Sea!
    const peak = m === 5 || m === 6;
    return {
      phase: 'SW_MONSOON',
      label: peak ? 'Peak SW Monsoon' : 'SW Monsoon',
      directionDeg: 25, // blowing NNE (favorable tailwind)
      speedMultiplier: peak ? 1.5 : 1.35,
      stormChance: peak ? 0.35 : 0.22,
      nextMonthForecast: `Next (${MONTH_NAMES[nextM]}): ${nextLabel}`,
    };
  }
  if (m === 2 || m === 9) {
    // Mar & Oct: Transitional winds
    return {
      phase: 'TRANSITION',
      label: 'Shifting Winds',
      directionDeg: m === 2 ? 95 : 265,
      speedMultiplier: 1.0,
      stormChance: 0.3,
      nextMonthForecast: `Next (${MONTH_NAMES[nextM]}): ${nextLabel}`,
    };
  }
  // Nov - Feb: Northeast Monsoon headwinds
  return {
    phase: 'NE_MONSOON',
    label: 'NE Monsoon',
    directionDeg: 205, // blowing SSW (headwind)
    speedMultiplier: 0.72,
    stormChance: 0.45,
    nextMonthForecast: `Next (${MONTH_NAMES[nextM]}): ${nextLabel}`,
  };
}

export function totalUnits(lot: CargoLot): number {
  return Math.round(lot.highValueUnits + lot.lowValueUnits);
}

export class TradeSim extends EventEmitter {
  screen: ScreenMode = 'title';
  treasury = 320;
  season = 1;
  monthIndex = 0; // 0..11
  monthElapsed = 0;
  speed: 0 | 1 | 2 = 1;
  modalPauseDepth = 0;

  stock: PortStock = {
    aydhab: { highValueUnits: 0, lowValueUnits: 0 },
    qus: { highValueUnits: 0, lowValueUnits: 0 },
    alexandriaClearedSeason: 0,
    alexandriaClearedTotal: 0,
  };

  vessels: Vessel[] = [];
  nextVesselId = 1;

  unlocks: ToolUnlocks = {
    manifest: false,
    customs_seal: false,
    almanac: false,
  };

  seenConcepts = new Set<ConceptId>();
  tutorialStep = 0;
  tutorialDone = false;

  activeStorm: StormEvent | null = null;
  stormsThisSeason = 0;
  lastLedger: SeasonLedger | null = null;

  // Running season accounting
  private seasonGross = 0;
  private seasonDhowFees = 0;
  private seasonCaravanWages = 0;
  private seasonRiverboatTolls = 0;
  private seasonCustomsDuties = 0;
  private seasonLosses = 0;
  private spoilageAccum = 0;

  // Lifetime records
  bestTreasury = 320;
  bestEfficiency = 0;
  seasonsCompleted = 0;

  get monsoon(): MonsoonState {
    return getMonsoonForMonth(this.monthIndex);
  }

  get monthName(): string {
    return MONTH_NAMES[this.monthIndex];
  }

  get tariffRate(): number {
    return this.unlocks.customs_seal ? 0.1 : 0.15;
  }

  get caravanCapacity(): number {
    return this.unlocks.manifest ? 46 : 40;
  }

  get riverboatCapacity(): number {
    return 50;
  }

  get dhowCapacity(): number {
    return 44;
  }

  get efficiency(): number {
    if (this.seasonGross <= 0) {
      return this.stock.aydhab.highValueUnits + this.stock.aydhab.lowValueUnits > PORT_CAPACITY * 0.85 ? 85 : 100;
    }
    const net =
      this.seasonGross -
      (this.seasonDhowFees +
        this.seasonCaravanWages +
        this.seasonRiverboatTolls +
        this.seasonCustomsDuties +
        this.seasonLosses);
    const ratio = (net / Math.max(1, this.seasonGross)) * 100;
    return Math.max(10, Math.min(100, Math.round(45 + ratio * 1.1)));
  }

  hydrateFromSave(save: SaveData | null): void {
    if (!save) return;
    this.bestTreasury = Number.isFinite(save.bestTreasury) ? save.bestTreasury : 320;
    this.bestEfficiency = Number.isFinite(save.bestEfficiency) ? save.bestEfficiency : 0;
    this.seasonsCompleted = Number.isFinite(save.seasonsCompleted) ? save.seasonsCompleted : 0;
  }

  hasSavedRun(save: SaveData | null): boolean {
    return Boolean(save?.activeRun && Number.isFinite(save.activeRun.season));
  }

  startNewCharter(skipTutorial = false): void {
    this.screen = 'playing';
    this.treasury = 320;
    this.season = 1;
    this.monthIndex = 0;
    this.monthElapsed = 0;
    this.speed = 1;
    this.modalPauseDepth = 0;
    this.vessels = [];
    this.activeStorm = null;
    this.stormsThisSeason = 0;
    this.lastLedger = null;
    this.stock = {
      aydhab: { highValueUnits: 0, lowValueUnits: 0 },
      qus: { highValueUnits: 0, lowValueUnits: 0 },
      alexandriaClearedSeason: 0,
      alexandriaClearedTotal: 0,
    };
    this.unlocks = { manifest: false, customs_seal: false, almanac: false };
    this.seenConcepts.clear();
    this.tutorialStep = skipTutorial ? 5 : 0;
    this.tutorialDone = skipTutorial;
    this.resetSeasonCounters();
    this.emit('stateChanged');
    this.emit('charterStarted');
  }

  continueSavedCharter(save: SaveData): void {
    if (!save.activeRun) {
      this.startNewCharter(false);
      return;
    }
    const run = save.activeRun;
    this.screen = 'playing';
    this.season = Math.max(1, Math.floor(run.season));
    this.monthIndex = Math.max(0, Math.min(11, Math.floor(run.month)));
    this.monthElapsed = 0;
    this.treasury = Math.max(120, Math.round(run.treasury));
    this.speed = 1;
    this.modalPauseDepth = 0;
    this.vessels = [];
    this.activeStorm = null;
    this.stormsThisSeason = 0;
    this.lastLedger = null;
    this.stock = {
      aydhab: { highValueUnits: 12, lowValueUnits: 12 },
      qus: { highValueUnits: 8, lowValueUnits: 8 },
      alexandriaClearedSeason: 0,
      alexandriaClearedTotal: 0,
    };
    this.unlocks = {
      manifest: Boolean(run.unlocks?.manifest),
      customs_seal: Boolean(run.unlocks?.customs_seal),
      almanac: Boolean(run.unlocks?.almanac),
    };
    this.seenConcepts = new Set(Array.isArray(run.seenConcepts) ? run.seenConcepts : []);
    this.tutorialDone = Boolean(run.tutorialDone);
    this.tutorialStep = this.tutorialDone ? 5 : 0;
    this.resetSeasonCounters();
    this.emit('stateChanged');
    this.emit('charterStarted');
  }

  buildSaveData(): SaveData {
    return {
      schemaVersion: 1,
      bestTreasury: Math.max(this.bestTreasury, Math.round(this.treasury)),
      bestEfficiency: Math.max(this.bestEfficiency, this.efficiency),
      seasonsCompleted: this.seasonsCompleted,
      activeRun:
        this.screen === 'playing' || this.screen === 'ledger'
          ? {
              season: this.season,
              month: this.monthIndex,
              treasury: Math.round(this.treasury),
              unlocks: { ...this.unlocks },
              seenConcepts: Array.from(this.seenConcepts),
              tutorialDone: this.tutorialDone,
            }
          : null,
    };
  }

  private resetSeasonCounters(): void {
    this.seasonGross = 0;
    this.seasonDhowFees = 0;
    this.seasonCaravanWages = 0;
    this.seasonRiverboatTolls = 0;
    this.seasonCustomsDuties = 0;
    this.seasonLosses = 0;
    this.spoilageAccum = 0;
    this.stock.alexandriaClearedSeason = 0;
  }

  setSpeed(newSpeed: 0 | 1 | 2): void {
    this.speed = newSpeed;
    this.emit('stateChanged');
  }

  pushModalPause(): void {
    this.modalPauseDepth++;
  }

  popModalPause(): void {
    this.modalPauseDepth = Math.max(0, this.modalPauseDepth - 1);
  }

  inspectWindDial(): void {
    if (!this.tutorialDone && this.tutorialStep === 0) {
      this.tutorialStep = 1;
    }
    this.triggerConcept('monsoon_dial', true);
    this.emit('stateChanged');
  }

  skipTutorial(): void {
    this.tutorialDone = true;
    this.tutorialStep = 5;
    this.emit('stateChanged');
  }

  triggerConcept(id: ConceptId, force = false): void {
    if (!force && this.seenConcepts.has(id)) return;
    this.seenConcepts.add(id);
    this.emit('conceptExplain', id);
  }

  canDispatchDhow(): boolean {
    return this.screen === 'playing' && this.treasury >= COSTS.dhow && !this.activeStorm;
  }

  canDispatchCaravan(): boolean {
    return (
      this.screen === 'playing' &&
      this.treasury >= COSTS.caravan &&
      totalUnits(this.stock.aydhab) >= 1 &&
      !this.activeStorm
    );
  }

  canDispatchRiverboat(): boolean {
    return (
      this.screen === 'playing' &&
      this.treasury >= COSTS.riverboat &&
      totalUnits(this.stock.qus) >= 1 &&
      !this.activeStorm
    );
  }

  dispatchDhow(): boolean {
    if (!this.canDispatchDhow()) {
      this.emit('toast', 'Need 45 Ducats to charter a Monsoon Dhow.');
      return false;
    }
    this.treasury -= COSTS.dhow;
    this.seasonDhowFees += COSTS.dhow;

    const high = 22; // Cloves, Cinnamon, Fine Textiles
    const low = 22;  // Black Pepper, Raw Cotton

    const vessel: Vessel = {
      id: this.nextVesselId++,
      kind: 'dhow',
      progress: 0,
      baseDurationSec: 4.8,
      elapsedSec: 0,
      cargo: { highValueUnits: high, lowValueUnits: low },
      delayedByStorm: false,
      jettisoned: false,
      stormChecked: false,
    };
    this.vessels.push(vessel);

    if (!this.tutorialDone && this.tutorialStep <= 1) {
      this.tutorialStep = 2;
    }

    this.emit('vesselDispatched', vessel);
    this.emit('stateChanged');
    return true;
  }

  dispatchCaravan(): boolean {
    if (!this.canDispatchCaravan()) {
      this.emit('toast', totalUnits(this.stock.aydhab) < 1 ? 'Wait for a Dhow to unload spices at Aydhab!' : 'Need 30 Ducats for Caravan wages.');
      return false;
    }
    this.treasury -= COSTS.caravan;
    this.seasonCaravanWages += COSTS.caravan;

    const cargo = this.pullCargo(this.stock.aydhab, this.caravanCapacity);
    const vessel: Vessel = {
      id: this.nextVesselId++,
      kind: 'caravan',
      progress: 0,
      baseDurationSec: 4.5,
      elapsedSec: 0,
      cargo,
      delayedByStorm: false,
      jettisoned: false,
      stormChecked: true,
    };
    this.vessels.push(vessel);

    if (!this.tutorialDone && this.tutorialStep <= 2) {
      this.tutorialStep = 3;
    }

    this.emit('vesselDispatched', vessel);
    this.emit('stateChanged');
    return true;
  }

  dispatchRiverboat(): boolean {
    if (!this.canDispatchRiverboat()) {
      this.emit('toast', totalUnits(this.stock.qus) < 1 ? 'Send a Camel Caravan to Qus first!' : 'Need 25 Ducats for Riverboat toll.');
      return false;
    }
    this.treasury -= COSTS.riverboat;
    this.seasonRiverboatTolls += COSTS.riverboat;

    const cargo = this.pullCargo(this.stock.qus, this.riverboatCapacity);
    const vessel: Vessel = {
      id: this.nextVesselId++,
      kind: 'riverboat',
      progress: 0,
      baseDurationSec: 5.2,
      elapsedSec: 0,
      cargo,
      delayedByStorm: false,
      jettisoned: false,
      stormChecked: true,
    };
    this.vessels.push(vessel);

    if (!this.tutorialDone && this.tutorialStep <= 3) {
      this.tutorialStep = 4;
    }

    this.emit('vesselDispatched', vessel);
    this.emit('stateChanged');
    return true;
  }

  private pullCargo(source: CargoLot, maxUnits: number): CargoLot {
    const availHigh = source.highValueUnits;
    const availLow = source.lowValueUnits;
    const availTotal = availHigh + availLow;
    if (availTotal <= 0) return { highValueUnits: 0, lowValueUnits: 0 };

    const take = Math.min(maxUnits, availTotal);
    // Prioritize high-value spices slightly while preserving mix
    const takeHigh = Math.min(availHigh, Math.ceil(take * (availHigh / availTotal)));
    const takeLow = Math.min(availLow, take - takeHigh);

    source.highValueUnits = Math.max(0, source.highValueUnits - takeHigh);
    source.lowValueUnits = Math.max(0, source.lowValueUnits - takeLow);

    return { highValueUnits: takeHigh, lowValueUnits: takeLow };
  }

  resolveStorm(choice: 'jettison' | 'weather'): void {
    if (!this.activeStorm) return;
    const storm = this.activeStorm;
    const vessel = this.vessels.find((v) => v.id === storm.vesselId);
    this.activeStorm = null;

    if (vessel) {
      if (choice === 'jettison') {
        const drop = Math.min(vessel.cargo.lowValueUnits, storm.jettisonLossUnits);
        vessel.cargo.lowValueUnits = Math.max(0, vessel.cargo.lowValueUnits - drop);
        vessel.jettisoned = true;
        const lossVal = Math.round(drop * CARGO_VALUE.low);
        this.seasonLosses += lossVal;
        this.emit('toast', `Jettisoned ${drop} bulk pepper units — Dhow outruns the squall!`);
      } else {
        vessel.delayedByStorm = true;
        vessel.baseDurationSec *= 1.45;
        const fee = Math.min(this.treasury, storm.weatherRepairFee);
        this.treasury -= fee;
        const spoilHigh = Math.min(vessel.cargo.highValueUnits, 3);
        const spoilLow = Math.min(vessel.cargo.lowValueUnits, 5);
        vessel.cargo.highValueUnits -= spoilHigh;
        vessel.cargo.lowValueUnits -= spoilLow;
        this.seasonLosses += fee + Math.round(spoilHigh * CARGO_VALUE.high + spoilLow * CARGO_VALUE.low);
        this.emit('toast', `Weathered the storm: delayed arrival & ${fee}d hull repair.`);
      }
    }

    this.emit('stormResolved', choice);
    this.emit('stateChanged');
  }

  step(dtSeconds: number): void {
    if (this.screen !== 'playing') return;
    if (this.speed === 0 || this.modalPauseDepth > 0 || this.activeStorm) return;

    const dt = dtSeconds * this.speed;
    if (dt <= 0) return;

    // Advance calendar (pause calendar during tutorial step 0-1 so player isn't rushed)
    if (this.tutorialDone || this.tutorialStep >= 2) {
      this.monthElapsed += dt;
      if (this.monthElapsed >= SECONDS_PER_MONTH) {
        this.monthElapsed -= SECONDS_PER_MONTH;
        if (this.monthIndex < 11) {
          this.monthIndex++;
          this.emit('monthChanged', this.monthIndex);
        } else {
          this.concludeSeason();
          return;
        }
      }
    }

    // Check warehouse spoilage if over 80% full
    this.updatePortSpoilage(dt);

    // Move vessels
    const arrived: Vessel[] = [];
    const windMult = this.monsoon.speedMultiplier;

    for (const v of this.vessels) {
      const effectiveSpeed = v.kind === 'dhow' ? windMult : 1.0;
      v.elapsedSec += dt * effectiveSpeed;
      v.progress = Math.min(1, v.elapsedSec / v.baseDurationSec);

      // Mid-voyage Red Sea storm trigger for dhows (after tutorial or Month >= 3)
      if (
        v.kind === 'dhow' &&
        !v.stormChecked &&
        v.progress >= 0.45 &&
        (this.tutorialDone || this.monthIndex >= 3) &&
        this.stormsThisSeason < 2
      ) {
        v.stormChecked = true;
        const mustGuarantee = this.stormsThisSeason === 0 && this.monthIndex >= 4;
        if (mustGuarantee || Math.random() < this.monsoon.stormChance) {
          this.triggerStormOnVessel(v);
          return;
        }
      }

      if (v.progress >= 1) {
        arrived.push(v);
      }
    }

    if (arrived.length > 0) {
      this.vessels = this.vessels.filter((v) => v.progress < 1);
      for (const v of arrived) {
        this.handleArrival(v);
      }
    }

    // Emergency Diwan Credit anti-softlock
    const anyCargo =
      totalUnits(this.stock.aydhab) > 0 ||
      totalUnits(this.stock.qus) > 0 ||
      this.vessels.length > 0;
    if (this.treasury < COSTS.dhow && !anyCargo) {
      this.treasury += 65;
      this.emit('toast', 'Fatimid Diwan granted 65d emergency charter credit!');
    }

    this.emit('tick');
  }

  private updatePortSpoilage(dt: number): void {
    const aydhabTot = totalUnits(this.stock.aydhab);
    const qusTot = totalUnits(this.stock.qus);
    const overcrowded = aydhabTot > PORT_CAPACITY * 0.8 || qusTot > PORT_CAPACITY * 0.8;

    if (overcrowded) {
      this.triggerConcept('port_storage');
      this.spoilageAccum += dt;
      if (this.spoilageAccum >= 3.0) {
        this.spoilageAccum -= 3.0;
        if (aydhabTot > PORT_CAPACITY * 0.8 && this.stock.aydhab.lowValueUnits > 0) {
          this.stock.aydhab.lowValueUnits = Math.max(0, this.stock.aydhab.lowValueUnits - 2);
          this.seasonLosses += Math.round(2 * CARGO_VALUE.low);
        }
        if (qusTot > PORT_CAPACITY * 0.8 && this.stock.qus.lowValueUnits > 0) {
          this.stock.qus.lowValueUnits = Math.max(0, this.stock.qus.lowValueUnits - 2);
          this.seasonLosses += Math.round(2 * CARGO_VALUE.low);
        }
      }
    }
  }

  private triggerStormOnVessel(v: Vessel): void {
    this.stormsThisSeason++;
    const jettisonLossUnits = Math.max(4, Math.round(v.cargo.lowValueUnits * 0.6));
    this.activeStorm = {
      vesselId: v.id,
      highValueUnits: Math.round(v.cargo.highValueUnits),
      lowValueUnits: Math.round(v.cargo.lowValueUnits),
      jettisonLossUnits,
      weatherRepairFee: 20,
    };
    this.seenConcepts.add('storm_jettison');
    this.emit('stormTriggered', this.activeStorm);
    this.emit('stateChanged');
  }

  private handleArrival(v: Vessel): void {
    if (v.kind === 'dhow') {
      this.addCargoToPort(this.stock.aydhab, v.cargo);
      this.emit('vesselArrived', { vessel: v, port: 'aydhab', netDucats: 0 });
    } else if (v.kind === 'caravan') {
      this.addCargoToPort(this.stock.qus, v.cargo);
      this.emit('vesselArrived', { vessel: v, port: 'qus', netDucats: 0 });
    } else if (v.kind === 'riverboat') {
      const units = totalUnits(v.cargo);
      const gross = Math.round(
        v.cargo.highValueUnits * CARGO_VALUE.high + v.cargo.lowValueUnits * CARGO_VALUE.low
      );
      const duty = Math.round(gross * this.tariffRate);
      const net = Math.max(0, gross - duty);

      this.treasury += net;
      this.bestTreasury = Math.max(this.bestTreasury, Math.round(this.treasury));
      this.seasonGross += gross;
      this.seasonCustomsDuties += duty;
      this.stock.alexandriaClearedSeason += units;
      this.stock.alexandriaClearedTotal += units;

      if (!this.tutorialDone && this.tutorialStep <= 4) {
        this.tutorialStep = 5;
        this.tutorialDone = true;
      }

      this.emit('vesselArrived', { vessel: v, port: 'alexandria', netDucats: net, gross, duty });
      this.triggerConcept('customs_duties');
    }
    this.emit('stateChanged');
  }

  private addCargoToPort(portLot: CargoLot, incoming: CargoLot): void {
    const current = totalUnits(portLot);
    const space = Math.max(0, PORT_CAPACITY - current);
    const incTotal = totalUnits(incoming);
    if (incTotal <= space) {
      portLot.highValueUnits += incoming.highValueUnits;
      portLot.lowValueUnits += incoming.lowValueUnits;
    } else if (space > 0) {
      const ratio = space / incTotal;
      portLot.highValueUnits += Math.round(incoming.highValueUnits * ratio);
      portLot.lowValueUnits += Math.round(incoming.lowValueUnits * ratio);
      const lost = incTotal - space;
      this.seasonLosses += Math.round(lost * CARGO_VALUE.low);
      this.triggerConcept('port_storage');
    }
  }

  concludeSeason(): void {
    this.screen = 'ledger';
    this.activeStorm = null;

    const totalExpenses =
      this.seasonDhowFees +
      this.seasonCaravanWages +
      this.seasonRiverboatTolls +
      this.seasonCustomsDuties +
      this.seasonLosses;
    const netProfit = this.seasonGross - totalExpenses;
    const eff = this.efficiency;

    const grade: 'S' | 'A' | 'B' | 'C' =
      eff >= 88 && netProfit >= 160
        ? 'S'
        : eff >= 75 && netProfit >= 60
          ? 'A'
          : eff >= 58 && netProfit >= 0
            ? 'B'
            : 'C';

    let unlockedToolId: ToolId | null = null;
    if (!this.unlocks.manifest) {
      this.unlocks.manifest = true;
      unlockedToolId = 'manifest';
    } else if (!this.unlocks.customs_seal) {
      this.unlocks.customs_seal = true;
      unlockedToolId = 'customs_seal';
    } else if (!this.unlocks.almanac) {
      this.unlocks.almanac = true;
      unlockedToolId = 'almanac';
    }

    this.seasonsCompleted++;
    this.bestEfficiency = Math.max(this.bestEfficiency, eff);
    this.bestTreasury = Math.max(this.bestTreasury, Math.round(this.treasury));

    this.lastLedger = {
      season: this.season,
      grossRevenue: this.seasonGross,
      dhowCharters: this.seasonDhowFees,
      caravanWages: this.seasonCaravanWages,
      riverboatTolls: this.seasonRiverboatTolls,
      customsDuties: this.seasonCustomsDuties,
      stormAndSpoilageLosses: this.seasonLosses,
      netProfit,
      unitsCleared: this.stock.alexandriaClearedSeason,
      efficiencyScore: eff,
      grade,
      unlockedToolId,
    };

    this.seenConcepts.add('annual_ledger');
    this.emit('seasonConcluded', this.lastLedger);
    this.emit('stateChanged');
  }

  beginNextSeason(): void {
    this.season++;
    this.monthIndex = 0;
    this.monthElapsed = 0;
    this.stormsThisSeason = 0;
    this.vessels = [];
    this.activeStorm = null;
    this.screen = 'playing';
    this.resetSeasonCounters();

    // Ensure enough starting working capital for the new season
    if (this.treasury < 120) {
      this.treasury = 150;
    }

    this.emit('seasonStarted', this.season);
    this.emit('stateChanged');
  }
}

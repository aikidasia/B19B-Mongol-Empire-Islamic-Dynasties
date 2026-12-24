import EventEmitter from 'eventemitter3';
import { CONCEPT_MODALS, SCHOLARS } from '../data/education';
import { findSeaLane, PORT_MAP } from '../data/ports';
import {
  ActiveVoyage,
  ConceptId,
  FleetState,
  MonsoonType,
  PortData,
  ScholarId,
  TradeOffer,
  VoyageEvent,
  VoyagePlan,
  WindAlignment,
} from '../types';

export const MONTH_NAMES = [
  'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun',
  'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec',
];

export const VICTORY_SEALS_REQUIRED = 5;

export interface MonsoonInfo {
  type: MonsoonType;
  label: string;
  shortLabel: string;
  /** Normalized wind direction vector in world coords (East = +X, South = +Y) */
  vx: number;
  vy: number;
  arrowDeg: number;
  advice: string;
}

export function getMonsoonInfo(month: number): MonsoonInfo {
  // Nov (11), Dec (12), Jan (1), Feb (2), Mar (3): Northeast Monsoon -> blows Southwest (-X, +Y)
  if (month >= 11 || month <= 3) {
    return {
      type: 'NE_MONSOON',
      label: 'Northeast Monsoon',
      shortLabel: 'NE Monsoon (Blows SW)',
      vx: -0.82,
      vy: 0.57,
      arrowDeg: 145,
      advice: 'Ideal for sailing West & South from China toward India and East Africa.',
    };
  }
  // May (5), Jun (6), Jul (7), Aug (8), Sep (9): Southwest Monsoon -> blows Northeast (+X, -Y)
  if (month >= 5 && month <= 9) {
    return {
      type: 'SW_MONSOON',
      label: 'Southwest Monsoon',
      shortLabel: 'SW Monsoon (Blows NE)',
      vx: 0.82,
      vy: -0.57,
      arrowDeg: -35,
      advice: 'Ideal for sailing East & North from East Africa & India back to Nanjing!',
    };
  }
  // Apr (4) & Oct (10): Transition / Doldrums
  return {
    type: 'TRANSITION',
    label: 'Monsoon Shift (Calm)',
    shortLabel: 'Wind Shift (Variable)',
    vx: 0,
    vy: 0,
    arrowDeg: 0,
    advice: 'Winds are reversing. Watch out for calm doldrums and shifting squalls.',
  };
}

export class GameSimulation extends EventEmitter {
  public state: FleetState;
  private dayAccumulator = 0;
  private secondsPerVoyageDay = 0.22; // Crisp, lively sailing pace
  private paused = false;
  private rngSeed = 1405;

  constructor() {
    super();
    this.state = this.createInitialState('title');
  }

  private nextRand(): number {
    // Deterministic LCG so playtests & replays behave cleanly
    this.rngSeed = (this.rngSeed * 1664525 + 1013904223) >>> 0;
    return this.rngSeed / 4294967296;
  }

  public createInitialState(screen: FleetState['screen'] = 'playing'): FleetState {
    return {
      screen,
      year: 1,
      month: 11, // November: peak Northeast Monsoon!
      day: 1,
      totalDays: 0,
      currentPortId: 'nanjing',
      selectedPortId: 'fuzhou',
      water: 100,
      maxWater: 100,
      tankerLevel: 1,
      rations: 30,
      maxRations: 45,
      morale: 95,
      porcelain: 42,
      silk: 36,
      spices: 6,
      tributeSeals: [],
      visitedPorts: ['nanjing'],
      reachedEastAfrica: false,
      activeScholar: 'navigator',
      score: 0,
      tutorialStep: 0,
      seenConcepts: [],
      pendingConcept: null,
      activeVoyage: null,
      activeEvent: null,
      lastToast: '',
      gameOverReason: '',
      muted: false,
    };
  }

  public startNewExpedition(): void {
    const muted = this.state.muted;
    this.rngSeed = 1405;
    this.dayAccumulator = 0;
    this.paused = false;
    this.state = this.createInitialState('playing');
    this.state.muted = muted;
    this.emit('stateChanged', this.state);
    this.emit('sfx', 'scroll');
  }

  public pause(): void {
    this.paused = true;
  }

  public resume(): void {
    this.paused = false;
  }

  public setMuted(muted: boolean): void {
    this.state.muted = muted;
    this.emit('stateChanged', this.state);
  }

  public advanceTutorial(): void {
    if (this.state.tutorialStep < 4) {
      this.state.tutorialStep += 1;
      this.emit('sfx', 'scroll');
      this.emit('stateChanged', this.state);
    }
  }

  public skipTutorial(): void {
    this.state.tutorialStep = 4;
    this.emit('stateChanged', this.state);
  }

  public triggerConcept(id: ConceptId): void {
    if (this.state.seenConcepts.includes(id)) return;
    if (this.state.pendingConcept) return;
    this.state.seenConcepts.push(id);
    this.state.pendingConcept = CONCEPT_MODALS[id];
    this.emit('sfx', 'scroll');
    this.emit('stateChanged', this.state);
  }

  public dismissConcept(): void {
    if (!this.state.pendingConcept) return;
    this.state.pendingConcept = null;
    this.emit('stateChanged', this.state);
  }

  public selectPort(portId: string): void {
    if (!PORT_MAP[portId]) return;
    this.state.selectedPortId = portId;
    if (this.state.tutorialStep === 1 && portId !== this.state.currentPortId) {
      this.state.tutorialStep = 2;
    }
    this.emit('sfx', 'scroll');
    this.emit('stateChanged', this.state);
  }

  public setScholar(scholarId: ScholarId): void {
    if (this.state.activeScholar === scholarId) return;
    this.state.activeScholar = scholarId;
    const scholar = SCHOLARS.find((s) => s.id === scholarId);
    this.setToast(`Assigned ${scholar?.name ?? scholarId} as Lead Scholar.`);
    this.emit('sfx', 'seal');
    this.emit('stateChanged', this.state);
  }

  public computeVoyagePlan(toPortId: string): VoyagePlan | null {
    const fromPort = PORT_MAP[this.state.currentPortId];
    const toPort = PORT_MAP[toPortId];
    if (!fromPort || !toPort || fromPort.id === toPort.id) return null;
    const lane = findSeaLane(fromPort.id, toPort.id);
    if (!lane) return null;

    const dx = toPort.x - fromPort.x;
    const dy = toPort.y - fromPort.y;
    const distPx = Math.hypot(dx, dy);
    const distanceNm = Math.round(distPx * 3.1);

    const monsoon = getMonsoonInfo(this.state.month);
    let alignment: WindAlignment = 'calm';
    let speedMult = 1.0;
    let waterMult = 1.0;
    let stormBase = 0.14;

    if (monsoon.type === 'TRANSITION') {
      alignment = 'calm';
      speedMult = 0.92;
      waterMult = 1.1;
      stormBase = 0.22; // Doldrums or shifting squalls
    } else {
      const len = Math.max(1, distPx);
      const dot = (dx / len) * monsoon.vx + (dy / len) * monsoon.vy;
      if (dot > 0.3) {
        alignment = 'tailwind';
        speedMult = 1.35;
        waterMult = 0.82;
        stormBase = 0.09;
      } else if (dot < -0.3) {
        alignment = 'headwind';
        speedMult = 0.65;
        waterMult = 1.42;
        stormBase = 0.30;
      } else {
        alignment = 'crosswind';
        speedMult = 1.0;
        waterMult = 1.0;
        stormBase = 0.16;
      }
    }

    // Scholar perks
    if (this.state.activeScholar === 'navigator' && alignment === 'headwind') {
      speedMult = 0.82;
      waterMult *= 0.78;
      stormBase *= 0.72;
    }
    if (this.state.activeScholar === 'botanist') {
      waterMult *= 0.80;
    }

    const baseDays = Math.max(4, Math.round(distPx / 26));
    const estimatedDays = Math.max(3, Math.round(baseDays / speedMult));
    const waterPerDay = 2.0 * waterMult;
    const waterCost = Math.max(4, Math.round(estimatedDays * waterPerDay));
    const boarderChance = lane.piracyRisk ?? 0.08;

    return {
      fromId: fromPort.id,
      toId: toPort.id,
      distanceNm,
      estimatedDays,
      waterCost,
      alignment,
      stormChance: Math.min(0.45, stormBase),
      boarderChance,
      canAffordWater: this.state.water >= waterCost,
    };
  }

  public startVoyage(toPortId: string): boolean {
    if (this.state.screen !== 'playing' || this.state.activeVoyage || this.state.activeEvent) {
      return false;
    }
    const plan = this.computeVoyagePlan(toPortId);
    if (!plan) return false;

    const voyage: ActiveVoyage = {
      fromId: plan.fromId,
      toId: plan.toId,
      totalDays: plan.estimatedDays,
      elapsedDays: 0,
      progress: 0,
      waterPerDay: plan.waterCost / plan.estimatedDays,
      alignment: plan.alignment,
      stormChance: plan.stormChance,
      boarderChance: plan.boarderChance,
      eventTriggered: false,
      pausedForEvent: false,
      divertingBack: false,
    };

    this.state.activeVoyage = voyage;
    this.dayAccumulator = 0;
    if (this.state.tutorialStep === 2) {
      this.state.tutorialStep = 3;
    }
    this.emit('sfx', 'bell');
    this.emit('voyageStarted', voyage);
    this.emit('stateChanged', this.state);
    return true;
  }

  public update(dtSeconds: number): void {
    if (this.paused || this.state.screen !== 'playing') return;
    if (this.state.pendingConcept || this.state.activeEvent) return;
    const v = this.state.activeVoyage;
    if (!v || v.pausedForEvent) return;

    this.dayAccumulator += dtSeconds;
    while (this.dayAccumulator >= this.secondsPerVoyageDay) {
      this.dayAccumulator -= this.secondsPerVoyageDay;
      this.tickOneVoyageDay();
      if (!this.state.activeVoyage || this.state.activeEvent || this.state.screen !== 'playing') {
        break;
      }
    }

    // Smooth sub-day interpolation for visual ship motion
    if (this.state.activeVoyage) {
      const sub = Math.min(1, this.dayAccumulator / this.secondsPerVoyageDay);
      this.state.activeVoyage.progress = Math.min(
        1,
        (this.state.activeVoyage.elapsedDays + sub) / Math.max(1, this.state.activeVoyage.totalDays),
      );
      this.emit('voyageTick', this.state.activeVoyage);
    }
  }

  private tickOneVoyageDay(): void {
    const v = this.state.activeVoyage;
    if (!v) return;

    v.elapsedDays += 1;
    this.advanceCalendar(1);

    // Consume daily freshwater
    this.state.water = Math.max(0, Number((this.state.water - v.waterPerDay).toFixed(1)));
    if (this.state.water <= 0) {
      this.triggerGameOver('Your Freshwater Tankers ran completely dry at sea. Always sync water resupply stops and sail with the monsoon tailwind!');
      return;
    }

    // Mid-voyage event roll (skip on very first tutorial voyage from Nanjing to Fuzhou/Taicang)
    const isFirstHop = this.state.visitedPorts.length <= 1;
    if (!v.eventTriggered && !isFirstHop && v.elapsedDays >= Math.floor(v.totalDays * 0.45)) {
      const roll = this.nextRand();
      if (roll < v.stormChance) {
        v.eventTriggered = true;
        v.pausedForEvent = true;
        this.spawnWeatherEvent(v);
        return;
      } else if (roll < v.stormChance + v.boarderChance) {
        v.eventTriggered = true;
        v.pausedForEvent = true;
        this.spawnBoarderEvent();
        return;
      }
    }

    if (v.elapsedDays >= v.totalDays) {
      this.completeVoyage();
    } else {
      this.emit('stateChanged', this.state);
    }
  }

  private advanceCalendar(days: number): void {
    const prevMonsoon = getMonsoonInfo(this.state.month).type;
    this.state.totalDays += days;
    this.state.day += days;
    while (this.state.day > 30) {
      this.state.day -= 30;
      this.state.month += 1;
      if (this.state.month > 12) {
        this.state.month = 1;
        this.state.year += 1;
      }
    }
    const nextMonsoon = getMonsoonInfo(this.state.month).type;
    if (prevMonsoon !== nextMonsoon && this.state.totalDays > 25) {
      this.triggerConcept('monsoon_shift');
    }
  }

  private spawnWeatherEvent(v: ActiveVoyage): void {
    const monsoon = getMonsoonInfo(this.state.month);
    const isDoldrums = monsoon.type === 'TRANSITION';
    const rationsNeeded = this.state.activeScholar === 'navigator' ? 4 : 6;
    const canSpendRations = this.state.rations >= rationsNeeded;

    this.state.activeEvent = {
      type: 'weather',
      title: isDoldrums ? 'Doldrums Dead Calm!' : 'Monsoon Squall Ahead!',
      description: isDoldrums
        ? 'The ocean turns to glass as the shifting winds die out completely. Sails hang limp under the hot sun.'
        : 'Dark thunderheads race across the horizon with lashing rain and steep swells threatening the Treasure Ships.',
      scholarTip:
        this.state.activeScholar === 'navigator'
          ? 'Master Lin charts a safer wind edge, reducing Emergency Rations needed to 4!'
          : 'Tip: Assigning Master Lin (Navigator) lowers storm rations and speeds up headwind crossings.',
      choices: [
        {
          id: 'push_through',
          label: `Spend ${rationsNeeded} Emergency Rations & Push Through`,
          detail: canSpendRations
            ? `Keep your heading to ${PORT_MAP[v.toId].name} safely (+5 Morale).`
            : `Not enough rations! (Need ${rationsNeeded}, have ${this.state.rations})`,
          disabled: !canSpendRations,
        },
        {
          id: 'safe_harbor',
          label: `Alter Course to Safe Harbor (${PORT_MAP[v.fromId].name})`,
          detail: 'Return safely to your departure port (+4 days, -5 Morale, saves rations).',
        },
        {
          id: 'weather_it',
          label: 'Brace the Hull Without Rations',
          detail: 'Press on under reduced sails (-14 Morale, -8 extra Freshwater).',
        },
      ],
    };

    this.emit('sfx', 'weather');
    if (!this.state.seenConcepts.includes('weather_event')) {
      this.state.seenConcepts.push('weather_event');
      this.state.pendingConcept = CONCEPT_MODALS.weather_event;
    }
    this.emit('stateChanged', this.state);
  }

  private spawnBoarderEvent(): void {
    const diplomatActive = this.state.activeScholar === 'diplomat';
    const navActive = this.state.activeScholar === 'navigator';
    const giftCost = diplomatActive ? 2 : 4;
    const canGiftPorcelain = this.state.porcelain >= giftCost;
    const canGiftSilk = this.state.silk >= giftCost;

    this.state.activeEvent = {
      type: 'boarders',
      title: 'Hostile Raiders Sighted!',
      description:
        'Fast armed vessels emerge from a coastal cove, demanding passage fees along this narrow shipping lane.',
      scholarTip: diplomatActive
        ? 'Envoy Chen speaks their dialect—cutting Diplomatic Parley gift cost in half!'
        : navActive
          ? 'Master Lin spots a hidden wind channel for clean Tactical Evasion!'
          : 'Tip: Envoy Chen halves Parley costs; Master Lin enables clean Evasion.',
      choices: [
        {
          id: 'parley_porcelain',
          label: `Diplomatic Parley: Gift ${giftCost} Porcelain`,
          detail: canGiftPorcelain
            ? 'Secure peaceful passage and regional respect (+8 Morale, +35 Score).'
            : `Need ${giftCost} Porcelain (have ${this.state.porcelain}).`,
          disabled: !canGiftPorcelain,
        },
        {
          id: 'parley_silk',
          label: `Diplomatic Parley: Gift ${giftCost} Silk`,
          detail: canGiftSilk
            ? 'Present woven silk banners for safe escort (+8 Morale, +35 Score).'
            : `Need ${giftCost} Silk (have ${this.state.silk}).`,
          disabled: !canGiftSilk,
        },
        {
          id: 'evade',
          label: navActive ? 'Master Lin Tactical Evasion' : 'Outrun Through Open Swell',
          detail: navActive
            ? 'Slip past cleanly with zero damage (+2 days, +4 Morale)!'
            : 'Hard sail maneuver (-12 Morale, -4 Rations).',
        },
      ],
    };

    this.emit('sfx', 'parley');
    if (!this.state.seenConcepts.includes('diplomatic_parley')) {
      this.state.seenConcepts.push('diplomatic_parley');
      this.state.pendingConcept = CONCEPT_MODALS.diplomatic_parley;
    }
    this.emit('stateChanged', this.state);
  }

  public resolveEventChoice(choiceId: string): void {
    const ev = this.state.activeEvent;
    const v = this.state.activeVoyage;
    if (!ev || !v) return;

    if (ev.type === 'weather') {
      const rationsNeeded = this.state.activeScholar === 'navigator' ? 4 : 6;
      if (choiceId === 'push_through' && this.state.rations >= rationsNeeded) {
        this.state.rations -= rationsNeeded;
        this.state.morale = Math.min(100, this.state.morale + 5);
        this.state.score += 25;
        this.setToast('Crew rallied with Emergency Rations and sailed cleanly through!');
        this.emit('sfx', 'bell');
      } else if (choiceId === 'safe_harbor') {
        this.state.morale = Math.max(0, this.state.morale - 5);
        this.advanceCalendar(4);
        this.state.activeVoyage = null;
        this.state.activeEvent = null;
        this.setToast(`Diverted safely back to ${PORT_MAP[v.fromId].name}.`);
        this.emit('sfx', 'bell');
        this.emit('stateChanged', this.state);
        return;
      } else {
        this.state.morale = Math.max(0, this.state.morale - 14);
        this.state.water = Math.max(0, Number((this.state.water - 8).toFixed(1)));
        this.setToast('Weathered the storm with battered rigging (-14 Morale, -8 Water).');
      }
    } else if (ev.type === 'boarders') {
      const giftCost = this.state.activeScholar === 'diplomat' ? 2 : 4;
      if (choiceId === 'parley_porcelain' && this.state.porcelain >= giftCost) {
        this.state.porcelain -= giftCost;
        this.state.morale = Math.min(100, this.state.morale + 8);
        this.state.score += 35;
        this.setToast('Diplomatic Parley succeeded! Raiders saluted and cleared the lane.');
        this.emit('sfx', 'trade');
      } else if (choiceId === 'parley_silk' && this.state.silk >= giftCost) {
        this.state.silk -= giftCost;
        this.state.morale = Math.min(100, this.state.morale + 8);
        this.state.score += 35;
        this.setToast('Silk parley won safe passage across the strait!');
        this.emit('sfx', 'trade');
      } else {
        if (this.state.activeScholar === 'navigator') {
          this.advanceCalendar(2);
          this.state.morale = Math.min(100, this.state.morale + 4);
          this.state.score += 20;
          this.setToast('Master Lin outmaneuvered the raiders using a coastal current!');
          this.emit('sfx', 'bell');
        } else {
          this.state.morale = Math.max(0, this.state.morale - 12);
          this.state.rations = Math.max(0, this.state.rations - 4);
          this.setToast('Escaped the raiders after a tense chase (-12 Morale, -4 Rations).');
        }
      }
    }

    this.state.activeEvent = null;
    v.pausedForEvent = false;

    if (this.state.water <= 0) {
      this.triggerGameOver('Freshwater reserves depleted during the crisis at sea.');
      return;
    }
    if (this.state.morale <= 0) {
      this.triggerGameOver('Fleet Morale collapsed after repeated hardships without rations or safe harbor.');
      return;
    }
    this.emit('stateChanged', this.state);
  }

  private completeVoyage(): void {
    const v = this.state.activeVoyage;
    if (!v) return;
    const dest = PORT_MAP[v.toId];
    this.state.currentPortId = dest.id;
    this.state.selectedPortId = dest.id;
    this.state.activeVoyage = null;

    if (!this.state.visitedPorts.includes(dest.id)) {
      this.state.visitedPorts.push(dest.id);
      this.state.score += 30;
    }

    if (dest.isEastAfricaGoal && !this.state.reachedEastAfrica) {
      this.state.reachedEastAfrica = true;
      this.state.score += 250;
      this.setToast(`Milestone! Reached East Africa at ${dest.name}! Now sail home to Nanjing with the SW Monsoon.`);
      this.emit('sfx', 'victory');
    } else {
      this.setToast(`Arrived at ${dest.name} (${dest.regionLabel}).`);
      this.emit('sfx', 'bell');
    }

    // Gentle morale recovery on reaching port
    this.state.morale = Math.min(100, this.state.morale + 4);

    // Educational pop-up triggers at natural first moments
    if (dest.water === 'scarce' && !this.state.seenConcepts.includes('freshwater_tankers')) {
      this.triggerConcept('freshwater_tankers');
    } else if (this.state.visitedPorts.length === 3 && !this.state.seenConcepts.includes('scholar_assignment')) {
      this.triggerConcept('scholar_assignment');
    }

    // Check Victory Condition: returned to Nanjing after reaching East Africa & collecting 5+ seals
    if (
      dest.isHome &&
      this.state.reachedEastAfrica &&
      this.state.tributeSeals.length >= VICTORY_SEALS_REQUIRED
    ) {
      this.state.screen = 'victory';
      this.state.score += 500 + this.state.spices * 5 + Math.round(this.state.morale * 2);
      this.emit('sfx', 'victory');
    }

    this.emit('portArrived', dest);
    this.emit('stateChanged', this.state);
  }

  public refillFreshwater(): boolean {
    const port = PORT_MAP[this.state.currentPortId];
    if (!port || this.state.activeVoyage) return false;
    if (this.state.water >= this.state.maxWater) {
      this.setToast('Freshwater Tankers are already full!');
      return false;
    }

    if (port.water === 'scarce') {
      const cost = port.waterCostRations ?? 3;
      if (this.state.rations < cost) {
        this.setToast(`Water is scarce here! Need ${cost} Rations to barter for cistern water.`);
        return false;
      }
      this.state.rations -= cost;
      this.state.water = Math.min(this.state.maxWater, this.state.water + Math.round(this.state.maxWater * 0.65));
      this.setToast(`Bartered ${cost} Rations for desert cistern water at ${port.name}.`);
    } else if (port.water === 'moderate') {
      this.state.water = Math.min(this.state.maxWater, this.state.water + Math.round(this.state.maxWater * 0.75));
      this.advanceCalendar(1);
      this.setToast(`Refilled Freshwater Tankers from ${port.name} wells (+1 day).`);
    } else {
      this.state.water = this.state.maxWater;
      this.setToast(`Freshwater Tankers filled to ${this.state.maxWater} at ${port.name}!`);
    }

    this.emit('sfx', 'trade');
    this.emit('stateChanged', this.state);
    return true;
  }

  public upgradeTankers(): boolean {
    const port = PORT_MAP[this.state.currentPortId];
    if (!port || !port.isMajorHub || this.state.activeVoyage) return false;
    if (this.state.tankerLevel >= 3) return false;
    const spiceCost = this.state.tankerLevel === 1 ? 10 : 18;
    if (this.state.spices < spiceCost) {
      this.setToast(`Need ${spiceCost} Spices to outfit an extra Freshwater Tanker.`);
      return false;
    }
    this.state.spices -= spiceCost;
    this.state.tankerLevel += 1;
    this.state.maxWater += 35;
    this.state.water = this.state.maxWater;
    this.state.score += 120;
    this.setToast(`Tanker Fleet upgraded to Tier ${this.state.tankerLevel}! Max Freshwater is now ${this.state.maxWater}.`);
    this.emit('sfx', 'seal');
    this.emit('stateChanged', this.state);
    return true;
  }

  public executeTrade(offerId: string): boolean {
    const port = PORT_MAP[this.state.currentPortId];
    if (!port || this.state.activeVoyage) return false;
    const offer: TradeOffer | undefined = port.trades.find((t) => t.id === offerId);
    if (!offer) return false;

    if (this.state[offer.giveResource] < offer.giveAmount) {
      this.setToast(`Not enough ${offer.giveResource} for this exchange.`);
      return false;
    }

    this.state[offer.giveResource] -= offer.giveAmount;
    let gained = offer.receiveAmount;
    if (this.state.activeScholar === 'diplomat') {
      gained = Math.round(gained * 1.35);
    }
    if (this.state.activeScholar === 'botanist' && offer.receiveResource === 'spices') {
      gained += 2;
    }

    if (offer.receiveResource === 'rations') {
      this.state.rations = Math.min(this.state.maxRations, this.state.rations + gained);
    } else {
      this.state[offer.receiveResource] += gained;
    }

    this.state.score += offer.bonusGoldScore;
    if (this.state.tutorialStep === 3) {
      this.state.tutorialStep = 4;
    }
    this.setToast(`Traded ${offer.giveAmount} ${offer.giveResource} for +${gained} ${offer.receiveResource}!`);
    this.emit('sfx', 'trade');
    this.emit('stateChanged', this.state);
    return true;
  }

  public collectTributeSeal(): boolean {
    const port: PortData | undefined = PORT_MAP[this.state.currentPortId];
    if (!port || !port.hasTributeSeal || !port.tributeCost || this.state.activeVoyage) return false;
    if (this.state.tributeSeals.includes(port.id)) return false;

    const costAmt =
      this.state.activeScholar === 'diplomat'
        ? Math.max(3, port.tributeCost.amount - 2)
        : port.tributeCost.amount;

    if (this.state[port.tributeCost.resource] < costAmt) {
      this.setToast(`Need ${costAmt} ${port.tributeCost.resource} to exchange Imperial Tribute at ${port.name}.`);
      return false;
    }

    this.state[port.tributeCost.resource] -= costAmt;
    const bonusSpices = (port.tributeRewardSpices ?? 10) + (this.state.activeScholar === 'diplomat' ? 4 : 0);
    this.state.spices += bonusSpices;
    this.state.morale = Math.min(100, this.state.morale + 10);
    this.state.tributeSeals.push(port.id);
    this.state.score += 180;

    if (this.state.tutorialStep === 3) {
      this.state.tutorialStep = 4;
    }

    this.setToast(`Red Tribute Seal stamped at ${port.name}! (+${bonusSpices} Spices, +10 Morale)`);
    this.emit('sfx', 'seal');
    this.emit('sealStamped', port);
    this.emit('stateChanged', this.state);
    return true;
  }

  public waitForMonsoon(): void {
    if (this.state.activeVoyage || this.state.screen !== 'playing') return;
    this.advanceCalendar(30);
    this.state.morale = Math.min(100, this.state.morale + 2);
    const m = getMonsoonInfo(this.state.month);
    this.setToast(`Waited 1 month in harbor. Now ${MONTH_NAMES[this.state.month - 1]} Year ${this.state.year} — ${m.shortLabel}.`);
    this.emit('sfx', 'scroll');
    this.emit('stateChanged', this.state);
  }

  private triggerGameOver(reason: string): void {
    this.state.activeVoyage = null;
    this.state.activeEvent = null;
    this.state.screen = 'gameover';
    this.state.gameOverReason = reason;
    this.emit('sfx', 'weather');
    this.emit('stateChanged', this.state);
  }

  private setToast(msg: string): void {
    this.state.lastToast = msg;
    this.emit('toast', msg);
  }
}

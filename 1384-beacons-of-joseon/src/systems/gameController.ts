import EventEmitter from 'eventemitter3';
import {
  BEACON_LINE_MAP,
  EDU_POPUPS,
  GRANARIES,
  GRANARY_MAP,
  GRAPH_NODES,
  GRAPH_NODE_MAP,
  MONTHS,
} from '../data/mapData';
import {
  BeaconLineId,
  EduPopup,
  GameSnapshot,
  GranaryState,
  MonthConfig,
  RationPolicy,
  RelayState,
  ScreenState,
  SignalSolution,
  TradeOffer,
} from '../types';
import { AudioSystem } from './audioSystem';
import { solveSignalNetwork } from './networkSolver';

export class GameController extends EventEmitter {
  public screen: ScreenState = 'title';
  public won = false;
  public lossReason = '';
  public score = 0;
  public monthIndex = 0; // 0..5 -> Month 1..6
  public stability = 82;
  public rationPolicy: RationPolicy = 'balanced';
  public timeRemaining = 120;
  public nightDuration = 120;
  public paused = false;

  public relays: Record<string, RelayState> = {};
  public granaries: Record<string, GranaryState> = {};
  public solution: SignalSolution = { litLines: [], edgeLines: {}, nodeLines: {} };
  public activeTrade: TradeOffer | null = null;

  public tutorialStep = 0; // 0 = inactive/complete, 1..3 = active
  public activePopupId: string | null = null;
  public seenPopups = new Set<string>();
  public selectedGranaryId: string | null = null;
  public selectedRaidNodeId: string | null = null;

  private audio: AudioSystem;
  private prevLitLines = new Set<BeaconLineId>();

  constructor(audio: AudioSystem) {
    super();
    this.audio = audio;
    this.initFreshState(false);
  }

  public get currentMonthConfig(): MonthConfig {
    return MONTHS[Math.min(this.monthIndex, MONTHS.length - 1)];
  }

  public get totalGrain(): number {
    let sum = 0;
    for (const g of Object.values(this.granaries)) sum += Math.max(0, Math.round(g.grain));
    return sum;
  }

  public initFreshState(startPlaying: boolean): void {
    this.screen = startPlaying ? 'playing' : 'title';
    this.won = false;
    this.lossReason = '';
    this.score = 0;
    this.monthIndex = 0;
    this.stability = 82;
    this.rationPolicy = 'balanced';
    this.paused = false;
    this.selectedGranaryId = null;
    this.selectedRaidNodeId = null;
    this.seenPopups.clear();
    this.activePopupId = null;
    this.prevLitLines.clear();

    // Initialize granaries
    this.granaries = {};
    for (const def of GRANARIES) {
      this.granaries[def.id] = {
        id: def.id,
        grain: def.startGrain,
        starving: false,
        emergencyUsedThisMonth: false,
      };
    }

    // Initialize relays
    this.relays = {};
    for (const def of GRAPH_NODES) {
      if (def.kind === 'relay') {
        this.relays[def.id] = {
          nodeId: def.id,
          rotationIndex: def.defaultRotation ?? 0,
          fogged: false,
          raided: false,
        };
      }
    }

    this.applyMonthSetup(0, startPlaying);
    this.tutorialStep = startPlaying ? 1 : 0;
    this.emit('stateChanged', this.getSnapshot());
  }

  public startGame(): void {
    this.audio.unlockAndStartBgm();
    this.audio.playUi();
    this.initFreshState(true);
    this.emit('started');
  }

  private applyMonthSetup(idx: number, triggerPopup: boolean): void {
    const cfg = MONTHS[idx];
    this.monthIndex = idx;
    this.nightDuration = cfg.nightDurationSec;
    this.timeRemaining = cfg.nightDurationSec;
    this.selectedGranaryId = null;
    this.selectedRaidNodeId = null;

    // Reset granary per-month flags and apply harvest bonus if applicable
    for (const g of Object.values(this.granaries)) {
      g.emergencyUsedThisMonth = false;
      if (cfg.harvestBonusPerGranary) {
        const def = GRANARY_MAP[g.id];
        g.grain = Math.min(def.maxGrain, g.grain + cfg.harvestBonusPerGranary);
      }
      g.starving = g.grain <= 15;
    }

    // Reset relays to default, then apply month's fog, raids, and scrambles
    for (const def of GRAPH_NODES) {
      if (def.kind === 'relay') {
        const st = this.relays[def.id];
        st.rotationIndex = def.defaultRotation ?? 0;
        st.fogged = cfg.fogNodes.includes(def.id);
        st.raided = cfg.raidNodes.includes(def.id);
        if (cfg.scrambleRotations[def.id] !== undefined) {
          st.rotationIndex = cfg.scrambleRotations[def.id];
        }
      }
    }

    this.activeTrade = cfg.tradeOffer ? { ...cfg.tradeOffer, accepted: false } : null;

    this.solution = solveSignalNetwork(this.relays);
    this.prevLitLines = new Set(this.solution.litLines);

    if (triggerPopup && idx > 0 && cfg.introPopupId && !this.seenPopups.has(cfg.introPopupId)) {
      this.openPopup(cfg.introPopupId);
      if (cfg.fogNodes.length > 0) this.audio.playFog();
      if (cfg.raidNodes.length > 0) this.audio.playRaid();
    }
  }

  public openPopup(popupId: string): void {
    if (!EDU_POPUPS[popupId]) return;
    this.seenPopups.add(popupId);
    this.activePopupId = popupId;
    this.emit('popupChanged', EDU_POPUPS[popupId]);
    this.emit('stateChanged', this.getSnapshot());
  }

  public closePopup(): void {
    this.audio.playUi();
    this.activePopupId = null;
    this.emit('popupChanged', null);
    this.emit('stateChanged', this.getSnapshot());
  }

  public skipTutorial(): void {
    this.audio.playUi();
    this.tutorialStep = 0;
    this.emit('stateChanged', this.getSnapshot());
  }

  public rotateNode(nodeId: string): void {
    if (this.screen !== 'playing' || this.activePopupId) return;
    const def = GRAPH_NODE_MAP[nodeId];
    const st = this.relays[nodeId];
    if (!def || !st || def.kind !== 'relay') return;

    this.audio.unlockAndStartBgm();

    // If raided, open the raid station panel so player can dispatch guards!
    if (st.raided) {
      this.selectedGranaryId = null;
      this.selectedRaidNodeId = nodeId;
      this.audio.playRaid();
      this.emit('toast', `${def.name} is raided! Dispatch guards or reroute around it.`);
      this.emit('stateChanged', this.getSnapshot());
      return;
    }

    if (st.fogged) {
      this.audio.playFog();
      this.emit('toast', `${def.name} is blanketed in heavy fog! Route around it.`);
      return;
    }

    const rotCount = def.rotations?.length ?? 1;
    st.rotationIndex = (st.rotationIndex + 1) % rotCount;
    this.audio.playRotate();

    this.recomputeNetwork(nodeId);
  }

  private recomputeNetwork(rotatedNodeId?: string): void {
    const newSol = solveSignalNetwork(this.relays);
    const newlyLit: BeaconLineId[] = [];
    for (const lineId of newSol.litLines) {
      if (!this.prevLitLines.has(lineId)) {
        newlyLit.push(lineId);
      }
    }
    this.solution = newSol;
    this.prevLitLines = new Set(newSol.litLines);

    if (newlyLit.length > 0) {
      this.audio.playChime();
      this.score += newlyLit.length * 100;
      const names = newlyLit.map((id) => BEACON_LINE_MAP[id]?.name ?? id).join(', ');
      this.emit('chainLit', newlyLit);
      this.emit('toast', `Signal Verified! ${names} reached Namsan!`);
    } else if (rotatedNodeId) {
      this.audio.playIgnite();
    }

    // Advance tutorial step 1 -> step 2 once Crimson line is lit
    if (this.tutorialStep === 1 && newSol.litLines.includes('crimson')) {
      this.tutorialStep = 2;
      this.emit('toast', 'Great! Now click the glowing Hamgyeong Uichang granary to check its grain.');
    }

    this.emit('networkUpdated', { rotatedNodeId, newlyLit });
    this.emit('stateChanged', this.getSnapshot());
  }

  public selectGranary(granaryId: string | null): void {
    if (this.screen !== 'playing' || this.activePopupId) return;
    this.audio.unlockAndStartBgm();
    this.audio.playUi();
    this.selectedRaidNodeId = null;
    this.selectedGranaryId = granaryId;
    this.emit('stateChanged', this.getSnapshot());
  }

  public closeDrawer(): void {
    this.audio.playUi();
    this.selectedGranaryId = null;
    this.selectedRaidNodeId = null;
    this.emit('stateChanged', this.getSnapshot());
  }

  public transferGrain(fromId: string, toId: string, amount = 20): boolean {
    const fromG = this.granaries[fromId];
    const toG = this.granaries[toId];
    const toDef = GRANARY_MAP[toId];
    if (!fromG || !toG || !toDef) return false;

    const actual = Math.min(amount, Math.floor(fromG.grain), toDef.maxGrain - toG.grain);
    if (actual <= 0) {
      this.emit('toast', 'Cannot transfer grain (source empty or destination full).');
      return false;
    }

    fromG.grain -= actual;
    toG.grain += actual;
    fromG.starving = fromG.grain <= 15;
    toG.starving = toG.grain <= 15;
    this.audio.playGrain();
    this.score += 25;

    this.emit(
      'toast',
      `Moved ${actual} grain sacks from ${GRANARY_MAP[fromId].province} to ${toDef.province}.`
    );

    // Tutorial step 2 -> step 3 when player moves grain
    if (this.tutorialStep === 2) {
      this.tutorialStep = 3;
      this.selectedGranaryId = null;
      this.emit('toast', 'Well done! Light the remaining beacons and click Verify Night.');
    }

    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public releaseEmergencyRations(granaryId: string): boolean {
    const g = this.granaries[granaryId];
    if (!g || g.emergencyUsedThisMonth || g.grain < 15) return false;
    g.grain -= 15;
    g.emergencyUsedThisMonth = true;
    g.starving = g.grain <= 15;
    this.stability = Math.min(100, this.stability + 12);
    this.score += 50;
    this.audio.playGrain();
    this.emit('toast', `Emergency Rations released at ${GRANARY_MAP[granaryId].name}! Stability +12%.`);
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public setRationPolicy(policy: RationPolicy): void {
    if (this.screen !== 'playing') return;
    this.audio.unlockAndStartBgm();
    this.audio.playUi();
    this.rationPolicy = policy;
    const msg =
      policy === 'strict'
        ? 'Strict Ration Cap: -30% grain use, -5 Stability/month.'
        : policy === 'generous'
        ? 'Generous Rations: +30% grain use, +7 Stability/month.'
        : 'Balanced Rations: Normal grain use, +2 Stability/month.';
    this.emit('toast', msg);
    this.emit('stateChanged', this.getSnapshot());
  }

  public acceptTradeOffer(): boolean {
    const offer = this.activeTrade;
    if (!offer || offer.accepted) return false;

    if (offer.grainCostFromId && offer.grainCostAmount) {
      const src = this.granaries[offer.grainCostFromId];
      if (!src || src.grain < offer.grainCostAmount) {
        this.emit('toast', `Not enough grain in ${GRANARY_MAP[offer.grainCostFromId].province} for this trade.`);
        return false;
      }
      src.grain -= offer.grainCostAmount;
      src.starving = src.grain <= 15;
    }

    if (offer.stabilityCost) {
      if (this.stability <= offer.stabilityCost + 10) {
        this.emit('toast', 'Stability is too low to issue a Royal Trade Voucher.');
        return false;
      }
      this.stability -= offer.stabilityCost;
    }

    const dest = this.granaries[offer.toGranaryId];
    const destDef = GRANARY_MAP[offer.toGranaryId];
    dest.grain = Math.min(destDef.maxGrain, dest.grain + offer.grainGain);
    dest.starving = dest.grain <= 15;
    offer.accepted = true;
    this.score += 80;
    this.audio.playGrain();
    this.emit('toast', `Trade complete! +${offer.grainGain} grain delivered to ${destDef.name}.`);
    this.emit('stateChanged', this.getSnapshot());
    return true;
  }

  public dispatchGuardsToRaid(nodeId: string): boolean {
    const st = this.relays[nodeId];
    const def = GRAPH_NODE_MAP[nodeId];
    if (!st || !def || !st.raided) return false;

    const provId = def.provinceId ?? 'g_hanyang';
    const g = this.granaries[provId];
    const cost = 10;
    if (!g || g.grain < cost) {
      this.emit('toast', `Need ${cost} grain in ${GRANARY_MAP[provId].name} to provision guards!`);
      return false;
    }

    g.grain -= cost;
    g.starving = g.grain <= 15;
    st.raided = false;
    this.selectedRaidNodeId = null;
    this.score += 120;
    this.audio.playChime();
    this.emit('toast', `Guards secured ${def.name}! The relay tower is operational again.`);
    this.recomputeNetwork(nodeId);
    return true;
  }

  public advanceMonth(): void {
    if (this.screen !== 'playing' || this.activePopupId) return;
    this.audio.unlockAndStartBgm();

    const litCount = this.solution.litLines.length;
    const missingLines = 5 - litCount;

    // 1. Evaluate signal chain results
    if (missingLines === 0) {
      this.score += 250 + Math.round(this.timeRemaining * 2);
      this.stability = Math.min(100, this.stability + 4);
    } else {
      const penalty = missingLines * 11;
      this.stability = Math.max(0, this.stability - penalty);
      this.emit(
        'toast',
        `${missingLines} beacon line(s) missed nightfall! Stability -${penalty}%.`
      );
    }

    // 2. Apply monthly grain consumption based on Ration Policy
    const mult =
      this.rationPolicy === 'strict'
        ? 0.7
        : this.rationPolicy === 'generous'
        ? 1.3
        : 1.0;

    if (this.rationPolicy === 'strict') this.stability = Math.max(0, this.stability - 5);
    else if (this.rationPolicy === 'balanced') this.stability = Math.min(100, this.stability + 2);
    else this.stability = Math.min(100, this.stability + 7);

    let famineCount = 0;
    for (const def of GRANARIES) {
      const g = this.granaries[def.id];
      const demand = Math.round(def.baseDemand * mult);
      if (g.grain < demand) {
        g.grain = 0;
        g.starving = true;
        famineCount++;
      } else {
        g.grain -= demand;
        g.starving = g.grain <= 15;
      }
    }

    // Unresolved bandit raids steal grain from their province
    for (const st of Object.values(this.relays)) {
      if (st.raided) {
        const provId = GRAPH_NODE_MAP[st.nodeId]?.provinceId;
        if (provId && this.granaries[provId]) {
          this.granaries[provId].grain = Math.max(0, this.granaries[provId].grain - 12);
          this.stability = Math.max(0, this.stability - 6);
        }
      }
    }

    if (famineCount > 0) {
      const faminePenalty = famineCount * 14;
      this.stability = Math.max(0, this.stability - faminePenalty);
      this.emit('toast', `Famine in ${famineCount} province(s)! Stability -${faminePenalty}%.`);
    }

    // Tutorial ends after Month 1
    if (this.tutorialStep > 0) {
      this.tutorialStep = 0;
    }

    // 3. Check loss conditions
    if (this.stability <= 0 || this.totalGrain <= 0) {
      this.screen = 'gameover';
      this.won = false;
      this.lossReason =
        this.totalGrain <= 0
          ? 'The realm’s Uichang granaries ran completely dry during the lean spring.'
          : 'Public stability collapsed after missed signal watches and grain shortages.';
      this.audio.playRaid();
      this.emit('gameOver', this.getSnapshot());
      this.emit('stateChanged', this.getSnapshot());
      return;
    }

    // 4. Check victory (survived Month 6!)
    if (this.monthIndex >= MONTHS.length - 1) {
      this.screen = 'gameover';
      this.won = true;
      this.score += this.stability * 10 + this.totalGrain * 2;
      this.lossReason = '';
      this.audio.playVictory();
      this.emit('gameOver', this.getSnapshot());
      this.emit('stateChanged', this.getSnapshot());
      return;
    }

    // 5. Proceed to next month
    this.audio.playChime();
    this.applyMonthSetup(this.monthIndex + 1, true);
    this.emit('monthAdvanced', this.monthIndex + 1);
    this.emit('stateChanged', this.getSnapshot());
  }

  public sim(dtSeconds: number): void {
    if (
      this.screen !== 'playing' ||
      this.paused ||
      this.activePopupId !== null ||
      this.selectedGranaryId !== null ||
      this.selectedRaidNodeId !== null ||
      this.tutorialStep === 1 ||
      this.tutorialStep === 2
    ) {
      return;
    }

    this.timeRemaining = Math.max(0, this.timeRemaining - dtSeconds);
    if (this.timeRemaining <= 0) {
      this.advanceMonth();
      return;
    }
    this.emit('tick', this.timeRemaining);
  }

  public getSnapshot(): GameSnapshot {
    const cfg = this.currentMonthConfig;
    return {
      screen: this.screen,
      won: this.won,
      lossReason: this.lossReason,
      score: this.score,
      lives: Math.max(0, Math.ceil(this.stability / 20)),
      month: cfg.month,
      maxMonths: MONTHS.length,
      seasonName: cfg.seasonName,
      stability: Math.round(this.stability),
      totalGrain: this.totalGrain,
      litChainsCount: this.solution.litLines.length,
      litLines: [...this.solution.litLines],
      rationPolicy: this.rationPolicy,
      timeRemaining: Math.ceil(this.timeRemaining),
      nightDuration: this.nightDuration,
      tutorialStep: this.tutorialStep,
      activePopupId: this.activePopupId,
      selectedGranaryId: this.selectedGranaryId,
      selectedRaidNodeId: this.selectedRaidNodeId,
      paused: this.paused,
      player: {
        x: 0.475,
        y: 0.535,
        chainsLit: this.solution.litLines.length,
        month: cfg.month,
      },
    };
  }
}

import EventEmitter from 'eventemitter3';
import {
  CONTEXT_POPUPS,
  MAP_NODES,
  MAX_CAMPAIGN_DAYS,
  ONBOARDING_STEPS,
  RIVAL_WAYPOINTS,
  getNodeById,
  getOutgoingEdges,
} from '../data/campaignData';
import type {
  ActionType,
  AdvisorPopup,
  CampaignState,
  MapEdge,
  MoveProjection,
  TimelineEntry,
} from '../types';

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export class Simulation extends EventEmitter {
  public state: CampaignState;
  private stormPhases = new Set<number>([3, 6]);
  private paused = false;

  constructor() {
    super();
    this.state = this.createInitialState('title');
  }

  private createInitialState(screen: 'title' | 'playing'): CampaignState {
    const startNode = getNodeById('sivas')!;
    const initialHistory: TimelineEntry[] = [
      {
        phase: 1,
        day: 1,
        week: 1,
        nodeId: startNode.id,
        nodeName: startNode.name,
        actionLabel: 'Campaign Staging',
        summary: 'Expedition assembled at Sivas Staging Camp. 42 days to reach Ankara Citadel.',
        weather: 'clear',
        water: 85,
        endurance: 90,
        morale: 80,
      },
    ];

    return {
      screen,
      phase: 1,
      day: 1,
      maxDays: MAX_CAMPAIGN_DAYS,
      week: 1,
      currentNodeId: 'sivas',
      selectedNodeId: null,
      visitedNodeIds: ['sivas'],
      capturedSupplyIds: [],
      water: 85,
      endurance: 90,
      morale: 80,
      weather: 'clear',
      stormForecast: false,
      compareRoutes: false,
      rivalNodeIndex: 0,
      rivalEndurance: 95,
      rivalWaterDenied: 0,
      score: 0,
      outcome: 'none',
      grade: 'B',
      history: initialHistory,
      seenPopups: [],
      activePopup: screen === 'playing' ? ONBOARDING_STEPS[0] : null,
      onboardingStep: screen === 'playing' ? 0 : -1,
      inspectingPhase: null,
    };
  }

  public setPaused(val: boolean): void {
    this.paused = val;
  }

  public isPaused(): boolean {
    return this.paused;
  }

  public startCampaign(skipOnboarding = false): void {
    this.state = this.createInitialState('playing');
    if (skipOnboarding) {
      this.state.activePopup = null;
      this.state.onboardingStep = -1;
    } else {
      this.state.activePopup = ONBOARDING_STEPS[0];
      this.state.onboardingStep = 0;
    }
    this.emit('stateChanged', this.state);
    this.emit('campaignStarted', this.state);
    if (this.state.activePopup) {
      this.emit('sfx', 'advisor');
    }
  }

  public dismissPopup(skipAllOnboarding = false): void {
    if (!this.state.activePopup) return;
    if (this.state.activePopup.isOnboarding && !skipAllOnboarding) {
      const nextIdx = this.state.onboardingStep + 1;
      if (nextIdx < ONBOARDING_STEPS.length) {
        this.state.onboardingStep = nextIdx;
        this.state.activePopup = ONBOARDING_STEPS[nextIdx];
        this.emit('sfx', 'click');
        this.emit('stateChanged', this.state);
        return;
      }
    }
    this.state.activePopup = null;
    this.state.onboardingStep = -1;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public toggleCompareRoutes(): void {
    this.state.compareRoutes = !this.state.compareRoutes;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public inspectTimelinePhase(phase: number | null): void {
    this.state.inspectingPhase = phase;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public selectNode(nodeId: string | null): void {
    if (this.state.screen !== 'playing') return;
    if (nodeId === null || nodeId === this.state.currentNodeId) {
      this.state.selectedNodeId = null;
      this.emit('stateChanged', this.state);
      return;
    }
    const edges = getOutgoingEdges(this.state.currentNodeId);
    const reachable = edges.some((e) => e.to === nodeId);
    if (!reachable) return;
    this.state.selectedNodeId = nodeId;
    this.emit('sfx', 'click');
    this.emit('stateChanged', this.state);
  }

  public getReachableEdges(): MapEdge[] {
    return getOutgoingEdges(this.state.currentNodeId);
  }

  public isLowWater(): boolean {
    return this.state.water <= 30;
  }

  public getMoveProjections(targetNodeId: string): MoveProjection[] {
    const edge = getOutgoingEdges(this.state.currentNodeId).find((e) => e.to === targetNodeId);
    const targetNode = getNodeById(targetNodeId);
    if (!edge || !targetNode) return [];

    const lowWater = this.isLowWater();
    const extraDays = lowWater ? 2 : 0;
    const extraEndurance = lowWater ? 10 : 0;
    const extraMorale = lowWater ? -8 : 0;
    const isSupplyTarget = targetNode.kind === 'spring' || targetNode.kind === 'depot';
    const alreadyCaptured = this.state.capturedSupplyIds.includes(targetNode.id);

    const projections: MoveProjection[] = [];

    // 1. Direct Forced March (always available as the fast, high-attrition option)
    const forcedWaterCost = -(edge.waterCost + 8);
    const forcedEnduranceCost = -(edge.enduranceCost + 8 + extraEndurance);
    const captureWater = isSupplyTarget && !alreadyCaptured ? targetNode.waterBonus : 0;
    const captureEndurance = isSupplyTarget && !alreadyCaptured ? targetNode.enduranceBonus : 0;
    const captureMorale = isSupplyTarget && !alreadyCaptured ? targetNode.moraleBonus : 0;

    projections.push({
      targetNode,
      edge,
      actionType: 'forced_march',
      days: edge.forcedDays + extraDays,
      waterDelta: forcedWaterCost + captureWater,
      enduranceDelta: forcedEnduranceCost + captureEndurance,
      moraleDelta: -6 + extraMorale + captureMorale,
      slowdownApplied: lowWater,
      deniesRival: isSupplyTarget && !alreadyCaptured && targetNode.rivalDenial > 0,
    });

    // 2. Flanking Supply-Base Capture (for springs/depots) OR Standard Paced March (for arid/ford/ankara)
    if (isSupplyTarget) {
      projections.push({
        targetNode,
        edge,
        actionType: 'flank_capture',
        days: edge.days + extraDays,
        waterDelta: -Math.round(edge.waterCost * 0.72) + captureWater,
        enduranceDelta: -(Math.round(edge.enduranceCost * 0.72) + extraEndurance) + captureEndurance,
        moraleDelta: 4 + extraMorale + captureMorale,
        slowdownApplied: lowWater,
        deniesRival: !alreadyCaptured && targetNode.rivalDenial > 0,
      });
    } else {
      projections.push({
        targetNode,
        edge,
        actionType: 'standard_march',
        days: edge.days + extraDays,
        waterDelta: -edge.waterCost + (targetNode.kind === 'ford' ? targetNode.waterBonus : 0),
        enduranceDelta: -(edge.enduranceCost + extraEndurance) + (targetNode.kind === 'ford' ? targetNode.enduranceBonus : 0),
        moraleDelta: extraMorale + (targetNode.kind === 'objective' ? targetNode.moraleBonus : 0),
        slowdownApplied: lowWater,
        deniesRival: false,
      });
    }

    return projections;
  }

  public executeAction(actionType: ActionType, targetNodeId?: string): boolean {
    if (this.state.screen !== 'playing') return false;
    this.state.inspectingPhase = null;

    // During dust storm, only shelter_storm is permitted
    if (this.state.weather === 'dust_storm' && actionType !== 'shelter_storm') {
      return false;
    }

    const currentNode = getNodeById(this.state.currentNodeId)!;
    let actionLabel = '';
    let summary = '';
    let movedToNodeId = this.state.currentNodeId;
    let triggerPopupKey: string | null = null;
    let sfxToPlay: string = 'march';

    if (actionType === 'shelter_storm') {
      const shelteredAtSupply =
        currentNode.kind === 'spring' ||
        currentNode.kind === 'depot' ||
        this.state.capturedSupplyIds.includes(currentNode.id);
      const waterLoss = shelteredAtSupply ? -4 : -10;
      const endLoss = shelteredAtSupply ? -3 : -8;
      this.state.day += 2;
      this.state.water = clamp(this.state.water + waterLoss, 0, 100);
      this.state.endurance = clamp(this.state.endurance + endLoss, 0, 100);
      this.state.morale = clamp(this.state.morale + (shelteredAtSupply ? 2 : -4), 0, 100);
      this.state.weather = 'clear';
      this.state.stormForecast = false;
      actionLabel = 'Sheltered From Dust Storm';
      summary = shelteredAtSupply
        ? `Rode out the dust storm safely using supplies at ${currentNode.shortName}.`
        : `Hunkered down in exposed terrain at ${currentNode.shortName} until visibility cleared.`;
      sfxToPlay = 'click';
    } else if (actionType === 'rest_scout') {
      const atSupply = currentNode.kind === 'spring' || currentNode.kind === 'depot';
      this.state.day += 2;
      this.state.water = clamp(this.state.water + (atSupply ? 16 : -6), 0, 100);
      this.state.endurance = clamp(this.state.endurance + 18, 0, 100);
      this.state.morale = clamp(this.state.morale + 8, 0, 100);
      const nextPhase = this.state.phase + 1;
      this.state.stormForecast = this.stormPhases.has(nextPhase);
      actionLabel = 'Rest, Ration & Scout';
      summary = this.state.stormForecast
        ? `Restored endurance at ${currentNode.shortName}. Scouts warn a Dust Storm is brewing next phase!`
        : `Restored endurance and scouted ahead from ${currentNode.shortName}. Clear skies expected.`;
      sfxToPlay = 'advisor';
    } else {
      const destId = targetNodeId ?? this.state.selectedNodeId;
      if (!destId) return false;
      const proj = this.getMoveProjections(destId).find((p) => p.actionType === actionType);
      if (!proj) return false;

      const prevNodeId = this.state.currentNodeId;
      this.state.day += proj.days;
      this.state.water = clamp(this.state.water + proj.waterDelta, 0, 100);
      this.state.endurance = clamp(this.state.endurance + proj.enduranceDelta, 0, 100);
      this.state.morale = clamp(this.state.morale + proj.moraleDelta, 0, 100);
      this.state.currentNodeId = proj.targetNode.id;
      this.state.selectedNodeId = null;
      movedToNodeId = proj.targetNode.id;

      if (!this.state.visitedNodeIds.includes(movedToNodeId)) {
        this.state.visitedNodeIds.push(movedToNodeId);
      }

      if (proj.deniesRival) {
        this.state.capturedSupplyIds.push(movedToNodeId);
        this.state.rivalWaterDenied += proj.targetNode.rivalDenial;
        this.state.rivalEndurance = clamp(
          this.state.rivalEndurance - proj.targetNode.rivalDenial,
          20,
          100
        );
        sfxToPlay = 'capture';
      } else {
        sfxToPlay = 'march';
      }

      if (actionType === 'forced_march') {
        actionLabel = `Forced March → ${proj.targetNode.shortName}`;
        summary = proj.slowdownApplied
          ? `Exhaustion slowed the forced march to ${proj.targetNode.shortName} (+${proj.days}d).`
          : `Pushed hard on a direct forced march to ${proj.targetNode.shortName} (${proj.days}d).`;
        triggerPopupKey = 'first_forced_march';
      } else if (actionType === 'flank_capture') {
        actionLabel = `Flank Capture → ${proj.targetNode.shortName}`;
        summary = `Secured ${proj.targetNode.name}, refilling water and denying wells to Bayezid’s column.`;
        triggerPopupKey = 'first_flank_capture';
      } else {
        actionLabel = `Paced March → ${proj.targetNode.shortName}`;
        summary = `Marched steadily to ${proj.targetNode.name} over ${proj.days} days.`;
      }

      this.emit('armyMoved', { from: prevNodeId, to: movedToNodeId, actionType });
    }

    // Advance phase & week
    this.state.phase += 1;
    this.state.week = Math.min(6, Math.floor((this.state.day - 1) / 7) + 1);

    // Advance rival column toward Ankara
    const progressRatio = Math.min(1, this.state.day / this.state.maxDays);
    this.state.rivalNodeIndex = Math.min(
      RIVAL_WAYPOINTS.length - 1,
      Math.floor(progressRatio * RIVAL_WAYPOINTS.length)
    );
    if (actionType === 'forced_march' || actionType === 'standard_march') {
      this.state.rivalEndurance = clamp(this.state.rivalEndurance - 4, 20, 100);
    }

    // Evaluate Win / Loss first
    const ended = this.evaluateOutcome();

    // Check weather for next phase if still playing
    if (!ended && actionType !== 'shelter_storm') {
      if (this.stormPhases.has(this.state.phase)) {
        this.state.weather = 'dust_storm';
        this.state.stormForecast = false;
        sfxToPlay = 'dust_storm';
        if (!this.state.seenPopups.includes('first_dust_storm')) {
          triggerPopupKey = 'first_dust_storm';
        }
      } else {
        this.state.weather = 'clear';
      }
    }

    // Check Low Water warning pop-up
    if (!ended && this.state.water <= 30 && !this.state.seenPopups.includes('first_low_water')) {
      triggerPopupKey = 'first_low_water';
      if (sfxToPlay === 'march') sfxToPlay = 'warning';
    }

    // Record timeline entry
    const nowNode = getNodeById(this.state.currentNodeId)!;
    this.state.history.push({
      phase: this.state.phase,
      day: this.state.day,
      week: this.state.week,
      nodeId: nowNode.id,
      nodeName: nowNode.name,
      actionLabel,
      summary,
      weather: this.state.weather,
      water: this.state.water,
      endurance: this.state.endurance,
      morale: this.state.morale,
    });

    // Trigger contextual popup if unseen
    if (!ended && triggerPopupKey && !this.state.seenPopups.includes(triggerPopupKey)) {
      const popup = CONTEXT_POPUPS[triggerPopupKey];
      if (popup) {
        this.state.seenPopups.push(triggerPopupKey);
        this.state.activePopup = popup;
      }
    }

    // Update live score
    this.state.score = this.computeScore();

    if (ended) {
      this.emit('sfx', this.state.outcome === 'victory' ? 'victory' : 'defeat');
    } else {
      this.emit('sfx', sfxToPlay);
    }

    this.emit('stateChanged', this.state);
    return true;
  }

  private computeScore(): number {
    const base =
      this.state.water * 4 +
      this.state.endurance * 5 +
      this.state.morale * 3 +
      this.state.capturedSupplyIds.length * 250 +
      this.state.rivalWaterDenied * 12;
    const timeBonus = Math.max(0, this.state.maxDays - this.state.day) * 20;
    return this.state.outcome === 'victory' ? base + timeBonus + 500 : base;
  }

  private evaluateOutcome(): boolean {
    if (this.state.water <= 0) {
      this.state.outcome = 'defeat_water';
      this.state.screen = 'gameover';
      this.state.grade = 'D';
      return true;
    }
    if (this.state.endurance <= 0) {
      this.state.outcome = 'defeat_endurance';
      this.state.screen = 'gameover';
      this.state.grade = 'D';
      return true;
    }
    if (this.state.currentNodeId === 'ankara') {
      if (this.state.day <= this.state.maxDays) {
        this.state.outcome = 'victory';
        this.state.screen = 'gameover';
        const score = this.computeScore();
        if (this.state.capturedSupplyIds.length >= 2 && this.state.water >= 40 && this.state.endurance >= 40) {
          this.state.grade = 'S';
        } else if (score >= 1600) {
          this.state.grade = 'A';
        } else if (score >= 1200) {
          this.state.grade = 'B';
        } else {
          this.state.grade = 'C';
        }
        return true;
      } else {
        this.state.outcome = 'defeat_time';
        this.state.screen = 'gameover';
        this.state.grade = 'C';
        return true;
      }
    }
    if (this.state.day > this.state.maxDays) {
      this.state.outcome = 'defeat_time';
      this.state.screen = 'gameover';
      this.state.grade = 'D';
      return true;
    }
    return false;
  }

  public getActivePopup(): AdvisorPopup | null {
    return this.state.activePopup;
  }

  public getAllNodes() {
    return MAP_NODES;
  }
}

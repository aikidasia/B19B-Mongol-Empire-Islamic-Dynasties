import EventEmitter from 'eventemitter3';
import {
  ActionId,
  CampaignSnapshot,
  NodeId,
  PhaseLogEntry,
  ScreenState,
} from '../types';
import { ROUTE_NODES, TUTORIAL_STEPS } from '../data/campaignData';

export interface CampaignEvents {
  stateChanged: (snapshot: CampaignSnapshot) => void;
  armyMoved: (fromIndex: number, toIndex: number, rapid: boolean) => void;
  garrisonPlaced: (nodeId: NodeId) => void;
  feedback: (nodeId: NodeId, text: string, color: string) => void;
  sfx: (key: string) => void;
}

function clamp(v: number, min: number, max: number): number {
  return Math.max(min, Math.min(max, Math.round(v)));
}

export class CampaignEngine extends EventEmitter<CampaignEvents> {
  private screen: ScreenState = 'title';
  private phase = 1;
  private readonly maxPhases = 8;
  private currentNodeIndex = 0;
  private selectedNodeIndex = 0;
  private inspectedPhase = 1;

  private forage = 84;
  private readiness = 86;
  private neutrality = 48;
  private mongolPhasesAway = 7;
  private garrisonsRemaining = 2;
  private garrisonedNodes: NodeId[] = [];

  private actionsTakenThisPhase = 0;
  private readonly maxActionsPerPhase = 1;

  private score = 0;
  private outcome: 'none' | 'victory' | 'defeat' = 'none';
  private outcomeTitle = '';
  private outcomeReason = '';
  private outcomeGrade = '';
  private ambushBonus = 0;
  private lastEventBanner = '';
  private phaseLogs: PhaseLogEntry[] = [];

  private tutorialActive = false;
  private tutorialStep = 0;
  private activeWizardId: string | null = null;
  private seenWizards = new Set<string>();
  private ambushModalOpen = false;
  private hasCompletedTutorialOnce = false;

  public getSnapshot(): CampaignSnapshot {
    return {
      screen: this.screen,
      phase: this.phase,
      maxPhases: this.maxPhases,
      currentNodeIndex: this.currentNodeIndex,
      selectedNodeIndex: this.selectedNodeIndex,
      inspectedPhase: this.inspectedPhase,
      forage: this.forage,
      readiness: this.readiness,
      neutrality: this.neutrality,
      mongolPhasesAway: this.mongolPhasesAway,
      garrisonsRemaining: this.garrisonsRemaining,
      garrisonedNodes: [...this.garrisonedNodes],
      actionsTakenThisPhase: this.actionsTakenThisPhase,
      maxActionsPerPhase: this.maxActionsPerPhase,
      score: this.score,
      outcome: this.outcome,
      outcomeTitle: this.outcomeTitle,
      outcomeReason: this.outcomeReason,
      outcomeGrade: this.outcomeGrade,
      ambushBonus: this.ambushBonus,
      lastEventBanner: this.lastEventBanner,
      phaseLogs: [...this.phaseLogs],
      tutorialActive: this.tutorialActive,
      tutorialStep: this.tutorialStep,
      activeWizardId: this.activeWizardId,
      ambushModalOpen: this.ambushModalOpen,
    };
  }

  public startNewCampaign(showTutorial?: boolean): void {
    this.screen = 'playing';
    this.phase = 1;
    this.currentNodeIndex = 0;
    this.selectedNodeIndex = 0;
    this.inspectedPhase = 1;

    this.forage = 84;
    this.readiness = 86;
    this.neutrality = 48;
    this.mongolPhasesAway = 7;
    this.garrisonsRemaining = 2;
    this.garrisonedNodes = [];
    this.actionsTakenThisPhase = 0;

    this.score = 100;
    this.outcome = 'none';
    this.outcomeTitle = '';
    this.outcomeReason = '';
    this.outcomeGrade = '';
    this.ambushBonus = 0;
    this.lastEventBanner = 'Phase 1: Army mustered at Cairo. Plan your crossing across Sinai!';
    this.phaseLogs = [
      {
        phase: 1,
        nodeId: 'cairo',
        actionSummary: 'Qutuz & Baibars muster Mamluk cavalry at Cairo.',
      },
    ];

    this.seenWizards.clear();
    this.activeWizardId = null;
    this.ambushModalOpen = false;

    const shouldShowTutorial =
      showTutorial !== undefined ? showTutorial : !this.hasCompletedTutorialOnce;
    this.tutorialActive = shouldShowTutorial;
    this.tutorialStep = 0;

    this.emit('sfx', 'click');
    this.emitState();
  }

  public advanceTutorial(): void {
    if (!this.tutorialActive) return;
    this.emit('sfx', 'click');
    if (this.tutorialStep < TUTORIAL_STEPS.length - 1) {
      this.tutorialStep += 1;
    } else {
      this.tutorialActive = false;
      this.hasCompletedTutorialOnce = true;
    }
    this.emitState();
  }

  public skipTutorial(): void {
    if (!this.tutorialActive) return;
    this.emit('sfx', 'click');
    this.tutorialActive = false;
    this.hasCompletedTutorialOnce = true;
    this.emitState();
  }

  public dismissWizard(): void {
    if (!this.activeWizardId) return;
    this.emit('sfx', 'click');
    this.activeWizardId = null;
    this.emitState();
  }

  public selectNode(index: number): void {
    if (index < 0 || index >= ROUTE_NODES.length) return;
    this.selectedNodeIndex = index;
    this.emit('sfx', 'click');
    this.emitState();
  }

  public inspectPhase(phaseNum: number): void {
    if (phaseNum < 1 || phaseNum > this.maxPhases) return;
    this.inspectedPhase = phaseNum;
    this.emit('sfx', 'click');
    this.emitState();
  }

  public canPerformAction(action: ActionId): { allowed: boolean; reason?: string } {
    if (this.screen !== 'playing' || this.outcome !== 'none') {
      return { allowed: false, reason: 'Campaign ended' };
    }
    const node = ROUTE_NODES[this.currentNodeIndex];
    const atFinalNode = this.currentNodeIndex === ROUTE_NODES.length - 1;

    switch (action) {
      case 'march':
        if (atFinalNode) return { allowed: false, reason: 'Already at Ain Jalut' };
        return { allowed: true };
      case 'rapid_march':
        if (atFinalNode) return { allowed: false, reason: 'Already at Ain Jalut' };
        if (this.forage < 15) return { allowed: false, reason: 'Not enough Forage' };
        if (this.readiness < 18) return { allowed: false, reason: 'Horses too tired' };
        return { allowed: true };
      case 'negotiate':
        if (this.currentNodeIndex < 2) {
          return { allowed: false, reason: 'Reach Gaza or Coast first' };
        }
        return { allowed: true };
      case 'trade':
        if (this.currentNodeIndex < 2) {
          return { allowed: false, reason: 'Reach Gaza or Coast first' };
        }
        if (this.neutrality < 30) {
          return { allowed: false, reason: 'Neutrality too low (need 30+)' };
        }
        return { allowed: true };
      case 'garrison':
        if (!node.hasTreatyCheckpoint) {
          return { allowed: false, reason: 'Only at Gaza or Coast' };
        }
        if (this.garrisonsRemaining <= 0) {
          return { allowed: false, reason: 'No Reserve Garrisons left' };
        }
        if (this.garrisonedNodes.includes(node.id)) {
          return { allowed: false, reason: 'Checkpoint already guarded' };
        }
        return { allowed: true };
      case 'rest':
        return { allowed: true };
      case 'ambush':
        if (!atFinalNode) return { allowed: false, reason: 'Reach Ain Jalut first' };
        return { allowed: true };
    }
  }

  public performAction(action: ActionId): boolean {
    const check = this.canPerformAction(action);
    if (!check.allowed) return false;

    // Close tutorial/wizard if player directly acts via API
    this.tutorialActive = false;
    this.activeWizardId = null;

    const prevNodeIndex = this.currentNodeIndex;
    const node = ROUTE_NODES[this.currentNodeIndex];

    if (action === 'ambush') {
      this.ambushModalOpen = true;
      this.emit('sfx', 'alert');
      this.emitState();
      return true;
    }

    let actionSummary = '';
    let advanceTimeline = true;

    switch (action) {
      case 'march': {
        const nextIndex = Math.min(ROUTE_NODES.length - 1, this.currentNodeIndex + 1);
        const nextNode = ROUTE_NODES[nextIndex];
        this.currentNodeIndex = nextIndex;
        this.selectedNodeIndex = nextIndex;

        const forageCost = nextNode.pastureCapacity < 50 ? 18 : 11;
        this.forage = clamp(this.forage - forageCost, 0, 100);
        this.readiness = clamp(this.readiness - 6, 0, 100);
        this.score += 65;

        actionSummary = `Marched to ${nextNode.shortName} (-${forageCost} Forage, -6 Readiness).`;
        this.emit('sfx', 'march');
        this.emit('armyMoved', prevNodeIndex, nextIndex, false);
        this.emit('feedback', nextNode.id, `-${forageCost} Forage`, '#b46918');
        break;
      }

      case 'rapid_march': {
        const nextIndex = Math.min(ROUTE_NODES.length - 1, this.currentNodeIndex + 1);
        const nextNode = ROUTE_NODES[nextIndex];
        this.currentNodeIndex = nextIndex;
        this.selectedNodeIndex = nextIndex;

        // Rapid march costs extra forage & readiness, but gains 1 extra phase of Mongol lead!
        this.forage = clamp(this.forage - 22, 0, 100);
        this.readiness = clamp(this.readiness - 15, 0, 100);
        this.mongolPhasesAway = clamp(this.mongolPhasesAway + 1, 0, 8);
        this.score += 80;

        actionSummary = `Forced Rapid March to ${nextNode.shortName}! Gained +1 phase lead (-22 Forage, -15 Readiness).`;
        this.emit('sfx', 'rapid');
        this.emit('armyMoved', prevNodeIndex, nextIndex, true);
        this.emit('feedback', nextNode.id, '+1 Tempo! -22 Forage', '#c6922c');
        break;
      }

      case 'negotiate': {
        this.neutrality = clamp(this.neutrality + 24, 0, 100);
        this.forage = clamp(this.forage - 6, 0, 100);
        this.score += 75;
        actionSummary = `Negotiated Safe Passage with ${node.crusaderEnclaveName ?? 'Crusader envoys'} (+24 Neutrality).`;
        this.emit('sfx', 'treaty');
        this.emit('feedback', node.id, '+24 Neutrality', '#146348');
        break;
      }

      case 'trade': {
        this.forage = clamp(this.forage + 24, 0, 100);
        this.readiness = clamp(this.readiness + 10, 0, 100);
        this.neutrality = clamp(this.neutrality + 8, 0, 100);
        this.score += 85;
        actionSummary = `Secured Trade Concessions at ${node.shortName} (+24 Forage, +10 Readiness, +8 Neutrality).`;
        this.emit('sfx', 'treaty');
        this.emit('feedback', node.id, '+24 Forage +10 Ready', '#146348');
        break;
      }

      case 'garrison': {
        this.garrisonsRemaining -= 1;
        this.garrisonedNodes.push(node.id);
        this.neutrality = clamp(this.neutrality + 16, 0, 100);
        this.readiness = clamp(this.readiness - 4, 0, 100);
        this.score += 95;
        // Stationing a reserve garrison is a fast staging action that does NOT consume a full campaign phase!
        advanceTimeline = false;
        actionSummary = `Stationed Reserve Garrison at ${node.shortName} (Flank secured, +16 Neutrality).`;
        this.emit('sfx', 'garrison');
        this.emit('garrisonPlaced', node.id);
        this.emit('feedback', node.id, 'Flank Secured!', '#146348');
        break;
      }

      case 'rest': {
        if (node.pastureCapacity >= 65) {
          const forageGain = node.pastureCapacity >= 85 ? 18 : 10;
          const readyGain = 18;
          this.forage = clamp(this.forage + forageGain, 0, 100);
          this.readiness = clamp(this.readiness + readyGain, 0, 100);
          this.score += 50;
          actionSummary = `Grazed cavalry at ${node.shortName} (+${forageGain} Forage, +${readyGain} Readiness).`;
          this.emit('sfx', 'click');
          this.emit('feedback', node.id, `+${forageGain} Forage +${readyGain} Ready`, '#146348');
        } else {
          // Resting in low-pasture Sinai drains forage!
          this.forage = clamp(this.forage - 20, 0, 100);
          this.readiness = clamp(this.readiness + 6, 0, 100);
          actionSummary = `Over-staged in arid ${node.shortName}! Scarce pasture drained -20 Forage.`;
          this.emit('sfx', 'alert');
          this.emit('feedback', node.id, 'Pasture Depleted! -20 Forage', '#9e2a2b');
        }
        break;
      }
    }

    this.lastEventBanner = actionSummary;

    if (advanceTimeline) {
      this.advancePhaseTick(actionSummary);
    } else {
      this.phaseLogs.push({
        phase: this.phase,
        nodeId: ROUTE_NODES[this.currentNodeIndex].id,
        actionSummary,
      });
    }

    this.checkFirstEncounterWizards();
    this.checkEndConditions();
    this.emitState();
    return true;
  }

  private advancePhaseTick(actionSummary: string): void {
    this.phase += 1;
    this.inspectedPhase = Math.min(this.phase, this.maxPhases);
    this.mongolPhasesAway = Math.max(0, this.mongolPhasesAway - 1);

    const currentNode = ROUTE_NODES[this.currentNodeIndex];

    // Passive pasture drain if lingering in Sinai
    if (currentNode.id === 'sinai' && this.forage > 0) {
      this.forage = clamp(this.forage - 5, 0, 100);
    }

    // Crusader coastal neutrality drift & flank-raid check when in Gaza or Coast
    if (currentNode.hasTreatyCheckpoint) {
      const guarded = this.garrisonedNodes.includes(currentNode.id);
      if (!guarded) {
        this.neutrality = clamp(this.neutrality - 9, 0, 100);
      }

      if (this.neutrality < 35 && !guarded) {
        // Sudden coastal flank raid!
        this.forage = clamp(this.forage - 16, 0, 100);
        this.readiness = clamp(this.readiness - 20, 0, 100);
        const raidMsg = `Coastal flank raid near ${currentNode.shortName}! Unsecured treaty checkpoint cost -16 Forage & -20 Readiness.`;
        this.lastEventBanner = raidMsg;
        actionSummary += ' ' + raidMsg;
        this.emit('sfx', 'alert');
        this.emit('feedback', currentNode.id, 'Flank Raid! -20 Ready', '#9e2a2b');
      }
    }

    this.phaseLogs.push({
      phase: Math.min(this.phase, this.maxPhases),
      nodeId: currentNode.id,
      actionSummary,
    });
  }

  private checkFirstEncounterWizards(): void {
    if (this.outcome !== 'none') return;
    const node = ROUTE_NODES[this.currentNodeIndex];
    if (node.id === 'sinai' && !this.seenWizards.has('sinai_pasture')) {
      this.seenWizards.add('sinai_pasture');
      this.activeWizardId = 'sinai_pasture';
    } else if (
      (node.id === 'gaza' || node.id === 'coast') &&
      !this.seenWizards.has('coastal_treaty')
    ) {
      this.seenWizards.add('coastal_treaty');
      this.activeWizardId = 'coastal_treaty';
    } else if (node.id === 'ain_jalut' && !this.seenWizards.has('ain_jalut_ambush')) {
      this.seenWizards.add('ain_jalut_ambush');
      this.activeWizardId = 'ain_jalut_ambush';
    }
  }

  private checkEndConditions(): void {
    if (this.outcome !== 'none') return;

    if (this.forage <= 0) {
      this.finishCampaign(
        'defeat',
        'Forage Reserves Exhausted',
        'Your warhorses ran out of pasture and water before reaching Ain Jalut. Cross arid Sinai quickly and use Trade Concessions along the coast to keep Forage full!'
      );
      return;
    }

    if (this.readiness <= 0) {
      this.finishCampaign(
        'defeat',
        'Cavalry Cohesion Collapsed',
        'Exhaustion and coastal flank raids broke your cavalry readiness. Balance Rapid Marches with grazing stops and station Reserve Garrisons at treaty checkpoints.'
      );
      return;
    }

    if (this.neutrality <= 10 && this.currentNodeIndex >= 2) {
      this.finishCampaign(
        'defeat',
        'Coastal Treaty Collapsed',
        'Crusader coastal enclaves closed the corridor and struck your unprotected flank. Negotiate Safe Passage early and post a Reserve Garrison near Acre.'
      );
      return;
    }

    // If Mongol vanguard arrives while we haven't reached Ain Jalut
    if (
      (this.mongolPhasesAway <= 0 || this.phase > this.maxPhases) &&
      this.currentNodeIndex < ROUTE_NODES.length - 1
    ) {
      this.finishCampaign(
        'defeat',
        'Arrived Too Late for the Valley',
        'Kitbuqa’s Mongol vanguard claimed the Ain Jalut hills before Qutuz and Baibars arrived. Use a Force Rapid March across Sinai to win the race to Galilee!'
      );
      return;
    }

    // If at Ain Jalut and time runs out, auto-open the final ambush!
    if (
      this.currentNodeIndex === ROUTE_NODES.length - 1 &&
      (this.mongolPhasesAway <= 0 || this.phase >= this.maxPhases)
    ) {
      this.ambushModalOpen = true;
      this.activeWizardId = null;
      this.lastEventBanner = 'The Mongol vanguard enters Ain Jalut Valley! Time the ambush now!';
      this.emit('sfx', 'alert');
    }
  }

  /**
   * Resolves the Ain Jalut Ambush Timing Challenge.
   * accuracy: 0.0 (miss) to 1.0 (perfect center of Qutuz's counter-charge window).
   */
  public resolveAmbush(accuracy: number): void {
    if (this.screen !== 'playing') return;
    this.ambushModalOpen = false;

    const clampedAcc = Math.max(0, Math.min(1, accuracy));
    const flankSecure =
      this.neutrality >= 45 || this.garrisonedNodes.length >= 1;

    // Combined battle readiness score
    const logisticsPower =
      this.readiness * 0.45 +
      this.forage * 0.2 +
      this.neutrality * 0.2 +
      (flankSecure ? 15 : 0);

    const timingPower = clampedAcc * 50;
    const totalBattlePower = logisticsPower + timingPower;
    this.ambushBonus = Math.round(timingPower * 4);

    if (totalBattlePower >= 68 && clampedAcc >= 0.35) {
      this.score +=
        250 +
        this.ambushBonus +
        this.forage * 2 +
        this.readiness * 2 +
        this.garrisonedNodes.length * 60;

      const grade =
        this.score >= 900 ? 'S' : this.score >= 760 ? 'A' : this.score >= 620 ? 'B' : 'C';

      const timingText =
        clampedAcc >= 0.8
          ? 'Textbook Feigned Retreat! Baibars lured Kitbuqa deep into the valley, and Qutuz sealed the trap.'
          : 'Solid Valley Ambush! Well-rested horses and steady coastal diplomacy carried the day at Ain Jalut.';

      this.finishCampaign('victory', 'Victory at Ain Jalut!', timingText, grade);
    } else {
      this.finishCampaign(
        'defeat',
        'Ambush Sprung Too Early or Weak',
        this.readiness < 40
          ? 'Your cavalry arrived too exhausted to hold the valley trap. Rest at high-pasture nodes or trade at Acre before launching the ambush.'
          : 'The ambush timing missed the narrow valley window, letting the Mongol vanguard regroup on open ground. Aim inside the emerald-gold zone!'
      );
    }

    this.emitState();
  }

  private finishCampaign(
    outcome: 'victory' | 'defeat',
    title: string,
    reason: string,
    grade = 'D'
  ): void {
    this.outcome = outcome;
    this.outcomeTitle = title;
    this.outcomeReason = reason;
    this.outcomeGrade = grade;
    this.screen = 'gameover';
    this.activeWizardId = null;
    this.ambushModalOpen = false;
    this.lastEventBanner = title;
    this.emit('sfx', outcome === 'victory' ? 'victory' : 'defeat');
  }

  private emitState(): void {
    this.emit('stateChanged', this.getSnapshot());
  }
}

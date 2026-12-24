import EventEmitter from 'eventemitter3';
import {
  CONCEPTS,
  MAP_NODES,
  ROAD_EDGES,
  getSeasonForDay,
} from '../data/campaignData';
import type {
  CampaignStats,
  ColumnState,
  ConceptId,
  GameScreen,
  MapNode,
  PatrolAlert,
  RoadEdge,
  RoutePreview,
  SeasonInfo,
} from '../types';

export interface SimEvents {
  stateChanged: () => void;
  conceptUnlocked: (id: ConceptId) => void;
  statusMessage: (msg: string, tone?: 'normal' | 'beacon' | 'sprint' | 'dusk') => void;
  sfx: (key: 'click' | 'march' | 'forage' | 'beacon' | 'campfire' | 'dusk' | 'alert' | 'victory' | 'defeat') => void;
  campaignEnded: (stats: CampaignStats) => void;
  floatText: (x: number, y: number, text: string, color: string) => void;
}

const SECONDS_PER_TRAVEL_DAY = 1.65;

export class CampaignSimulation extends EventEmitter<SimEvents> {
  public screen: GameScreen = 'title';
  public paused = false;
  public modalPaused = false;
  public day = 1;
  public dayFraction = 0;

  public column: ColumnState;
  public patrol: PatrolAlert;
  public selectedNodeId: string | null = null;
  public harvestedNodes = new Set<string>();
  public visitedNodes = new Set<string>();
  public unlockedConcepts = new Set<ConceptId>();
  public pendingConceptQueue: ConceptId[] = [];
  public activeConcept: ConceptId | null = null;

  public stats: CampaignStats;
  private starvDays = 0;
  private lastSeasonName = '';
  private patrolCooldown = 0;
  private activeEdge: RoadEdge | null = null;

  private readonly nodeMap = new Map<string, MapNode>();

  constructor() {
    super();
    for (const node of MAP_NODES) {
      this.nodeMap.set(node.id, node);
    }
    this.column = this.createInitialColumn();
    this.patrol = this.createEmptyPatrol();
    this.stats = this.createInitialStats();
  }

  private createInitialColumn(): ColumnState {
    const start = this.getNode('bourg_ouest');
    return {
      currentNodeId: start.id,
      targetNodeId: null,
      progress: 0,
      x: start.x,
      y: start.y,
      facingRight: true,
      mode: 'idle',
      fodder: 86,
      provisions: 86,
      firewood: 68,
      cohesion: 92,
      foragingRadiusPx: 168,
      inDenialZone: false,
      forageSprintLegs: 0,
      haltTimer: 0,
      duskActive: false,
    };
  }

  private createEmptyPatrol(): PatrolAlert {
    return {
      active: false,
      beaconNodeId: 'tour_guet',
      sourceFortId: 'fort_gris',
      etaSeconds: 0,
      maxEtaSeconds: 6.5,
      resolved: false,
    };
  }

  private createInitialStats(): CampaignStats {
    return {
      daysElapsed: 1,
      nodesVisited: 1,
      valleysHarvested: 0,
      forageSprintsTriggered: 0,
      defensiveHaltsUsed: 0,
      duskMarchesUsed: 0,
      patrolsEvaded: 0,
      ambushesSuffered: 0,
      score: 0,
      grade: 'B',
      victory: false,
      endReason: '',
    };
  }

  public getNode(id: string): MapNode {
    const n = this.nodeMap.get(id);
    if (!n) throw new Error(`Unknown node ${id}`);
    return n;
  }

  public getSeason(): SeasonInfo {
    return getSeasonForDay(this.day);
  }

  public getNeighbors(nodeId: string): { node: MapNode; edge: RoadEdge }[] {
    const results: { node: MapNode; edge: RoadEdge }[] = [];
    for (const edge of ROAD_EDGES) {
      if (edge.from === nodeId) {
        results.push({ node: this.getNode(edge.to), edge });
      } else if (edge.to === nodeId) {
        results.push({ node: this.getNode(edge.from), edge });
      }
    }
    return results;
  }

  public findEdge(a: string, b: string): RoadEdge | null {
    for (const edge of ROAD_EDGES) {
      if ((edge.from === a && edge.to === b) || (edge.from === b && edge.to === a)) {
        return edge;
      }
    }
    return null;
  }

  public startNewCampaign(): void {
    this.screen = 'playing';
    this.paused = false;
    this.modalPaused = false;
    this.day = 1;
    this.dayFraction = 0;
    this.starvDays = 0;
    this.patrolCooldown = 1.5;
    this.activeEdge = null;
    this.selectedNodeId = null;
    this.harvestedNodes.clear();
    this.visitedNodes.clear();
    this.visitedNodes.add('bourg_ouest');
    this.pendingConceptQueue = [];
    this.activeConcept = null;
    this.column = this.createInitialColumn();
    this.patrol = this.createEmptyPatrol();
    this.stats = this.createInitialStats();
    this.lastSeasonName = this.getSeason().name;
    this.updateForagingRadiusAndDenial();

    // Unlock initial core concepts in glossary without flooding popups during tutorial
    this.unlockedConcepts.add('chevauchee');
    this.unlockedConcepts.add('foraging_radius');

    this.emit('stateChanged');
  }

  public setPaused(p: boolean): void {
    this.paused = p;
    this.emit('stateChanged');
  }

  public setModalPaused(p: boolean): void {
    this.modalPaused = p;
    this.emit('stateChanged');
  }

  public triggerConcept(id: ConceptId): void {
    if (this.unlockedConcepts.has(id)) return;
    this.unlockedConcepts.add(id);
    if (this.activeConcept === null) {
      this.activeConcept = id;
      this.modalPaused = true;
      this.emit('conceptUnlocked', id);
    } else {
      this.pendingConceptQueue.push(id);
    }
  }

  public dismissConcept(): void {
    this.activeConcept = null;
    if (this.pendingConceptQueue.length > 0) {
      const next = this.pendingConceptQueue.shift()!;
      this.activeConcept = next;
      this.modalPaused = true;
      this.emit('conceptUnlocked', next);
    } else {
      this.modalPaused = false;
    }
    this.emit('stateChanged');
  }

  public isPointInDenialZone(x: number, y: number): MapNode | null {
    for (const node of MAP_NODES) {
      if (node.type === 'fortress' && node.denialRadius) {
        const dx = x - node.x;
        const dy = y - node.y;
        if (dx * dx + dy * dy <= node.denialRadius * node.denialRadius) {
          return node;
        }
      }
    }
    return null;
  }

  public edgeCrossesDenialZone(fromNode: MapNode, toNode: MapNode): boolean {
    for (let i = 1; i <= 4; i++) {
      const t = i / 4;
      const sx = fromNode.x + (toNode.x - fromNode.x) * t;
      const sy = fromNode.y + (toNode.y - fromNode.y) * t;
      if (this.isPointInDenialZone(sx, sy)) return true;
    }
    return false;
  }

  public previewRoute(destId: string): RoutePreview | null {
    if (this.column.mode !== 'idle') return null;
    const edge = this.findEdge(this.column.currentNodeId, destId);
    if (!edge) return null;

    const fromNode = this.getNode(this.column.currentNodeId);
    const destNode = this.getNode(destId);
    const season = this.getSeason();
    const crossesDenialZone = this.edgeCrossesDenialZone(fromNode, destNode);
    const isForageSprint = this.column.forageSprintLegs > 0;

    const sprintDiscount = isForageSprint ? 0.78 : 1.0;
    const denialPenalty = crossesDenialZone ? 1.45 : 1.0;

    const estFodderCost = Math.round(edge.days * 8.5 * season.fodderMultiplier * denialPenalty * sprintDiscount);
    const estProvisionsCost = Math.round(edge.days * 7.5 * (crossesDenialZone ? 1.2 : 1.0));
    const estFirewoodCost = this.column.duskActive ? 0 : Math.round(edge.days * season.firewoodDrain);

    return {
      fromId: fromNode.id,
      toId: destNode.id,
      destNode,
      days: edge.days,
      condition: edge.condition,
      estFodderCost,
      estProvisionsCost,
      estFirewoodCost,
      crossesDenialZone,
      canHarvestValley: destNode.type === 'valley' && !this.harvestedNodes.has(destNode.id),
      isForageSprint,
    };
  }

  public selectNode(nodeId: string | null): void {
    if (this.screen !== 'playing') return;
    if (nodeId === null) {
      this.selectedNodeId = null;
      this.emit('stateChanged');
      return;
    }
    if (this.column.mode !== 'idle') return;
    const edge = this.findEdge(this.column.currentNodeId, nodeId);
    if (!edge) return;
    this.selectedNodeId = nodeId;
    this.emit('sfx', 'click');

    // Explain Fabian defense when previewing a denial-zone route for the first time
    const preview = this.previewRoute(nodeId);
    if (preview?.crossesDenialZone) {
      this.triggerConcept('fabian_defense');
    }
    this.emit('stateChanged');
  }

  public confirmMarch(): boolean {
    if (this.screen !== 'playing' || this.column.mode !== 'idle' || !this.selectedNodeId) {
      return false;
    }
    const edge = this.findEdge(this.column.currentNodeId, this.selectedNodeId);
    if (!edge) return false;

    const fromNode = this.getNode(this.column.currentNodeId);
    const toNode = this.getNode(this.selectedNodeId);
    this.activeEdge = edge;
    this.column.targetNodeId = toNode.id;
    this.column.progress = 0;
    this.column.facingRight = toNode.x >= fromNode.x;
    this.column.mode = this.column.duskActive ? 'dusk_march' : 'marching';
    this.selectedNodeId = null;

    this.emit('sfx', this.column.duskActive ? 'dusk' : 'march');
    if (this.column.forageSprintLegs > 0) {
      this.emit(
        'statusMessage',
        `Forage Sprint active! Wagons surge toward ${toNode.name} at +45% speed.`,
        'sprint',
      );
    } else if (this.column.duskActive) {
      this.emit(
        'statusMessage',
        `Dusk March: Slipping quietly toward ${toNode.name} under twilight cover.`,
        'dusk',
      );
    } else {
      this.emit('statusMessage', `Marching along the road toward ${toNode.name}...`, 'normal');
    }

    this.emit('stateChanged');
    return true;
  }

  public harvestCurrentNode(): boolean {
    if (this.screen !== 'playing' || this.column.mode !== 'idle') return false;
    const node = this.getNode(this.column.currentNodeId);
    if (!node.harvestBonus || this.harvestedNodes.has(node.id)) return false;

    this.harvestedNodes.add(node.id);
    const b = node.harvestBonus;
    this.column.fodder = Math.min(100, this.column.fodder + b.fodder);
    this.column.provisions = Math.min(100, this.column.provisions + b.provisions);
    this.column.firewood = Math.min(100, this.column.firewood + b.firewood);
    this.column.cohesion = Math.min(100, this.column.cohesion + 6);

    if (node.type === 'valley') {
      this.column.forageSprintLegs = 2;
      this.stats.valleysHarvested += 1;
      this.stats.forageSprintsTriggered += 1;
      this.emit('sfx', 'forage');
      this.emit('floatText', this.column.x, this.column.y - 36, `+${b.fodder} Fodder · FORAGE SPRINT!`, '#d49a2a');
      this.emit(
        'statusMessage',
        `Valley harvest secured at ${node.name}! Forage Sprint (+45% speed for 2 marches).`,
        'sprint',
      );
      this.triggerConcept('valley_forage');
    } else {
      this.emit('sfx', 'campfire');
      this.emit('floatText', this.column.x, this.column.y - 36, `+${b.firewood} Firewood`, '#4d8a59');
      this.emit('statusMessage', `Timber & sheltered stores gathered at ${node.name}.`, 'normal');
    }

    this.updateForagingRadiusAndDenial();
    this.emit('stateChanged');
    return true;
  }

  public triggerDefensiveHalt(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.column.mode === 'defensive_halt') return false;

    if (this.column.firewood < 8) {
      this.emit(
        'statusMessage',
        'Firewood too low for campfires! Use Cold Camp & Dusk March to stay hidden without smoke.',
        'dusk',
      );
      this.triggerConcept('cold_provisions');
      return false;
    }

    this.column.firewood = Math.max(0, this.column.firewood - 8);
    this.column.cohesion = Math.min(100, this.column.cohesion + 9);
    this.column.mode = 'defensive_halt';
    this.column.haltTimer = 2.8;
    this.column.duskActive = false;
    this.stats.defensiveHaltsUsed += 1;

    this.emit('sfx', 'campfire');
    this.emit('floatText', this.column.x, this.column.y - 38, 'Tree-Line Halt · +9 Cohesion', '#59a66b');

    if (this.patrol.active) {
      this.patrol.active = false;
      this.patrol.resolved = true;
      this.stats.patrolsEvaded += 1;
      this.patrolCooldown = 5.0;
      this.emit(
        'statusMessage',
        'Defensive Halt! Wagons concealed in the tree line—sheltered campfires keep morale warm while the patrol passes.',
        'normal',
      );
    } else {
      this.emit(
        'statusMessage',
        'Defensive Halt: Sheltered tree-line campfires restore column morale and cohesion.',
        'normal',
      );
    }

    this.emit('stateChanged');
    return true;
  }

  public triggerColdProvisionsDusk(): boolean {
    if (this.screen !== 'playing') return false;
    if (this.column.duskActive && !this.patrol.active) return false;

    this.column.provisions = Math.max(0, this.column.provisions - 4);
    this.column.cohesion = Math.max(5, this.column.cohesion - 3);
    this.column.duskActive = true;
    this.stats.duskMarchesUsed += 1;

    if (this.column.mode === 'marching') {
      this.column.mode = 'dusk_march';
    } else if (this.column.mode === 'defensive_halt') {
      this.column.haltTimer = 0;
      this.column.mode = this.column.targetNodeId ? 'dusk_march' : 'idle';
    }

    this.emit('sfx', 'dusk');
    this.emit('floatText', this.column.x, this.column.y - 38, 'Cold Rations · Dusk Stealth', '#7da2d9');
    this.triggerConcept('cold_provisions');

    if (this.patrol.active) {
      this.patrol.active = false;
      this.patrol.resolved = true;
      this.stats.patrolsEvaded += 1;
      this.patrolCooldown = 5.5;
      this.emit(
        'statusMessage',
        'Cold Provisions & Dusk March! Zero telltale smoke—patrol rides past as your column slips away at twilight.',
        'dusk',
      );
    } else {
      this.emit(
        'statusMessage',
        'Cold Provisions & Dusk March armed: Zero firewood spent and stealth cover on your next road leg.',
        'dusk',
      );
    }

    this.emit('stateChanged');
    return true;
  }

  public tick(dtSeconds: number): void {
    if (this.screen !== 'playing' || this.paused || this.modalPaused) return;
    const dt = Math.min(Math.max(dtSeconds, 0), 0.25);

    if (this.patrolCooldown > 0) {
      this.patrolCooldown = Math.max(0, this.patrolCooldown - dt);
    }

    // Handle Defensive Halt countdown
    if (this.column.mode === 'defensive_halt') {
      this.column.haltTimer -= dt;
      if (this.column.haltTimer <= 0) {
        this.column.haltTimer = 0;
        if (this.column.targetNodeId) {
          this.column.mode = 'marching';
          this.emit('statusMessage', 'Camp packed—resuming the supply wagon route.', 'normal');
        } else {
          this.column.mode = 'idle';
          this.emit('statusMessage', 'Column rested and ready. Choose your next destination.', 'normal');
        }
      }
      this.emit('stateChanged');
      return;
    }

    // Handle Patrol Alert countdown if active
    if (this.patrol.active) {
      this.patrol.etaSeconds -= dt;
      if (this.patrol.etaSeconds <= 0) {
        this.resolvePatrolAmbush();
      }
    }

    // Advance column along active road
    if ((this.column.mode === 'marching' || this.column.mode === 'dusk_march') && this.column.targetNodeId && this.activeEdge) {
      const fromNode = this.getNode(this.column.currentNodeId);
      const toNode = this.getNode(this.column.targetNodeId);
      const season = this.getSeason();

      let speedMult = season.speedMultiplier;
      if (this.column.forageSprintLegs > 0) speedMult *= 1.45;
      if (this.column.fodder <= 0) speedMult *= 0.52;
      if (this.column.mode === 'dusk_march') speedMult *= 0.92;

      const totalEdgeSeconds = this.activeEdge.days * SECONDS_PER_TRAVEL_DAY;
      const deltaProgress = (dt * speedMult) / totalEdgeSeconds;
      this.column.progress = Math.min(1, this.column.progress + deltaProgress);

      this.column.x = fromNode.x + (toNode.x - fromNode.x) * this.column.progress;
      this.column.y = fromNode.y + (toNode.y - fromNode.y) * this.column.progress;

      // Advance campaign clock proportionally
      const daysDelta = deltaProgress * this.activeEdge.days;
      this.dayFraction += daysDelta;
      while (this.dayFraction >= 1) {
        this.dayFraction -= 1;
        this.onDayElapsed();
      }

      this.updateForagingRadiusAndDenial();

      // Check for Beacon Smoke Patrol Warning when marching near strongholds or past mid-map
      if (
        !this.patrol.active &&
        this.patrolCooldown <= 0 &&
        this.column.progress > 0.25 &&
        this.column.progress < 0.78 &&
        !this.column.duskActive
      ) {
        const shouldWarn =
          this.column.inDenialZone ||
          (this.day >= 4 && (toNode.type === 'bridge' || toNode.type === 'beacon' || toNode.type === 'fortress'));
        if (shouldWarn) {
          this.spawnBeaconPatrolAlert();
        }
      }

      if (this.column.progress >= 1) {
        this.arriveAtNode(toNode);
      }

      this.emit('stateChanged');
    }
  }

  private onDayElapsed(): void {
    this.day += 1;
    this.stats.daysElapsed = this.day;
    const season = this.getSeason();

    if (season.name !== this.lastSeasonName) {
      this.lastSeasonName = season.name;
      this.triggerConcept('seasonal_attrition');
      this.emit(
        'statusMessage',
        `${season.name} arrives (${season.weatherLabel}): road attrition and firewood use increase.`,
        'normal',
      );
    }

    const sprintFactor = this.column.forageSprintLegs > 0 ? 0.8 : 1.0;
    const denialFactor = this.column.inDenialZone ? 1.45 : 1.0;

    // Daily Horse Fodder consumption minus passive grazing inside Foraging Radius
    const baseFodderDrain = 8.2 * season.fodderMultiplier * denialFactor * sprintFactor;
    const passiveGraze = this.column.inDenialZone ? 0.8 : 2.6 * (this.column.foragingRadiusPx / 165);
    this.column.fodder = Math.max(0, Math.min(100, this.column.fodder - (baseFodderDrain - passiveGraze)));

    // Daily Provisions
    this.column.provisions = Math.max(0, this.column.provisions - 6.8);

    // Daily Firewood (zero if Cold Provisions / Dusk March is active!)
    if (!this.column.duskActive) {
      this.column.firewood = Math.max(0, this.column.firewood - season.firewoodDrain);
    }

    // Trigger Cold Provisions explanation naturally when firewood dips low
    if (this.column.firewood <= 28) {
      this.triggerConcept('cold_provisions');
    }

    // Cohesion effects from attrition
    let cohesionDelta = 0;
    if (this.column.fodder <= 0) cohesionDelta -= 10;
    if (this.column.provisions <= 0) cohesionDelta -= 13;
    if (this.column.firewood <= 0 && !this.column.duskActive) cohesionDelta -= 6;
    if (this.column.inDenialZone) cohesionDelta -= 3;

    if (cohesionDelta < 0) {
      this.column.cohesion = Math.max(0, this.column.cohesion + cohesionDelta);
      this.emit('sfx', 'alert');
      this.emit('floatText', this.column.x, this.column.y - 34, `${cohesionDelta} Cohesion (Attrition)`, '#b6322d');
    }

    if (this.column.fodder <= 0 && this.column.provisions <= 0) {
      this.starvDays += 1;
    } else {
      this.starvDays = 0;
    }

    if (this.column.cohesion <= 0 || this.starvDays >= 2) {
      this.finishCampaign(
        false,
        this.column.cohesion <= 0
          ? 'March-column Cohesion collapsed under attrition and harassment.'
          : 'Draft horses and troops ran completely out of Fodder and Provisions.',
      );
    }
  }

  private spawnBeaconPatrolAlert(): void {
    // Pick nearest fortress as patrol origin
    let nearestFort = this.getNode('fort_gris');
    let bestDist = Infinity;
    for (const n of MAP_NODES) {
      if (n.type === 'fortress') {
        const d = Math.hypot(n.x - this.column.x, n.y - this.column.y);
        if (d < bestDist) {
          bestDist = d;
          nearestFort = n;
        }
      }
    }

    this.patrol = {
      active: true,
      beaconNodeId: 'tour_guet',
      sourceFortId: nearestFort.id,
      etaSeconds: 6.5,
      maxEtaSeconds: 6.5,
      resolved: false,
    };

    this.emit('sfx', 'beacon');
    this.emit(
      'statusMessage',
      `BEACON SMOKE SIGNAL! Patrol riders from ${nearestFort.name} approaching—use Defensive Halt or Cold Camp & Dusk!`,
      'beacon',
    );
    this.triggerConcept('beacon_halt');
    this.emit('stateChanged');
  }

  private resolvePatrolAmbush(): void {
    this.patrol.active = false;
    this.patrol.resolved = true;
    this.patrolCooldown = 5.0;

    if (this.column.duskActive) {
      this.stats.patrolsEvaded += 1;
      this.emit('statusMessage', 'Patrol missed your column in the twilight gloom!', 'dusk');
      return;
    }

    this.stats.ambushesSuffered += 1;
    this.column.cohesion = Math.max(0, this.column.cohesion - 16);
    this.column.provisions = Math.max(0, this.column.provisions - 10);
    this.column.fodder = Math.max(0, this.column.fodder - 8);

    this.emit('sfx', 'alert');
    this.emit('floatText', this.column.x, this.column.y - 42, 'PATROL HARASSMENT! -16 Cohesion', '#c42727');
    this.emit(
      'statusMessage',
      'Constable Thibault\'s patrol harassed the baggage train! Next time, halt in tree lines when beacons smoke.',
      'beacon',
    );

    if (this.column.cohesion <= 0) {
      this.finishCampaign(false, 'Constable Thibault\'s patrol cavalry shattered your weakened march column.');
    }
  }

  private arriveAtNode(node: MapNode): void {
    this.column.currentNodeId = node.id;
    this.column.targetNodeId = null;
    this.column.progress = 0;
    this.column.x = node.x;
    this.column.y = node.y;
    this.column.mode = 'idle';
    this.column.duskActive = false;
    this.activeEdge = null;

    if (this.column.forageSprintLegs > 0) {
      this.column.forageSprintLegs -= 1;
    }

    if (!this.visitedNodes.has(node.id)) {
      this.visitedNodes.add(node.id);
      this.stats.nodesVisited = this.visitedNodes.size;
    }

    this.updateForagingRadiusAndDenial();

    // Check Victory!
    if (node.type === 'port') {
      this.finishCampaign(
        true,
        `Your supply column reached ${node.name} in ${this.day} days with ${Math.round(this.column.cohesion)}% Cohesion intact!`,
      );
      return;
    }

    // Auto-harvest unplundered valley or forest on arrival for smooth flow!
    if (node.type === 'valley' && !this.harvestedNodes.has(node.id)) {
      this.harvestCurrentNode();
      return;
    }

    if (node.type === 'forest' && !this.harvestedNodes.has(node.id)) {
      this.harvestCurrentNode();
      return;
    }

    if (node.type === 'fortress') {
      this.triggerConcept('fabian_defense');
      this.emit(
        'statusMessage',
        `Skirting ${node.name}'s walls: local granaries are locked inside. Move on quickly or detour to a valley!`,
        'normal',
      );
    } else {
      this.emit('statusMessage', `Arrived at ${node.name}. Select your next connected road node.`, 'normal');
    }
  }

  private updateForagingRadiusAndDenial(): void {
    const cohesionRatio = this.column.cohesion / 100;
    const fodderRatio = this.column.fodder / 100;
    this.column.foragingRadiusPx = Math.round(98 + cohesionRatio * 52 + fodderRatio * 34);
    this.column.inDenialZone = this.isPointInDenialZone(this.column.x, this.column.y) !== null;
  }

  private finishCampaign(victory: boolean, reason: string): void {
    this.screen = 'gameover';
    this.column.mode = 'idle';
    this.patrol.active = false;

    const supplyScore = Math.round(
      this.column.cohesion * 6 +
        this.column.fodder * 2 +
        this.column.provisions * 2 +
        this.column.firewood * 1.5,
    );
    const tacticBonus =
      this.stats.valleysHarvested * 90 +
      this.stats.patrolsEvaded * 120 +
      this.stats.duskMarchesUsed * 60 -
      this.stats.ambushesSuffered * 110;
    const speedBonus = victory ? Math.max(0, (20 - this.day) * 45) : 0;
    const totalScore = Math.max(0, (victory ? 400 : 80) + supplyScore + tacticBonus + speedBonus);

    let grade: CampaignStats['grade'] = 'D';
    if (victory) {
      if (totalScore >= 1450) grade = 'S';
      else if (totalScore >= 1180) grade = 'A';
      else if (totalScore >= 920) grade = 'B';
      else grade = 'C';
    }

    this.stats = {
      ...this.stats,
      daysElapsed: this.day,
      score: totalScore,
      grade,
      victory,
      endReason: reason,
    };

    this.emit('sfx', victory ? 'victory' : 'defeat');
    this.emit('campaignEnded', this.stats);
    this.emit('stateChanged');
  }

  public getConcept(id: ConceptId) {
    return CONCEPTS[id];
  }
}

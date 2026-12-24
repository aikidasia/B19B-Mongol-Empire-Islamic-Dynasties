export type GameScreen = 'title' | 'playing' | 'gameover';

export type NodeType =
  | 'start'
  | 'valley'
  | 'forest'
  | 'fortress'
  | 'beacon'
  | 'bridge'
  | 'port';

export type RoadCondition = 'cobble' | 'valley' | 'forest' | 'bridge';

export interface MapNode {
  id: string;
  name: string;
  type: NodeType;
  x: number;
  y: number;
  description: string;
  denialRadius?: number;
  harvestBonus?: {
    fodder: number;
    provisions: number;
    firewood: number;
  };
  /** Visual scale override on the 2048x1024 map */
  iconScale?: number;
}

export interface RoadEdge {
  from: string;
  to: string;
  days: number;
  condition: RoadCondition;
}

export interface SeasonInfo {
  name: string;
  weatherLabel: string;
  fodderMultiplier: number;
  firewoodDrain: number;
  speedMultiplier: number;
  tintHex: number;
}

export type ColumnMode =
  | 'idle'
  | 'marching'
  | 'defensive_halt'
  | 'dusk_march';

export interface PatrolAlert {
  active: boolean;
  beaconNodeId: string;
  sourceFortId: string;
  etaSeconds: number;
  maxEtaSeconds: number;
  resolved: boolean;
}

export interface ColumnState {
  currentNodeId: string;
  targetNodeId: string | null;
  progress: number; // 0..1 along current edge
  x: number;
  y: number;
  facingRight: boolean;
  mode: ColumnMode;
  fodder: number;
  provisions: number;
  firewood: number;
  cohesion: number;
  foragingRadiusPx: number;
  inDenialZone: boolean;
  forageSprintLegs: number;
  haltTimer: number;
  duskActive: boolean;
}

export type ConceptId =
  | 'chevauchee'
  | 'fabian_defense'
  | 'foraging_radius'
  | 'valley_forage'
  | 'beacon_halt'
  | 'cold_provisions'
  | 'seasonal_attrition';

export interface ConceptEntry {
  id: ConceptId;
  title: string;
  term: string;
  plainDefinition: string;
  historicalContext: string;
  realWorldLink: string;
}

export interface RoutePreview {
  fromId: string;
  toId: string;
  destNode: MapNode;
  days: number;
  condition: RoadCondition;
  estFodderCost: number;
  estProvisionsCost: number;
  estFirewoodCost: number;
  crossesDenialZone: boolean;
  canHarvestValley: boolean;
  isForageSprint: boolean;
}

export interface CampaignStats {
  daysElapsed: number;
  nodesVisited: number;
  valleysHarvested: number;
  forageSprintsTriggered: number;
  defensiveHaltsUsed: number;
  duskMarchesUsed: number;
  patrolsEvaded: number;
  ambushesSuffered: number;
  score: number;
  grade: 'S' | 'A' | 'B' | 'C' | 'D';
  victory: boolean;
  endReason: string;
}

export interface SavedRecords {
  bestScore: number;
  bestDays: number | null;
  campaignsCompleted: number;
  tutorialCompleted: boolean;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    day: number;
    paused: boolean;
    player: {
      x: number;
      y: number;
      nodeId: string;
      mode: ColumnMode;
      fodder: number;
      provisions: number;
      firewood: number;
      cohesion: number;
    };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCampaign(skipTutorial?: boolean): void;
  selectNode(nodeId: string): void;
  confirmMarch(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

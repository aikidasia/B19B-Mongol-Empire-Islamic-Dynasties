export type TerrainType = 'steppe' | 'mountain' | 'desert' | 'river';

export type NodeKind = 'hub' | 'site';

export interface MapNodeConfig {
  id: string;
  name: string;
  region: string;
  kind: NodeKind;
  terrain: TerrainType;
  x: number;
  y: number;
  description: string;
}

export interface MapNodeState extends MapNodeConfig {
  built: boolean;
  reinforced: boolean;
  horses: number;
  maxHorses: number;
  durability: number; // 0..100
}

export interface MapRouteConfig {
  id: string;
  from: string;
  to: string;
  terrain: TerrainType;
  distance: number; // abstract distance units (100..260)
}

export interface MapRouteState extends MapRouteConfig {
  wear: number; // 0..100
  blizzard: boolean;
  blizzardTimer: number;
  bandits: boolean;
  banditTimer: number;
  closed: boolean;
}

export type DecreeStatus = 'pending' | 'dispatched' | 'delivered' | 'expired';

export interface Decree {
  id: string;
  title: string;
  flavor: string;
  originId: string;
  destinationId: string;
  deadlineSec: number;
  remainingSec: number;
  favorReward: number;
  honorReward: number;
  status: DecreeStatus;
  courierId: string | null;
}

export interface Courier {
  id: string;
  decreeId: string;
  path: string[]; // sequence of node IDs
  segmentIndex: number;
  segmentProgress: number; // 0..1 along current edge
  x: number;
  y: number;
  angle: number;
  freshHorse: boolean;
  stamina: number; // 0..100
  speedFactor: number;
  trail: Array<{ x: number; y: number }>;
  delayedByBandits: boolean;
}

export type UpgradeId = 'swift_steeds' | 'fodder_caravans' | 'winter_tack' | 'golden_paiza';

export interface UpgradeConfig {
  id: UpgradeId;
  name: string;
  favorCost: number;
  honorReq: number;
  description: string;
  realWorldNote: string;
}

export interface VocabTerm {
  id: string;
  term: string;
  definition: string;
}

export type WizardTopic = 'blizzard' | 'wear' | 'bandits' | 'upgrades';

export interface WizardContent {
  topic: WizardTopic;
  kicker: string;
  title: string;
  bodyHtml: string;
  realWorld: string;
}

export interface TutorialStep {
  index: number;
  tag: string;
  title: string;
  bodyHtml: string;
  highlightNodeId?: string;
  highlightRouteId?: string;
}

export interface PathResult {
  nodes: string[];
  routeIds: string[];
  estimatedSec: number;
  hasBlizzard: boolean;
  hasBandits: boolean;
  lowStockStops: number;
}

export interface GameStateSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  score: number; // Honor
  favor: number;
  honor: number;
  lives: number; // Imperial Seals
  era: number;
  deliveries: number;
  streak: number;
  speedMultiplier: number;
  paused: boolean;
  tutorialStep: number; // 0..3 active, -1 complete/skipped
  activeDecrees: number;
  activeCouriers: number;
  builtStations: number;
  highScore: number;
  player: {
    x: number;
    y: number;
    selectedNodeId: string | null;
    selectedRouteId: string | null;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(withTutorial?: boolean): void;
  dispatchFirstDecree(): boolean;
  buildStation(nodeId: string): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

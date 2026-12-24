export type NodeKind = 'start' | 'arid' | 'spring' | 'depot' | 'ford' | 'objective';

export type WeatherState = 'clear' | 'dust_storm';

export type ScreenState = 'title' | 'playing' | 'gameover';

export type ActionType = 'forced_march' | 'flank_capture' | 'standard_march' | 'rest_scout' | 'shelter_storm';

export interface MapNode {
  id: string;
  name: string;
  shortName: string;
  kind: NodeKind;
  /** Normalized map coordinates [0..1] over the 2048x1024 Anatolian map */
  nx: number;
  ny: number;
  spriteKey: 'camp_outpost' | 'spring_oasis' | 'supply_depot' | 'ankara_citadel';
  description: string;
  corridor: 'start' | 'direct' | 'flank' | 'central' | 'objective';
  waterBonus: number;
  enduranceBonus: number;
  moraleBonus: number;
  rivalDenial: number;
}

export interface MapEdge {
  from: string;
  to: string;
  corridor: 'direct' | 'flank' | 'cross';
  /** Base days for a standard/flank march */
  days: number;
  /** Days if executing a Direct Forced March */
  forcedDays: number;
  /** Base water cost */
  waterCost: number;
  /** Base endurance cost */
  enduranceCost: number;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
  realWorld: string;
}

export interface AdvisorPopup {
  id: string;
  tag: string;
  title: string;
  paragraphs: string[];
  vocabIds: string[];
  realWorld?: string;
  stepIndex?: number;
  totalSteps?: number;
  isOnboarding?: boolean;
}

export interface TimelineEntry {
  phase: number;
  day: number;
  week: number;
  nodeId: string;
  nodeName: string;
  actionLabel: string;
  summary: string;
  weather: WeatherState;
  water: number;
  endurance: number;
  morale: number;
}

export interface MoveProjection {
  targetNode: MapNode;
  edge: MapEdge;
  actionType: ActionType;
  days: number;
  waterDelta: number;
  enduranceDelta: number;
  moraleDelta: number;
  slowdownApplied: boolean;
  deniesRival: boolean;
}

export interface CampaignState {
  screen: ScreenState;
  phase: number;
  day: number;
  maxDays: number;
  week: number;
  currentNodeId: string;
  selectedNodeId: string | null;
  visitedNodeIds: string[];
  capturedSupplyIds: string[];
  water: number;
  endurance: number;
  morale: number;
  weather: WeatherState;
  stormForecast: boolean;
  compareRoutes: boolean;
  rivalNodeIndex: number;
  rivalEndurance: number;
  rivalWaterDenied: number;
  score: number;
  outcome: 'none' | 'victory' | 'defeat_water' | 'defeat_endurance' | 'defeat_time';
  grade: 'S' | 'A' | 'B' | 'C' | 'D';
  history: TimelineEntry[];
  seenPopups: string[];
  activePopup: AdvisorPopup | null;
  onboardingStep: number;
  inspectingPhase: number | null;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    day: number;
    week: number;
    phase: number;
    water: number;
    endurance: number;
    morale: number;
    weather: WeatherState;
    currentNodeId: string;
    outcome: string;
    player: { x: number; y: number; nodeId: string };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCampaign(): void;
  selectNode(nodeId: string): void;
  executeAction(actionType: ActionType, targetNodeId?: string): boolean;
  toggleCompareRoutes(): void;
  dismissPopup(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

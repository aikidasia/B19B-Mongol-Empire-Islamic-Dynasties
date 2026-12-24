export type TerrainType = 'sacbe' | 'jungle' | 'bajo';

export type NodeKind = 'capital_origin' | 'capital_target' | 'settlement';

export interface MapNode {
  id: string;
  name: string;
  mayaTitle: string;
  kind: NodeKind;
  x: number; // Logical map space (0..1600)
  y: number; // Logical map space (0..900)
  description: string;
  allyNote: string;
  stagingCost: number; // Tribute seals needed to establish staging post
}

export interface MapEdge {
  id: string;
  from: string;
  to: string;
  distanceKm: number;
  baseTerrain: TerrainType;
  upgradableToSacbe: boolean;
  historicalNote: string;
}

export interface TutorialStep {
  id: string;
  title: string;
  bodyHtml: string;
  hint: string;
  highlightNodeId?: string;
}

export interface ConceptWizard {
  id: string;
  badge: string;
  title: string;
  summaryHtml: string;
  bulletPoints: string[];
  realWorldTieIn: string;
}

export interface MissionConfig {
  id: number;
  code: string;
  title: string;
  subtitle: string;
  originId: string;
  targetId: string;
  targetDeliveryKg: number;
  minNetPerPorterKg?: number;
  maxTotalPorters: number;
  tributeBudget: number;
  sacbeBudget: number;
  unlockedNodes: string[];
  unlockedTools: {
    manifest: boolean;
    sacbeUpgrade: boolean;
    stagingPosts: boolean;
    bottleneckInspector: boolean;
  };
  briefingHtml: string;
  conceptWizard: ConceptWizard;
  successNote: string;
}

export interface GlossaryEntry {
  key: string;
  term: string;
  pronunciation?: string;
  plainEnglish: string;
  mayaContext: string;
  realWorldExample: string;
}

export interface LegEvaluation {
  legIndex: number;
  fromId: string;
  toId: string;
  hubStartId: string;
  hubEndId: string;
  nodePath: string[];
  edgeIds: string[];
  distanceKm: number;
  caloricBurnKcal: number;
  maizeBurnedKg: number;
  netPayloadPerPorterKg: number;
  efficiencyPct: number;
  feasible: boolean;
  portersNeeded: number;
  totalMaizeLoadedKg: number;
  deliveredKg: number;
  dominantTerrain: TerrainType;
}

export interface RouteEvaluation {
  path: string[];
  edges: MapEdge[];
  totalDistanceKm: number;
  totalCaloriesPerPorterChain: number;
  legs: LegEvaluation[];
  feasible: boolean;
  failureReason?: string;
  reachedTarget: boolean;
  netPerPorterFinalLegKg: number;
  effectiveEndToEndPct: number;
  totalPortersRequired: number;
  bottleneckLegIndex: number; // -1 if none
  meetsMissionGoal: boolean;
}

export interface SaveProgress {
  schemaVersion: number;
  completedMissions: number[];
  currentMissionId: number;
  seenConcepts: string[];
  tutorialDone: boolean;
  bestPortersByMission: Record<string, number>;
}

export type ScreenMode = 'title' | 'playing' | 'gameover';

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    missionId: number;
    path: string[];
    stagingPosts: string[];
    pavedEdges: string[];
    dispatched: boolean;
    completedMissions: number[];
    player: { x: number; y: number };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame?: () => void;
  selectMission?: (id: number) => void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

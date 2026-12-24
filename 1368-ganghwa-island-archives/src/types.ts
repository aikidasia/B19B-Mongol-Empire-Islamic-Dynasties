export type ScreenState = 'title' | 'playing' | 'victory' | 'gameover';

export type NodeId = 'dock' | 'saltpan' | 'workshop' | 'granary' | 'court' | 'mainland';

export type WeatherType = 'clear' | 'fog' | 'monsoon' | 'ice';

export type SeasonName = 'Spring' | 'Monsoon Summer' | 'Autumn' | 'Ice Winter';

export type FerryRouteId = 'north' | 'south';

export type ConceptId =
  | 'fog'
  | 'monsoon'
  | 'ice'
  | 'unrest'
  | 'supply_halt'
  | 'metal_type'
  | 'spoilage_raid';

export interface FerryShip {
  id: number;
  route: FerryRouteId;
  phase: 'outbound' | 'inbound';
  progress: number; // 0..1 per leg
  grainLoad: number;
  riskChecked: boolean;
  delayed: boolean;
}

export interface NodeMetadata {
  id: NodeId;
  name: string;
  shortName: string;
  nx: number; // normalized X on 2048x1024 map
  ny: number; // normalized Y on 2048x1024 map
  spriteKey: string;
  description: string;
}

export interface ConceptEntry {
  id: ConceptId;
  badge: string;
  title: string;
  body: string;
  realWorld: string;
}

export interface TutorialStep {
  index: number;
  title: string;
  body: string;
  hint: string;
  focusNode: NodeId | null;
  requiresAction?: 'dispatch_ferry' | 'harvest_salt' | 'restock_workshop';
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface SimSnapshot {
  screen: ScreenState;
  paused: boolean;
  elapsedSeconds: number;
  day: number;
  season: SeasonName;
  weather: WeatherType;
  upcomingWeather: WeatherType | null;
  weatherWarningTimer: number;
  weatherDurationLeft: number;
  food: number;
  silver: number;
  supplies: number;
  archive: number;
  unrest: number;
  saltCharge: number; // 0..100 harvest readiness
  saltLevel: number; // 1 or 2
  granaryReinforced: boolean;
  metalTypeUnlocked: boolean;
  decreeTimer: number;
  appealCooldown: number;
  reliefCooldown: number;
  starvationTimer: number;
  ferries: FerryShip[];
  ferriesCompleted: number;
  ferriesLost: number;
  selectedNode: NodeId | null;
  tutorialActive: boolean;
  tutorialStep: number;
  activeConcept: ConceptId | null;
  endReason: string;
  score: number;
}

export interface GameHandle {
  state: {
    screen: string;
    score: number;
    lives: number;
    food: number;
    silver: number;
    unrest: number;
    archive: number;
    supplies: number;
    day: number;
    weather: WeatherType;
    ferries: number;
    tutorialStep: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  selectNode(node: NodeId | null): void;
  dispatchFerry(route?: FerryRouteId): boolean;
  skipTutorial(): void;
  dismissConcept(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

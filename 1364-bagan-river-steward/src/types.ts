export type ScreenState = 'title' | 'playing' | 'gameover' | 'victory';
export type SeasonType = 'wet' | 'transition' | 'dry';
export type WaterLevel = 'HIGH' | 'MODERATE' | 'LOW';
export type TransportMode = 'barge' | 'wagon';

export type LessonId =
  | 'weir'
  | 'drought'
  | 'ox_wagon'
  | 'sandbar'
  | 'kiln_patronage'
  | 'ceremony';

export interface Resources {
  grain: number;
  water: number;
  fuel: number;
  stoneDepot: number;
  goldDepot: number;
}

export interface CeremonyQuota {
  index: number;
  name: string;
  stoneRequired: number;
  goldRequired: number;
  deadlineDay: number;
  stupaStageAfter: number;
}

export interface Convoy {
  id: number;
  mode: TransportMode;
  stone: number;
  gold: number;
  progress: number; // 0 to 1 along route
  speed: number; // progress per second
  hydrated: boolean; // oxen hydrated with water tokens
  trappedBySandbar: boolean;
  sandbarChecked: boolean;
}

export interface SimulationState {
  screen: ScreenState;
  paused: boolean;
  day: number;
  hoursLeft: number;
  maxHoursPerDay: number;
  season: SeasonType;
  waterLevel: WaterLevel;
  weirIntegrity: number; // 0..100
  resources: Resources;
  ceremonyIndex: number;
  deliveredStone: number;
  deliveredGold: number;
  stupaStage: number; // 0, 1, 2
  hydrateOxen: boolean;
  convoys: Convoy[];
  score: number;
  sandbarsDredged: number;
  bargesDelivered: number;
  wagonsDelivered: number;
  weirRepairs: number;
  unlockedLessons: LessonId[];
  tutorialActive: boolean;
  tutorialStep: number;
  endReason: string;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    day: number;
    hoursLeft: number;
    season: SeasonType;
    waterLevel: WaterLevel;
    weirIntegrity: number;
    ceremonyIndex: number;
    deliveredStone: number;
    deliveredGold: number;
    activeConvoys: number;
    trappedBarges: number;
    tutorialActive: boolean;
    resources: Resources;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  skipTutorial(): void;
  triggerAction(action: string): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

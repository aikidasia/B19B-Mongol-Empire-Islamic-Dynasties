export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';

export type ScreenMode = 'title' | 'playing' | 'victory' | 'gameover';

export type PlotId = 'kiln' | 'bazaar' | 'madrasa' | 'observatory';

export type ConceptId =
  | 'caravan'
  | 'scholar'
  | 'blizzard'
  | 'kiln_harvest'
  | 'monument';

export interface PlotLevelSpec {
  level: number;
  title: string;
  goldCost: number;
  tileCost: number;
  prestigeGain: number;
  goldPerSeason: number;
  tilesPerSeason: number;
  prestigePerSeason: number;
  summary: string;
}

export interface PlotDefinition {
  id: PlotId;
  name: string;
  subtitle: string;
  spriteKey: string;
  mapX: number;
  mapY: number;
  description: string;
  realWorldNote: string;
  levels: PlotLevelSpec[];
}

export interface PlotRuntimeState {
  id: PlotId;
  level: number; // 0 = empty plot, 1..3 = built/upgraded
  guildBoosted: boolean; // boosted for current season
}

export interface CaravanChoice {
  id: string;
  label: string;
  description: string;
  goldDelta: number;
  tileDelta: number;
  herdDelta: number;
  prestigeDelta: number;
  realWorldLesson: string;
}

export interface CaravanOffer {
  id: string;
  origin: string;
  title: string;
  story: string;
  route: 'west' | 'east' | 'south';
  choices: CaravanChoice[];
}

export interface ActiveCaravan {
  id: string;
  route: 'west' | 'east' | 'south';
  progress: number; // 0..1 approaching gate
  arrived: boolean;
  offer: CaravanOffer;
}

export interface DebateTopic {
  id: string;
  title: string;
  goldCost: number;
  prestigeGain: number;
  bonusLabel: string;
  bonusType: 'kiln' | 'pasture' | 'trade' | 'prestige';
  description: string;
  realWorldNote: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  plainDefinition: string;
  realWorldLink: string;
}

export interface ConceptPopup {
  id: ConceptId;
  kicker: string;
  title: string;
  body: string;
  realWorld: string;
  vocabIds: string[];
}

export interface TutorialStep {
  step: number;
  title: string;
  body: string;
  objectiveText: string;
  highlightTarget: 'hud' | 'plot' | 'pasture';
}

export interface GameStats {
  monumentsBuilt: number;
  wintersSurvived: number;
  caravansWelcomed: number;
  debatesHosted: number;
  peakHerdReserve: number;
}

export interface SimStateSnapshot {
  screen: ScreenMode;
  year: number;
  season: Season;
  seasonProgress: number; // 0..1
  paused: boolean;
  treasury: number;
  tiles: number;
  herdReserves: number;
  winterNeed: number;
  prestige: number;
  prestigeGoal: number;
  plots: Record<PlotId, PlotRuntimeState>;
  activeCaravan: ActiveCaravan | null;
  pendingCaravanOffer: CaravanOffer | null;
  tutorialStep: number; // 0, 1, 2 during tutorial; 3 = complete
  activePopup: ConceptPopup | null;
  completedDebates: string[];
  bonuses: {
    kilnExtra: number;
    pastureDiscount: number;
    tradeBonus: number;
  };
  stats: GameStats;
  endReason: string;
}

export interface GameHandle {
  state: {
    screen: string;
    score: number;
    lives: number;
    year: number;
    season: Season;
    treasury: number;
    tiles: number;
    herdReserves: number;
    prestige: number;
    tutorialStep: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  advanceSeason(): void;
  startNewGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

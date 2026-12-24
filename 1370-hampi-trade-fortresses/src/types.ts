export type ScreenMode = 'title' | 'playing' | 'gameover' | 'victory';
export type SluiceLevel = 'low' | 'balanced' | 'high';
export type RouteId = 'north' | 'south';
export type SeasonType = 'dry' | 'trade' | 'monsoon' | 'festival';
export type AqueductId = 'west' | 'central' | 'east';

export type ConceptId =
  | 'silt'
  | 'monsoon'
  | 'reroute'
  | 'withered'
  | 'festival'
  | 'stepwell';

export interface Point2D {
  x: number;
  y: number;
}

export interface AqueductState {
  id: AqueductId;
  name: string;
  points: Point2D[];
  silt: number; // 0..100 (>=70 blocks flow)
  overflowing: boolean;
  blocked: boolean;
  basinMoisture: number; // 0..100 (<25 withers linked terrace)
  linkedTerraceId: AqueductId;
  linkedStepwellId: string;
}

export interface TerraceState {
  id: AqueductId;
  name: string;
  x: number;
  y: number;
  withered: boolean;
  health: number; // 0..100
}

export type BuildSiteKind = 'stepwell' | 'artisan' | 'guild' | 'fortress' | 'temple';

export interface BuildSiteState {
  id: string;
  name: string;
  kind: BuildSiteKind;
  x: number;
  y: number;
  level: number; // 0 = empty plot, 1..3 = built/upgraded
  maxLevel: number;
  baseCost: number;
  linkedAqueduct?: AqueductId;
  description: string;
  realWorldNote: string;
}

export interface RoadState {
  id: RouteId;
  name: string;
  points: Point2D[];
  paved: boolean;
  disrupted: boolean;
  disruptTimer: number;
}

export interface CaravanState {
  id: number;
  routeId: RouteId;
  progress: number; // 0..1 along route
  speed: number;
  cargo: 'horses' | 'spices' | 'diamonds';
  goldValue: number;
  stalled: boolean;
}

export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  goalText: string;
  focusTarget?: { x: number; y: number };
}

export interface ConceptWizardContent {
  id: ConceptId;
  tag: string;
  title: string;
  plainEnglish: string;
  whatToDo: string;
  realWorld: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  realWorld: string;
}

export interface SimSnapshot {
  screen: ScreenMode;
  paused: boolean;
  endlessMode: boolean;
  year: number;
  seasonIndex: number; // 0..3
  season: SeasonType;
  seasonName: string;
  seasonProgress: number; // 0..1
  gold: number;
  grain: number;
  horses: number;
  morale: number;
  prosperity: number; // 0..100
  score: number;
  caravansDelivered: number;
  festivalsHosted: number;
  siltClearedCount: number;
  sluiceLevel: SluiceLevel;
  activeRoute: RouteId;
  aqueducts: AqueductState[];
  terraces: TerraceState[];
  sites: BuildSiteState[];
  roads: Record<RouteId, RoadState>;
  caravans: CaravanState[];
  tutorialActive: boolean;
  tutorialStepIndex: number;
  activeConcept: ConceptId | null;
  activeAlert: { text: string; severity: 'warn' | 'info' } | null;
  festivalFxTimer: number;
  endReason: string;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    player: {
      gold: number;
      grain: number;
      horses: number;
      morale: number;
      prosperity: number;
    };
    year: number;
    season: SeasonType;
    sluiceLevel: SluiceLevel;
    activeRoute: RouteId;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  restart(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

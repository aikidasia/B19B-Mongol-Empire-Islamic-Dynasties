export type Direction = 'N' | 'E' | 'S' | 'W';

export type TileKind =
  | 'empty'
  | 'river'
  | 'intake'
  | 'canal'
  | 'sluice'
  | 'farm'
  | 'city'
  | 'library'
  | 'observatory'
  | 'hospital';

export type CanalShape = 'straight' | 'elbow' | 'tee' | 'cross';

export type ToolMode = 'route' | 'dredge' | 'reinforce';

export type InstitutionKey = 'library' | 'observatory' | 'hospital';

export type WeatherState = 'normal' | 'drought';

export interface GridTile {
  col: number;
  row: number;
  kind: TileKind;
  shape?: CanalShape;
  /** Clockwise 90-degree steps: 0, 1, 2, 3 */
  rotation: number;
  /** For sluice gates: true = open, false = closed for water rationing */
  sluiceOpen: boolean;
  /** Reinforced stone channel cuts silt buildup by 65% */
  reinforced: boolean;
  /** 0 to 100. At 100, canal is blocked and stops downstream water. */
  silt: number;
  blocked: boolean;
  /** Currently receiving pressurized Tigris water */
  watered: boolean;
  /** Connected to river, but starved of pressure during a Drought */
  lowPressure: boolean;
  /** Distance from nearest river intake for flow animation & priority */
  flowDist: number;
  /** For farms: 0..1 temporary yield penalty when unwatered */
  yieldPenalty: number;
  /** For institutions/cities: seconds remaining in grace period after losing water */
  graceTimer: number;
  /** Whether this destination was watered before losing flow */
  hadWater: boolean;
  /** Friendly name for tooltips/labels */
  label: string;
}

export interface InstitutionState {
  key: InstitutionKey;
  name: string;
  col: number;
  row: number;
  level: number; // 0..3
  maxLevel: number;
  watered: boolean;
  inGrace: boolean;
  graceRemaining: number;
}

export interface DredgeShip {
  id: number;
  col: number;
  row: number;
  x: number;
  y: number;
  targetCol: number;
  targetRow: number;
  angle: number;
  workingTimer: number;
}

export interface EduPopupData {
  id: string;
  kicker: string;
  title: string;
  body: string;
  vocab: string;
}

export interface TutorialStep {
  index: number;
  title: string;
  desc: string;
  highlightTile?: { col: number; row: number };
  highlightButtonId?: string;
  requiresContinue?: boolean;
}

export interface SimSnapshot {
  screen: 'title' | 'playing' | 'gameover' | 'victory';
  score: number;
  treasury: number;
  incomePerSec: number;
  population: number;
  peakPopulation: number;
  popDeltaPerSec: number;
  wisdom: number; // 0..100
  weather: WeatherState;
  weatherTimer: number;
  flowUsed: number;
  flowCapacity: number;
  dredgeShips: number;
  canalsDredged: number;
  elapsedSeconds: number;
  tool: ToolMode;
  tutorialActive: boolean;
  tutorialStep: number;
  pausedByModal: boolean;
  endlessMode: boolean;
  wateredFarms: number;
  wateredCities: number;
  wateredInstitutions: number;
  blockedCount: number;
}

export interface GameHandle {
  state: {
    screen: string;
    score: number;
    lives: number;
    player: { x: number; y: number };
    treasury: number;
    population: number;
    wisdom: number;
    weather: WeatherState;
    tutorialStep: number;
    wateredFarms: number;
    wateredInstitutions: number;
    blockedCount: number;
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(skipTutorial?: boolean): void;
  clickTile(col: number, row: number): void;
  setTool(tool: ToolMode): void;
  fundInstitution(key: InstitutionKey): boolean;
  buyDredgeShip(): boolean;
  triggerDrought(): void;
  triggerSiltDemo(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

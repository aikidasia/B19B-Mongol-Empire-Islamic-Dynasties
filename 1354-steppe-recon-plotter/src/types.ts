export type TerrainType = 'steppe' | 'ridge' | 'river' | 'ford' | 'shelter';
export type WeatherType = 'clear' | 'wind' | 'storm';
export type UnitSide = 'ally' | 'enemy';
export type AllyRole = 'vanguard' | 'center' | 'rear';
export type EnemyRole = 'north_screen' | 'center_lure' | 'south_flank';
export type OrderType = 'hold' | 'march' | 'forage' | 'shelter' | 'counter';
export type InteractionMode = 'march' | 'recon' | 'forage' | 'shelter' | 'courier' | 'counter';

export interface GridCoord {
  col: number; // 0..9 -> A..J
  row: number; // 0..7 -> 1..8
}

export interface QueuedOrder {
  type: OrderType;
  target?: GridCoord;
  deliverOnDay: number;
  viaCourier?: boolean;
}

export interface Unit {
  id: string;
  name: string;
  side: UnitSide;
  role: AllyRole | EnemyRole;
  col: number;
  row: number;
  renderX: number;
  renderY: number;
  facingDeg: number; // 0 = East, 90 = South, 180 = West, 270 = North
  coneHalfAngleDeg: number;
  baseSightRange: number;
  maxMove: number;
  strength: number; // 0..100
  supply: number; // 0..100
  sheltered: boolean;
  trail: GridCoord[]; // recent tile history
  plannedOrder: QueuedOrder | null;
  pendingOrders: QueuedOrder[]; // delayed by communication lag
}

export interface IntelMarker {
  enemyId: string;
  label: string;
  col: number;
  row: number;
  headingDeg: number;
  spottedDay: number;
  isLive: boolean;
  isDecoy?: boolean;
}

export interface CourierFlight {
  id: string;
  fromCol: number;
  fromRow: number;
  toCol: number;
  toRow: number;
  progress: number; // 0..1 animation
  intercepted: boolean;
  kind: 'pigeon' | 'rider';
}

export interface ConceptEntry {
  id: string;
  tag: string;
  title: string;
  body: string;
  realWorld: string;
}

export interface TutorialStep {
  title: string;
  body: string;
  tip: string;
  focusArea?: 'map' | 'units' | 'actions' | 'advance';
}

export interface GlossaryEntry {
  term: string;
  definition: string;
  realWorld: string;
}

export interface SimLogEntry {
  day: number;
  text: string;
  tone: 'info' | 'good' | 'warn' | 'alert';
}

export interface GameSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  day: number;
  maxDays: number;
  cohesion: number;
  score: number;
  highScore: number;
  intelCount: number;
  weather: WeatherType;
  nextWeather: WeatherType;
  outcome: 'none' | 'victory' | 'defeat';
  outcomeReason: string;
  lives: number;
  player: { col: number; row: number; coord: string };
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  advanceDay(): void;
  selectUnit(id: string): void;
  startGame(withTutorial?: boolean): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

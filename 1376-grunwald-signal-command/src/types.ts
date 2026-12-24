export type ScreenMode = 'title' | 'playing' | 'gameover';

export type OrderType = 'ADVANCE' | 'HOLD' | 'FEINT' | 'RALLY';

export type TerrainType = 'field' | 'woods' | 'marsh';

export type FactionType = 'polish' | 'lithuanian' | 'allied';

export interface Vec2 {
  x: number; // Normalized 0..1 map coordinates
  y: number;
}

export interface BannerConfig {
  id: string;
  name: string;
  shortName: string;
  faction: FactionType;
  emblemKey: string;
  position: Vec2;
  terrain: TerrainType;
  waypoints: Vec2[]; // Path from Command Tent to Banner
  isReserve?: boolean;
  defaultOrder: OrderType;
}

export interface BannerState extends BannerConfig {
  cohesion: number; // 0..100 (morale / strength)
  comms: number; // 0..100 (signal freshness)
  order: OrderType;
  routed: boolean;
  engaged: boolean;
  feintActive: boolean;
  feintTimer: number;
  reserveCommitted: boolean;
  lastOrderFlash: number;
  damageFlash: number;
  offsetY: number; // Visual push forward/back on map (-0.06..+0.06)
}

export interface RivalState {
  id: string;
  name: string;
  targetBannerId: string;
  homePos: Vec2;
  pos: Vec2;
  strength: number; // 0..100
  pressure: number; // Attack intensity multiplier
  active: boolean;
  routed: boolean;
  luredByFeint: boolean;
  hiddenInFog: boolean;
  damageFlash: number;
}

export interface CourierState {
  id: number;
  targetBannerId: string;
  order: OrderType;
  waypoints: Vec2[];
  progress: number; // 0..1 outbound, then returning 1..0
  returning: boolean;
  pos: Vec2;
  facingRight: boolean;
  dashing: boolean;
  dashTimer: number;
  currentTerrain: TerrainType;
}

export interface FogBank {
  id: number;
  x: number;
  y: number;
  rx: number;
  ry: number;
  vx: number;
  vy: number;
  alpha: number;
  targetAlpha: number;
}

export interface TacticalWindow {
  id: 'flank_feint' | 'reserve_commit';
  title: string;
  bannerId: string;
  requiredOrder: OrderType;
  step: 1 | 2; // For flank_feint: step 1 = FEINT, step 2 = RALLY
  timeRemaining: number;
  duration: number;
  completed: boolean;
  failed: boolean;
}

export interface PhaseConfig {
  index: number;
  title: string;
  shortTitle: string;
  duration: number;
  fogIntensity: number;
  enemyPressure: number;
  courierCount: number;
  activeRivals: string[];
}

export interface BriefingTopic {
  id: string;
  eyebrow: string;
  title: string;
  body: string;
  tip: string;
  realWorld: string;
}

export interface FloatingCallout {
  id: number;
  x: number;
  y: number;
  text: string;
  color: string;
  age: number;
  maxAge: number;
}

export interface GameStateSnapshot {
  screen: ScreenMode;
  score: number;
  lives: number; // Active standing banners count
  phaseIndex: number;
  phaseTitle: string;
  phaseProgress: number;
  phaseTimeLeft: number;
  availableCouriers: number;
  maxCouriers: number;
  dashStamina: number;
  selectedBannerId: string | null;
  paused: boolean;
  victory: boolean;
  tutorialStep: number; // 0..4, 4 = done
  activeBriefing: BriefingTopic | null;
  activeWindow: TacticalWindow | null;
  ordersDelivered: number;
  dashesUsed: number;
  windowsHit: number;
  highScore: number;
  player: {
    selectedBannerId: string | null;
    availableCouriers: number;
    dashStamina: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startBattle(): void;
  dismissBriefing(): void;
  selectBanner(bannerId: string): void;
  dispatchOrder(bannerId: string, order: OrderType): boolean;
  triggerSpeedDash(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

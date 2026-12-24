export type PortId =
  | 'kilwa'
  | 'mombasa'
  | 'sofala'
  | 'aden'
  | 'muscat'
  | 'cambay'
  | 'calicut';

export type GoodId = 'ivory' | 'gold' | 'cotton' | 'ceramics';

export type MonsoonSeason = 'kusi' | 'kaskazi';

export type WindAlignment = 'tailwind' | 'crosswind' | 'headwind';

export type RationLevel = 'standard' | 'generous';

export type ConceptId =
  | 'wind_reversal'
  | 'beacon_dim'
  | 'storm_scramble'
  | 'harbor_upgrades'
  | 'annual_fair';

export interface PortDef {
  id: PortId;
  name: string;
  region: 'swahili' | 'overseas';
  subtitle: string;
  nx: number; // normalized X on chart [0..1]
  ny: number; // normalized Y on chart [0..1]
  hasBeacon: boolean;
  exports: GoodId[];
  demands: GoodId[];
  buyPrices: Record<GoodId, number>;
  sellPrices: Record<GoodId, number>;
}

export interface GoodDef {
  id: GoodId;
  name: string;
  icon: string;
  originNote: string;
  baseWeight: number;
}

export interface Dhow {
  id: string;
  name: string;
  status: 'docked' | 'sailing' | 'storm';
  portId: PortId;
  originId: PortId;
  destId: PortId;
  progress: number; // 0..1
  voyageDuration: number; // seconds
  cargo: GoodId | null;
  cargoUnits: number;
  cargoCostPaid: number;
  expectedRevenue: number;
  water: number; // 0..100
  morale: number; // 0..100
  sailDurability: number; // 0..100
  rationLevel: RationLevel;
  windAlignment: WindAlignment;
  stormChecked: boolean;
}

export interface Storm {
  id: string;
  nx: number;
  ny: number;
  vx: number;
  vy: number;
  radius: number; // normalized radius
  ttl: number;
}

export interface ActiveStormEvent {
  dhowId: string;
  dhowName: string;
  cargoName: string;
  nearLitBeacon: boolean;
  waterAvailable: number;
  sailDurability: number;
  canSendPilot: boolean;
}

export interface UpgradeLevels {
  warehouse: number; // 1..3
  lighthouse: number; // 1..3
  shipwright: number; // 1..3
}

export interface FairSummary {
  year: number;
  voyagesCompleted: number;
  profitEarned: number;
  beaconsLitCount: number;
  stormsSurvived: number;
  bonusCoins: number;
  bonusRep: number;
  grade: 'A' | 'B' | 'C';
  insight: string;
  milestoneReached: boolean;
}

export interface SimSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  coins: number;
  reputation: number;
  year: number;
  season: MonsoonSeason;
  seasonTimer: number;
  seasonLength: number;
  speedMultiplier: number;
  paused: boolean;
  beacons: Record<PortId, number>; // 0..100 fuel
  upgrades: UpgradeLevels;
  dhows: Dhow[];
  storms: Storm[];
  activeStorm: ActiveStormEvent | null;
  voyagesCompletedTotal: number;
  bestWealth: number;
  tutorialStep: number; // 0..3 active, -1 done
  seenConcepts: ConceptId[];
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    player: {
      coins: number;
      reputation: number;
      year: number;
      season: MonsoonSeason;
      dhows: number;
    };
    [key: string]: unknown;
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

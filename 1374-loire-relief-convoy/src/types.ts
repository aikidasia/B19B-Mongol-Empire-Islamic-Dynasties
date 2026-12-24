export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';
export type CargoType = 'grain' | 'livestock';
export type HazardType = 'clear' | 'fog' | 'flood';
export type WindCategory = 'tailwind' | 'crosswind' | 'headwind';

export interface Point2D {
  x: number;
  y: number;
}

export interface UpgradeState {
  hullLevel: number;       // 0..3 (+2 max HP per level)
  sounderLevel: number;    // 0..1 (reveals snags & patrols in fog)
  mooringLevel: number;    // 0..1 (slows flood crates & +15 bonus coin)
  signalLevel: number;     // 0..1 (-35% escort cooldown & +4s screen duration)
}

export interface UpgradeConfig {
  id: keyof UpgradeState;
  name: string;
  maxLevel: number;
  costs: number[];
  description: string;
  realWorld: string;
}

export const UPGRADE_CONFIGS: UpgradeConfig[] = [
  {
    id: 'hullLevel',
    name: 'Reinforced Oak Hulls',
    maxLevel: 3,
    costs: [45, 75, 110],
    description: 'Thick oak planking adds +2 Hull HP to every barge so convoys survive riverbank archer volleys.',
    realWorld: 'Real fleets invest profits into stronger vessels to lower cargo loss rates.',
  },
  {
    id: 'sounderLevel',
    name: 'Lead-Line Sounder',
    maxLevel: 1,
    costs: [55],
    description: 'Weighted depth lines reveal hidden river snags and rival patrols clearly even inside thick fog banks.',
    realWorld: 'River pilots dropped marked lead weights to measure water depth and map hidden shoals.',
  },
  {
    id: 'mooringLevel',
    name: 'Heavy Mooring Chains',
    maxLevel: 1,
    costs: [50],
    description: 'Slows flood-swept supply crates by 50% and increases rescue rewards by +15 Coin.',
    realWorld: 'Ports use heavy chains and bollards to keep cargo secure during seasonal snowmelt surges.',
  },
  {
    id: 'signalLevel',
    name: 'Signal Flags & Relay',
    maxLevel: 1,
    costs: [60],
    description: 'Cuts Escort Ferry recharge time by 35% and extends bastille screening by +4 seconds.',
    realWorld: 'Fast visual signaling lets land escorts and river vessels coordinate timing from afar.',
  },
];

export interface WindState {
  angleDeg: number;        // 0 = North, 90 = East (ideal upstream!), 180 = South, 270 = West (headwind)
  strength: number;        // 0.4 .. 1.6
  category: WindCategory;
  label: string;
  nextAngleDeg: number;
  timeToShift: number;
}

export interface HudSnapshot {
  screen: GameScreen;
  granary: number;          // 0..100
  deliveries: number;
  quota: number;
  coins: number;
  totalCoinsEarned: number;
  cratesRescued: number;
  score: number;
  hazard: HazardType;
  hazardTimer: number;
  wind: WindState;
  selectedLane: number;     // 0=North, 1=Center, 2=South
  overloadEnabled: boolean;
  grainCooldown: number;
  livestockCooldown: number;
  escortCooldown: number;
  escortMaxCooldown: number;
  upgrades: UpgradeState;
  paused: boolean;
  canAffordAnyUpgrade: boolean;
}

export interface PersistentRecord {
  bestScore: number;
  victories: number;
  bestDeliveries: number;
}

export const MAP_W = 2048;
export const MAP_H = 1024;

// Three navigable river channels across the Loire map (left staging wharf -> right Orléans piers)
export const RIVER_LANES: Point2D[][] = [
  // Lane 0: North Channel (above both islands)
  [
    { x: 250, y: 495 },
    { x: 540, y: 505 },
    { x: 860, y: 452 },
    { x: 1200, y: 438 },
    { x: 1520, y: 486 },
    { x: 1785, y: 545 },
  ],
  // Lane 1: Center Channel (threads cleanly between the two islands)
  [
    { x: 250, y: 552 },
    { x: 560, y: 565 },
    { x: 820, y: 555 },
    { x: 1055, y: 515 },
    { x: 1350, y: 545 },
    { x: 1580, y: 552 },
    { x: 1785, y: 560 },
  ],
  // Lane 2: South Channel (below both islands)
  [
    { x: 250, y: 610 },
    { x: 560, y: 622 },
    { x: 890, y: 622 },
    { x: 1220, y: 602 },
    { x: 1540, y: 604 },
    { x: 1785, y: 582 },
  ],
];

export interface BastilleConfig {
  id: string;
  name: string;
  x: number;
  y: number;
  bank: 'north' | 'south';
  range: number;
  roadStart: Point2D;
}

export const BASTILLES: BastilleConfig[] = [
  {
    id: 'saint_prive',
    name: 'Bastille Saint-Privé',
    x: 665,
    y: 735,
    bank: 'south',
    range: 235,
    roadStart: { x: 230, y: 745 },
  },
  {
    id: 'saint_laurent',
    name: 'Bastille Saint-Laurent',
    x: 1045,
    y: 325,
    bank: 'north',
    range: 235,
    roadStart: { x: 230, y: 295 },
  },
  {
    id: 'tourelles',
    name: 'Bastille des Tourelles',
    x: 1455,
    y: 715,
    bank: 'south',
    range: 240,
    roadStart: { x: 230, y: 745 },
  },
];

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    granary: number;
    deliveries: number;
    quota: number;
    coins: number;
    hazard: HazardType;
    activeBarges: number;
    paused: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(skipTutorial?: boolean): void;
  dispatchBarge(type: CargoType): boolean;
  triggerHazard(type: HazardType): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

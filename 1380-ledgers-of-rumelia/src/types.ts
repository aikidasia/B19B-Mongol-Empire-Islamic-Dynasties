export type Season = 'Spring' | 'Summer' | 'Autumn' | 'Winter';
export type TaxLevel = 'low' | 'balanced' | 'high';
export type RoadCondition = 'intact' | 'worn' | 'washed_out';
export type RationLevel = 'lean' | 'standard' | 'full';
export type LedgerTab = 'taxes' | 'roads' | 'garrisons' | 'granary';
export type ScreenState = 'title' | 'playing' | 'victory' | 'gameover';

export type ConceptId =
  | 'timar_tax'
  | 'roads_roi'
  | 'garrison_rotation'
  | 'winter_blizzard'
  | 'spring_recovery'
  | 'granary_rationing';

export interface TimarVillage {
  id: string;
  name: string;
  region: 'Bithynia' | 'Rumelia';
  u: number; // Normalized map X (0..1)
  v: number; // Normalized map Y (0..1)
  baseTax: number;
  baseHarvest: number;
  taxLevel: TaxLevel;
  morale: number; // 0..100
  fertility: number; // 0.55..1.15
  connectedRoadIds: string[];
}

export interface ImperialRoad {
  id: string;
  name: string;
  fromId: string;
  toId: string;
  bridgeU: number;
  bridgeV: number;
  condition: RoadCondition;
  repairedThisSeason: boolean;
}

export interface FrontierGarrison {
  id: string;
  name: string;
  u: number;
  v: number;
  readiness: number; // 0..100
  rotatedThisSeason: boolean;
  supplyRoadId: string;
}

export interface SeasonReport {
  season: Season;
  year: number;
  taxCollected: number;
  roadEfficiencyPct: number;
  harvestGained: number;
  grainConsumed: number;
  moraleDelta: number;
  securityDelta: number;
  blizzardActive: boolean;
  headline: string;
  details: string;
}

export interface ProjectedTurnSummary {
  estTax: number;
  roadEfficiencyPct: number;
  estHarvest: number;
  estConsumption: number;
  netGrain: number;
  isWinter: boolean;
  blizzardStall: boolean;
  guildDispatchesLeft: number;
}

export interface SimState {
  screen: ScreenState;
  year: number;
  seasonIndex: number; // 0=Spring, 1=Summer, 2=Autumn, 3=Winter
  turn: number;
  endlessMode: boolean;
  treasury: number; // Silver Akce
  granary: number; // Bushels of grain
  peasantMorale: number; // 0..100 average
  frontierSecurity: number; // 0..100
  peasantRations: RationLevel;
  soldierRations: RationLevel;
  guildDispatchesLeft: number;
  blizzardActive: boolean;
  score: number;
  bestScore: number;
  yearsCompleted: number;
  villages: TimarVillage[];
  roads: ImperialRoad[];
  garrisons: FrontierGarrison[];
  seenConcepts: ConceptId[];
  tutorialCompleted: boolean;
  lastReport: SeasonReport | null;
  endReason: string;
}

export interface SavePayload {
  schemaVersion: number;
  state: SimState;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    year: number;
    season: Season;
    turn: number;
    treasury: number;
    granary: number;
    peasantMorale: number;
    frontierSecurity: number;
    blizzardActive: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  advanceSeason(): void;
  startGame(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

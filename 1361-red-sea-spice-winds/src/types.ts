export type ScreenMode = 'title' | 'playing' | 'ledger' | 'gameover';

export type PortId = 'aydhab' | 'qus' | 'alexandria';

export type VesselKind = 'dhow' | 'caravan' | 'riverboat';

export type MonsoonPhase = 'SW_MONSOON' | 'TRANSITION' | 'NE_MONSOON';

export interface MonsoonState {
  phase: MonsoonPhase;
  label: string;
  directionDeg: number; // compass angle needle points to (0 = North tailwind, 180 = South headwind)
  speedMultiplier: number; // affects dhow travel speed
  stormChance: number; // probability of storm per dhow voyage
  nextMonthForecast: string;
}

export interface CargoLot {
  highValueUnits: number; // Cloves, Cinnamon, Fine Textiles (higher ducat value per unit)
  lowValueUnits: number;  // Black Pepper, Raw Cotton (lower ducat value per unit)
}

export interface Vessel {
  id: number;
  kind: VesselKind;
  progress: number; // 0..1 along its route polyline
  baseDurationSec: number; // nominal travel time in simulation seconds
  elapsedSec: number;
  cargo: CargoLot;
  delayedByStorm: boolean;
  jettisoned: boolean;
  stormChecked: boolean;
}

export interface StormEvent {
  vesselId: number;
  highValueUnits: number;
  lowValueUnits: number;
  jettisonLossUnits: number;
  weatherRepairFee: number;
}

export interface SeasonLedger {
  season: number;
  grossRevenue: number;
  dhowCharters: number;
  caravanWages: number;
  riverboatTolls: number;
  customsDuties: number;
  stormAndSpoilageLosses: number;
  netProfit: number;
  unitsCleared: number;
  efficiencyScore: number; // 0..100
  grade: 'S' | 'A' | 'B' | 'C';
  unlockedToolId: ToolId | null;
}

export type ToolId = 'manifest' | 'customs_seal' | 'almanac';

export interface ToolUnlocks {
  manifest: boolean;     // Season 2: +15% caravan capacity & detailed value breakdown
  customs_seal: boolean; // Season 3: lowers Alexandria tariff from 15% to 10%
  almanac: boolean;      // Season 4: shows next-month monsoon & storm forecast on Wind Dial
}

export type ConceptId =
  | 'monsoon_dial'
  | 'port_storage'
  | 'storm_jettison'
  | 'customs_duties'
  | 'annual_ledger';

export interface PortStock {
  aydhab: CargoLot;
  qus: CargoLot;
  alexandriaClearedSeason: number;
  alexandriaClearedTotal: number;
}

export interface SaveData {
  schemaVersion: number;
  bestTreasury: number;
  bestEfficiency: number;
  seasonsCompleted: number;
  activeRun: {
    season: number;
    month: number;
    treasury: number;
    unlocks: ToolUnlocks;
    seenConcepts: ConceptId[];
    tutorialDone: boolean;
  } | null;
}

export interface GameHandle {
  state: {
    screen: ScreenMode;
    score: number;
    lives: number;
    treasury: number;
    season: number;
    month: number;
    monthName: string;
    speed: 0 | 1 | 2;
    efficiency: number;
    monsoon: MonsoonState;
    aydhabStock: number;
    qusStock: number;
    alexandriaCleared: number;
    activeVessels: number;
    tutorialStep: number;
    tutorialDone: boolean;
    activeStorm: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  dispatchDhow(): boolean;
  dispatchCaravan(): boolean;
  dispatchRiverboat(): boolean;
  resolveStorm(choice: 'jettison' | 'weather'): void;
  advanceToLedger(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

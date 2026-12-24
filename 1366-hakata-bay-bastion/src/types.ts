export type ScreenState = 'title' | 'playing' | 'gameover' | 'victory';

export type TileTerrain = 'sea' | 'shoal' | 'beach' | 'inland' | 'quarry';

export type SectorId = 'imazu' | 'meinohama' | 'hakozaki' | 'kashii';

export type ClanId = 'shoni' | 'otomo' | 'shimazu';

export type ToolMode = 'build' | 'repair' | 'assign';

export type TideState = 'calm' | 'rising' | 'rough';

export type UpgradeId = 'masonry' | 'beacons' | 'roads';

export interface GridTile {
  col: number;
  row: number;
  terrain: TileTerrain;
  sectorId: SectorId;
  hasWall: boolean;
  wallHp: number;
  wallMaxHp: number;
  wallLevel: number;
  quarryBoostTimer: number;
}

export interface SectorDef {
  id: SectorId;
  name: string;
  subtitle: string;
  startCol: number;
  endCol: number;
  beachRows: Record<number, number>; // col -> row of coastal landing beach
  quarryCol: number;
  quarryRow: number;
  bannerCol: number;
}

export interface SectorRuntime {
  id: SectorId;
  fortified: boolean;
  medalAwarded: boolean;
  sealedCount: number;
  totalBeaches: number;
  patrolStrength: number; // 0..100
  incomingThreat: boolean;
}

export interface ClanDef {
  id: ClanId;
  name: string;
  title: string;
  monFrame: number;
  monIconPath: string;
  accentColor: string;
  accentHex: number;
  traitName: string;
  traitSummary: string;
  costMultiplier: number;
  repairMultiplier: number;
  arrowDamage: number;
  arrowCooldown: number;
  damageReduction: number;
  patrolBonus: number;
}

export interface ClanRuntime {
  id: ClanId;
  sectorId: SectorId | null;
  marchTimer: number; // >0 while redeploying along coastal road
  fireCooldown: number;
}

export interface UpgradeDef {
  id: UpgradeId;
  name: string;
  maxLevel: number;
  baseMedalCost: number;
  description: string;
  realWorldNote: string;
}

export interface WaveDef {
  waveNumber: number;
  year: number;
  title: string;
  description: string;
  targetSectors: SectorId[];
  shipCount: number;
  shipHp: number;
  shipSpeed: number;
  shipDamage: number;
  spawnInterval: number;
  hasRoughTide: boolean;
  roughTideDelay: number;
}

export interface FleetShip {
  id: number;
  sectorId: SectorId;
  targetCol: number;
  targetRow: number;
  x: number; // grid-space col float
  y: number; // grid-space row float
  hp: number;
  maxHp: number;
  speed: number;
  damage: number;
  isHeavy: boolean;
  attackCooldown: number;
  state: 'approaching' | 'engaging' | 'sinking';
  hitFlash: number;
}

export interface TutorialStep {
  id: string;
  stepNumber: number;
  title: string;
  body: string;
  vocabTerm?: string;
  vocabDef?: string;
  actionHint: string;
  highlightType: 'beach' | 'clan' | 'quarry' | 'wave' | 'none';
}

export interface EduPopup {
  id: string;
  title: string;
  subtitle: string;
  body: string;
  vocabTerm: string;
  vocabDef: string;
  realWorldLink: string;
}

export interface GlossaryEntry {
  term: string;
  pronunciation?: string;
  definition: string;
  inGameRole: string;
}

export interface SaveData {
  schemaVersion: number;
  highScore: number;
  bestWave: number;
  victories: number;
}

export interface GameStateSnapshot {
  screen: ScreenState;
  score: number;
  lives: number; // Coastal integrity 0..100
  year: number;
  wave: number;
  totalWaves: number;
  phase: 'build' | 'combat';
  phaseTimer: number;
  stone: number;
  stoneIncome: number;
  stoneUpkeep: number;
  netStoneRate: number;
  patrolCoverage: number;
  medals: number;
  totalMedalsEarned: number;
  tide: TideState;
  tideTimer: number;
  wallsBuilt: number;
  totalBeaches: number;
  sectorsFortified: number;
  shipsRepelled: number;
  activeShips: number;
  selectedTool: ToolMode;
  selectedClanId: ClanId | null;
  tutorialActive: boolean;
  tutorialStepIndex: number;
  upgrades: Record<UpgradeId, number>;
  paused: boolean;
  player: {
    sector: SectorId;
    wallsBuilt: number;
    medals: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startCampaign(): void;
  skipTutorial(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

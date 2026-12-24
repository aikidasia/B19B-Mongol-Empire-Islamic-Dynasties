export type ScreenState = 'title' | 'playing' | 'gameover';
export type PhaseState = 'build' | 'combat' | 'victory' | 'defeat';
export type ElevationTier = 'keep' | 'high' | 'mid' | 'low';
export type WagonKind = 'crossbow' | 'cannon';
export type EnemyKind = 'foot' | 'rider' | 'knight';
export type ToolMode = 'crossbow' | 'cannon' | 'select' | 'repair' | 'redeploy';

export type ConceptId =
  | 'high_ground'
  | 'chaining'
  | 'crossfire'
  | 'redeploy'
  | 'hand_cannon'
  | 'cavalry_gaps'
  | 'breach_counter';

export interface AxialCoord {
  q: number;
  r: number;
}

export interface HexTile {
  key: string;
  q: number;
  r: number;
  elevation: ElevationTier;
  x: number;
  y: number;
  isSpawn?: boolean;
  spawnDir?: number;
}

export interface WagonUnit {
  id: string;
  kind: WagonKind;
  q: number;
  r: number;
  hexKey: string;
  /** Facing direction index 0..5 (0 = East/0°, 1 = SE/60°, 2 = SW/120°, 3 = W/180°, 4 = NW/240°, 5 = NE/300°) */
  facing: number;
  hp: number;
  maxHp: number;
  baseMaxHp: number;
  chainCount: number;
  cooldown: number;
  elevation: ElevationTier;
  sprite?: Phaser.GameObjects.Image;
}

export interface EnemyUnit {
  id: string;
  kind: EnemyKind;
  x: number;
  y: number;
  q: number;
  r: number;
  hp: number;
  maxHp: number;
  speed: number;
  armor: number; // fraction damage reduction vs crossbow (0..0.6)
  damage: number;
  attackCooldown: number;
  slowTimer: number;
  reward: number;
  path: AxialCoord[];
  pathIndex: number;
  angle: number;
  sprite?: Phaser.GameObjects.Image;
}

export interface Projectile {
  id: string;
  kind: WagonKind;
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetId: string;
  damage: number;
  armorPiercing: boolean;
  isCrossfire: boolean;
  life: number;
}

export interface ConceptCard {
  id: ConceptId;
  kicker: string;
  title: string;
  body: string;
  realWorld: string;
}

export interface TutorialStep {
  index: number;
  title: string;
  text: string;
  highlightHexes?: string[];
  requiredAction: 'place_first' | 'chain_second' | 'rotate_or_check' | 'start_wave';
}

export interface WaveSpawnGroup {
  kind: EnemyKind;
  count: number;
  interval: number;
  delay: number;
  spawnIndex: number;
}

export interface WaveDefinition {
  waveNumber: number;
  title: string;
  reward: number;
  groups: WaveSpawnGroup[];
  introConcept?: ConceptId;
}

export interface HudSnapshot {
  screen: ScreenState;
  phase: PhaseState;
  wave: number;
  maxWaves: number;
  keepHp: number;
  keepMaxHp: number;
  supply: number;
  score: number;
  counterCharge: number;
  activeTool: ToolMode;
  showArcs: boolean;
  cannonUnlocked: boolean;
  selectedWagon: {
    id: string;
    kind: WagonKind;
    hp: number;
    maxHp: number;
    elevation: ElevationTier;
    chainCount: number;
    facingDeg: number;
  } | null;
  stats: {
    crossfireHits: number;
    maxChainLinks: number;
    highGroundShots: number;
    enemiesDefeated: number;
  };
}

export interface SaveData {
  schemaVersion: number;
  bestScore: number;
  wavesBest: number;
  tutorialDone: boolean;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    phase: PhaseState;
    score: number;
    lives: number;
    wave: number;
    supply: number;
    wagonCount: number;
    enemyCount: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  startWave(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

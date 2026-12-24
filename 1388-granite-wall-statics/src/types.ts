export type BlockType = 'heavy' | 'medium' | 'drain' | 'capstone';
export type ToolMode = BlockType | 'erase';
export type CameraMode = 'side' | 'orbit';
export type GameScreen = 'title' | 'playing' | 'gameover';

export interface BlockProps {
  id: BlockType;
  label: string;
  mass: number;
  friction: number;
  color: number;
  description: string;
}

export const BLOCK_CATALOG: Record<BlockType, BlockProps> = {
  heavy: {
    id: 'heavy',
    label: 'Heavy Base Granite',
    mass: 3.0,
    friction: 0.78,
    color: 0xa39582,
    description: 'Dense foundation blocks that anchor the lower wall and resist sliding.',
  },
  medium: {
    id: 'medium',
    label: 'Medium Coursed Stone',
    mass: 1.8,
    friction: 0.72,
    color: 0xc2b29b,
    description: 'Uniform cleft granite laid in staggered horizontal courses.',
  },
  drain: {
    id: 'drain',
    label: 'Drainage Channel',
    mass: 1.25,
    friction: 0.56,
    color: 0x7ea1ab,
    description: 'Carved stone weep-hole channel that vents trapped rainwater safely.',
  },
  capstone: {
    id: 'capstone',
    label: 'Chevron Capstone',
    mass: 1.0,
    friction: 0.68,
    color: 0xdfd0b4,
    description: 'Lighter dressed granite crown stone with decorative chevron frieze.',
  },
};

export interface BlockStatics {
  row: number;
  col: number;
  type: BlockType;
  stress: number;        // 0..1.5+ (>0.55 soft red glow, >1.0 failure)
  gravityForce: number;  // downward load carried
  outwardThrust: number; // outward lateral push (from batter lean + water)
  frictionForce: number; // resisting friction
  waterPressure: number; // local hydrostatic pressure behind this row
  supported: boolean;
  topHeavy: boolean;
  failed: boolean;
}

export interface WallAnalysis {
  blocks: BlockStatics[];
  blockMap: Map<string, BlockStatics>;
  blockCount: number;
  maxCourseReached: number; // 1-indexed height reached
  baseWidth: number;
  topWidth: number;
  batterAngleDeg: number;   // average inward slope angle in degrees
  cogX: number;             // center of gravity X in grid columns
  cogY: number;             // center of gravity Y in grid rows
  stabilityScore: number;   // 0..100
  maxStress: number;
  drainCount: number;
  waterLevelRows: number;   // height of pooled water behind wall during rain
  failedCount: number;
  advisorMessage: string;
  advisorTone: 'info' | 'good' | 'danger';
}

export interface ConceptDefinition {
  id: string;
  kicker: string;
  title: string;
  body: string;
  plainWords: string;
}

export interface StageConfig {
  id: number;
  name: string;
  shortName: string;
  targetCourses: number;
  minStability: number;
  rainIntensity: number; // 0.35 to 1.0
  rainDurationSec: number;
  unlockedTools: BlockType[];
  autoEnableVectors?: boolean;
  conceptsToIntroduce: string[];
  objectiveSummary: string;
  minDrainsRecommended: number;
}

export interface SaveProgress {
  schemaVersion: number;
  currentStageId: number;
  completedStages: number[];
  seenConcepts: string[];
  tutorialDone: boolean;
  bestStabilityByStage: Record<number, number>;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  lives: number;
  stageId: number;
  cameraMode: CameraMode;
  selectedTool: ToolMode;
  blockCount: number;
  stability: number;
  batterAngleDeg: number;
  maxCourseReached: number;
  rainTesting: boolean;
  rainProgress: number;
  player: { x: number; y: number; z: number };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  loadStarterWall(): void;
  startRainTest(): void;
  setCameraMode(mode: CameraMode): void;
  selectStage(stageId: number): void;
  dismissModal(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

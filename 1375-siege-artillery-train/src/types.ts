export type ScreenState = 'title' | 'logistics' | 'marching' | 'playing' | 'gameover' | 'victory';

export type EduTopicId =
  | 'trajectory'
  | 'corning'
  | 'mud_logistics'
  | 'gabions'
  | 'reposition'
  | 'smoke';

export interface EduTopic {
  id: EduTopicId;
  shortLabel: string;
  title: string;
  body: string;
  realWorld: string;
}

export interface FortSegmentConfig {
  id: string;
  label: string;
  material: 'timber' | 'stone';
  x: number;
  maxHp: number;
  scale: number;
  armor: number; // Minimum impact speed threshold for full damage
  isBattery?: boolean; // Fires return shots
}

export interface StageConfig {
  id: number;
  name: string;
  shortName: string;
  subtitle: string;
  hasLogistics: boolean;
  mudDepth: number; // 0.3 to 1.0
  windAcc: number; // Horizontal acceleration in px/s^2 (negative = headwind)
  tempoSeconds: number;
  defaultShots: number;
  defaultPowderKegs: number;
  defaultGabions: number;
  unlocksGabions: boolean;
  unlocksReposition: boolean;
  unlocksSmoke: boolean;
  smokeCharges: number;
  enemyFireInterval: number; // 0 if no counter-battery fire
  segments: FortSegmentConfig[];
  debrief: string;
}

export interface LogisticsLoad {
  shots: number;
  powderKegs: number;
  gabions: number;
}

export interface SaveData {
  schemaVersion: number;
  unlockedStage: number;
  bestSeals: Record<number, number>;
  bestScore: number;
  seenTopics: EduTopicId[];
  tutorialCompleted: boolean;
}

export interface HudSnapshot {
  screen: ScreenState;
  stageId: number;
  stageName: string;
  breachPct: number;
  tempoRemaining: number;
  tempoMax: number;
  batteryHp: number;
  batteryMaxHp: number;
  ammo: number;
  powderKegs: number;
  gabions: number;
  smokeCharges: number;
  smokeActiveTurns: number;
  repositionCooldown: number;
  angleDeg: number;
  powderPct: number;
  windAcc: number;
  isFiring: boolean;
  score: number;
  shotsFired: number;
  mudShorts: number;
  unlocksGabions: boolean;
  unlocksReposition: boolean;
  unlocksSmoke: boolean;
  tutorialStep: number; // 0 = inactive, 1..4 = active steps
  enemyCountdown: number;
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    stageId: number;
    breachPct: number;
    tempoRemaining: number;
    ammo: number;
    angleDeg: number;
    powderPct: number;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startStage(stageId: number): void;
  fire(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

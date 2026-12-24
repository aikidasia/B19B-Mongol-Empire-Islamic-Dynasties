export type GameScreen = 'title' | 'playing' | 'workshop' | 'gameover' | 'victory';

export interface TrebuchetParams {
  massKg: number;      // Counterweight mass (150 - 2200 kg)
  slingM: number;      // Sling length (2.0 - 6.0 m)
  angleDeg: number;    // Release angle (22 - 64 deg)
}

export interface UpgradeState {
  armTier: number;       // 0..3 -> max safe counterweight mass
  astrolabeTier: number; // 0..2 -> arc prediction visibility in wind/fog
  slingTier: number;     // 0..2 -> energy transfer efficiency
}

export type TargetKind = 'barge' | 'watchtower' | 'wall';

export interface TargetConfig {
  id: string;
  kind: TargetKind;
  label: string;
  xMeters: number;       // Distance from trebuchet fulcrum (meters)
  widthMeters: number;   // Hitbox width in meters
  heightMeters: number;  // Hitbox height in meters
  hp: number;            // Hits required to destroy (1 or 2)
  points: number;        // Engineering points awarded
  isWater: boolean;      // Sits on water (barge) vs shore/island
}

export interface StageConfig {
  id: number;
  name: string;
  subtitle: string;
  windBaseMs: number;    // Positive = tailwind (right), negative = headwind (left)
  windShiftMs: number;   // Random/alternating gust shift between shots
  dragFactor: number;    // Air resistance multiplier (0.0005 calm .. 0.0024 dense fog)
  fogDensity: number;    // 0..1 visual fog and arc fade
  shotsAllowed: number;
  targets: TargetConfig[];
  conceptWizardId?: string;
  debrief: string;
}

export interface WizardCard {
  id: string;
  tag: string;
  title: string;
  body: string;
  tip: string;
}

export interface GlossaryTerm {
  id: string;
  term: string;
  definition: string;
}

export interface ShotOutcome {
  hitTarget: boolean;
  destroyedTarget: boolean;
  targetLabel?: string;
  landingMeters: number;
  nearestTargetDeltaMeters: number; // negative = short, positive = long
  pointsAwarded: number;
  overloaded: boolean;
}

export interface SaveData {
  schemaVersion: number;
  currentStageIndex: number;
  unlockedStageIndex: number;
  engineeringPoints: number;
  totalScore: number;
  upgrades: UpgradeState;
  seenWizards: string[];
  tutorialCompleted: boolean;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    stage: number;
    engineeringPoints: number;
    targetsRemaining: number;
    windMs: number;
    params: TrebuchetParams;
    upgrades: UpgradeState;
    isFiring: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  setParams(partial: Partial<TrebuchetParams>): void;
  fire(): void;
  startStage(stageIndex: number): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

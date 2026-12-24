export type GameScreen = 'title' | 'playing' | 'gameover' | 'victory';

export type SupplyRateMode = 'slow' | 'steady' | 'surge';

export type WeatherState = 'clear' | 'rain';

export type EnemyKind = 'crossbowman' | 'cavalry';

export type EducationPopupId =
  | 'wind_drift'
  | 'resupply_low'
  | 'rainstorm'
  | 'shelter_tent'
  | 'honor_medal';

export type MedalId =
  | 'ridge_keeper'
  | 'steady_cadence'
  | 'dry_strings'
  | 'master_quartermaster';

export interface MedalInfo {
  id: MedalId;
  title: string;
  criteria: string;
}

export interface EnemyEntity {
  id: number;
  kind: EnemyKind;
  x: number;
  y: number;
  hp: number;
  maxHp: number;
  speed: number;
  hitRadius: number;
  scoreValue: number;
  atStakes: boolean;
  attackTimer: number;
  hitFlash: number;
  bobPhase: number;
  sprite: Phaser.GameObjects.Image;
  hpBarBg: Phaser.GameObjects.Rectangle;
  hpBarFill: Phaser.GameObjects.Rectangle;
}

export interface ArrowEntity {
  x: number;
  y: number;
  vx: number;
  vy: number;
  damage: number;
  stuck: boolean;
  stuckTimer: number;
  angle: number;
  trail: Array<{ x: number; y: number }>;
}

export interface SupplyPacket {
  t: number; // 0 (wagon) -> 1 (archers)
  arrows: number;
}

export interface SavedProgress {
  schemaVersion: number;
  bestScore: number;
  bestCadence: number;
  medalsUnlocked: MedalId[];
  completedRuns: number;
}

export interface GameStateSnapshot {
  screen: GameScreen;
  score: number;
  lives: number;
  wave: number;
  maxWaves: number;
  angleDeg: number;
  drawWeightLb: number;
  supplyRate: SupplyRateMode;
  quiverArrows: number;
  maxQuiverArrows: number;
  wagonSheaves: number;
  cadencePerMin: number;
  peakCadence: number;
  windMps: number;
  weather: WeatherState;
  bowstringTension: number; // 0..100
  tentUnlocked: boolean;
  tentActive: boolean;
  tentTimeLeft: number;
  tentCooldown: number;
  stakesHp: number;
  stakesMaxHp: number;
  ridgeBonusYards: number;
  predictedRangeYards: number;
  medals: MedalId[];
  arrowsLoosed: number;
  arrowsHit: number;
  enemiesDefeated: number;
  tutorialStep: number; // 0..3 active, -1 done
  activePopup: EducationPopupId | null;
  paused: boolean;
  player: {
    x: number;
    y: number;
    angleDeg: number;
    drawWeightLb: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(): void;
  restartGame(): void;
  fireVolley(): boolean;
  setAim(angleDeg: number, drawWeightLb: number): void;
  setSupplyRate(mode: SupplyRateMode): void;
  deployTent(): boolean;
  dismissPopup(): void;
  advanceTutorial(): void;
  skipTutorial(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

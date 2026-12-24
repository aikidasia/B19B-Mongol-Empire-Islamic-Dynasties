export type Direction = 'N' | 'E' | 'S' | 'W';

export type TileKind = 'cusco' | 'outpost' | 'road' | 'bridge' | 'blocked';

export type PipeShape = 'straight' | 'corner' | 'tee' | 'cross' | 'end';

export type AltitudeTier = 'valley' | 'highland' | 'pass';

export type ToolMode = 'rotate' | 'tambo';

export interface TileBlueprint {
  col: number;
  row: number;
  kind: TileKind;
  shape: PipeShape;
  initialRotation: number; // 0, 1, 2, 3 (90 deg clockwise steps)
  altitude: AltitudeTier;
  fixed?: boolean;
  label?: string;
  outpostId?: string;
  startsDamaged?: boolean;
  hasInitialTambo?: boolean;
}

export interface DispatchDef {
  id: string;
  khipuName: string;
  khipuType: string;
  targetOutpostId: string;
  targetName: string;
  timeLimitSec: number;
  knotRewardId: string;
  stormTriggerAtSec?: number; // elapsed seconds into dispatch when storm hits
  stormTargetCoord?: { col: number; row: number };
  preDamageCoord?: { col: number; row: number }; // damaged right as dispatch opens
  introConceptId?: string;
}

export interface RegionDef {
  id: string;
  index: number;
  name: string;
  subtitle: string;
  backgroundKey: string;
  cols: number;
  rows: number;
  startingSupplies: number;
  unlockStarsRequired: number;
  realWorldLesson: string;
  tiles: TileBlueprint[];
  dispatches: DispatchDef[];
}

export interface TileState {
  col: number;
  row: number;
  kind: TileKind;
  shape: PipeShape;
  rotation: number;
  altitude: AltitudeTier;
  fixed: boolean;
  label?: string;
  outpostId?: string;
  hasTambo: boolean;
  damaged: boolean;
  repairProgress: number; // 0..1 when builders are repairing
  isRepairing: boolean;
  powered: boolean; // connected to Cusco via intact circuit
  minStaminaRemaining: number; // max stamina a runner can arrive here with (-1 if unreachable)
}

export interface ConceptPopup {
  id: string;
  tag: string;
  title: string;
  body: string;
  realWorldTitle: string;
  realWorldBody: string;
  buttonLabel?: string;
}

export interface KhipuKnotDef {
  id: string;
  name: string;
  regionName: string;
  meaning: string;
  colorHex: string;
}

export interface GlossaryEntry {
  term: string;
  pronunciation: string;
  definition: string;
}

export interface SaveData {
  schemaVersion: number;
  unlockedRegionIndex: number;
  regionStars: Record<string, number>;
  collectedKnots: string[];
  seenConcepts: string[];
  tutorialCompleted: boolean;
  totalDeliveries: number;
}

export interface GameHandle {
  state: {
    screen: 'title' | 'playing' | 'gameover';
    score: number;
    lives: number;
    stars: number;
    regionId: string;
    dispatchIndex: number;
    tutorialStep: number;
    toolMode: ToolMode;
    routeConnected: boolean;
    routeSafe: boolean;
    runnerActive: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

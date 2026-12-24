export type BeaconLineId = 'crimson' | 'azure' | 'gold' | 'jade' | 'violet';

export type NodeKind = 'origin' | 'relay' | 'capital';

export type RationPolicy = 'strict' | 'balanced' | 'generous';

export type ScreenState = 'title' | 'playing' | 'gameover';

export interface BeaconLineDef {
  id: BeaconLineId;
  name: string;
  region: string;
  colorHex: string;
  colorNum: number;
  originNodeId: string;
}

export interface GraphNodeDef {
  id: string;
  name: string;
  kind: NodeKind;
  /** Normalized position on the 2048x1024 korea_map.png image */
  u: number;
  v: number;
  lineId?: BeaconLineId;
  /** Ordered list of neighbor node IDs */
  neighbors: string[];
  /**
   * For relay nodes: each rotation index maps to an array of neighbor indices
   * that are electrically/optically joined together at this relay tower.
   */
  rotations?: number[][];
  /** Default aligned rotation index for Month 1 reference */
  defaultRotation?: number;
  /** Associated province granary ID (for bandit raids) */
  provinceId?: string;
}

export interface RelayState {
  nodeId: string;
  rotationIndex: number;
  fogged: boolean;
  raided: boolean;
}

export interface GranaryDef {
  id: string;
  name: string;
  province: string;
  u: number;
  v: number;
  maxGrain: number;
  startGrain: number;
  baseDemand: number;
  connectedGranaries: string[];
  isCoastalPort: boolean;
}

export interface GranaryState {
  id: string;
  grain: number;
  starving: boolean;
  emergencyUsedThisMonth: boolean;
}

export interface TradeOffer {
  id: string;
  title: string;
  fromProvinceName: string;
  toGranaryId: string;
  grainGain: number;
  costLabel: string;
  grainCostFromId?: string;
  grainCostAmount?: number;
  stabilityCost?: number;
  accepted: boolean;
}

export interface MonthConfig {
  month: number;
  seasonName: string;
  lunarLabel: string;
  isHarvest: boolean;
  nightDurationSec: number;
  fogNodes: string[];
  raidNodes: string[];
  scrambleRotations: Record<string, number>;
  tradeOffer?: Omit<TradeOffer, 'accepted'>;
  introPopupId?: string;
  harvestBonusPerGranary?: number;
}

export interface EduPopup {
  id: string;
  tag: string;
  title: string;
  body: string;
  vocab: string;
  realWorld: string;
}

export interface SignalSolution {
  /** Which beacon lines successfully reach Namsan */
  litLines: BeaconLineId[];
  /** Map from edge key ("a|b" sorted) to array of line colors flowing through it */
  edgeLines: Record<string, BeaconLineId[]>;
  /** Map from node ID to array of line colors currently reaching that node */
  nodeLines: Record<string, BeaconLineId[]>;
}

export interface GameSnapshot {
  screen: ScreenState;
  won: boolean;
  lossReason: string;
  score: number;
  lives: number;
  month: number;
  maxMonths: number;
  seasonName: string;
  stability: number;
  totalGrain: number;
  litChainsCount: number;
  litLines: BeaconLineId[];
  rationPolicy: RationPolicy;
  timeRemaining: number;
  nightDuration: number;
  tutorialStep: number; // 0 = off/done, 1..3 = active step
  activePopupId: string | null;
  selectedGranaryId: string | null;
  selectedRaidNodeId: string | null;
  paused: boolean;
  player: {
    x: number;
    y: number;
    chainsLit: number;
    month: number;
  };
}

export interface GameHandle {
  state: GameSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  start(): void;
  rotateNode(nodeId: string): void;
  advanceMonth(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

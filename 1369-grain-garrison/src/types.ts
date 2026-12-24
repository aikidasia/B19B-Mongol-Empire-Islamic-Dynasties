export type PillarId = 'food' | 'tax' | 'cavalry';

export type PanSide = 'left' | 'right'; // left = Ease (-), right = Boost (+)

export type WeightType = 'grain' | 'tax' | 'cavalry' | 'trade' | 'granary';

export type SeasonName = 'Harvest' | 'Winter' | 'Spring' | 'Monsoon';

export type GameScreen = 'title' | 'playing' | 'gameover';

export interface PillarDelta {
  food: number;
  tax: number;
  cavalry: number;
}

export interface WeightDef {
  id: WeightType;
  name: string;
  shortName: string;
  spriteKey: string;
  spritePath: string;
  unlockSeason: number;
  baseCount: number;
  /** Effects when placed on a Right (+ Boost) pan; Left (- Ease) applies an inverted easing ripple. */
  boostEffect: PillarDelta;
  easeEffect: PillarDelta;
  description: string;
  realWorldNote: string;
}

export interface PlacedWeight {
  uid: string;
  type: WeightType;
  pillar: PillarId;
  side: PanSide;
}

export interface EventDef {
  id: string;
  title: string;
  tag: string;
  description: string;
  effects: PillarDelta;
  realWorldLink: string;
  conceptId?: string;
  minSeason?: number;
}

export interface DecreeDef {
  id: string;
  name: string;
  cost: number;
  unlockSeason: number;
  effects: PillarDelta;
  stabilityBonus?: number;
  description: string;
  realWorldLink: string;
  conceptId: string;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  category: string;
  plainDefinition: string;
  inGameRole: string;
  realWorldConnection: string;
}

export interface RankDef {
  title: string;
  minSeason: number;
  rewardText: string;
  treasuryBonus: number;
  unlockWeight?: WeightType;
}

export interface SeasonResolution {
  seasonNumber: number;
  year: number;
  seasonName: SeasonName;
  pillarValues: Record<PillarId, number>;
  balancedCount: number;
  collapsedPillars: PillarId[];
  stabilityDelta: number;
  treasuryDelta: number;
  scoreDelta: number;
  promotedTo?: RankDef;
  newEvent?: EventDef;
  lessonNote: string;
  gameOver: boolean;
  victoryMilestone: boolean;
  collapseReason?: string;
}

export interface PersistentRecords {
  highScore: number;
  bestSeasons: number;
  highestRank: string;
  tutorialCompleted: boolean;
}

export interface GameHandle {
  state: {
    screen: GameScreen;
    score: number;
    lives: number;
    stability: number;
    treasury: number;
    seasonNumber: number;
    year: number;
    seasonName: SeasonName;
    rank: string;
    pillars: Record<PillarId, number>;
    placedCount: number;
    tutorialOpen: boolean;
    player: { x: number; y: number };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  placeWeightForTest?: (type: WeightType, pillar: PillarId, side: PanSide) => boolean;
  endSeasonForTest?: () => SeasonResolution | null;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

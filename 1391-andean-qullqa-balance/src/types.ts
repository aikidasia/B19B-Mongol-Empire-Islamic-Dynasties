export type TierId = 'puna' | 'suni' | 'quechua';

export type ResourceType = 'maize' | 'chuno' | 'wool';

export type WeatherType = 'clear' | 'mild' | 'drought' | 'frost' | 'severe_elnino';

export type ScreenMode = 'title' | 'playing' | 'gameover' | 'victory';

export interface ResourceStock {
  maize: number;
  chuno: number;
  wool: number;
}

export interface TierState {
  id: TierId;
  name: string;
  quechuaName: string;
  altitudeLabel: string;
  specialtyLabel: string;
  stock: ResourceStock;
  mitaAssigned: number;
  stability: number; // 0..100
  lastFoodShortfall: number;
  lastWarmthShortfall: number;
  lastSpoiledMaize: number;
}

export interface SeasonConfig {
  season: number;
  name: string;
  yearLabel: string;
  weather: WeatherType;
  weatherLabel: string;
  forecastText: string;
  forecastDanger: boolean;
  totalMita: number;
  maizeHarvestMultiplier: number; // e.g., 0.5 during El Nino drought
  chunoHarvestBonus: number;
  extraWarmthDemand: Record<TierId, number>;
  extraFoodDemand: Record<TierId, number>;
  unlockConceptId?: string;
}

export interface TierProjection {
  id: TierId;
  produced: ResourceStock;
  foodDemand: number;
  warmthDemand: number;
  projectedFoodAvailable: number;
  projectedWoolAvailable: number;
  foodDeficit: number;
  warmthDeficit: number;
  netMaize: number;
  netChuno: number;
  netWool: number;
  projectedSpoilage: number;
  bufferRatio: number; // (remaining food + wool) / total demand
  isDeficit: boolean;
}

export interface BalanceProjection {
  totalSupply: number;
  totalDemand: number;
  tiltNormalized: number; // -1 (severe deficit) .. 0 (balanced) .. +1 (surplus)
  status: 'ok' | 'warn' | 'crit';
  headline: string;
  tiers: Record<TierId, TierProjection>;
}

export interface ConceptPopup {
  id: string;
  kicker: string;
  title: string;
  body: string;
  realWorldNote: string;
}

export interface TutorialStep {
  id: string;
  stepNumber: number;
  totalSteps: number;
  title: string;
  body: string;
  focusTarget: 'scale' | 'mita' | 'depots' | 'advance';
}

export interface GlossaryEntry {
  term: string;
  pronunciation: string;
  definition: string;
}

export interface TransferEventPayload {
  from: TierId;
  to: TierId;
  resource: ResourceType;
}

export interface SeasonSummary {
  season: number;
  headline: string;
  details: string[];
  hadShortfall: boolean;
}

export interface GameStateSnapshot {
  screen: ScreenMode;
  season: number;
  maxSeasons: number;
  score: number;
  lives: number;
  totalMita: number;
  unassignedMita: number;
  weather: WeatherType;
  weatherLabel: string;
  forecastUnlocked: boolean;
  bufferUnlocked: boolean;
  spoilageActive: boolean;
  imperialStability: number;
  zeroShortfallSeasons: number;
  tiers: Record<TierId, TierState>;
  projection: BalanceProjection;
  activeConcept: ConceptPopup | null;
  tutorialStepIndex: number; // -1 when inactive/done
  glossaryOpen: boolean;
  famineReason: string | null;
  lastSummary: SeasonSummary | null;
  player: {
    role: string;
    rank: string;
    seasonsSurvived: number;
  };
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startGame(withTutorial?: boolean): void;
  advanceSeason(): void;
  adjustMita(tier: TierId, delta: number): boolean;
  transferResource(from: TierId, to: TierId, resource: ResourceType): boolean;
  dismissModal(): void;
  toggleMute(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

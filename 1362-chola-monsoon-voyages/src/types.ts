export type PortKind = 'coromandel' | 'srivijaya';

export interface Vec2 {
  x: number;
  y: number;
}

export interface PortNode {
  id: string;
  name: string;
  subtitle: string;
  kind: PortKind;
  x: number;
  y: number;
  dockRadius: number;
}

export interface RiverNode {
  id: string;
  name: string;
  x: number;
  y: number;
  refillRadius: number;
}

export interface ShoalZone {
  id: string;
  x: number;
  y: number;
  baseRadius: number;
  label?: string;
}

export interface LandmassPolygon {
  id: string;
  name: string;
  labelPos?: Vec2;
  points: Vec2[];
}

export type MonsoonPhase = 'sw_monsoon' | 'autumn_calm' | 'ne_monsoon' | 'spring_calm';

export interface WeatherState {
  monthIndex: number;       // 0..11 (0 = Jan, 4 = May, etc.)
  monthProgress: number;    // 0..1 within current month
  monthName: string;
  phase: MonsoonPhase;
  phaseLabel: string;
  windDirX: number;         // normalized wind travel vector (direction wind blows TOWARD)
  windDirY: number;
  windSpeed: number;        // 0..1 (drops near 0 during sudden calm)
  windDirectionText: string;
  isCalm: boolean;
  calmTimer: number;
  tideLevel: number;        // 0 = lowest tide (shallow hazards bright/wide), 1 = high tide
  isLowTide: boolean;
}

export interface VoyageContract {
  id: number;
  fromPortId: string;
  toPortId: string;
  title: string;
  cargo: string;
  idealPhase: MonsoonPhase;
  rewardGold: number;
  hint: string;
}

export interface EduPopupSpec {
  id: string;
  kicker: string;
  title: string;
  body: string;
  termLabel?: string;
  termDef?: string;
  ctaLabel?: string;
}

export interface GlossaryEntry {
  term: string;
  definition: string;
}

export interface TutorialStep {
  title: string;
  body: string;
  vocab: string;
  focusPos?: Vec2;
}

export interface FleetState {
  x: number;
  y: number;
  heading: number;          // radians, 0 = east, -PI/2 = north
  speed: number;
  water: number;            // 0..100
  hull: number;             // 0..100
  rationing: boolean;
  windAlignment: 'tailwind' | 'crosswind' | 'headwind' | 'calm';
  refilling: boolean;
  inShallow: boolean;
}

export interface GameStateSnapshot {
  screen: 'title' | 'playing' | 'gameover';
  score: number;
  lives: number;
  voyageIndex: number;
  voyagesCompleted: number;
  reputation: number;
  paused: boolean;
  simSpeed: 1 | 2;
  tutorialActive: boolean;
  tutorialStep: number;
  player: {
    x: number;
    y: number;
    water: number;
    hull: number;
    rationing: boolean;
    windAlignment: string;
  };
  weather: {
    month: string;
    phase: MonsoonPhase;
    isCalm: boolean;
    isLowTide: boolean;
  };
  targetPortId: string;
}

export interface GameHandle {
  state: GameStateSnapshot;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startVoyage(): void;
  triggerCalmForTest(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export type FactionId = 'empire' | 'papacy' | 'communes';

export interface FactionDeltas {
  empire: number;
  papacy: number;
  communes: number;
}

export interface FactionMeters {
  empire: number;
  papacy: number;
  communes: number;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  aliases?: string[];
  plainDefinition: string;
  realWorldAnalogy: string;
  historicalNote: string;
}

export interface RedlineOption {
  id: string;
  label: string;
  shortDesc: string;
  deltas: FactionDeltas;
}

export interface ClauseCard {
  id: string;
  title: string;
  category: string;
  summary: string;
  draftText: string;
  baseDeltas: FactionDeltas;
  precedentNote: string;
  redlines?: RedlineOption[];
}

export interface CrisisEvent {
  id: string;
  title: string;
  description: string;
  immediateDeltas: FactionDeltas;
  lessonTip: string;
}

export interface RoundConfig {
  roundNumber: number;
  year: number;
  title: string;
  location: string;
  context: string;
  unlocksRedline?: boolean;
  unlocksMediate?: boolean;
  crisis?: CrisisEvent;
  introWizard?: {
    eyebrow: string;
    title: string;
    body: string;
    tip: string;
  };
  cards: ClauseCard[];
}

export interface RatifiedClauseRecord {
  roundNumber: number;
  year: number;
  clauseTitle: string;
  redlineLabel?: string;
  mediated: boolean;
  appliedDeltas: FactionDeltas;
  precedentNote: string;
}

export interface TutorialStep {
  step: number;
  eyebrow: string;
  title: string;
  body: string;
  tip: string;
  ctaLabel: string;
}

export type ScreenState = 'title' | 'playing' | 'gameover';

export interface ActiveModal {
  type: 'tutorial' | 'wizard' | 'glossary' | 'term' | 'precedents';
  title?: string;
  eyebrow?: string;
  body?: string;
  tip?: string;
  termId?: string;
}

export interface SavedRunState {
  schemaVersion: number;
  roundIndex: number;
  meters: FactionMeters;
  ratified: RatifiedClauseRecord[];
  tutorialDone: boolean;
  seenWizards: string[];
}

export interface GameHandle {
  state: {
    screen: ScreenState;
    score: number;
    lives: number;
    round: number;
    year: number;
    coalitionLegitimacy: number;
    meters: FactionMeters;
    selectedCardId: string | null;
    ratifiedCount: number;
    outcome: 'none' | 'ratified' | 'collapsed';
    player: { role: string };
  };
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startNewGame(skipTutorial?: boolean): void;
  selectCard(cardId: string): void;
  ratifyCurrentClause(): boolean;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

export type ScreenState = 'title' | 'playing' | 'gameover';

export type ModalType = 'none' | 'brief' | 'glossary' | 'enforcement' | 'summary';

export interface ClueSegment {
  id: string;
  text: string;
  analysis: string;
  keyword: string;
}

export interface GrievanceCase {
  id: string;
  caseNumber: number;
  title: string;
  petitioner: string;
  shire: string;
  date: string;
  conceptId: string;
  correctClauseId: string;
  segments: Array<string | ClueSegment>;
  successExplanation: string;
  modernConnection: string;
  unlocksToolId?: string;
  requiresEnforcementCheck?: boolean;
}

export interface CharterClause {
  id: string;
  numberLabel: string;
  shortTitle: string;
  summary: string;
  keywords: string[];
  precedentBadge: string;
}

export interface ConceptBrief {
  id: string;
  title: string;
  term: string;
  explanation: string;
  analogy: string;
}

export interface GlossaryEntry {
  id: string;
  term: string;
  category: string;
  definition: string;
  modernExample: string;
}

export interface ArchivistTool {
  id: string;
  name: string;
  shortDesc: string;
}

export interface EnforcementOption {
  id: string;
  text: string;
  isLawful: boolean;
  feedback: string;
}

export interface PersistentRecord {
  bestScore: number;
  shiftsCompleted: number;
  bestRank: string;
}

export interface GameState {
  screen: ScreenState;
  score: number;
  lives: number;
  integrity: number;
  caseIndex: number;
  totalCases: number;
  selectedClauseId: string | null;
  inspectedClueIds: string[];
  caseVerified: boolean;
  attemptsOnCase: number;
  totalAttempts: number;
  correctFirstTry: number;
  tutorialActive: boolean;
  tutorialStep: number; // 1..4, 0 when inactive
  activeModal: ModalType;
  activeBriefId: string | null;
  seenBriefIds: string[];
  unlockedToolIds: string[];
  enforcementVerifiedIds: string[];
  enforcementFeedback: string | null;
  feedback: { type: 'success' | 'error'; message: string; modernNote?: string } | null;
  muted: boolean;
  player: {
    x: number;
    y: number;
    rank: string;
  };
}

export interface GameHandle {
  state: GameState;
  sim(seconds: number): void;
  pause(): void;
  resume(): void;
  startShift(): void;
  openGlossary(): void;
  closeModal(): void;
}

declare global {
  interface Window {
    game?: GameHandle;
  }
}

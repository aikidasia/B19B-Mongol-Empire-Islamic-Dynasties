import { loadState, saveState, deleteState, registerAutoSave } from '@pillowfort/web-kit/platform';
import { STAGES } from './data';
import { SaveData } from './types';

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  currentStageIndex: 0,
  unlockedStageIndex: 0,
  engineeringPoints: 0,
  totalScore: 0,
  upgrades: {
    armTier: 0,
    astrolabeTier: 0,
    slingTier: 0,
  },
  seenWizards: [],
  tutorialCompleted: false,
};

const SAVE_KEY = 'xiangyang_lab_save_v1';
const HIGH_SCORE_KEY = 'xiangyang_lab_high_score';

export async function hydrateSave(): Promise<{ save: SaveData; hasExistingProgress: boolean; highScore: number }> {
  const raw = await loadState<Partial<SaveData> | null>(SAVE_KEY, null);
  const highScoreRaw = await loadState<number>(HIGH_SCORE_KEY, 0);
  const highScore = Number.isFinite(highScoreRaw) ? highScoreRaw : 0;

  if (!raw || typeof raw !== 'object') {
    return { save: structuredClone(DEFAULT_SAVE), hasExistingProgress: false, highScore };
  }

  const maxStage = STAGES.length - 1;
  const clampInt = (v: unknown, min: number, max: number, fallback: number): number => {
    const n = typeof v === 'number' && Number.isFinite(v) ? Math.floor(v) : fallback;
    return Math.max(min, Math.min(max, n));
  };

  const u = (raw.upgrades && typeof raw.upgrades === 'object' ? raw.upgrades : {}) as Record<string, unknown>;
  const save: SaveData = {
    schemaVersion: 1,
    currentStageIndex: clampInt(raw.currentStageIndex, 0, maxStage, 0),
    unlockedStageIndex: clampInt(raw.unlockedStageIndex, 0, maxStage, 0),
    engineeringPoints: clampInt(raw.engineeringPoints, 0, 999999, 0),
    totalScore: clampInt(raw.totalScore, 0, 999999, 0),
    upgrades: {
      armTier: clampInt(u.armTier, 0, 3, 0),
      astrolabeTier: clampInt(u.astrolabeTier, 0, 2, 0),
      slingTier: clampInt(u.slingTier, 0, 2, 0),
    },
    seenWizards: Array.isArray(raw.seenWizards) ? raw.seenWizards.filter((x): x is string => typeof x === 'string') : [],
    tutorialCompleted: Boolean(raw.tutorialCompleted),
  };

  const hasExistingProgress =
    save.unlockedStageIndex > 0 || save.engineeringPoints > 0 || save.totalScore > 0 || save.tutorialCompleted;

  return { save, hasExistingProgress, highScore };
}

export async function persistSave(save: SaveData, highScore: number): Promise<void> {
  await saveState(SAVE_KEY, save);
  await saveState(HIGH_SCORE_KEY, Math.max(highScore, save.totalScore));
}

export async function resetRunSave(): Promise<void> {
  await deleteState(SAVE_KEY);
}

export function bindAutoSave(getSnapshot: () => { save: SaveData; highScore: number }): () => void {
  return registerAutoSave(
    () => {
      const snap = getSnapshot();
      return {
        [SAVE_KEY]: snap.save,
        [HIGH_SCORE_KEY]: Math.max(snap.highScore, snap.save.totalScore),
      };
    },
    { intervalMs: 12000 }
  );
}

import { loadState, saveState, registerAutoSave } from '@pillowfort/web-kit/platform';
import { SaveData } from '../types';

const SAVE_KEY = 'chasqui_relay_save_v1';

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  unlockedRegionIndex: 0,
  regionStars: {},
  collectedKnots: [],
  seenConcepts: [],
  tutorialCompleted: false,
  totalDeliveries: 0,
};

export async function hydrateSave(): Promise<SaveData> {
  const raw = await loadState<Partial<SaveData>>(SAVE_KEY, DEFAULT_SAVE);
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_SAVE);
  }
  return {
    schemaVersion: 1,
    unlockedRegionIndex: Number.isFinite(raw.unlockedRegionIndex)
      ? Math.max(0, Math.min(2, Number(raw.unlockedRegionIndex)))
      : 0,
    regionStars:
      raw.regionStars && typeof raw.regionStars === 'object'
        ? { ...raw.regionStars }
        : {},
    collectedKnots: Array.isArray(raw.collectedKnots)
      ? [...raw.collectedKnots]
      : [],
    seenConcepts: Array.isArray(raw.seenConcepts)
      ? [...raw.seenConcepts]
      : [],
    tutorialCompleted: Boolean(raw.tutorialCompleted),
    totalDeliveries: Number.isFinite(raw.totalDeliveries)
      ? Number(raw.totalDeliveries)
      : 0,
  };
}

export async function persistSave(data: SaveData): Promise<void> {
  try {
    await saveState(SAVE_KEY, data);
  } catch {
    // Platform fallback handles silently
  }
}

export function bindAutoSave(getSnapshot: () => SaveData): () => void {
  return registerAutoSave(() => ({ [SAVE_KEY]: getSnapshot() }), {
    intervalMs: 12000,
  });
}

export function countTotalStars(data: SaveData): number {
  return Object.values(data.regionStars).reduce(
    (sum, s) => sum + (Number.isFinite(s) ? s : 0),
    0
  );
}

import { loadState, saveState } from '@pillowfort/web-kit/platform';
import { EduTopicId, SaveData } from './types';

const SAVE_KEY = 'siege_artillery_save_v1';

export const DEFAULT_SAVE: SaveData = {
  schemaVersion: 1,
  unlockedStage: 1,
  bestSeals: {},
  bestScore: 0,
  seenTopics: [],
  tutorialCompleted: false,
};

export async function loadCampaignSave(): Promise<SaveData> {
  const raw = await loadState<Partial<SaveData>>(SAVE_KEY, DEFAULT_SAVE);
  if (!raw || typeof raw !== 'object') {
    return structuredClone(DEFAULT_SAVE);
  }
  const bestSeals: Record<number, number> = {};
  if (raw.bestSeals && typeof raw.bestSeals === 'object') {
    for (const [k, v] of Object.entries(raw.bestSeals)) {
      const id = Number(k);
      if (Number.isFinite(id) && Number.isFinite(v)) {
        bestSeals[id] = Math.max(0, Math.min(3, Number(v)));
      }
    }
  }
  return {
    schemaVersion: 1,
    unlockedStage: Number.isFinite(raw.unlockedStage)
      ? Math.max(1, Math.min(3, Number(raw.unlockedStage)))
      : 1,
    bestSeals,
    bestScore: Number.isFinite(raw.bestScore) ? Math.max(0, Number(raw.bestScore)) : 0,
    seenTopics: Array.isArray(raw.seenTopics) ? (raw.seenTopics as EduTopicId[]) : [],
    tutorialCompleted: Boolean(raw.tutorialCompleted),
  };
}

export async function persistCampaignSave(data: SaveData): Promise<void> {
  await saveState(SAVE_KEY, data);
}

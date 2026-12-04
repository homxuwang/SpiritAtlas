import { platformBridge } from '../platform/bridge';
import type { QuizAnswerMap, StoredThemeState } from './types';

const STORAGE_PREFIX = 'spirit_atlas_engine_v1_';

export const DEFAULT_THEME_STATE: StoredThemeState = {
  unlockedIds: [],
  lastResult: null,
  playCount: 0,
};

export async function loadThemeStateAsync(themeId: string): Promise<StoredThemeState> {
  const raw = await platformBridge.getStorageItem(`${STORAGE_PREFIX}${themeId}`);
  if (!raw) return { ...DEFAULT_THEME_STATE };
  try {
    const parsed = JSON.parse(raw) as Partial<StoredThemeState>;
    return {
      unlockedIds: Array.isArray(parsed.unlockedIds) ? parsed.unlockedIds : [],
      lastResult: parsed.lastResult ?? null,
      playCount: typeof parsed.playCount === 'number' ? parsed.playCount : 0,
    };
  } catch {
    return { ...DEFAULT_THEME_STATE };
  }
}

export async function saveThemeResultAsync(
  themeId: string,
  current: StoredThemeState,
  profileId: string,
  matchPercent: number,
  answers: QuizAnswerMap
): Promise<StoredThemeState> {
  const unlockedSet = new Set(current.unlockedIds);
  unlockedSet.add(profileId);

  const next: StoredThemeState = {
    unlockedIds: Array.from(unlockedSet),
    lastResult: {
      profileId,
      matchPercent,
      answers,
      timestamp: Date.now(),
    },
    playCount: current.playCount + 1,
  };

  await platformBridge.setStorageItem(`${STORAGE_PREFIX}${themeId}`, JSON.stringify(next));
  return next;
}

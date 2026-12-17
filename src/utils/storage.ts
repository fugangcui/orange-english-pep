import type { AppSettings, BookId, ChildProfile } from '../types';
import { getTodayStr } from './srs';

const STORAGE_KEY = 'orange_english_pep_state_v1';

export interface PersistedState {
  profiles: ChildProfile[];
  activeProfileId: string;
  settings: AppSettings;
}

export const DEFAULT_SETTINGS: AppSettings = {
  soundEnabled: true,
  accent: 'en-US',
  speechSpeed: 'normal',
  autoPlayAudio: false,
  autoAudioMigratedV2: true
};

export function createProfile(
  name = '小喵',
  avatar = '🐱',
  activeBookId: Exclude<BookId, 'CUSTOM'> = '3A',
  favoriteCatId = 'orange-kitten'
): ChildProfile {
  return {
    id: `kid-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    name,
    avatar,
    favoriteCatId,
    activeBookId,
    activeUnitNumber: 0,
    dailyLimit: 16,
    dailyNewQuota: 8,
    dailyGameCount: 8,
    dailyDictationCount: 8,
    stars: 0,
    streakDays: 1,
    lastActiveDate: getTodayStr(),
    completedDates: [],
    unlockedBadges: ['badge-welcome'],
    progress: {},
    customItems: []
  };
}

export function loadState(): PersistedState {
  if (typeof window === 'undefined') {
    const p = createProfile();
    return { profiles: [p], activeProfileId: p.id, settings: { ...DEFAULT_SETTINGS } };
  }
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const p = createProfile();
      return { profiles: [p], activeProfileId: p.id, settings: { ...DEFAULT_SETTINGS } };
    }
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    const profiles =
      Array.isArray(parsed.profiles) && parsed.profiles.length > 0
        ? parsed.profiles.map((p) => ({
            ...p,
            avatar: p.avatar === '🍊' ? '🐱' : p.avatar,
            favoriteCatId: p.favoriteCatId ?? 'orange-kitten',
            dailyGameCount: typeof p.dailyGameCount === 'number' ? p.dailyGameCount : (p.dailyNewQuota ?? 8),
            dailyDictationCount: typeof p.dailyDictationCount === 'number' ? p.dailyDictationCount : (p.dailyNewQuota ?? 8)
          }))
        : [createProfile()];
    const activeProfileId =
      parsed.activeProfileId && profiles.some((p) => p.id === parsed.activeProfileId)
        ? parsed.activeProfileId
        : profiles[0].id;
    const rawSettings: Partial<AppSettings> = parsed.settings ?? {};
    const settings: AppSettings = {
      ...DEFAULT_SETTINGS,
      ...rawSettings,
      // One-time migration: default silent (manual audio on demand) unless user explicitly enables after v2
      autoPlayAudio: rawSettings.autoAudioMigratedV2 ? Boolean(rawSettings.autoPlayAudio) : false,
      autoAudioMigratedV2: true
    };
    return { profiles, activeProfileId, settings };
  } catch {
    const p = createProfile();
    return { profiles: [p], activeProfileId: p.id, settings: { ...DEFAULT_SETTINGS } };
  }
}

export function saveState(state: PersistedState) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage quota errors
  }
}

import type { ChildProfile, ErrorLogEntry, SRSProgress, StudyItem } from '../types';
import type { PersistedState } from './storage';

export const DEFAULT_SYNC_API_URL =
  import.meta.env.VITE_SYNC_API_URL ||
  (typeof window !== 'undefined' && window.location.hostname === 'meow.thebesttools.net'
    ? window.location.origin
    : 'https://meow-sync.thebesttools.net');

const SYNC_CONFIG_KEY = 'meow_english_sync_config_v1';

export interface CloudSyncConfig {
  syncCode: string;
  cloudVersion: number;
  lastSyncedAt: string | null;
}

export type CloudSyncStatus = 'disconnected' | 'syncing' | 'synced' | 'offline' | 'error';

export function loadSyncConfig(): CloudSyncConfig | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(SYNC_CONFIG_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CloudSyncConfig>;
    if (!parsed.syncCode || typeof parsed.syncCode !== 'string') return null;
    return {
      syncCode: parsed.syncCode,
      cloudVersion: typeof parsed.cloudVersion === 'number' ? parsed.cloudVersion : 0,
      lastSyncedAt: typeof parsed.lastSyncedAt === 'string' ? parsed.lastSyncedAt : null
    };
  } catch {
    return null;
  }
}

export function saveSyncConfig(config: CloudSyncConfig | null) {
  if (typeof window === 'undefined') return;
  try {
    if (!config) {
      window.localStorage.removeItem(SYNC_CONFIG_KEY);
    } else {
      window.localStorage.setItem(SYNC_CONFIG_KEY, JSON.stringify(config));
    }
  } catch {
    // ignore
  }
}

export function normalizeSyncCodeInput(raw: string): string {
  return raw.trim().toUpperCase().replace(/\s+/g, '');
}

export function isValidSyncCode(code: string): boolean {
  const c = normalizeSyncCodeInput(code);
  return c.length >= 6 && c.length <= 48 && /^[A-Z0-9_-]+$/.test(c);
}

/**
 * Safely extract `#sync=CODE` from a URL hash (fragment never leaves browser to server logs).
 */
export function extractSyncCodeFromHash(hash: string): string | null {
  if (!hash) return null;
  const cleanedHash = hash.replace(/^#/, '');
  const params = new URLSearchParams(cleanedHash);
  const raw = params.get('sync');
  if (!raw) return null;
  const normalized = normalizeSyncCodeInput(raw);
  return isValidSyncCode(normalized) ? normalized : null;
}

export function buildCrossAppSyncUrl(targetOrigin: string, syncCode?: string | null): string {
  const base = targetOrigin.replace(/\/+$/, '');
  if (!syncCode) return base;
  const cleaned = normalizeSyncCodeInput(syncCode);
  return isValidSyncCode(cleaned) ? `${base}/#sync=${encodeURIComponent(cleaned)}` : base;
}

const CODE_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';

export function generateFamilySyncCode(): string {
  const bytes = new Uint8Array(8);
  if (typeof crypto !== 'undefined' && crypto.getRandomValues) {
    crypto.getRandomValues(bytes);
  } else {
    for (let i = 0; i < bytes.length; i++) bytes[i] = Math.floor(Math.random() * 256);
  }
  const part1 = Array.from(bytes.slice(0, 4))
    .map((b) => CODE_CHARS[b % CODE_CHARS.length])
    .join('');
  const part2 = Array.from(bytes.slice(4, 8))
    .map((b) => CODE_CHARS[b % CODE_CHARS.length])
    .join('');
  return `MEOW-${part1}-${part2}`;
}

/**
 * Detect whether a local state is a fresh, untouched initial install
 * (so joining an existing family sync code doesn't create a duplicate empty profile).
 */
export function isPristineDefaultState(state: PersistedState): boolean {
  if (state.profiles.length !== 1) return false;
  const p = state.profiles[0];
  return (
    Object.keys(p.progress).length === 0 &&
    p.customItems.length === 0 &&
    p.completedDates.length === 0 &&
    p.stars === 0
  );
}

function mergeErrorLogs(a: ErrorLogEntry[], b: ErrorLogEntry[]): ErrorLogEntry[] {
  const seen = new Set<string>();
  const combined: ErrorLogEntry[] = [];
  for (const entry of [...a, ...b]) {
    const key = `${entry.date}|${entry.reason}|${entry.wrongInput ?? ''}`;
    if (!seen.has(key)) {
      seen.add(key);
      combined.push(entry);
    }
  }
  return combined.sort((x, y) => y.date.localeCompare(x.date)).slice(0, 20);
}

function mergeSRSRecord(local: SRSProgress, remote: SRSProgress, prefer: 'local' | 'remote'): SRSProgress {
  const localDate = local.lastReviewedDate ?? '';
  const remoteDate = remote.lastReviewedDate ?? '';

  let winner: SRSProgress;
  if (localDate !== remoteDate) {
    winner = localDate > remoteDate ? local : remote;
  } else if (local.reviewCount !== remote.reviewCount) {
    winner = local.reviewCount > remote.reviewCount ? local : remote;
  } else {
    winner = prefer === 'local' ? local : remote;
  }

  const firstDates = [local.firstErrorDate, remote.firstErrorDate].filter(Boolean) as string[];
  const lastDates = [local.lastErrorDate, remote.lastErrorDate].filter(Boolean) as string[];
  const missedDates = [local.missedTodayDate, remote.missedTodayDate].filter(Boolean) as string[];
  const conqueredDates = [local.conqueredAfterErrorDate, remote.conqueredAfterErrorDate].filter(Boolean) as string[];

  const localExcludedAt = local.excludedUpdatedAt ?? '';
  const remoteExcludedAt = remote.excludedUpdatedAt ?? '';
  let excluded: boolean;
  let excludedUpdatedAt: string | undefined;
  if (localExcludedAt !== remoteExcludedAt) {
    const localNewer = localExcludedAt > remoteExcludedAt;
    excluded = Boolean(localNewer ? local.excluded : remote.excluded);
    excludedUpdatedAt = localNewer ? local.excludedUpdatedAt : remote.excludedUpdatedAt;
  } else {
    excluded = prefer === 'local' ? Boolean(local.excluded) : Boolean(remote.excluded);
    excludedUpdatedAt = prefer === 'local' ? local.excludedUpdatedAt : remote.excludedUpdatedAt;
  }

  return {
    ...winner,
    starred: local.starred || remote.starred,
    excluded,
    ...(excludedUpdatedAt ? { excludedUpdatedAt } : {}),
    reviewCount: Math.max(local.reviewCount, remote.reviewCount),
    lapseCount: Math.max(local.lapseCount, remote.lapseCount),
    firstErrorDate: firstDates.length ? firstDates.sort()[0] : null,
    lastErrorDate: lastDates.length ? lastDates.sort()[lastDates.length - 1] : null,
    missedTodayDate: missedDates.length ? missedDates.sort()[missedDates.length - 1] : null,
    conqueredAfterErrorDate: conqueredDates.length ? conqueredDates.sort()[conqueredDates.length - 1] : null,
    errorLogs: mergeErrorLogs(local.errorLogs ?? [], remote.errorLogs ?? [])
  };
}

function mergeCustomItems(local: StudyItem[], remote: StudyItem[], prefer: 'local' | 'remote'): StudyItem[] {
  const map = new Map<string, StudyItem>();
  const primary = prefer === 'local' ? local : remote;
  const secondary = prefer === 'local' ? remote : local;
  for (const item of secondary) map.set(item.id, item);
  for (const item of primary) map.set(item.id, item);
  return Array.from(map.values());
}

function mergeProfile(local: ChildProfile, remote: ChildProfile, prefer: 'local' | 'remote'): ChildProfile {
  const base = prefer === 'local' ? local : remote;
  const mergedProgress: Record<string, SRSProgress> = {};
  const allItemIds = new Set([...Object.keys(local.progress), ...Object.keys(remote.progress)]);

  for (const id of allItemIds) {
    const l = local.progress[id];
    const r = remote.progress[id];
    if (l && r) mergedProgress[id] = mergeSRSRecord(l, r, prefer);
    else mergedProgress[id] = (l ?? r)!;
  }

  const completedDates = Array.from(new Set([...local.completedDates, ...remote.completedDates])).sort();
  const unlockedBadges = Array.from(new Set([...local.unlockedBadges, ...remote.unlockedBadges]));

  return {
    ...base,
    favoriteCatId: base.favoriteCatId ?? local.favoriteCatId ?? remote.favoriteCatId ?? 'orange-kitten',
    stars: Math.max(local.stars, remote.stars),
    streakDays: Math.max(local.streakDays, remote.streakDays),
    lastActiveDate: local.lastActiveDate >= remote.lastActiveDate ? local.lastActiveDate : remote.lastActiveDate,
    completedDates,
    unlockedBadges,
    progress: mergedProgress,
    customItems: mergeCustomItems(local.customItems, remote.customItems, prefer)
  };
}

/**
 * Smart bidirectional merge so iPad + Parent Phone never lose each other's SRS reviews or custom words.
 */
export function mergePersistedStates(
  local: PersistedState,
  remote: PersistedState,
  prefer: 'local' | 'remote' = 'remote'
): PersistedState {
  if (isPristineDefaultState(local) && prefer === 'remote') {
    return remote;
  }
  if (isPristineDefaultState(remote) && prefer === 'local') {
    return local;
  }
  if (isPristineDefaultState(local) && !isPristineDefaultState(remote)) {
    return remote;
  }
  if (isPristineDefaultState(remote) && !isPristineDefaultState(local)) {
    return local;
  }

  const byId = new Map<string, ChildProfile>();
  const order: string[] = [];

  const firstList = prefer === 'remote' ? remote.profiles : local.profiles;
  const secondList = prefer === 'remote' ? local.profiles : remote.profiles;

  for (const p of firstList) {
    byId.set(p.id, p);
    order.push(p.id);
  }
  for (const p of secondList) {
    const existing = byId.get(p.id);
    if (existing) {
      byId.set(
        p.id,
        prefer === 'remote' ? mergeProfile(p, existing, 'remote') : mergeProfile(existing, p, 'local')
      );
    } else {
      byId.set(p.id, p);
      order.push(p.id);
    }
  }

  const mergedProfiles = order.map((id) => byId.get(id)!);
  const preferredActive = prefer === 'remote' ? remote.activeProfileId : local.activeProfileId;
  const activeProfileId = mergedProfiles.some((p) => p.id === preferredActive)
    ? preferredActive
    : mergedProfiles[0].id;

  return {
    profiles: mergedProfiles,
    activeProfileId,
    settings: prefer === 'remote' ? { ...local.settings, ...remote.settings } : { ...remote.settings, ...local.settings }
  };
}

export interface PullResult {
  exists: boolean;
  version: number;
  updatedAt?: string;
  state?: PersistedState;
}

export async function pullCloudState(syncCode: string, apiBase = DEFAULT_SYNC_API_URL): Promise<PullResult> {
  const res = await fetch(`${apiBase}/api/sync`, {
    method: 'GET',
    headers: {
      'X-Sync-Code': normalizeSyncCodeInput(syncCode)
    }
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: `HTTP ${res.status}` }));
    throw new Error((err as { error?: string }).error || `云端拉取失败 (${res.status})`);
  }
  return (await res.json()) as PullResult;
}

export type PushResult =
  | { ok: true; conflict?: false; version: number; updatedAt: string }
  | { ok?: false; conflict: true; version: number; updatedAt: string; state: PersistedState };

export async function pushCloudState(
  syncCode: string,
  state: PersistedState,
  baseVersion?: number,
  apiBase = DEFAULT_SYNC_API_URL
): Promise<PushResult> {
  const res = await fetch(`${apiBase}/api/sync`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
      'X-Sync-Code': normalizeSyncCodeInput(syncCode)
    },
    body: JSON.stringify({ state, baseVersion })
  });

  const data = (await res.json().catch(() => ({}))) as Record<string, unknown>;
  if (res.status === 409 && data.conflict && data.state) {
    return {
      conflict: true,
      version: Number(data.version ?? 0),
      updatedAt: String(data.updatedAt ?? new Date().toISOString()),
      state: data.state as PersistedState
    };
  }
  if (!res.ok) {
    throw new Error(String(data.error || `云端保存失败 (${res.status})`));
  }
  return {
    ok: true,
    version: Number(data.version ?? 1),
    updatedAt: String(data.updatedAt ?? new Date().toISOString())
  };
}

export async function pushWithSmartMerge(
  syncCode: string,
  localState: PersistedState,
  baseVersion?: number,
  apiBase = DEFAULT_SYNC_API_URL
): Promise<{ state: PersistedState; version: number; updatedAt: string; merged: boolean }> {
  const firstTry = await pushCloudState(syncCode, localState, baseVersion, apiBase);
  if (!firstTry.conflict) {
    return {
      state: localState,
      version: firstTry.version,
      updatedAt: firstTry.updatedAt,
      merged: false
    };
  }

  // Another device wrote a newer version: smart-merge both devices and retry cleanly!
  const mergedState = mergePersistedStates(localState, firstTry.state, 'local');
  const secondTry = await pushCloudState(syncCode, mergedState, firstTry.version, apiBase);
  if (secondTry.conflict) {
    // Extremely rare double race: merge one more time and force-write without stale baseVersion
    const finalMerged = mergePersistedStates(mergedState, secondTry.state, 'local');
    const finalTry = await pushCloudState(syncCode, finalMerged, secondTry.version, apiBase);
    if (finalTry.conflict) {
      throw new Error('多设备同时写入冲突，请稍后点“立即同步”重试');
    }
    return {
      state: finalMerged,
      version: finalTry.version,
      updatedAt: finalTry.updatedAt,
      merged: true
    };
  }

  return {
    state: mergedState,
    version: secondTry.version,
    updatedAt: secondTry.updatedAt,
    merged: true
  };
}

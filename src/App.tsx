import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getBookById } from './data/books';
import { getNextCatBuddy, pickBuddyForCategory, type PetCategory } from './data/cats';
import { getAllItems, getItemsForScope } from './data/curriculumIndex';
import type { BookId, ChildProfile, ErrorReason, ReviewRating, StudyItem } from './types';
import {
  extractSyncCodeFromHash,
  isPristineDefaultState,
  loadSyncConfig,
  mergePersistedStates,
  normalizeSyncCodeInput,
  pullCloudState,
  pushWithSmartMerge,
  saveSyncConfig,
  type CloudSyncConfig,
  type CloudSyncStatus
} from './utils/cloudSync';
import { englishSpeech } from './utils/englishSpeech';
import { sound } from './utils/sound';
import {
  addDays,
  applyReviewRating,
  build7DayForecast,
  buildTargetedPlan,
  computeRetentionAnalytics,
  createInitialProgress,
  getTodayStr,
  setItemExcluded
} from './utils/srs';
import { createProfile, loadState, saveState, type PersistedState } from './utils/storage';
import { CatCafeGallery } from './components/CatCafeGallery';
import { CloudSyncModal } from './components/CloudSyncModal';
import { GameAdventure } from './components/GameAdventure';
import { HomeHub } from './components/HomeHub';
import { InstallGuideModal } from './components/InstallGuideModal';
import { MobileBottomNav, type NavTab } from './components/MobileBottomNav';
import { ParentAnalytics } from './components/ParentAnalytics';
import { ParentDictationMode } from './components/ParentDictationMode';
import { ProfileTextbookModal } from './components/ProfileTextbookModal';
import { TextbookLibrary } from './components/TextbookLibrary';
import { TopNav } from './components/TopNav';

type AppRoute =
  | { name: 'home' }
  | { name: 'game'; title: string; items: StudyItem[]; key: number }
  | { name: 'dictation'; items: StudyItem[]; key: number }
  | { name: 'library'; tab: 'books' | 'phonics' | 'custom' }
  | { name: 'orchard' }
  | { name: 'analytics' };

function evaluateUnlockedBadges(profile: ChildProfile, today: string): string[] {
  const set = new Set(profile.unlockedBadges);
  const analytics = computeRetentionAnalytics(profile.progress, today);
  if (analytics.totalLearned >= 5) set.add('badge-first-session');
  if (analytics.masteredCount >= 15) set.add('badge-phonics-master');
  if (analytics.conqueredErrorsCount >= 3) set.add('badge-error-slayer');
  if (profile.completedDates.length >= 3) set.add('badge-streak-3');
  if (profile.completedDates.length >= 7) set.add('badge-streak-7');
  if (profile.stars >= 50) set.add('badge-star-50');
  if (profile.customItems.length > 0 || Object.values(profile.progress).some((p) => p.starred)) {
    set.add('badge-custom-pro');
  }
  return Array.from(set);
}

export const App: React.FC = () => {
  const [state, setState] = useState<PersistedState>(() => loadState());
  const [route, setRoute] = useState<AppRoute>({ name: 'home' });
  const [showInstall, setShowInstall] = useState(false);
  const [showCloudSync, setShowCloudSync] = useState(false);
  const [switcherTab, setSwitcherTab] = useState<null | 'textbook' | 'profiles'>(null);
  const [dayOffset, setDayOffset] = useState(0); // Parent preview toggle for verifying tomorrow's Ebbinghaus curve!

  // Cloudflare D1 local-first cloud sync state
  const [syncConfig, setSyncConfig] = useState<CloudSyncConfig | null>(() => loadSyncConfig());
  const [syncStatus, setSyncStatus] = useState<CloudSyncStatus>(() => (loadSyncConfig() ? 'synced' : 'disconnected'));
  const [syncError, setSyncError] = useState<string | null>(null);
  const [syncBanner, setSyncBanner] = useState<string | null>(null);
  const stateRef = useRef<PersistedState>(state);
  const syncConfigRef = useRef<CloudSyncConfig | null>(syncConfig);
  const skipNextPushRef = useRef<boolean>(true); // Skip initial mount push until after first pull
  const pushTimerRef = useRef<number | null>(null);

  useEffect(() => {
    stateRef.current = state;
  }, [state]);

  useEffect(() => {
    syncConfigRef.current = syncConfig;
    saveSyncConfig(syncConfig);
  }, [syncConfig]);

  const today = useMemo(() => addDays(getTodayStr(), dayOffset), [dayOffset]);
  const activeProfile = state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];

  const runCloudPullAndMerge = useCallback(async (cfg: CloudSyncConfig) => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncStatus('offline');
      return;
    }
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const pulled = await pullCloudState(cfg.syncCode);
      if (pulled.exists && pulled.state) {
        const merged = mergePersistedStates(stateRef.current, pulled.state, 'remote');
        const nextCfg: CloudSyncConfig = {
          syncCode: cfg.syncCode,
          cloudVersion: pulled.version,
          lastSyncedAt: pulled.updatedAt ?? new Date().toISOString()
        };
        skipNextPushRef.current = true;
        setState(merged);
        setSyncConfig(nextCfg);
        setSyncStatus('synced');
      } else {
        // Cloud has no record yet for this code: upload local state cleanly
        const res = await pushWithSmartMerge(cfg.syncCode, stateRef.current, 0);
        setSyncConfig({
          syncCode: cfg.syncCode,
          cloudVersion: res.version,
          lastSyncedAt: res.updatedAt
        });
        setSyncStatus('synced');
      }
    } catch (e) {
      setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      setSyncError(e instanceof Error ? e.message : '云端拉取失败');
    }
  }, []);

  const runCloudPush = useCallback(async (cfg: CloudSyncConfig, currentState: PersistedState) => {
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncStatus('offline');
      return;
    }
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const res = await pushWithSmartMerge(cfg.syncCode, currentState, cfg.cloudVersion);
      if (res.merged) {
        skipNextPushRef.current = true;
        setState(res.state);
      }
      setSyncConfig({
        syncCode: cfg.syncCode,
        cloudVersion: res.version,
        lastSyncedAt: res.updatedAt
      });
      setSyncStatus('synced');
    } catch (e) {
      setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      setSyncError(e instanceof Error ? e.message : '云端保存失败');
    }
  }, []);

  // Auto-pull on mount (or seamlessly bind `#sync=CODE` from Math app), tab focus, or online recovery
  useEffect(() => {
    const incomingCode =
      typeof window !== 'undefined' ? extractSyncCodeFromHash(window.location.hash) : null;
    if (incomingCode) {
      try {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
      } catch {
        // ignore
      }
      if (!syncConfigRef.current) {
        void (async () => {
          setSyncStatus('syncing');
          setSyncError(null);
          try {
            const pulled = await pullCloudState(incomingCode);
            if (pulled.exists && pulled.state) {
              const localWasPristine = isPristineDefaultState(stateRef.current);
              const merged = mergePersistedStates(stateRef.current, pulled.state, 'remote');
              if (localWasPristine) {
                skipNextPushRef.current = true;
                setState(merged);
                setSyncConfig({
                  syncCode: incomingCode,
                  cloudVersion: pulled.version,
                  lastSyncedAt: pulled.updatedAt ?? new Date().toISOString()
                });
              } else {
                const pushed = await pushWithSmartMerge(incomingCode, merged, pulled.version);
                skipNextPushRef.current = true;
                setState(pushed.state);
                setSyncConfig({
                  syncCode: incomingCode,
                  cloudVersion: pushed.version,
                  lastSyncedAt: pushed.updatedAt
                });
              }
            } else {
              const res = await pushWithSmartMerge(incomingCode, stateRef.current, 0);
              setSyncConfig({
                syncCode: incomingCode,
                cloudVersion: res.version,
                lastSyncedAt: res.updatedAt
              });
            }
            setSyncStatus('synced');
            setSyncBanner(`☁️ 已自动同步家庭口令「${incomingCode}」，英语和数学现已共用同一个码！`);
            window.setTimeout(() => setSyncBanner(null), 5000);
          } catch (e) {
            setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
            setSyncError(e instanceof Error ? e.message : '自动同步失败');
          }
        })();
      } else if (syncConfigRef.current.syncCode === incomingCode) {
        void runCloudPullAndMerge(syncConfigRef.current);
      }
    } else if (syncConfigRef.current) {
      void runCloudPullAndMerge(syncConfigRef.current);
    }
    const onOnline = () => {
      if (syncConfigRef.current) void runCloudPullAndMerge(syncConfigRef.current);
    };
    const onVisible = () => {
      if (document.visibilityState === 'visible' && syncConfigRef.current) {
        void runCloudPullAndMerge(syncConfigRef.current);
      }
    };
    window.addEventListener('online', onOnline);
    document.addEventListener('visibilitychange', onVisible);
    return () => {
      window.removeEventListener('online', onOnline);
      document.removeEventListener('visibilitychange', onVisible);
    };
  }, [runCloudPullAndMerge]);

  useEffect(() => {
    sound.enabled = state.settings.soundEnabled;
    englishSpeech.accent = state.settings.accent;
    englishSpeech.speed = state.settings.speechSpeed;
    saveState(state);

    // Debounced auto-push whenever local state changes while cloud sync is active
    if (skipNextPushRef.current) {
      skipNextPushRef.current = false;
      return;
    }
    const cfg = syncConfigRef.current;
    if (!cfg) return;

    if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
    pushTimerRef.current = window.setTimeout(() => {
      if (syncConfigRef.current) {
        void runCloudPush(syncConfigRef.current, stateRef.current);
      }
    }, 1200);

    return () => {
      if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
    };
  }, [state, runCloudPush]);

  const handleCreateCloudSync = async (code: string) => {
    const cleaned = normalizeSyncCodeInput(code);
    setSyncStatus('syncing');
    setSyncError(null);
    const res = await pushWithSmartMerge(cleaned, stateRef.current, 0);
    if (res.merged) {
      skipNextPushRef.current = true;
      setState(res.state);
    }
    setSyncConfig({
      syncCode: cleaned,
      cloudVersion: res.version,
      lastSyncedAt: res.updatedAt
    });
    setSyncStatus('synced');
  };

  const handleJoinCloudSync = async (code: string): Promise<{ createdNew: boolean }> => {
    const cleaned = normalizeSyncCodeInput(code);
    setSyncStatus('syncing');
    setSyncError(null);
    const pulled = await pullCloudState(cleaned);
    if (pulled.exists && pulled.state) {
      const localWasPristine = isPristineDefaultState(stateRef.current);
      const merged = mergePersistedStates(stateRef.current, pulled.state, 'remote');
      if (localWasPristine) {
        skipNextPushRef.current = true;
        setState(merged);
        setSyncConfig({
          syncCode: cleaned,
          cloudVersion: pulled.version,
          lastSyncedAt: pulled.updatedAt ?? new Date().toISOString()
        });
      } else {
        // Local device also had study data: merge and push back cleanly
        const pushed = await pushWithSmartMerge(cleaned, merged, pulled.version);
        skipNextPushRef.current = true;
        setState(pushed.state);
        setSyncConfig({
          syncCode: cleaned,
          cloudVersion: pushed.version,
          lastSyncedAt: pushed.updatedAt
        });
      }
      setSyncStatus('synced');
      return { createdNew: false };
    } else {
      const pushed = await pushWithSmartMerge(cleaned, stateRef.current, 0);
      setSyncConfig({
        syncCode: cleaned,
        cloudVersion: pushed.version,
        lastSyncedAt: pushed.updatedAt
      });
      setSyncStatus('synced');
      return { createdNew: true };
    }
  };

  const handleManualCloudSync = async () => {
    const cfg = syncConfigRef.current;
    if (!cfg) return;
    setSyncStatus('syncing');
    setSyncError(null);
    try {
      const pulled = await pullCloudState(cfg.syncCode);
      if (pulled.exists && pulled.state) {
        const prefer = pulled.version > cfg.cloudVersion ? 'remote' : 'local';
        const merged = mergePersistedStates(stateRef.current, pulled.state, prefer);
        const pushed = await pushWithSmartMerge(cfg.syncCode, merged, pulled.version);
        skipNextPushRef.current = true;
        setState(pushed.state);
        setSyncConfig({
          syncCode: cfg.syncCode,
          cloudVersion: pushed.version,
          lastSyncedAt: pushed.updatedAt
        });
        setSyncStatus('synced');
      } else {
        await runCloudPush(cfg, stateRef.current);
      }
    } catch (e) {
      setSyncStatus(typeof navigator !== 'undefined' && !navigator.onLine ? 'offline' : 'error');
      const msg = e instanceof Error ? e.message : '同步失败，请稍后重试';
      setSyncError(msg);
      throw e;
    }
  };

  const handleDisconnectCloudSync = () => {
    if (pushTimerRef.current) window.clearTimeout(pushTimerRef.current);
    setSyncConfig(null);
    setSyncStatus('disconnected');
    setSyncError(null);
  };

  const allItems = useMemo(() => getAllItems(activeProfile.customItems), [activeProfile.customItems]);
  const activeScopeItems = useMemo(
    () => getItemsForScope(allItems, activeProfile.activeBookId, activeProfile.activeUnitNumber),
    [allItems, activeProfile.activeBookId, activeProfile.activeUnitNumber]
  );
  const activeLearnableScopeItems = useMemo(
    () => activeScopeItems.filter((it) => !activeProfile.progress[it.id]?.excluded),
    [activeScopeItems, activeProfile.progress]
  );
  const activeBook = useMemo(() => getBookById(activeProfile.activeBookId), [activeProfile.activeBookId]);
  const activeScopeLabel =
    activeProfile.activeUnitNumber > 0 ? `${activeBook.shortLabel} U${activeProfile.activeUnitNumber}` : `${activeBook.shortLabel} 全册`;

  const dailyGameCount = activeProfile.dailyGameCount ?? activeProfile.dailyNewQuota ?? 8;
  const dailyDictationCount = activeProfile.dailyDictationCount ?? activeProfile.dailyNewQuota ?? 8;

  const gamePlan = useMemo(
    () =>
      buildTargetedPlan(
        allItems,
        activeScopeItems,
        activeProfile.progress,
        today,
        dailyGameCount
      ),
    [allItems, activeScopeItems, activeProfile.progress, today, dailyGameCount]
  );

  const dictationPlan = useMemo(
    () =>
      buildTargetedPlan(
        allItems,
        activeScopeItems,
        activeProfile.progress,
        today,
        dailyDictationCount
      ),
    [allItems, activeScopeItems, activeProfile.progress, today, dailyDictationCount]
  );

  const handleUpdateDailyCounts = (nextGameCount: number, nextDictationCount: number) => {
    const safeGame = Math.max(0, Math.min(40, Math.floor(nextGameCount)));
    const safeDictation = Math.max(0, Math.min(40, Math.floor(nextDictationCount)));
    updateProfile((p) => ({
      ...p,
      dailyGameCount: safeGame,
      dailyDictationCount: safeDictation,
      dailyNewQuota: Math.max(safeGame, safeDictation),
      dailyLimit: Math.max(safeGame, safeDictation)
    }));
  };

  const forecast = useMemo(
    () => build7DayForecast(allItems, activeProfile.progress, today),
    [allItems, activeProfile.progress, today]
  );

  const unfamiliarItems = useMemo(
    () =>
      allItems.filter((it) => {
        const p = activeProfile.progress[it.id];
        return p?.status === 'unfamiliar' && !p.excluded;
      }),
    [allItems, activeProfile.progress]
  );

  const updateProfile = (updater: (p: ChildProfile) => ChildProfile) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => {
        if (p.id !== prev.activeProfileId) return p;
        const next = updater(p);
        return {
          ...next,
          unlockedBadges: evaluateUnlockedBadges(next, today)
        };
      })
    }));
  };

  const handleRateItem = (
    item: StudyItem,
    rating: ReviewRating,
    options?: { errorReason?: ErrorReason; wrongInput?: string; usedHints?: boolean }
  ) => {
    updateProfile((p) => {
      const nextRec = applyReviewRating(p.progress[item.id], item.id, rating, today, options);
      return {
        ...p,
        progress: {
          ...p.progress,
          [item.id]: nextRec
        }
      };
    });
  };

  const handleToggleStar = (itemId: string) => {
    updateProfile((p) => {
      const prev = p.progress[itemId] ?? createInitialProgress(itemId, today);
      return {
        ...p,
        progress: {
          ...p.progress,
          [itemId]: { ...prev, starred: !prev.starred }
        }
      };
    });
  };

  const handleToggleExcluded = (itemId: string, forceExcluded?: boolean) => {
    const nowIso = new Date().toISOString();
    updateProfile((p) => {
      const prev = p.progress[itemId];
      const nextVal = forceExcluded !== undefined ? forceExcluded : !prev?.excluded;
      return {
        ...p,
        progress: {
          ...p.progress,
          [itemId]: setItemExcluded(prev, itemId, nextVal, today, nowIso)
        }
      };
    });
  };

  const handleBatchSetExcluded = (itemIds: string[], excluded: boolean) => {
    if (itemIds.length === 0) return;
    const nowIso = new Date().toISOString();
    updateProfile((p) => {
      const nextProg = { ...p.progress };
      for (const id of itemIds) {
        nextProg[id] = setItemExcluded(nextProg[id], id, excluded, today, nowIso);
      }
      return {
        ...p,
        progress: nextProg
      };
    });
  };

  const handleCompleteSession = (earnedStars: number) => {
    updateProfile((p) => {
      const dates = p.completedDates.includes(today) ? p.completedDates : [...p.completedDates, today];
      return {
        ...p,
        stars: p.stars + earnedStars,
        lastActiveDate: today,
        completedDates: dates
      };
    });
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `orange-english-backup-${today}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (jsonStr: string): boolean => {
    try {
      const parsed = JSON.parse(jsonStr) as PersistedState;
      if (!parsed || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) return false;
      setState(parsed);
      return true;
    } catch {
      return false;
    }
  };

  const resetActiveQuizIfNeeded = () => {
    englishSpeech.stop();
    setRoute((curr) => (curr.name === 'game' || curr.name === 'dictation' ? { name: 'home' } : curr));
  };

  const handleSwitchProfile = (id: string) => {
    resetActiveQuizIfNeeded();
    setState((prev) => ({ ...prev, activeProfileId: id }));
  };

  const handleAddProfile = (name: string, avatar: string, bookId: Exclude<BookId, 'CUSTOM'>) => {
    resetActiveQuizIfNeeded();
    const created = createProfile(name, avatar, bookId);
    setState((prev) => ({
      ...prev,
      profiles: [...prev.profiles, created],
      activeProfileId: created.id
    }));
  };

  const handleEditProfile = (id: string, name: string, avatar: string) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === id ? { ...p, name, avatar } : p))
    }));
  };

  const handleDeleteProfile = (id: string) => {
    resetActiveQuizIfNeeded();
    setState((prev) => {
      if (prev.profiles.length <= 1) return prev;
      const remaining = prev.profiles.filter((p) => p.id !== id);
      const nextActive = prev.activeProfileId === id ? remaining[0].id : prev.activeProfileId;
      return {
        ...prev,
        profiles: remaining,
        activeProfileId: nextActive
      };
    });
  };

  const handleChangeBook = (bookId: Exclude<BookId, 'CUSTOM'>) => {
    resetActiveQuizIfNeeded();
    updateProfile((p) => ({ ...p, activeBookId: bookId, activeUnitNumber: 0 }));
  };

  const handleChangeUnit = (unitNum: number) => {
    resetActiveQuizIfNeeded();
    updateProfile((p) => ({ ...p, activeUnitNumber: unitNum }));
  };

  const handleSelectCat = (catId: string) => {
    updateProfile((p) => ({ ...p, favoriteCatId: catId }));
  };

  const handleCycleCat = () => {
    updateProfile((p) => ({ ...p, favoriteCatId: getNextCatBuddy(p.favoriteCatId).id }));
  };

  const handleSelectPetCategory = (category: PetCategory) => {
    updateProfile((p) => ({ ...p, favoriteCatId: pickBuddyForCategory(category, p.favoriteCatId).id }));
  };

  const navigateTab = (tab: NavTab) => {
    if (tab === 'home') setRoute({ name: 'home' });
    else if (tab === 'dictation') {
      setRoute({ name: 'dictation', items: dictationPlan.allQueue, key: Date.now() });
    } else if (tab === 'library') setRoute({ name: 'library', tab: 'books' });
    else if (tab === 'orchard') setRoute({ name: 'orchard' });
    else setRoute({ name: 'analytics' });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const isFocusMode = route.name === 'game';

  return (
    <div className="min-h-screen flex flex-col">
      <TopNav
        profile={activeProfile}
        profileCount={state.profiles.length}
        settings={state.settings}
        showHomeBtn={route.name !== 'home'}
        syncStatus={syncStatus}
        syncCode={syncConfig?.syncCode ?? null}
        onGoHome={() => {
          englishSpeech.stop();
          setRoute({ name: 'home' });
        }}
        onOpenSwitcher={(tab) => setSwitcherTab(tab)}
        onOpenCloudSync={() => setShowCloudSync(true)}
        onToggleAccent={() =>
          setState((prev) => ({
            ...prev,
            settings: { ...prev.settings, accent: prev.settings.accent === 'en-US' ? 'en-GB' : 'en-US' }
          }))
        }
        onToggleSpeed={() =>
          setState((prev) => ({
            ...prev,
            settings: { ...prev.settings, speechSpeed: prev.settings.speechSpeed === 'normal' ? 'slow' : 'normal' }
          }))
        }
        onToggleSound={() =>
          setState((prev) => ({
            ...prev,
            settings: { ...prev.settings, soundEnabled: !prev.settings.soundEnabled }
          }))
        }
        onToggleAutoPlayAudio={() =>
          setState((prev) => ({
            ...prev,
            settings: {
              ...prev.settings,
              autoPlayAudio: !prev.settings.autoPlayAudio,
              autoAudioMigratedV2: true
            }
          }))
        }
        dailyGameCount={dailyGameCount}
        dailyDictationCount={dailyDictationCount}
        onUpdateDailyCounts={handleUpdateDailyCounts}
        onOpenInstall={() => setShowInstall(true)}
      />

      <main className={`flex-1 ${isFocusMode ? 'pb-10' : 'pb-24 md:pb-12'}`}>
        {syncBanner && (
          <div className="no-print max-w-4xl mx-auto px-3 sm:px-5 pt-3">
            <div className="rounded-2xl bg-[#E8FBF2] border-2 border-[#8EE0B8] px-4 py-2.5 text-xs sm:text-sm font-black text-[#126142] flex items-center justify-between gap-2 animate-pop">
              <span>{syncBanner}</span>
              <button
                type="button"
                onClick={() => setSyncBanner(null)}
                className="text-xs px-2 py-0.5 rounded-lg bg-white/80 text-[#126142] whitespace-nowrap shrink-0"
              >
                知道了
              </button>
            </div>
          </div>
        )}
        {route.name === 'home' && (
          <HomeHub
            profile={activeProfile}
            gamePlan={gamePlan}
            dictationPlan={dictationPlan}
            dailyGameCount={dailyGameCount}
            dailyDictationCount={dailyDictationCount}
            totalUnfamiliar={unfamiliarItems.length}
            onUpdateDailyCounts={handleUpdateDailyCounts}
            onCycleCat={handleCycleCat}
            onSelectPetCategory={handleSelectPetCategory}
            onChangeUnit={handleChangeUnit}
            onStartGameDaily={() => {
              setRoute({
                name: 'game',
                title: '今日艾宾浩斯拼读闯关',
                items: gamePlan.allQueue,
                key: Date.now()
              });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartParentDictation={() => {
              setRoute({ name: 'dictation', items: dictationPlan.allQueue, key: Date.now() });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartErrorRescue={() => {
              setRoute({
                name: 'game',
                title: '顽固错词攻坚战',
                items: unfamiliarItems.slice(0, 10),
                key: Date.now()
              });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLibrary={(tab = 'books') => {
              setRoute({ name: 'library', tab });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenOrchard={() => {
              setRoute({ name: 'orchard' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenAnalytics={() => {
              setRoute({ name: 'analytics' });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {route.name === 'game' && (
          <GameAdventure
            key={route.key}
            title={route.title}
            catId={activeProfile.favoriteCatId}
            items={route.items}
            progressMap={activeProfile.progress}
            autoPlayAudio={state.settings.autoPlayAudio}
            onRateItem={handleRateItem}
            onFinishSession={handleCompleteSession}
            onExit={() => setRoute({ name: 'home' })}
          />
        )}

        {route.name === 'dictation' && (
          <ParentDictationMode
            key={route.key}
            childName={activeProfile.name}
            catId={activeProfile.favoriteCatId}
            items={route.items}
            scopeItems={activeLearnableScopeItems}
            scopeLabel={activeScopeLabel}
            progressMap={activeProfile.progress}
            today={today}
            autoPlayAudio={state.settings.autoPlayAudio}
            onRateItem={handleRateItem}
            onToggleStar={handleToggleStar}
            onToggleExcluded={handleToggleExcluded}
            onCompleteSession={handleCompleteSession}
            onExit={() => setRoute({ name: 'home' })}
          />
        )}

        {route.name === 'library' && (
          <TextbookLibrary
            key={route.tab}
            initialTab={route.tab}
            activeBookId={activeProfile.activeBookId}
            allItems={allItems}
            customItems={activeProfile.customItems}
            progressMap={activeProfile.progress}
            onSelectActiveBook={handleChangeBook}
            onToggleStar={handleToggleStar}
            onToggleExcluded={handleToggleExcluded}
            onBatchSetExcluded={handleBatchSetExcluded}
            onAddCustomItems={(items) =>
              updateProfile((p) => {
                const nextProg = { ...p.progress };
                for (const it of items) {
                  nextProg[it.id] = { ...createInitialProgress(it.id, today), starred: true };
                }
                return {
                  ...p,
                  customItems: [...items, ...p.customItems],
                  progress: nextProg
                };
              })
            }
            onDeleteCustomItem={(id) =>
              updateProfile((p) => ({
                ...p,
                customItems: p.customItems.filter((x) => x.id !== id)
              }))
            }
            onPracticeList={(title, list, mode) => {
              if (mode === 'game') {
                setRoute({ name: 'game', title, items: list, key: Date.now() });
              } else {
                setRoute({ name: 'dictation', items: list, key: Date.now() });
              }
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBack={() => setRoute({ name: 'home' })}
          />
        )}

        {route.name === 'orchard' && (
          <CatCafeGallery
            profile={activeProfile}
            onSelectCat={handleSelectCat}
            onBack={() => setRoute({ name: 'home' })}
          />
        )}

        {route.name === 'analytics' && (
          <ParentAnalytics
            profiles={state.profiles}
            activeProfile={activeProfile}
            allItems={allItems}
            dailyItems={dictationPlan.allQueue.length > 0 ? dictationPlan.allQueue : activeLearnableScopeItems.slice(0, 10)}
            forecast={forecast}
            today={today}
            dayOffset={dayOffset}
            dailyGameCount={dailyGameCount}
            dailyDictationCount={dailyDictationCount}
            onSimulateNextDay={() => setDayOffset((d) => d + 1)}
            onResetSimulatedDay={() => setDayOffset(0)}
            onSwitchProfile={handleSwitchProfile}
            onAddProfile={handleAddProfile}
            onEditProfile={handleEditProfile}
            onDeleteProfile={handleDeleteProfile}
            onUpdateDailyCounts={handleUpdateDailyCounts}
            syncConfig={syncConfig}
            syncStatus={syncStatus}
            onOpenCloudSync={() => setShowCloudSync(true)}
            onExportBackup={handleExportBackup}
            onImportBackup={handleImportBackup}
            onPracticeErrors={(list) => {
              setRoute({ name: 'game', title: '顽固错词专项消灭战', items: list, key: Date.now() });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBack={() => setRoute({ name: 'home' })}
          />
        )}
      </main>

      <footer className="no-print hidden md:block text-center py-4 text-xs font-bold text-[#9C9184] border-t border-[#F1E5D4] bg-[#FFFBF4]/80">
        🐾 喵喵英语乐园 · 12只真实萌猫伴学 · 人教版小学英语 1~6 年级（新起点 + PEP 全 12 册）自然拼读与艾宾浩斯记忆曲线
      </footer>

      {route.name !== 'game' && (
        <MobileBottomNav
          active={route.name}
          onNavigate={navigateTab}
        />
      )}

      {showInstall && <InstallGuideModal onClose={() => setShowInstall(false)} />}

      {showCloudSync && (
        <CloudSyncModal
          config={syncConfig}
          status={syncStatus}
          errorMessage={syncError}
          onCreateAndBind={handleCreateCloudSync}
          onJoinExisting={handleJoinCloudSync}
          onSyncNow={handleManualCloudSync}
          onDisconnect={handleDisconnectCloudSync}
          onClose={() => setShowCloudSync(false)}
        />
      )}

      {switcherTab && (
        <ProfileTextbookModal
          initialTab={switcherTab}
          profiles={state.profiles}
          activeProfile={activeProfile}
          onChangeBook={handleChangeBook}
          onChangeUnit={handleChangeUnit}
          onSwitchProfile={handleSwitchProfile}
          onAddProfile={handleAddProfile}
          onEditProfile={handleEditProfile}
          onDeleteProfile={handleDeleteProfile}
          onClose={() => setSwitcherTab(null)}
        />
      )}
    </div>
  );
};

export default App;

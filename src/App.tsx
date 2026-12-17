import React, { useEffect, useMemo, useState } from 'react';
import { getNextCatBuddy } from './data/cats';
import { getAllItems, getItemsForScope } from './data/curriculumIndex';
import type { BookId, ChildProfile, ErrorReason, ReviewRating, StudyItem } from './types';
import { englishSpeech } from './utils/englishSpeech';
import { sound } from './utils/sound';
import {
  addDays,
  applyReviewRating,
  build7DayForecast,
  buildDailyPlan,
  computeRetentionAnalytics,
  createInitialProgress,
  getTodayStr
} from './utils/srs';
import { createProfile, loadState, saveState, type PersistedState } from './utils/storage';
import { CatCafeGallery } from './components/CatCafeGallery';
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
  const [switcherTab, setSwitcherTab] = useState<null | 'textbook' | 'profiles'>(null);
  const [dayOffset, setDayOffset] = useState(0); // Parent preview toggle for verifying tomorrow's Ebbinghaus curve!

  const today = useMemo(() => addDays(getTodayStr(), dayOffset), [dayOffset]);
  const activeProfile = state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];

  useEffect(() => {
    sound.enabled = state.settings.soundEnabled;
    englishSpeech.accent = state.settings.accent;
    englishSpeech.speed = state.settings.speechSpeed;
    saveState(state);
  }, [state]);

  const allItems = useMemo(() => getAllItems(activeProfile.customItems), [activeProfile.customItems]);
  const activeScopeItems = useMemo(
    () => getItemsForScope(allItems, activeProfile.activeBookId, activeProfile.activeUnitNumber),
    [allItems, activeProfile.activeBookId, activeProfile.activeUnitNumber]
  );

  const dailyPlan = useMemo(
    () =>
      buildDailyPlan(
        allItems,
        activeScopeItems,
        activeProfile.progress,
        today,
        activeProfile.dailyLimit,
        activeProfile.dailyNewQuota
      ),
    [allItems, activeScopeItems, activeProfile.progress, today, activeProfile.dailyLimit, activeProfile.dailyNewQuota]
  );

  const forecast = useMemo(
    () => build7DayForecast(allItems, activeProfile.progress, today),
    [allItems, activeProfile.progress, today]
  );

  const unfamiliarItems = useMemo(
    () => allItems.filter((it) => activeProfile.progress[it.id]?.status === 'unfamiliar'),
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

  const navigateTab = (tab: NavTab) => {
    if (tab === 'home') setRoute({ name: 'home' });
    else if (tab === 'dictation') {
      const list = dailyPlan.allQueue.length > 0 ? dailyPlan.allQueue : activeScopeItems.slice(0, 10);
      setRoute({ name: 'dictation', items: list, key: Date.now() });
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
        onGoHome={() => {
          englishSpeech.stop();
          setRoute({ name: 'home' });
        }}
        onOpenSwitcher={(tab) => setSwitcherTab(tab)}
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
        onOpenInstall={() => setShowInstall(true)}
        onOpenAnalytics={() => setRoute({ name: 'analytics' })}
      />

      <main className={`flex-1 ${isFocusMode ? 'pb-10' : 'pb-24 md:pb-12'}`}>
        {route.name === 'home' && (
          <HomeHub
            profile={activeProfile}
            profileCount={state.profiles.length}
            plan={dailyPlan}
            forecast={forecast}
            totalUnfamiliar={unfamiliarItems.length}
            onOpenSwitcher={(tab) => setSwitcherTab(tab)}
            onSelectCat={handleSelectCat}
            onCycleCat={handleCycleCat}
            onChangeBook={handleChangeBook}
            onChangeUnit={handleChangeUnit}
            onStartGameDaily={() => {
              setRoute({
                name: 'game',
                title: '今日艾宾浩斯拼读闯关',
                items: dailyPlan.allQueue,
                key: Date.now()
              });
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onStartParentDictation={() => {
              setRoute({ name: 'dictation', items: dailyPlan.allQueue, key: Date.now() });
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
            progressMap={activeProfile.progress}
            today={today}
            onRateItem={handleRateItem}
            onToggleStar={handleToggleStar}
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
            dailyItems={dailyPlan.allQueue.length > 0 ? dailyPlan.allQueue : activeScopeItems.slice(0, 10)}
            today={today}
            dayOffset={dayOffset}
            onSimulateNextDay={() => setDayOffset((d) => d + 1)}
            onResetSimulatedDay={() => setDayOffset(0)}
            onSwitchProfile={handleSwitchProfile}
            onAddProfile={handleAddProfile}
            onEditProfile={handleEditProfile}
            onDeleteProfile={handleDeleteProfile}
            onUpdateQuotas={(dailyLimit, dailyNewQuota) =>
              updateProfile((p) => ({ ...p, dailyLimit, dailyNewQuota }))
            }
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

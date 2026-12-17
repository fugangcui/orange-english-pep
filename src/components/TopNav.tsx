import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Cloud,
  CloudOff,
  Home,
  Minus,
  Plus,
  RefreshCw,
  Settings,
  Smartphone,
  Turtle,
  Volume2,
  VolumeX
} from 'lucide-react';
import { getBookById } from '../data/books';
import { getCatBuddyById } from '../data/cats';
import type { AppSettings, ChildProfile } from '../types';
import { buildCrossAppSyncUrl, type CloudSyncStatus } from '../utils/cloudSync';
import { sound } from '../utils/sound';

interface TopNavProps {
  profile: ChildProfile;
  profileCount: number;
  settings: AppSettings;
  showHomeBtn: boolean;
  syncStatus: CloudSyncStatus;
  syncCode?: string | null;
  onGoHome: () => void;
  onOpenSwitcher: (tab: 'textbook' | 'profiles') => void;
  onOpenCloudSync: () => void;
  onToggleAccent: () => void;
  onToggleSpeed: () => void;
  onToggleSound: () => void;
  onToggleAutoPlayAudio: () => void;
  dailyGameCount: number;
  dailyDictationCount: number;
  onUpdateDailyCounts: (gameCount: number, dictationCount: number) => void;
  onOpenInstall: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  profile,
  profileCount,
  settings,
  showHomeBtn,
  syncStatus,
  syncCode,
  onGoHome,
  onOpenSwitcher,
  onOpenCloudSync,
  onToggleAccent,
  onToggleSpeed,
  onToggleSound,
  onToggleAutoPlayAudio,
  dailyGameCount,
  dailyDictationCount,
  onUpdateDailyCounts,
  onOpenInstall
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const activeBook = getBookById(profile.activeBookId);
  const activeCat = getCatBuddyById(profile.favoriteCatId);

  useEffect(() => {
    if (!menuOpen) return;
    const onDocClick = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    document.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      document.removeEventListener('keydown', onKeyDown);
    };
  }, [menuOpen]);

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFBF4]/95 backdrop-blur-md border-b-2 border-[#F2E3CE] safe-top">
      <div className="max-w-4xl mx-auto px-3 sm:px-5 py-2 flex items-center justify-between gap-2">
        {/* 左侧：首页返回 + 小猫档案 + 教材年级（精简仅留核心） */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          {showHomeBtn && (
            <button
              onClick={() => {
                sound.click();
                onGoHome();
              }}
              className="citrus-btn citrus-btn-cream px-2.5 py-1.5 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            >
              <Home className="w-4 h-4 text-[#FF832B] shrink-0" />
              <span>首页</span>
            </button>
          )}

          <button
            onClick={() => {
              sound.pop();
              onOpenSwitcher('profiles');
            }}
            className="citrus-btn bg-[#FFF4DC] border-2 border-[#F3C969] px-2.5 py-1.5 rounded-xl font-black text-xs sm:text-sm text-[#6E4400] inline-flex items-center gap-1.5 min-w-0 max-w-[120px] sm:max-w-[175px] whitespace-nowrap"
            title="切换使用人或添加新档案"
          >
            <img
              src={`${import.meta.env.BASE_URL}${activeCat.photo}`}
              alt={activeCat.name}
              className="w-5 h-5 rounded-full object-cover border border-[#E5B84B] shrink-0"
            />
            <span className="truncate">{profile.name}</span>
            {profileCount > 1 && (
              <span className="hidden sm:inline text-[10px] bg-white/80 px-1.5 py-0.5 rounded-full text-[#B86E00] shrink-0">
                {profileCount}人
              </span>
            )}
            <ChevronDown className="w-3.5 h-3.5 text-[#B86E00] shrink-0" />
          </button>

          <button
            onClick={() => {
              sound.pop();
              onOpenSwitcher('textbook');
            }}
            className="citrus-btn bg-[#FFF0E2] border-2 border-[#FFB87A] px-2.5 py-1.5 rounded-xl font-black text-xs sm:text-sm text-[#B84A07] inline-flex items-center gap-1 whitespace-nowrap shrink-0"
            title="选择同步教材与年级"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#FF832B] shrink-0" />
            <span className="sm:hidden">{activeBook.shortLabel}</span>
            <span className="hidden sm:inline">
              {activeBook.series.includes('新起点') ? '新起点' : 'PEP'} {activeBook.label}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#D4560A] shrink-0" />
          </button>
        </div>

        {/* 右侧：云同步 + 极简设置收纳菜单 */}
        <div className="flex items-center gap-1.5 shrink-0">
          <button
            onClick={() => {
              sound.pop();
              onOpenCloudSync();
            }}
            className={`citrus-btn px-2.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
              syncStatus === 'synced'
                ? 'bg-[#E6F9F1] border-2 border-[#7EDAB7] text-[#127A55]'
                : syncStatus === 'syncing'
                  ? 'bg-[#EAF4FF] border-2 border-[#9CC8FA] text-[#1D5F96]'
                  : syncStatus === 'offline' || syncStatus === 'error'
                    ? 'bg-[#FFF3D1] border-2 border-[#F5C656] text-[#9A5B00]'
                    : 'citrus-btn-cream'
            }`}
            aria-label="云端同步"
            title="手机与 iPad 云端同步"
          >
            {syncStatus === 'syncing' ? (
              <RefreshCw className="w-4 h-4 animate-spin shrink-0" />
            ) : syncStatus === 'offline' || syncStatus === 'error' ? (
              <CloudOff className="w-4 h-4 shrink-0" />
            ) : (
              <Cloud className="w-4 h-4 shrink-0" />
            )}
            <span className="hidden sm:inline">
              {syncStatus === 'synced'
                ? '已同步'
                : syncStatus === 'syncing'
                  ? '同步中'
                  : syncStatus === 'offline' || syncStatus === 'error'
                    ? '待同步'
                    : '云同步'}
            </span>
          </button>

          {/* 收纳次要设置（发音 / 语速 / 音效 / 装到桌面） */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => {
                sound.click();
                setMenuOpen((o) => !o);
              }}
              className={`citrus-btn p-2 rounded-xl whitespace-nowrap shrink-0 ${
                menuOpen ? 'bg-[#FFF0DB] border-2 border-[#FFB87A] text-[#B84A07]' : 'citrus-btn-cream'
              }`}
              aria-label="发音与更多设置"
              title="发音、语速、音效与安装到桌面"
            >
              <Settings className="w-4 h-4" />
            </button>

            {menuOpen && (
              <div className="absolute right-0 mt-2 w-64 rounded-2xl bg-white border-2 border-[#EAD9C3] shadow-xl p-2 space-y-1 z-50 animate-pop">
                <button
                  onClick={() => {
                    sound.click();
                    onToggleAutoPlayAudio();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#FFF8EC] flex items-center justify-between text-xs font-black text-[#2D2A32] whitespace-nowrap"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {settings.autoPlayAudio ? (
                      <Volume2 className="w-4 h-4 text-[#FF832B]" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-[#9A8F83]" />
                    )}
                    <span>切题自动朗读</span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      settings.autoPlayAudio
                        ? 'bg-[#FFF0DB] text-[#B84A07]'
                        : 'bg-[#F3ECE1] text-[#6E6358]'
                    }`}
                  >
                    {settings.autoPlayAudio ? '自动读' : '点再读'}
                  </span>
                </button>

                <button
                  onClick={() => {
                    sound.click();
                    onToggleAccent();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#FFF8EC] flex items-center justify-between text-xs font-black text-[#2D2A32] whitespace-nowrap"
                >
                  <span>🗣️ 朗读口音</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#FFF0DB] text-[#B84A07]">
                    {settings.accent === 'en-US' ? '🇺🇸 美音' : '🇬🇧 英音'}
                  </span>
                </button>

                <button
                  onClick={() => {
                    sound.click();
                    onToggleSpeed();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#FFF8EC] flex items-center justify-between text-xs font-black text-[#2D2A32] whitespace-nowrap"
                >
                  <span className="inline-flex items-center gap-1.5">
                    <Turtle className="w-4 h-4 text-[#24B47E]" />
                    <span>听写语速</span>
                  </span>
                  <span
                    className={`px-2 py-0.5 rounded-full ${
                      settings.speechSpeed === 'slow'
                        ? 'bg-[#E6F9F1] text-[#127A55]'
                        : 'bg-[#F3ECE1] text-[#6E6358]'
                    }`}
                  >
                    {settings.speechSpeed === 'slow' ? '慢速' : '正常'}
                  </span>
                </button>

                <button
                  onClick={onToggleSound}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#FFF8EC] flex items-center justify-between text-xs font-black text-[#2D2A32] whitespace-nowrap"
                >
                  <span className="inline-flex items-center gap-1.5">
                    {settings.soundEnabled ? (
                      <Volume2 className="w-4 h-4 text-[#24B47E]" />
                    ) : (
                      <VolumeX className="w-4 h-4 text-[#9A8F83]" />
                    )}
                    <span>游戏音效</span>
                  </span>
                  <span className="px-2 py-0.5 rounded-full bg-[#F3ECE1] text-[#6E6358]">
                    {settings.soundEnabled ? '已开启' : '已关闭'}
                  </span>
                </button>

                <div className="border-t border-[#F1E4D1] my-1" />

                <div className="px-3 py-1.5 space-y-2">
                  <div className="flex items-center justify-between text-xs font-black text-[#2D2A32]">
                    <span className="whitespace-nowrap">🎮 拼读题数</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onUpdateDailyCounts(dailyGameCount - 1, dailyDictationCount);
                        }}
                        disabled={dailyGameCount <= 0}
                        className="w-6 h-6 rounded-lg bg-[#FFF4E4] text-[#C84E10] flex items-center justify-center disabled:opacity-35"
                        aria-label="减少拼读题数"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-[#D4560A]">{dailyGameCount}</span>
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onUpdateDailyCounts(dailyGameCount + 1, dailyDictationCount);
                        }}
                        disabled={dailyGameCount >= 40}
                        className="w-6 h-6 rounded-lg bg-[#FFF4E4] text-[#C84E10] flex items-center justify-center disabled:opacity-35"
                        aria-label="增加拼读题数"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                  <div className="flex items-center justify-between text-xs font-black text-[#2D2A32]">
                    <span className="whitespace-nowrap">📋 听写题数</span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onUpdateDailyCounts(dailyGameCount, dailyDictationCount - 1);
                        }}
                        disabled={dailyDictationCount <= 0}
                        className="w-6 h-6 rounded-lg bg-[#E8FBF2] text-[#127A55] flex items-center justify-center disabled:opacity-35"
                        aria-label="减少听写题数"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="w-7 text-center text-[#127A55]">{dailyDictationCount}</span>
                      <button
                        type="button"
                        onClick={() => {
                          sound.click();
                          onUpdateDailyCounts(dailyGameCount, dailyDictationCount + 1);
                        }}
                        disabled={dailyDictationCount >= 40}
                        className="w-6 h-6 rounded-lg bg-[#E8FBF2] text-[#127A55] flex items-center justify-center disabled:opacity-35"
                        aria-label="增加听写题数"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                    </div>
                  </div>
                </div>

                <div className="border-t border-[#F1E4D1] my-1" />

                <button
                  onClick={() => {
                    sound.pop();
                    setMenuOpen(false);
                    onOpenInstall();
                  }}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#EAF4FF] flex items-center gap-2 text-xs font-black text-[#1D5F96] whitespace-nowrap"
                >
                  <Smartphone className="w-4 h-4 shrink-0" />
                  <span>安装到手机 / iPad 桌面</span>
                </button>

                <a
                  href={buildCrossAppSyncUrl('https://math.thebesttools.net', syncCode)}
                  className="w-full px-3 py-2.5 rounded-xl hover:bg-[#FFF5E8] flex items-center justify-between text-xs font-black text-[#B84A07] whitespace-nowrap"
                >
                  <span>🧮 切换到喵喵数学乐园</span>
                  <span className="text-[11px] opacity-80">{syncCode ? '带码直连 →' : '→'}</span>
                </a>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

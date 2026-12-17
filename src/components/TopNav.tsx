import React from 'react';
import { BookOpen, ChevronDown, Cloud, CloudOff, Home, RefreshCw, Smartphone, Sparkles, Turtle, Volume2, VolumeX } from 'lucide-react';
import { getBookById } from '../data/books';
import { getCatBuddyById } from '../data/cats';
import type { AppSettings, ChildProfile } from '../types';
import type { CloudSyncStatus } from '../utils/cloudSync';
import { sound } from '../utils/sound';

interface TopNavProps {
  profile: ChildProfile;
  profileCount: number;
  settings: AppSettings;
  showHomeBtn: boolean;
  syncStatus: CloudSyncStatus;
  onGoHome: () => void;
  onOpenSwitcher: (tab: 'textbook' | 'profiles') => void;
  onOpenCloudSync: () => void;
  onToggleAccent: () => void;
  onToggleSpeed: () => void;
  onToggleSound: () => void;
  onOpenInstall: () => void;
  onOpenAnalytics: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  profile,
  profileCount,
  settings,
  showHomeBtn,
  syncStatus,
  onGoHome,
  onOpenSwitcher,
  onOpenCloudSync,
  onToggleAccent,
  onToggleSpeed,
  onToggleSound,
  onOpenInstall,
  onOpenAnalytics
}) => {
  const activeBook = getBookById(profile.activeBookId);
  const activeCat = getCatBuddyById(profile.favoriteCatId);

  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFBF4]/95 backdrop-blur-md border-b-2 border-[#F2E3CE] safe-top">
      <div className="max-w-6xl mx-auto px-2.5 sm:px-5 py-2 flex items-center justify-between gap-1.5 sm:gap-2">
        {/* 左侧：品牌 / 返回 + 使用人切换 + 教材年级切换 */}
        <div className="flex items-center gap-1.5 sm:gap-2 min-w-0">
          {showHomeBtn ? (
            <button
              onClick={() => {
                sound.click();
                onGoHome();
              }}
              className="citrus-btn citrus-btn-cream px-2.5 py-1.5 sm:px-3.5 sm:py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 shrink-0"
            >
              <Home className="w-4 h-4 text-[#FF832B]" />
              <span className="hidden sm:inline">今日乐园</span>
              <span className="sm:hidden">首页</span>
            </button>
          ) : (
            <img
              src={`${import.meta.env.BASE_URL}${activeCat.photo}`}
              alt={`${activeCat.breedCn} ${activeCat.name}`}
              className="hidden sm:block w-9 h-9 rounded-xl object-cover border-2 border-[#EEDBC2] shadow-sm shrink-0"
            />
          )}

          {/* 使用人切换胶囊 */}
          <button
            onClick={() => {
              sound.pop();
              onOpenSwitcher('profiles');
            }}
            className="citrus-btn bg-[#FFF3D1] border-2 border-[#F5C656] px-2 sm:px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm text-[#6E4400] inline-flex items-center gap-1.5 min-w-0 max-w-[125px] sm:max-w-[175px]"
            title="切换使用人或添加新孩子档案"
          >
            <img
              src={`${import.meta.env.BASE_URL}${activeCat.photo}`}
              alt={activeCat.name}
              className="w-5 h-5 rounded-full object-cover border border-[#E5B84B] shrink-0"
            />
            <span className="truncate">{profile.name}</span>
            {profileCount > 1 && (
              <span className="hidden md:inline text-[10px] bg-white/80 px-1.5 py-0.5 rounded-full text-[#B86E00] shrink-0">
                {profileCount}人
              </span>
            )}
            <ChevronDown className="w-3.5 h-3.5 text-[#B86E00] shrink-0" />
          </button>

          {/* 教材/年级切换胶囊 */}
          <button
            onClick={() => {
              sound.pop();
              onOpenSwitcher('textbook');
            }}
            className="citrus-btn bg-[#FFF0E2] border-2 border-[#FFB87A] px-2 sm:px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm text-[#B84A07] inline-flex items-center gap-1 shrink-0"
            title="选择同步教材与年级（人教版 1~6 年级 12 册）"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#FF832B] shrink-0" />
            <span className="sm:hidden">{activeBook.shortLabel}</span>
            <span className="hidden sm:inline">
              {activeBook.series.includes('新起点') ? '新起点' : 'PEP'} {activeBook.label}
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-[#D4560A] shrink-0" />
          </button>
        </div>

        {/* 右侧控制组 */}
        <div className="flex items-center gap-1 sm:gap-1.5 shrink-0">
          {/* 英美口音切换 */}
          <button
            onClick={() => {
              sound.click();
              onToggleAccent();
            }}
            className="citrus-btn citrus-btn-cream px-2 sm:px-2.5 py-1.5 rounded-xl font-black text-xs"
            title="切换美式/英式发音"
          >
            <span className="sm:hidden">{settings.accent === 'en-US' ? '🇺🇸' : '🇬🇧'}</span>
            <span className="hidden sm:inline">{settings.accent === 'en-US' ? '🇺🇸 美音' : '🇬🇧 英音'}</span>
          </button>

          {/* 慢速开关 */}
          <button
            onClick={() => {
              sound.click();
              onToggleSpeed();
            }}
            className={`citrus-btn p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 ${
              settings.speechSpeed === 'slow'
                ? 'bg-[#E6F9F1] border-2 border-[#24B47E] text-[#127A55]'
                : 'citrus-btn-cream'
            }`}
            title="切换听写朗读语速（正常 / 0.68倍慢速）"
            aria-label="切换语速"
          >
            <Turtle className="w-4 h-4" />
            <span className="hidden md:inline">{settings.speechSpeed === 'slow' ? '慢速开' : '正常速'}</span>
          </button>

          {/* 音效 */}
          <button
            onClick={onToggleSound}
            className="citrus-btn citrus-btn-cream p-1.5 sm:p-2 rounded-xl"
            aria-label="切换音效"
            title={settings.soundEnabled ? '关闭游戏音效' : '开启游戏音效'}
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#24B47E]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#9A8F83]" />
            )}
          </button>

          {/* 云端同步状态按钮 */}
          <button
            onClick={() => {
              sound.pop();
              onOpenCloudSync();
            }}
            className={`citrus-btn p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 ${
              syncStatus === 'synced'
                ? 'bg-[#E6F9F1] border-2 border-[#7EDAB7] text-[#127A55]'
                : syncStatus === 'syncing'
                  ? 'bg-[#EAF4FF] border-2 border-[#9CC8FA] text-[#1D5F96]'
                  : syncStatus === 'offline' || syncStatus === 'error'
                    ? 'bg-[#FFF3D1] border-2 border-[#F5C656] text-[#9A5B00]'
                    : 'citrus-btn-cream'
            }`}
            aria-label="云端同步"
            title={
              syncStatus === 'synced'
                ? '已开启 Cloudflare 云端实时同步'
                : syncStatus === 'syncing'
                  ? '正在同步到云端…'
                  : syncStatus === 'offline' || syncStatus === 'error'
                    ? '云端同步待重试（点此查看）'
                    : '开启手机 & iPad 云端同步'
            }
          >
            {syncStatus === 'syncing' ? (
              <RefreshCw className="w-4 h-4 animate-spin" />
            ) : syncStatus === 'offline' || syncStatus === 'error' ? (
              <CloudOff className="w-4 h-4" />
            ) : (
              <Cloud className="w-4 h-4" />
            )}
            <span className="hidden lg:inline">
              {syncStatus === 'synced'
                ? '已云同步'
                : syncStatus === 'syncing'
                  ? '同步中'
                  : syncStatus === 'offline' || syncStatus === 'error'
                    ? '待同步'
                    : '云同步'}
            </span>
          </button>

          {/* 装到手机/iPad */}
          <button
            onClick={() => {
              sound.pop();
              onOpenInstall();
            }}
            className="citrus-btn bg-[#EAF4FF] border-2 border-[#BBD9FB] text-[#2262AD] p-1.5 sm:px-2.5 sm:py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1"
            aria-label="安装到手机或iPad"
            title="添加到手机/iPad 主屏幕全屏使用"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden lg:inline">装到桌面</span>
          </button>

          {/* 星星积分（平板/电脑展示，手机在首页卡片与果园查看） */}
          <button
            onClick={() => {
              sound.click();
              onOpenAnalytics();
            }}
            className="hidden md:inline-flex citrus-btn bg-[#FFF3D1] border-2 border-[#F5C656] px-2.5 py-1.5 rounded-xl items-center gap-1 font-black text-xs text-[#6E4400]"
            title="学情分析与档案管理"
          >
            <Sparkles className="w-3.5 h-3.5 fill-[#FFB703] text-[#FFB703]" />
            <span>{profile.stars}</span>
          </button>
        </div>
      </div>
    </header>
  );
};

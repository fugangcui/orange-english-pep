import React from 'react';
import { Home, Smartphone, Sparkles, Turtle, Volume2, VolumeX } from 'lucide-react';
import type { AppSettings, ChildProfile } from '../types';
import { sound } from '../utils/sound';

interface TopNavProps {
  profile: ChildProfile;
  settings: AppSettings;
  showHomeBtn: boolean;
  onGoHome: () => void;
  onToggleAccent: () => void;
  onToggleSpeed: () => void;
  onToggleSound: () => void;
  onOpenInstall: () => void;
  onOpenAnalytics: () => void;
}

export const TopNav: React.FC<TopNavProps> = ({
  profile,
  settings,
  showHomeBtn,
  onGoHome,
  onToggleAccent,
  onToggleSpeed,
  onToggleSound,
  onOpenInstall,
  onOpenAnalytics
}) => {
  return (
    <header className="no-print sticky top-0 z-40 bg-[#FFFBF4]/95 backdrop-blur-md border-b-2 border-[#F2E3CE] safe-top">
      <div className="max-w-6xl mx-auto px-3 sm:px-5 py-2 flex items-center justify-between gap-2">
        {/* 左侧品牌 / 返回 */}
        <div className="flex items-center gap-2 min-w-0">
          {showHomeBtn ? (
            <button
              onClick={() => {
                sound.click();
                onGoHome();
              }}
              className="citrus-btn citrus-btn-cream px-3 py-1.5 sm:px-3.5 sm:py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 shrink-0"
            >
              <Home className="w-4 h-4 text-[#FF832B]" />
              <span>今日乐园</span>
            </button>
          ) : (
            <div className="flex items-center gap-2 min-w-0">
              <img
                src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
                alt="橙汁英语本"
                className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl shadow-sm shrink-0"
              />
              <div className="min-w-0">
                <div className="font-black text-sm sm:text-lg leading-tight text-[#2D2A32] truncate">
                  <span className="sm:hidden">{profile.name}英语</span>
                  <span className="hidden sm:inline">{profile.name}的英语本</span>
                </div>
                <div className="hidden sm:block text-[11px] font-bold text-[#8A7E72] truncate">
                  人教版 PEP 3~6 年级 · 自然拼读 + 艾宾浩斯记忆曲线
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 右侧控制组 */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          {/* 英美口音切换 */}
          <button
            onClick={() => {
              sound.click();
              onToggleAccent();
            }}
            className="citrus-btn citrus-btn-cream px-2.5 py-1.5 rounded-xl font-black text-xs"
            title="切换美式/英式发音"
          >
            {settings.accent === 'en-US' ? '🇺🇸 美音' : '🇬🇧 英音'}
          </button>

          {/* 慢速开关 */}
          <button
            onClick={() => {
              sound.click();
              onToggleSpeed();
            }}
            className={`citrus-btn p-2 sm:px-2.5 sm:py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 ${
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
            className="citrus-btn citrus-btn-cream p-2 rounded-xl"
            aria-label="切换音效"
            title={settings.soundEnabled ? '关闭游戏音效' : '开启游戏音效'}
          >
            {settings.soundEnabled ? (
              <Volume2 className="w-4 h-4 text-[#24B47E]" />
            ) : (
              <VolumeX className="w-4 h-4 text-[#9A8F83]" />
            )}
          </button>

          {/* 装到手机/iPad */}
          <button
            onClick={() => {
              sound.pop();
              onOpenInstall();
            }}
            className="citrus-btn bg-[#EAF4FF] border-2 border-[#BBD9FB] text-[#2262AD] p-2 sm:px-2.5 sm:py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1"
            aria-label="安装到手机或iPad"
            title="添加到手机/iPad 主屏幕全屏使用"
          >
            <Smartphone className="w-4 h-4" />
            <span className="hidden lg:inline">装到桌面</span>
          </button>

          {/* 星星 & 档案 */}
          <button
            onClick={() => {
              sound.click();
              onOpenAnalytics();
            }}
            className="citrus-btn bg-[#FFF3D1] border-2 border-[#F5C656] px-2.5 sm:px-3 py-1.5 rounded-xl inline-flex items-center gap-1 font-black text-xs sm:text-sm text-[#6E4400]"
            title="学情分析与档案管理"
          >
            <span className="hidden sm:inline">{profile.avatar}</span>
            <span className="inline-flex items-center gap-0.5 bg-white px-1.5 py-0.5 rounded-full text-xs text-[#D97706]">
              <Sparkles className="w-3.5 h-3.5 fill-[#FFB703] text-[#FFB703]" />
              {profile.stars}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};

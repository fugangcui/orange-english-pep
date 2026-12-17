import React, { useState } from 'react';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Flame,
  Gamepad2,
  Headphones,
  Heart,
  Minus,
  Plus,
  SlidersHorizontal
} from 'lucide-react';
import { getBookById } from '../data/books';
import { CAT_BUDDIES, getCatBuddyById, getPetCategoryMeta, PET_CATEGORIES, type PetCategory } from '../data/cats';
import type { ChildProfile, DailyPlan } from '../types';
import { sound } from '../utils/sound';
import { CatBuddyCard } from './CatBuddyCard';

interface HomeHubProps {
  profile: ChildProfile;
  gamePlan: DailyPlan;
  dictationPlan: DailyPlan;
  dailyGameCount: number;
  dailyDictationCount: number;
  totalUnfamiliar: number;
  onUpdateDailyCounts: (gameCount: number, dictationCount: number) => void;
  onCycleCat: () => void;
  onSelectPetCategory: (category: PetCategory) => void;
  onChangeUnit: (unitNum: number) => void;
  onStartGameDaily: () => void;
  onStartParentDictation: () => void;
  onStartErrorRescue: () => void;
  onOpenLibrary: (tab?: 'books' | 'phonics' | 'custom') => void;
  onOpenOrchard: () => void;
  onOpenAnalytics: () => void;
}

const QUICK_COUNTS = [0, 5, 8, 12, 20] as const;

export const HomeHub: React.FC<HomeHubProps> = ({
  profile,
  gamePlan,
  dictationPlan,
  dailyGameCount,
  dailyDictationCount,
  totalUnfamiliar,
  onUpdateDailyCounts,
  onCycleCat,
  onSelectPetCategory,
  onChangeUnit,
  onStartGameDaily,
  onStartParentDictation,
  onStartErrorRescue,
  onOpenLibrary,
  onOpenOrchard,
  onOpenAnalytics
}) => {
  const [showQuotaPanel, setShowQuotaPanel] = useState(false);

  const activeBook = getBookById(profile.activeBookId);
  const activeCat = getCatBuddyById(profile.favoriteCatId);
  const activeTheme = getPetCategoryMeta(activeCat.category);
  const doneToday = profile.completedDates.includes(dictationPlan.today);

  const overviewPlan =
    dictationPlan.allQueue.length >= gamePlan.allQueue.length ? dictationPlan : gamePlan;
  const wordCount = overviewPlan.allQueue.filter((i) => i.kind === 'word').length;
  const phraseCount = overviewPlan.allQueue.filter((i) => i.kind === 'phrase').length;
  const sentenceCount = overviewPlan.allQueue.filter((i) => i.kind === 'sentence').length;

  const greetingText =
    gamePlan.allQueue.length === 0 && dictationPlan.allQueue.length === 0
      ? `喵！${profile.name}今日任务为 0 题，点下方「调题数」可随时设定拼读或听写个数，或去词库自选练习～`
      : `嗨 ${profile.name}！今天由${activeCat.breedCn}「${activeCat.name}」陪你：拼读闯关 ${gamePlan.allQueue.length} 题、家长听写 ${dictationPlan.allQueue.length} 题，已均衡搭配单词、短语和句子！`;

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 py-4 sm:py-6 space-y-4 sm:space-y-5">
      {/* 首页唯一核心主卡：萌宠陪读 + 主题切换 + 今日任务 + 独立题数 + 两大主按钮 */}
      <section className={`citrus-card p-4 sm:p-6 bg-gradient-to-br ${activeTheme.heroGradient} space-y-4 sm:space-y-5 transition-colors`}>
        {/* 萌宠伴学与问候 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <CatBuddyCard
            catId={activeCat.id}
            mood={doneToday ? 'cheer' : overviewPlan.retryErrors.length > 0 ? 'listening' : 'happy'}
            size={84}
            onSwitchCat={onCycleCat}
            message={greetingText}
          />
        </div>

        {/* 一键切换 7 大萌宠主题（小猫 / 小狗 / 小羊 / 小松鼠 / 小鸭子 / 小雪人 / 更多） */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {PET_CATEGORIES.map((cat) => {
            const isSel = activeCat.category === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  sound.pop();
                  onSelectPetCategory(cat.id);
                }}
                className={`px-2.5 py-1 rounded-full border text-xs font-black inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-all ${
                  isSel
                    ? `${cat.activeChipClass} shadow-xs`
                    : 'bg-white/80 border-[#E8D8C3] text-[#5C4E42] hover:bg-white'
                }`}
                title={`切换为${cat.label}主题`}
              >
                <span>{cat.emoji}</span>
                <span>{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* 当前教材单元单行横滑切换（绝不换行） */}
        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          <button
            onClick={() => {
              sound.click();
              onChangeUnit(0);
            }}
            className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap shrink-0 ${
              profile.activeUnitNumber === 0 ? 'citrus-btn-mint' : 'citrus-btn-cream'
            }`}
          >
            {activeBook.shortLabel} 全册
          </button>
          {activeBook.units.map((u) => (
            <button
              key={u.unitNumber}
              onClick={() => {
                sound.click();
                onChangeUnit(u.unitNumber);
              }}
              className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap shrink-0 ${
                profile.activeUnitNumber === u.unitNumber ? 'citrus-btn-mint' : 'citrus-btn-cream'
              }`}
            >
              {u.emoji} U{u.unitNumber} {u.titleCn}
            </button>
          ))}
        </div>

        {/* 今日任务精简 3 格 + 题数快捷调节入口 */}
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-2xl bg-white/95 border-2 border-[#FFD6DB] py-2.5 px-2 text-center">
              <div className="text-[11px] font-black text-[#C93040] whitespace-nowrap">错词抢救</div>
              <div className="text-2xl font-black text-[#E03B4B] leading-tight mt-0.5">
                {overviewPlan.retryErrors.length}
              </div>
            </div>
            <div className="rounded-2xl bg-white/95 border-2 border-[#F6DFA0] py-2.5 px-2 text-center">
              <div className="text-[11px] font-black text-[#9C6400] whitespace-nowrap">到期复习</div>
              <div className="text-2xl font-black text-[#D98200] leading-tight mt-0.5">
                {overviewPlan.dueReviews.length}
              </div>
            </div>
            <div className="rounded-2xl bg-white/95 border-2 border-[#B8EBCD] py-2.5 px-2 text-center">
              <div className="text-[11px] font-black text-[#127A55] whitespace-nowrap">今日新学</div>
              <div className="text-2xl font-black text-[#20AD77] leading-tight mt-0.5">
                {overviewPlan.newItems.length}
              </div>
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 px-1 text-xs font-bold text-[#6E6358]">
            <span className="truncate">
              {overviewPlan.allQueue.length > 0 ? (
                <>
                  词 {wordCount} · 短语 {phraseCount} · 句 {sentenceCount}
                </>
              ) : (
                <>当前每日题数为 0</>
              )}
              <span className="ml-2 text-[#B86E00] font-black">⭐ {profile.stars}</span>
            </span>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setShowQuotaPanel((v) => !v);
              }}
              className={`px-2.5 py-1 rounded-xl border text-[11px] font-black inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                showQuotaPanel
                  ? 'bg-[#2D2A32] text-white border-[#2D2A32]'
                  : 'bg-white text-[#6E563B] border-[#E8D8C3] hover:border-[#FF832B]'
              }`}
            >
              <SlidersHorizontal className="w-3 h-3 shrink-0" />
              <span>{showQuotaPanel ? '收起题数' : '调题数'}</span>
            </button>
          </div>

          {/* 展开的独立题数调节面板（拼读闯关 & 家长听写完全独立，均支持设为 0） */}
          {showQuotaPanel && (
            <div className="rounded-2xl bg-white border-2 border-[#F0DEC4] p-3.5 space-y-3 animate-pop">
              {/* 1. 孩子拼读闯关题数 */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-[#2D2A32] whitespace-nowrap">
                    🎮 拼读闯关题数
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        onUpdateDailyCounts(dailyGameCount - 1, dailyDictationCount);
                      }}
                      disabled={dailyGameCount <= 0}
                      className="w-7 h-7 rounded-lg bg-[#FFF4E4] text-[#C84E10] flex items-center justify-center disabled:opacity-35"
                      aria-label="减少拼读题数"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center font-black text-sm text-[#D4560A] whitespace-nowrap">
                      {dailyGameCount} 题
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        onUpdateDailyCounts(dailyGameCount + 1, dailyDictationCount);
                      }}
                      disabled={dailyGameCount >= 40}
                      className="w-7 h-7 rounded-lg bg-[#FFF4E4] text-[#C84E10] flex items-center justify-center disabled:opacity-35"
                      aria-label="增加拼读题数"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {QUICK_COUNTS.map((n) => (
                    <button
                      key={`game-${n}`}
                      type="button"
                      onClick={() => {
                        sound.click();
                        onUpdateDailyCounts(n, dailyDictationCount);
                      }}
                      className={`px-2.5 py-0.5 rounded-lg text-[11px] font-black whitespace-nowrap shrink-0 border ${
                        dailyGameCount === n
                          ? 'bg-[#FF832B] text-white border-[#FF832B]'
                          : 'bg-[#FAF5EE] text-[#6E6358] border-[#EDE0CE]'
                      }`}
                    >
                      {n === 0 ? '0 (关闭)' : `${n} 题`}
                    </button>
                  ))}
                </div>
              </div>

              <div className="border-t border-[#F4E9DA]" />

              {/* 2. 家长听写题数 */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-black text-[#2D2A32] whitespace-nowrap">
                    📋 家长听写题数
                  </span>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        onUpdateDailyCounts(dailyGameCount, dailyDictationCount - 1);
                      }}
                      disabled={dailyDictationCount <= 0}
                      className="w-7 h-7 rounded-lg bg-[#E8FBF2] text-[#127A55] flex items-center justify-center disabled:opacity-35"
                      aria-label="减少听写题数"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-10 text-center font-black text-sm text-[#127A55] whitespace-nowrap">
                      {dailyDictationCount} 题
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        onUpdateDailyCounts(dailyGameCount, dailyDictationCount + 1);
                      }}
                      disabled={dailyDictationCount >= 40}
                      className="w-7 h-7 rounded-lg bg-[#E8FBF2] text-[#127A55] flex items-center justify-center disabled:opacity-35"
                      aria-label="增加听写题数"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
                <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                  {QUICK_COUNTS.map((n) => (
                    <button
                      key={`dict-${n}`}
                      type="button"
                      onClick={() => {
                        sound.click();
                        onUpdateDailyCounts(dailyGameCount, n);
                      }}
                      className={`px-2.5 py-0.5 rounded-lg text-[11px] font-black whitespace-nowrap shrink-0 border ${
                        dailyDictationCount === n
                          ? 'bg-[#20AD77] text-white border-[#20AD77]'
                          : 'bg-[#FAF5EE] text-[#6E6358] border-[#EDE0CE]'
                      }`}
                    >
                      {n === 0 ? '0 (关闭)' : `${n} 题`}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>

        {/* 两大核心开始按钮（各自独立显示今日题数） */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
          <button
            onClick={() => {
              sound.pop();
              if (gamePlan.allQueue.length === 0) {
                setShowQuotaPanel(true);
              } else {
                onStartGameDaily();
              }
            }}
            className={`citrus-btn citrus-btn-orange px-5 py-3.5 rounded-2xl font-black text-base flex items-center justify-center gap-2 whitespace-nowrap ${
              gamePlan.allQueue.length === 0 ? 'opacity-65' : ''
            }`}
          >
            <Gamepad2 className="w-5 h-5 shrink-0" />
            <span>
              孩子自玩：拼读闯关 ({gamePlan.allQueue.length}题)
            </span>
          </button>

          <button
            onClick={() => {
              sound.pop();
              onStartParentDictation();
            }}
            className="citrus-btn citrus-btn-mint px-5 py-3.5 rounded-2xl font-black text-base flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <ClipboardCheck className="w-5 h-5 shrink-0" />
            <span>
              家长陪练：听写打卡 ({dictationPlan.allQueue.length}题)
            </span>
          </button>
        </div>
      </section>

      {/* 有红灯顽固错词时才显示的一键抢救条 */}
      {totalUnfamiliar > 0 && (
        <button
          onClick={() => {
            sound.pop();
            onStartErrorRescue();
          }}
          className="w-full citrus-card-soft px-4 py-3 bg-[#FFF2F4] border-[#FFC9D0] flex items-center justify-between gap-2 hover:bg-[#FFE8EC] transition-colors"
        >
          <span className="font-black text-sm text-[#B82535] inline-flex items-center gap-2 whitespace-nowrap">
            <Flame className="w-4 h-4 text-[#E03B4B] shrink-0" />
            <span>顽固错词专项消灭 ({totalUnfamiliar} 项)</span>
          </span>
          <span className="text-xs font-black text-[#C93040] whitespace-nowrap">去消灭 →</span>
        </button>
      )}

      {/* 极简底部功能直达（手机双列绝不换行） */}
      <section className="grid grid-cols-2 sm:grid-cols-5 gap-2">
        <button
          onClick={() => {
            sound.click();
            onOpenLibrary('books');
          }}
          className="citrus-btn citrus-btn-cream py-2.5 px-3 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <BookOpen className="w-4 h-4 text-[#FF832B] shrink-0" />
          <span>教材词库</span>
        </button>

        <button
          onClick={() => {
            sound.click();
            onOpenLibrary('phonics');
          }}
          className="citrus-btn citrus-btn-cream py-2.5 px-3 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Headphones className="w-4 h-4 text-[#7D5FD4] shrink-0" />
          <span>自然拼读</span>
        </button>

        <button
          onClick={() => {
            sound.click();
            onOpenLibrary('custom');
          }}
          className="citrus-btn citrus-btn-cream py-2.5 px-3 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Plus className="w-4 h-4 text-[#3B88DF] shrink-0" />
          <span>导老师词</span>
        </button>

        <button
          onClick={() => {
            sound.click();
            onOpenOrchard();
          }}
          className="citrus-btn citrus-btn-cream py-2.5 px-3 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <Heart className="w-4 h-4 text-[#E85D75] shrink-0" />
          <span>萌宠馆 ({CAT_BUDDIES.length}位)</span>
        </button>

        <button
          onClick={() => {
            sound.click();
            onOpenAnalytics();
          }}
          className="col-span-2 sm:col-span-1 citrus-btn citrus-btn-cream py-2.5 px-3 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1.5 whitespace-nowrap"
        >
          <BarChart3 className="w-4 h-4 text-[#20AD77] shrink-0" />
          <span>学情打印</span>
        </button>
      </section>
    </div>
  );
};

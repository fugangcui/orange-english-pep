import React from 'react';
import {
  BarChart3,
  BookOpen,
  ClipboardCheck,
  Flame,
  Gamepad2,
  Headphones,
  Heart,
  Plus,
  Sparkles
} from 'lucide-react';
import { getBookById } from '../data/books';
import { CAT_BUDDIES, getCatBuddyById } from '../data/cats';
import type { ChildProfile, DailyPlan } from '../types';
import { sound } from '../utils/sound';
import { CatBuddyCard } from './CatBuddyCard';

interface HomeHubProps {
  profile: ChildProfile;
  plan: DailyPlan;
  totalUnfamiliar: number;
  onCycleCat: () => void;
  onChangeUnit: (unitNum: number) => void;
  onStartGameDaily: () => void;
  onStartParentDictation: () => void;
  onStartErrorRescue: () => void;
  onOpenLibrary: (tab?: 'books' | 'phonics' | 'custom') => void;
  onOpenOrchard: () => void;
  onOpenAnalytics: () => void;
}

export const HomeHub: React.FC<HomeHubProps> = ({
  profile,
  plan,
  totalUnfamiliar,
  onCycleCat,
  onChangeUnit,
  onStartGameDaily,
  onStartParentDictation,
  onStartErrorRescue,
  onOpenLibrary,
  onOpenOrchard,
  onOpenAnalytics
}) => {
  const activeBook = getBookById(profile.activeBookId);
  const activeCat = getCatBuddyById(profile.favoriteCatId);
  const doneToday = profile.completedDates.includes(plan.today);

  const wordCount = plan.allQueue.filter((i) => i.kind === 'word').length;
  const phraseCount = plan.allQueue.filter((i) => i.kind === 'phrase').length;
  const sentenceCount = plan.allQueue.filter((i) => i.kind === 'sentence').length;

  return (
    <div className="max-w-4xl mx-auto px-3 sm:px-5 py-4 sm:py-6 space-y-4 sm:space-y-5">
      {/* 首页唯一核心主卡：萌猫陪读 + 今日任务 + 两大主按钮 */}
      <section className="citrus-card p-4 sm:p-6 bg-gradient-to-br from-[#FFFDF9] via-[#FFF6EC] to-[#FFECF2] space-y-4 sm:space-y-5">
        {/* 小猫伴学与问候 */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <CatBuddyCard
            catId={activeCat.id}
            mood={doneToday ? 'cheer' : plan.retryErrors.length > 0 ? 'listening' : 'happy'}
            size={84}
            onSwitchCat={onCycleCat}
            message={
              plan.allQueue.length === 0
                ? `喵！${profile.name}今天记忆曲线里的词句都打卡完啦！可以点下方去「词库」练更多，或去「猫咖」选新小猫～`
                : `嗨 ${profile.name}！今天由${activeCat.breedCn}「${activeCat.name}」陪你练 ${plan.allQueue.length} 项（约 ${plan.estimatedMinutes} 分钟），已自动搭配好单词、短语和句子！`
            }
          />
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

        {/* 今日任务精简 3 格 + 词/短语/句配比 */}
        <div className="space-y-2">
          <div className="grid grid-cols-3 gap-2 sm:gap-3">
            <div className="rounded-2xl bg-white/95 border-2 border-[#FFD6DB] py-2.5 px-2 text-center">
              <div className="text-[11px] font-black text-[#C93040] whitespace-nowrap">错词抢救</div>
              <div className="text-2xl font-black text-[#E03B4B] leading-tight mt-0.5">{plan.retryErrors.length}</div>
            </div>
            <div className="rounded-2xl bg-white/95 border-2 border-[#F6DFA0] py-2.5 px-2 text-center">
              <div className="text-[11px] font-black text-[#9C6400] whitespace-nowrap">到期复习</div>
              <div className="text-2xl font-black text-[#D98200] leading-tight mt-0.5">{plan.dueReviews.length}</div>
            </div>
            <div className="rounded-2xl bg-white/95 border-2 border-[#B8EBCD] py-2.5 px-2 text-center">
              <div className="text-[11px] font-black text-[#127A55] whitespace-nowrap">今日新学</div>
              <div className="text-2xl font-black text-[#20AD77] leading-tight mt-0.5">{plan.newItems.length}</div>
            </div>
          </div>

          {plan.allQueue.length > 0 && (
            <div className="flex flex-wrap items-center justify-between gap-2 px-1 text-xs font-bold text-[#6E6358]">
              <span>
                今日构成：<strong className="text-[#2D2A32]">单词 {wordCount}</strong> ·{' '}
                <strong className="text-[#2D2A32]">短语 {phraseCount}</strong> ·{' '}
                <strong className="text-[#2D2A32]">句子 {sentenceCount}</strong>
              </span>
              <span className="text-[#B86E00] font-black whitespace-nowrap">⭐ 智慧星 {profile.stars}</span>
            </div>
          )}
        </div>

        {/* 两大核心开始按钮 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 sm:gap-3 pt-1">
          <button
            onClick={() => {
              sound.pop();
              onStartGameDaily();
            }}
            disabled={plan.allQueue.length === 0}
            className="citrus-btn citrus-btn-orange px-5 py-3.5 rounded-2xl font-black text-base flex items-center justify-center gap-2 whitespace-nowrap disabled:opacity-45"
          >
            <Gamepad2 className="w-5 h-5 shrink-0" />
            <span>孩子自玩：拼读闯关</span>
          </button>

          <button
            onClick={() => {
              sound.pop();
              onStartParentDictation();
            }}
            className="citrus-btn citrus-btn-mint px-5 py-3.5 rounded-2xl font-black text-base flex items-center justify-center gap-2 whitespace-nowrap"
          >
            <ClipboardCheck className="w-5 h-5 shrink-0" />
            <span>家长陪练：听写打卡</span>
          </button>
        </div>

        {/* 动态减负提醒（仅在生效时出现） */}
        {plan.wasThrottled && plan.throttleMessage && (
          <div className="rounded-xl bg-[#FFFDF8] border border-[#F5C656] px-3.5 py-2 text-xs font-bold text-[#7A4B00] flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" />
            <span>{plan.throttleMessage}</span>
          </div>
        )}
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

      {/* 极简底部功能直达（4 个短词按钮，手机双列绝不换行） */}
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
          <span>猫咖 ({CAT_BUDDIES.length}只)</span>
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

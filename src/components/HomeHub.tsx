import React from 'react';
import {
  BarChart3,
  BookOpen,
  Calendar,
  ClipboardCheck,
  Flame,
  Gamepad2,
  Headphones,
  Heart,
  Sparkles,
  Users
} from 'lucide-react';
import { getBookById, PEP_BOOKS } from '../data/books';
import { CAT_BUDDIES, getCatBuddyById } from '../data/cats';
import type { BookId, ChildProfile, DailyPlan } from '../types';
import { sound } from '../utils/sound';
import { CatBuddyCard } from './CatBuddyCard';

interface HomeHubProps {
  profile: ChildProfile;
  profileCount: number;
  plan: DailyPlan;
  forecast: { date: string; dayLabel: string; count: number; errorCount: number }[];
  totalUnfamiliar: number;
  onOpenSwitcher: (tab: 'textbook' | 'profiles') => void;
  onSelectCat: (catId: string) => void;
  onCycleCat: () => void;
  onChangeBook: (bookId: Exclude<BookId, 'CUSTOM'>) => void;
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
  profileCount,
  plan,
  forecast,
  totalUnfamiliar,
  onOpenSwitcher,
  onSelectCat,
  onCycleCat,
  onChangeBook,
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
  const starterBooks = PEP_BOOKS.filter((b) => b.grade <= 2);
  const pepBooks = PEP_BOOKS.filter((b) => b.grade >= 3);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-4 sm:py-5 space-y-5 sm:space-y-6">
      {/* 首页置顶：当前使用人 + 当前教材年级一键切换条 */}
      <section className="citrus-card-soft px-3.5 py-3 sm:px-5 sm:py-3.5 bg-white flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        <div className="flex items-center justify-between sm:justify-start gap-2.5 min-w-0">
          <div className="flex items-center gap-2.5 min-w-0">
            <img
              src={`${import.meta.env.BASE_URL}${activeCat.photo}`}
              alt={activeCat.name}
              className="w-11 h-11 rounded-2xl object-cover border-2 border-[#F0D6B4] shadow-xs shrink-0"
            />
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 flex-wrap">
                <span className="font-black text-sm sm:text-base text-[#2D2A32] truncate">
                  {profile.name}的小猫英语本
                </span>
                <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#FFF3D1] text-[#B86E00] text-[11px] font-black">
                  ⭐ {profile.stars}
                </span>
              </div>
              <div className="text-[11px] sm:text-xs font-bold text-[#7A7168] truncate">
                {activeBook.series.includes('新起点') ? '人教版新起点' : '人教版 PEP'} · {activeBook.label}
                {profile.activeUnitNumber > 0 ? ` Unit ${profile.activeUnitNumber}` : '（全册）'}
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 sm:flex items-center gap-2 shrink-0">
          <button
            onClick={() => {
              sound.pop();
              onOpenSwitcher('textbook');
            }}
            className="citrus-btn bg-[#FFF0E2] border-2 border-[#FFB87A] text-[#B84A07] px-3 py-2 rounded-xl font-black text-xs inline-flex items-center justify-center gap-1.5"
          >
            <BookOpen className="w-3.5 h-3.5 text-[#FF832B]" />
            <span>选教材 / 年级</span>
          </button>
          <button
            onClick={() => {
              sound.pop();
              onOpenSwitcher('profiles');
            }}
            className="citrus-btn bg-[#F3EEFF] border-2 border-[#D2C0FA] text-[#4C2F96] px-3 py-2 rounded-xl font-black text-xs inline-flex items-center justify-center gap-1.5"
          >
            <Users className="w-3.5 h-3.5 text-[#7D5FD4]" />
            <span>{profileCount > 1 ? `切换人 (${profileCount})` : '多人使用 / 换人'}</span>
          </button>
        </div>
      </section>

      {/* 顶部真实萌猫伴学 + 艾宾浩斯今日任务卡 */}
      <section className="citrus-card p-5 sm:p-6 bg-gradient-to-br from-[#FFFDF9] via-[#FFF6EC] to-[#FFECF2] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <CatBuddyCard
            catId={activeCat.id}
            mood={doneToday ? 'cheer' : plan.retryErrors.length > 0 ? 'listening' : 'happy'}
            size={96}
            onSwitchCat={onCycleCat}
            message={
              plan.allQueue.length === 0
                ? `喵！${profile.name}今天记忆曲线里的词句全都打卡完毕啦！${activeCat.name}为你鼓掌，去「猫咖图鉴」换只小猫玩，或去「词库」提前预习新单元吧！`
                : `喵～嗨，${profile.name}！今天由${activeCat.breedCn}「${activeCat.name}」陪你学习！按记忆曲线排好了 ${plan.allQueue.length} 项任务（约 ${plan.estimatedMinutes} 分钟），先消灭错词，再轻松记新词！`
            }
          />

          {/* 两大核心开始按钮（孩子自玩游戏 vs 家长听写陪练） */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-2.5 shrink-0 min-w-[240px]">
            <button
              onClick={() => {
                sound.pop();
                onStartGameDaily();
              }}
              disabled={plan.allQueue.length === 0}
              className="citrus-btn citrus-btn-orange px-5 py-3.5 rounded-2xl font-black text-base flex items-center justify-center gap-2 disabled:opacity-45"
            >
              <Gamepad2 className="w-5 h-5" />
              <span>孩子自玩：今日拼读闯关</span>
            </button>

            <button
              onClick={() => {
                sound.pop();
                onStartParentDictation();
              }}
              disabled={plan.allQueue.length === 0}
              className="citrus-btn citrus-btn-mint px-5 py-3.5 rounded-2xl font-black text-base flex items-center justify-center gap-2 disabled:opacity-45"
            >
              <ClipboardCheck className="w-5 h-5" />
              <span>家长陪练：纸笔听写打卡</span>
            </button>
          </div>
        </div>

        {/* 首页萌猫快选小队（点任意一只真实小猫秒换陪读搭子！） */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
          <span className="text-[11px] font-black text-[#8A7162] shrink-0">🐾 换只猫陪读：</span>
          {CAT_BUDDIES.slice(0, 8).map((cat) => {
            const isSel = cat.id === activeCat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  sound.pop();
                  onSelectCat(cat.id);
                }}
                className={`shrink-0 flex items-center gap-1.5 pl-1 pr-2.5 py-1 rounded-full border-2 transition-all ${
                  isSel
                    ? 'bg-white border-[#FF832B] shadow-xs scale-[1.03]'
                    : 'bg-white/75 border-[#F0DEC7] hover:bg-white'
                }`}
                title={`${cat.breedCn} · ${cat.name}`}
              >
                <img
                  src={`${import.meta.env.BASE_URL}${cat.photo}`}
                  alt={cat.name}
                  className="w-6 h-6 rounded-full object-cover"
                />
                <span className={`text-[11px] font-black ${isSel ? 'text-[#D4560A]' : 'text-[#5E534A]'}`}>
                  {cat.breedCn}
                </span>
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              sound.click();
              onOpenOrchard();
            }}
            className="shrink-0 px-2.5 py-1.5 rounded-full bg-[#FFF0F4] border-2 border-[#F7C6D4] text-[11px] font-black text-[#A83254] hover:bg-[#FFE3EC]"
          >
            看全部 {CAT_BUDDIES.length} 只小猫 →
          </button>
        </div>

        {/* 今日任务三项构成（对应截图第四点每日清单！） */}
        <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
          <div className="rounded-2xl bg-white/92 border-2 border-[#FFD4D8] p-3 sm:p-4 text-center">
            <div className="text-xs font-black text-[#C93040]">🔥 错词抢救</div>
            <div className="text-2xl sm:text-3xl font-black text-[#E03B4B] mt-0.5">{plan.retryErrors.length}</div>
            <div className="text-[11px] font-bold text-[#9A686E]">最高优先级</div>
          </div>
          <div className="rounded-2xl bg-white/92 border-2 border-[#F6DFA0] p-3 sm:p-4 text-center">
            <div className="text-xs font-black text-[#9C6400]">⏰ 到期复习</div>
            <div className="text-2xl sm:text-3xl font-black text-[#D98200] mt-0.5">{plan.dueReviews.length}</div>
            <div className="text-[11px] font-bold text-[#8A7148]">曲线刚刚到期</div>
          </div>
          <div className="rounded-2xl bg-white/92 border-2 border-[#B8EBCD] p-3 sm:p-4 text-center">
            <div className="text-xs font-black text-[#127A55]">🌱 今日新学</div>
            <div className="text-2xl sm:text-3xl font-black text-[#20AD77] mt-0.5">{plan.newItems.length}</div>
            <div className="text-[11px] font-bold text-[#4C7A68]">
              {activeBook.shortLabel} {profile.activeUnitNumber > 0 ? `U${profile.activeUnitNumber}` : '全册'}
            </div>
          </div>
        </div>

        {/* 动态减负贴心提醒 */}
        {plan.wasThrottled && plan.throttleMessage && (
          <div className="rounded-2xl bg-[#FFFDF8] border-2 border-[#F5C656] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#7A4B00] flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-[#F59E0B] shrink-0" />
            <span>🛡️ 动态减负保护已生效：{plan.throttleMessage}</span>
          </div>
        )}
      </section>

      {/* 快捷功能四宫格（桌面/平板显示，手机端同样清晰易点） */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <button
          onClick={() => {
            sound.pop();
            onOpenLibrary('phonics');
          }}
          className="citrus-card p-4 text-left bg-gradient-to-br from-[#F3EEFF] to-[#E5DAFF] hover:-translate-y-0.5 transition-all"
        >
          <div className="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center mb-2 shadow-sm">
            <Headphones className="w-6 h-6 text-[#7D5FD4]" />
          </div>
          <div className="font-black text-base text-[#3F297A]">自然拼读魔法墙</div>
          <div className="text-xs font-bold text-[#6B5A99] mt-0.5">18组核心字母发音规律</div>
        </button>

        <button
          onClick={() => {
            sound.pop();
            onOpenLibrary('custom');
          }}
          className="citrus-card p-4 text-left bg-gradient-to-br from-[#EAF4FF] to-[#D6E9FF] hover:-translate-y-0.5 transition-all"
        >
          <div className="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center mb-2 shadow-sm">
            <BookOpen className="w-6 h-6 text-[#3B88DF]" />
          </div>
          <div className="font-black text-base text-[#1C4D87]">导入老师作业词</div>
          <div className="text-xs font-bold text-[#4D6E94] mt-0.5">粘贴即拆音节进记忆曲线</div>
        </button>

        <button
          onClick={() => {
            sound.pop();
            if (totalUnfamiliar > 0) onStartErrorRescue();
            else onOpenAnalytics();
          }}
          className="citrus-card p-4 text-left bg-gradient-to-br from-[#FFF0F2] to-[#FFD9DF] hover:-translate-y-0.5 transition-all"
        >
          <div className="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center mb-2 shadow-sm">
            <Flame className="w-6 h-6 text-[#E03B4B]" />
          </div>
          <div className="font-black text-base text-[#991D29]">
            顽固错词攻坚 ({totalUnfamiliar})
          </div>
          <div className="text-xs font-bold text-[#9E525A] mt-0.5">
            {totalUnfamiliar > 0 ? '专练红灯不熟词句' : '太棒啦！暂无红灯错词'}
          </div>
        </button>

        <button
          onClick={() => {
            sound.pop();
            onOpenAnalytics();
          }}
          className="citrus-card p-4 text-left bg-gradient-to-br from-[#E8FBF2] to-[#CCF4E2] hover:-translate-y-0.5 transition-all"
        >
          <div className="w-11 h-11 rounded-2xl bg-white/90 flex items-center justify-center mb-2 shadow-sm">
            <BarChart3 className="w-6 h-6 text-[#20AD77]" />
          </div>
          <div className="font-black text-base text-[#126142]">家长学情 & 听写单</div>
          <div className="text-xs font-bold text-[#467A65] mt-0.5">7日留存 · 错因分析 · 打印</div>
        </button>
      </section>

      {/* 艾宾浩斯未来 7 天记忆曲线日历 */}
      <section className="citrus-card p-5 space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h2 className="font-black text-lg text-[#2D2A32] flex items-center gap-2">
            <Calendar className="w-5 h-5 text-[#FF832B]" />
            <span>📈 艾宾浩斯未来 7 天复习曲线预报</span>
          </h2>
          <span className="text-xs font-bold text-[#8A7E72]">
            红灯明天必测 · 黄灯2天 · 绿灯4→7→14→30天
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2.5">
          {forecast.map((day, idx) => (
            <div
              key={day.date}
              className={`rounded-2xl border-2 p-2 sm:p-3 text-center transition-all ${
                idx === 0
                  ? 'bg-[#FFF3E0] border-[#FF9B42]'
                  : day.count > 0
                    ? 'bg-[#FFFDF8] border-[#EAD9C3]'
                    : 'bg-[#FAF6F0] border-transparent opacity-70'
              }`}
            >
              <div className={`text-[11px] sm:text-xs font-black ${idx === 0 ? 'text-[#D4560A]' : 'text-[#6E6358]'}`}>
                {day.dayLabel}
              </div>
              <div className="text-lg sm:text-2xl font-black text-[#2D2A32] mt-1">{day.count}</div>
              <div className="text-[10px] font-bold text-[#8A7E72]">待复习</div>
              {day.errorCount > 0 && (
                <div className="mt-1 inline-block px-1.5 py-0.5 rounded-full bg-[#FFE4E6] text-[#C93040] text-[10px] font-black">
                  🔴{day.errorCount}
                </div>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* 当前同步教材切换（人教版 1~6 年级全 12 册秒切） */}
      <section className="citrus-card p-5 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-black text-lg text-[#2D2A32]">
              📚 当前同步教材：{activeBook.series} · {activeBook.label}
              <span className="ml-2 text-xs px-2 py-0.5 rounded-full bg-[#FFF0DB] text-[#C24D00] align-middle">
                {activeBook.edition}
              </span>
            </h2>
            <p className="text-xs font-bold text-[#7A7168]">
              支持人教版 1~6 年级全 12 册（新起点 1–2 年级 + PEP 3–6 年级）；切换后历史错词仍会按记忆曲线持续复习！
            </p>
          </div>
          <button
            onClick={() => {
              sound.click();
              onOpenOrchard();
            }}
            className="citrus-btn bg-[#FFF0F4] border-2 border-[#F7C6D4] text-[#A83254] px-3.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1.5"
          >
            <Heart className="w-4 h-4 fill-current" />
            <span>小猫图鉴 ({CAT_BUDDIES.length}只 · 成就{profile.unlockedBadges.length})</span>
          </button>
        </div>

        {/* 系列 1：人教版新起点（1上~2下） */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-black text-[#8A7E72]">🌱 人教版新起点（一年级起点 · 1~2年级）</div>
          <div className="grid grid-cols-4 gap-2">
            {starterBooks.map((book) => {
              const isSel = book.id === profile.activeBookId;
              return (
                <button
                  key={book.id}
                  onClick={() => {
                    sound.pop();
                    onChangeBook(book.id);
                  }}
                  className={`citrus-btn py-2 px-2 rounded-2xl font-black text-xs sm:text-sm text-center transition-all ${
                    isSel ? 'citrus-btn-orange scale-[1.03]' : 'citrus-btn-cream hover:bg-[#FFF0DB]'
                  }`}
                >
                  <div>{book.shortLabel}</div>
                  <div className={`text-[10px] font-bold ${isSel ? 'text-white/90' : 'text-[#8A7E72]'}`}>
                    {book.grade}年级
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 系列 2：人教版 PEP（3上~6下） */}
        <div className="space-y-1.5">
          <div className="text-[11px] font-black text-[#8A7E72]">
            📘 人教版 PEP（三年级起点 · 3上~4下已同步 2024–2026 新教材）
          </div>
          <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
            {pepBooks.map((book) => {
              const isSel = book.id === profile.activeBookId;
              return (
                <button
                  key={book.id}
                  onClick={() => {
                    sound.pop();
                    onChangeBook(book.id);
                  }}
                  className={`citrus-btn py-2 px-2 rounded-2xl font-black text-xs sm:text-sm text-center transition-all ${
                    isSel ? 'citrus-btn-orange scale-[1.03]' : 'citrus-btn-cream hover:bg-[#FFF0DB]'
                  }`}
                >
                  <div>{book.shortLabel}</div>
                  <div className={`text-[10px] font-bold ${isSel ? 'text-white/90' : 'text-[#8A7E72]'}`}>
                    {book.edition}
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 当前册的 6 个单元快捷筛选 */}
        <div className="flex flex-wrap gap-2 pt-1">
          <button
            onClick={() => {
              sound.click();
              onChangeUnit(0);
            }}
            className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs ${
              profile.activeUnitNumber === 0 ? 'citrus-btn-mint' : 'citrus-btn-cream'
            }`}
          >
            全部单元 ({activeBook.label})
          </button>
          {activeBook.units.map((u) => (
            <button
              key={u.unitNumber}
              onClick={() => {
                sound.click();
                onChangeUnit(u.unitNumber);
              }}
              className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs ${
                profile.activeUnitNumber === u.unitNumber ? 'citrus-btn-mint' : 'citrus-btn-cream'
              }`}
            >
              {u.emoji} U{u.unitNumber} {u.titleCn}
            </button>
          ))}
        </div>
      </section>
    </div>
  );
};

import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Play,
  SkipForward,
  Square,
  Star,
  Turtle,
  Volume2
} from 'lucide-react';
import { getCatBuddyById } from '../data/cats';
import {
  ERROR_REASON_LABELS,
  type ErrorReason,
  type ItemKind,
  type ReviewRating,
  type SRSProgress,
  type StudyItem
} from '../types';
import { englishSpeech } from '../utils/englishSpeech';
import { sound } from '../utils/sound';
import { AutoDictationSession } from './AutoDictationSession';
import { CatBuddyCard } from './CatBuddyCard';
import { PhonicsWordView } from './PhonicsWordView';

interface ParentDictationModeProps {
  childName: string;
  catId?: string;
  items: StudyItem[];
  scopeItems?: StudyItem[];
  scopeLabel?: string;
  progressMap: Record<string, SRSProgress>;
  today: string;
  autoPlayAudio?: boolean;
  onRateItem: (
    item: StudyItem,
    rating: ReviewRating,
    options?: { errorReason?: ErrorReason; wrongInput?: string }
  ) => void;
  onToggleStar: (itemId: string) => void;
  onToggleExcluded?: (itemId: string, forceExcluded?: boolean) => void;
  onCompleteSession: (stars: number) => void;
  onExit: () => void;
}

type DictationStyle = 'en-audio' | 'cn-prompt' | 'recite' | 'auto';
type KindFilter = 'all' | ItemKind;
type SourceMode = 'daily' | 'scope';

export const ParentDictationMode: React.FC<ParentDictationModeProps> = ({
  childName,
  catId,
  items,
  scopeItems = [],
  scopeLabel = '本单元全量',
  progressMap,
  today,
  autoPlayAudio = false,
  onRateItem,
  onToggleStar,
  onToggleExcluded,
  onCompleteSession,
  onExit
}) => {
  const [sourceMode, setSourceMode] = useState<SourceMode>(items.length > 0 ? 'daily' : 'scope');
  const [kindFilter, setKindFilter] = useState<KindFilter>('all');
  const [style, setStyle] = useState<DictationStyle>('en-audio');
  const [deck, setDeck] = useState<StudyItem[]>(() => (items.length > 0 ? [...items] : [...scopeItems]));
  const [idx, setIdx] = useState(0);
  const [masked, setMasked] = useState(true);
  const [showPhonics, setShowPhonics] = useState(true);
  const [autoPlayLoop, setAutoPlayLoop] = useState(false);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [selectedReason, setSelectedReason] = useState<ErrorReason | null>(null);
  const [wrongText, setWrongText] = useState('');
  const [lastScheduleMsg, setLastScheduleMsg] = useState<string | null>(null);
  const [lastExcluded, setLastExcluded] = useState<{ item: StudyItem; index: number } | null>(null);
  const [requeuedIds, setRequeuedIds] = useState<Set<string>>(() => new Set());
  const [stats, setStats] = useState({ unfamiliar: 0, fuzzy: 0, mastered: 0 });
  const [done, setDone] = useState(false);

  const activeCat = getCatBuddyById(catId);
  const liveDailyItems = useMemo(() => {
    const allExcludedSpotCheck = items.length > 0 && items.every((i) => progressMap[i.id]?.excluded);
    return allExcludedSpotCheck ? items : items.filter((i) => !progressMap[i.id]?.excluded);
  }, [items, progressMap]);

  const basePool = useMemo(
    () => (sourceMode === 'scope' && scopeItems.length > 0 ? scopeItems : liveDailyItems),
    [sourceMode, scopeItems, liveDailyItems]
  );

  const counts = useMemo(
    () => ({
      all: basePool.length,
      word: basePool.filter((i) => i.kind === 'word').length,
      phrase: basePool.filter((i) => i.kind === 'phrase').length,
      sentence: basePool.filter((i) => i.kind === 'sentence').length
    }),
    [basePool]
  );

  // Rebuild active deck cleanly when parent switches source (今日/全量) or type filter (全部/单词/短语/句子)
  const rebuildDeck = (nextSource: SourceMode, nextFilter: KindFilter) => {
    const pool = nextSource === 'scope' && scopeItems.length > 0 ? scopeItems : liveDailyItems;
    const filtered = nextFilter === 'all' ? pool : pool.filter((i) => i.kind === nextFilter);
    englishSpeech.stop();
    setSourceMode(nextSource);
    setKindFilter(nextFilter);
    setDeck([...filtered]);
    setIdx(0);
    setDone(false);
    setRequeuedIds(new Set());
    setLastScheduleMsg(null);
    setLastExcluded(null);
    setMasked(style !== 'recite');
  };

  const handleExcludeCurrent = () => {
    if (!current || !onToggleExcluded) return;
    sound.pop();
    englishSpeech.stop();
    const removedItem = current;
    const removedIdx = idx;
    onToggleExcluded(removedItem.id, true);
    setLastExcluded({ item: removedItem, index: removedIdx });
    setLastScheduleMsg(null);
    setSelectedReason(null);
    setWrongText('');
    setMasked(style !== 'recite');
    const nextDeck = deck.filter((d) => d.id !== removedItem.id);
    setDeck(nextDeck);
    if (nextDeck.length === 0) {
      setIdx(0);
    } else if (removedIdx >= nextDeck.length) {
      setIdx(nextDeck.length - 1);
    }
  };

  const handleUndoExclude = () => {
    if (!lastExcluded || !onToggleExcluded) return;
    sound.click();
    onToggleExcluded(lastExcluded.item.id, false);
    const insertAt = Math.min(lastExcluded.index, deck.length);
    const nextDeck = [...deck];
    nextDeck.splice(insertAt, 0, lastExcluded.item);
    setDeck(nextDeck);
    setIdx(insertAt);
    setDone(false);
    setLastExcluded(null);
  };

  const current = deck[idx];
  const currentProg = current ? progressMap[current.id] : undefined;

  // Preload upcoming audio silently; only auto-speak on card change when autoPlayAudio is enabled
  useEffect(() => {
    if (!current || done || style === 'auto') return;
    englishSpeech.preload(
      style === 'cn-prompt' ? current.chinese : current.english,
      style === 'cn-prompt' ? 'zh-CN' : undefined
    );
    deck.slice(idx + 1, idx + 3).forEach((nextIt) => {
      englishSpeech.preload(
        style === 'cn-prompt' ? nextIt.chinese : nextIt.english,
        style === 'cn-prompt' ? 'zh-CN' : undefined
      );
    });
    if (autoPlayAudio) {
      if (style === 'en-audio') {
        englishSpeech.speakEnglish(current.english);
      } else if (style === 'cn-prompt') {
        englishSpeech.speakChinese(current.chinese);
      }
    }
    return () => englishSpeech.stop();
  }, [idx, style, current, done, deck, autoPlayAudio]);

  // Hands-free repeat every 7 seconds when autoPlayLoop is on
  useEffect(() => {
    if (!autoPlayLoop || !current || done || style === 'auto') return;
    const timer = window.setInterval(() => {
      if (style === 'cn-prompt') englishSpeech.speakChinese(current.chinese);
      else englishSpeech.speakEnglish(current.english, 'slow');
    }, 7000);
    return () => window.clearInterval(timer);
  }, [autoPlayLoop, current, style, done]);

  const handleGrade = (rating: ReviewRating) => {
    if (!current) return;
    setLastExcluded(null);
    const missedTodayAlready = currentProg?.missedTodayDate === today;

    if (rating === 'mastered') sound.correct();
    else if (rating === 'fuzzy') sound.pop();
    else sound.encourage();

    onRateItem(current, rating, {
      errorReason: rating !== 'mastered' ? selectedReason ?? undefined : undefined,
      wrongInput: rating !== 'mastered' && wrongText.trim() ? wrongText.trim() : undefined
    });

    setStats((s) => ({ ...s, [rating]: s[rating] + 1 }));

    if (rating === 'unfamiliar') {
      setLastScheduleMsg(`🔴「${current.english}」已排入本轮末尾重练，并锁定明天再测`);
      if (!requeuedIds.has(current.id)) {
        setRequeuedIds((prev) => new Set(prev).add(current.id));
        setDeck((prev) => [...prev, current]);
      }
    } else if (rating === 'fuzzy') {
      setLastScheduleMsg(
        missedTodayAlready
          ? `🟡「${current.english}」今天曾错，锁定明天再测`
          : `🟡「${current.english}」安排 2 天后复习`
      );
    } else {
      const nextDays = missedTodayAlready ? 1 : [4, 7, 14, 30][Math.min(currentProg?.streak ?? 0, 3)];
      setLastScheduleMsg(
        missedTodayAlready
          ? `🟢「${current.english}」已订正，明天再独立复检一次`
          : `🟢「${current.english}」很熟！下次复习：${nextDays} 天后`
      );
    }

    setSelectedReason(null);
    setWrongText('');
    setMasked(style !== 'recite');
    if (idx + 1 < deck.length) {
      setIdx((i) => i + 1);
    } else {
      sound.fanfare();
      setAutoPlayLoop(false);
      setDone(true);
      onCompleteSession(Math.max(2, Math.ceil(deck.length / 2)));
    }
  };

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-4 py-8">
        <div className="citrus-card p-6 sm:p-8 text-center space-y-5 bg-gradient-to-b from-[#FFFDF9] to-[#E8FBF2] animate-pop">
          <div className="flex justify-center">
            <CatBuddyCard catId="bengal-highfive" mood="cheer" size={108} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#126142]">🐾 亲子听写打卡完成！</h2>
          <p className="text-sm font-bold text-[#5A5463]">
            已陪 {childName} 完成本轮听写与记忆曲线标注！
          </p>

          <div className="grid grid-cols-3 gap-2.5">
            <div className="rounded-2xl bg-[#FFF0F2] p-3">
              <div className="text-xs font-black text-[#C93040] whitespace-nowrap">不熟</div>
              <div className="text-2xl font-black text-[#E03B4B]">{stats.unfamiliar}</div>
              <div className="text-[10px] font-bold text-[#8A5A60] whitespace-nowrap">明天必测</div>
            </div>
            <div className="rounded-2xl bg-[#FFF8E1] p-3">
              <div className="text-xs font-black text-[#9C6400] whitespace-nowrap">不完全熟</div>
              <div className="text-2xl font-black text-[#D98200]">{stats.fuzzy}</div>
              <div className="text-[10px] font-bold text-[#8A7148] whitespace-nowrap">2天后复习</div>
            </div>
            <div className="rounded-2xl bg-[#E8FBF2] p-3">
              <div className="text-xs font-black text-[#127A55] whitespace-nowrap">很熟</div>
              <div className="text-2xl font-black text-[#20AD77]">{stats.mastered}</div>
              <div className="text-[10px] font-bold text-[#467A65] whitespace-nowrap">4~30天间隔</div>
            </div>
          </div>

          <button
            onClick={onExit}
            className="citrus-btn citrus-btn-orange px-8 py-3 rounded-2xl font-black text-base whitespace-nowrap"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto px-3 sm:px-5 py-4 space-y-3.5">
      {/* 第 1 行：返回 + 听写方式（全部短词不换行） */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => {
            sound.click();
            englishSpeech.stop();
            setAutoPlayLoop(false);
            onExit();
          }}
          className="citrus-btn citrus-btn-cream px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>返回</span>
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          {[
            { k: 'en-audio' as const, label: '听英文' },
            { k: 'cn-prompt' as const, label: '看中文' },
            { k: 'recite' as const, label: '背句子' },
            { k: 'auto' as const, label: '自主听写' }
          ].map((m) => (
            <button
              key={m.k}
              onClick={() => {
                sound.click();
                englishSpeech.stop();
                setAutoPlayLoop(false);
                setStyle(m.k);
                setMasked(true);
              }}
              className={`citrus-btn px-2.5 sm:px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap shrink-0 ${
                style === m.k
                  ? m.k === 'auto'
                    ? 'citrus-btn-mint'
                    : 'citrus-btn-orange'
                  : 'citrus-btn-cream'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* 第 2 行：范围（今日/本单元全量）+ 类型筛选（全部/单词/短语/句子） */}
      <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
        {scopeItems.length > 0 && (
          <div className="flex items-center bg-[#F3EAE0] p-0.5 rounded-xl shrink-0">
            <button
              onClick={() => {
                sound.click();
                rebuildDeck('daily', kindFilter);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black whitespace-nowrap ${
                sourceMode === 'daily' ? 'bg-white text-[#2D2A32] shadow-xs' : 'text-[#7A7168]'
              }`}
            >
              今日 ({liveDailyItems.length})
            </button>
            <button
              onClick={() => {
                sound.click();
                rebuildDeck('scope', kindFilter);
              }}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-black whitespace-nowrap ${
                sourceMode === 'scope' ? 'bg-white text-[#2D2A32] shadow-xs' : 'text-[#7A7168]'
              }`}
            >
              {scopeLabel} ({scopeItems.length})
            </button>
          </div>
        )}

        {(
          [
            { k: 'all', label: `全部 ${counts.all}` },
            { k: 'word', label: `单词 ${counts.word}` },
            { k: 'phrase', label: `短语 ${counts.phrase}` },
            { k: 'sentence', label: `句子 ${counts.sentence}` }
          ] as { k: KindFilter; label: string }[]
        ).map((f) => (
          <button
            key={f.k}
            onClick={() => {
              sound.click();
              rebuildDeck(sourceMode, f.k);
            }}
            className={`px-2.5 py-1 rounded-xl text-[11px] font-black whitespace-nowrap shrink-0 border ${
              kindFilter === f.k
                ? 'bg-[#2D2A32] text-white border-[#2D2A32]'
                : 'bg-white text-[#635D6B] border-[#EAE0D3]'
            }`}
          >
            {f.label}
          </button>
        ))}
      </div>

      {/* 空列表兜底（例如今日队列暂无某类型时一键切全量） */}
      {!current ? (
        <div className="citrus-card p-6 text-center space-y-4 bg-white">
          <div className="flex justify-center">
            <CatBuddyCard catId={activeCat.id} mood="happy" size={88} />
          </div>
          <div className="font-black text-base text-[#2D2A32]">当前筛选下暂无待听写词条</div>
          {lastExcluded && (
            <div className="rounded-xl bg-[#E8FBF2] border border-[#9CE2C0] px-3 py-2 text-xs font-black text-[#126142] inline-flex items-center gap-2">
              <span>✓「{lastExcluded.item.english}」已标为不用背</span>
              <button
                type="button"
                onClick={handleUndoExclude}
                className="px-2 py-0.5 rounded-lg bg-white border border-[#9CE2C0] text-[#127A55] whitespace-nowrap"
              >
                撤销
              </button>
            </div>
          )}
          <div className="flex items-center justify-center gap-2">
            {sourceMode === 'daily' && scopeItems.length > 0 && (
              <button
                onClick={() => rebuildDeck('scope', kindFilter)}
                className="citrus-btn citrus-btn-orange px-4 py-2 rounded-xl font-black text-xs whitespace-nowrap"
              >
                切到「{scopeLabel}」听写
              </button>
            )}
            <button
              onClick={() => rebuildDeck(sourceMode, 'all')}
              className="citrus-btn citrus-btn-cream px-4 py-2 rounded-xl font-black text-xs whitespace-nowrap"
            >
              查看全部类型
            </button>
          </div>
        </div>
      ) : style === 'auto' ? (
        <AutoDictationSession
          childName={childName}
          catId={catId}
          deck={deck}
          onRateItem={(item, rating) => onRateItem(item, rating)}
          onToggleExcluded={onToggleExcluded}
          onCompleteSession={onCompleteSession}
          onFinishToSummary={(summary) => {
            setStats(summary);
            setDone(true);
          }}
        />
      ) : (
        /* 极简主卡片（回归「一张卡片 + 三个大按钮」的清爽体验） */
        <div className="citrus-card p-4 sm:p-6 bg-white space-y-4">
          {/* 卡片头：小猫头像 + 进度 + 遮住 + 星标 */}
          <div className="space-y-2">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <img
                  src={`${import.meta.env.BASE_URL}${activeCat.photo}`}
                  alt={activeCat.name}
                  className="w-9 h-9 rounded-xl object-cover border-2 border-[#EEDBC2] shrink-0"
                />
                <div className="min-w-0">
                  <div className="font-black text-sm text-[#2D2A32] truncate">
                    {current.kind === 'word' ? '单词听写' : current.kind === 'phrase' ? '短语听写' : '句子背诵'} ·{' '}
                    {idx + 1}/{deck.length}
                  </div>
                  <div className="text-[11px] font-bold text-[#8A7E72] truncate">
                    {childName}的小猫英语本
                    {idx >= (sourceMode === 'scope' ? scopeItems.length : items.length) && ' · 本轮错词重练'}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  onClick={() => {
                    sound.click();
                    setMasked((m) => !m);
                  }}
                  className="citrus-btn citrus-btn-cream px-2.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap"
                >
                  {masked ? <Eye className="w-3.5 h-3.5 shrink-0" /> : <EyeOff className="w-3.5 h-3.5 shrink-0" />}
                  <span>{masked ? '看答案' : '遮住'}</span>
                </button>
                <button
                  onClick={() => {
                    sound.click();
                    onToggleStar(current.id);
                  }}
                  className={`p-1.5 rounded-xl border-2 shrink-0 ${
                    currentProg?.starred
                      ? 'bg-[#FFF3C4] border-[#FFB703] text-[#D97706]'
                      : 'bg-white border-[#EAD9C3] text-[#B5A99B]'
                  }`}
                  aria-label="标记老师重点"
                  title="标记为老师重点"
                >
                  <Star className={`w-4 h-4 ${currentProg?.starred ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            <div className="h-2 bg-[#F2E9DD] rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-[#FF9D4D] to-[#24B47E] rounded-full transition-all duration-300"
                style={{ width: `${((idx + 1) / deck.length) * 100}%` }}
              />
            </div>
          </div>

          {/* 词卡展示区 */}
          <div className="rounded-3xl bg-[#FFFBF4] border-2 border-[#F1E2CC] px-4 py-6 sm:py-8 text-center space-y-3.5">
            {!masked ? (
              <div className="space-y-2 animate-pop">
                {showPhonics ? (
                  <PhonicsWordView
                    item={current}
                    size={current.kind === 'sentence' ? 'md' : 'lg'}
                    showChinese={false}
                    showSpeakButtons={false}
                    showTip={false}
                  />
                ) : (
                  <>
                    <div className="text-3xl sm:text-4xl font-black text-[#2D2A32] tracking-wide break-words">
                      {current.english}
                    </div>
                    {current.ipa && <div className="text-sm font-mono font-bold text-[#8A7E72]">{current.ipa}</div>}
                  </>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setMasked(false);
                }}
                className="mx-auto block w-full max-w-xs py-3.5 px-4 rounded-2xl border-2 border-dashed border-[#DFC9AA] bg-white/80 text-sm font-black text-[#9A8975] hover:border-[#FF832B] transition-colors"
              >
                🙈 英文已遮住（写完点此核对）
              </button>
            )}

            <div className="text-xl sm:text-2xl font-black text-[#4A4356]">{current.chinese}</div>

            {!masked && (
              <div className="text-xs font-bold text-[#7A5B2C] bg-[#FFF4E0] px-3 py-1.5 rounded-xl inline-block">
                💡 {current.phonicsTip}
              </div>
            )}

            {/* 极简发音控制（绝不换行） */}
            <div className="flex items-center justify-center gap-2 pt-1">
              <button
                onClick={() => englishSpeech.speakEnglish(current.english)}
                className="citrus-btn citrus-btn-cream px-4 py-2 rounded-2xl font-black text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
              >
                <Volume2 className="w-4 h-4 text-[#FF832B] shrink-0" />
                <span>听英文</span>
              </button>
              <button
                onClick={() => englishSpeech.speakEnglish(current.english, 'slow')}
                className="citrus-btn citrus-btn-cream px-3 py-2 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap"
              >
                <Turtle className="w-4 h-4 text-[#24B47E] shrink-0" />
                <span>慢读</span>
              </button>
              <button
                onClick={() => {
                  sound.click();
                  setIdx((i) => (i + 1) % deck.length);
                  setMasked(true);
                }}
                className="citrus-btn citrus-btn-cream px-3 py-2 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap"
                title="换一题"
              >
                <SkipForward className="w-4 h-4 text-[#8A7E72] shrink-0" />
                <span>换题</span>
              </button>
            </div>
          </div>

          {/* 底部三大核心评分按钮（严格不换行） */}
          <div className="space-y-2">
            <div className="text-center text-xs font-black text-[#7A7168]">这次听写得怎么样？</div>
            <div className="grid grid-cols-3 gap-2 sm:gap-3">
              <button
                onClick={() => handleGrade('unfamiliar')}
                className="citrus-btn rounded-2xl bg-[#FFF0F1] hover:bg-[#FFE3E6] border-2 border-[#F9B4BC] py-3 px-1.5 text-center space-y-0.5"
              >
                <div className="font-black text-sm sm:text-base text-[#C93040] whitespace-nowrap">不熟</div>
                <div className="text-[10px] sm:text-xs font-bold text-[#A3545D] whitespace-nowrap">写错或不会</div>
              </button>

              <button
                onClick={() => handleGrade('fuzzy')}
                className="citrus-btn rounded-2xl bg-[#FFF7DF] hover:bg-[#FFEFBD] border-2 border-[#F3CF74] py-3 px-1.5 text-center space-y-0.5"
              >
                <div className="font-black text-sm sm:text-base text-[#9C6400] whitespace-nowrap">不完全熟</div>
                <div className="text-[10px] sm:text-xs font-bold text-[#8A6D35] whitespace-nowrap">犹豫需提示</div>
              </button>

              <button
                onClick={() => handleGrade('mastered')}
                className="citrus-btn rounded-2xl bg-[#E8FBF2] hover:bg-[#D2F5E5] border-2 border-[#8EE0B9] py-3 px-1.5 text-center space-y-0.5"
              >
                <div className="font-black text-sm sm:text-base text-[#127A55] whitespace-nowrap">很熟</div>
                <div className="text-[10px] sm:text-xs font-bold text-[#3E7A62] whitespace-nowrap">独立写对</div>
              </button>
            </div>

            {onToggleExcluded && (
              <div className="flex justify-center pt-0.5">
                <button
                  type="button"
                  onClick={handleExcludeCurrent}
                  className="px-3 py-1 rounded-xl text-xs font-black text-[#5C7A6B] hover:text-[#127A55] hover:bg-[#E8FBF2] inline-flex items-center gap-1 whitespace-nowrap transition-colors"
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span>太熟了 · 标为「不用背」移出词单</span>
                </button>
              </div>
            )}
          </div>

          {/* 曲线安排 / 移出反馈条 */}
          {lastExcluded && (
            <div className="rounded-xl bg-[#E8FBF2] border border-[#9CE2C0] px-3 py-2 text-xs font-black text-[#126142] flex items-center justify-between gap-2">
              <span className="truncate">✓「{lastExcluded.item.english}」已标为不用背（词库可随时恢复）</span>
              <button
                type="button"
                onClick={handleUndoExclude}
                className="px-2 py-0.5 rounded-lg bg-white border border-[#9CE2C0] text-[#127A55] whitespace-nowrap shrink-0"
              >
                撤销
              </button>
            </div>
          )}
          {lastScheduleMsg && (
            <div className="rounded-xl bg-[#FAF6F0] px-3 py-2 text-xs font-bold text-[#5C5464] text-center">
              {lastScheduleMsg}
            </div>
          )}

          {/* 折叠区：记错因 / 7秒连播 / 拼读拆解（默认收起，保持极简） */}
          <div className="pt-1 border-t border-[#F4EAE0]">
            <button
              type="button"
              onClick={() => {
                sound.click();
                setShowAdvanced((v) => !v);
              }}
              className="w-full py-1.5 text-xs font-black text-[#8A7E72] hover:text-[#2D2A32] inline-flex items-center justify-center gap-1 whitespace-nowrap"
            >
              <span>
                {autoPlayLoop ? '🔄 7秒连播运行中 · ' : ''}
                {selectedReason ? `已选错因：${ERROR_REASON_LABELS[selectedReason].label} · ` : ''}
                更多辅助（错因记录 / 7秒自动连播）
              </span>
              {showAdvanced ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>

            {showAdvanced && (
              <div className="mt-2.5 p-3 rounded-2xl bg-[#FAF6F0] space-y-3 animate-pop">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    onClick={() => {
                      sound.click();
                      setAutoPlayLoop((v) => !v);
                    }}
                    className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap ${
                      autoPlayLoop ? 'citrus-btn-rose' : 'citrus-btn-cream'
                    }`}
                  >
                    {autoPlayLoop ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                    <span>{autoPlayLoop ? '停止7秒连播' : '开启7秒自动复读'}</span>
                  </button>

                  <button
                    onClick={() => {
                      sound.click();
                      setShowPhonics((s) => !s);
                    }}
                    className="citrus-btn citrus-btn-cream px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap"
                  >
                    {showPhonics ? '音节拆解：开' : '音节拆解：关'}
                  </button>
                </div>

                <div className="space-y-1.5">
                  <div className="text-[11px] font-black text-[#6E6358]">可选：标一下本次错因（点“不熟”时一并保存）</div>
                  <div className="flex flex-wrap gap-1.5">
                    {(Object.keys(ERROR_REASON_LABELS) as ErrorReason[]).map((r) => {
                      const meta = ERROR_REASON_LABELS[r];
                      const active = selectedReason === r;
                      return (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setSelectedReason(active ? null : r)}
                          className={`px-2.5 py-1 rounded-lg text-[11px] font-black border whitespace-nowrap ${
                            active
                              ? 'bg-[#FFE4E6] border-[#F05D67] text-[#B82535]'
                              : 'bg-white border-[#E8DAC6] text-[#635D6B]'
                          }`}
                        >
                          {meta.emoji} {meta.label}
                        </button>
                      );
                    })}
                  </div>
                  {selectedReason && (
                    <input
                      id="dictation-wrong-input"
                      name="wrongInput"
                      type="text"
                      value={wrongText}
                      onChange={(e) => setWrongText(e.target.value)}
                      placeholder="可选：记下孩子错写成了什么（如 frend）"
                      className="w-full px-3 py-1.5 rounded-xl border border-[#EAD9C3] bg-white text-xs font-bold focus:outline-none focus:border-[#FF832B]"
                    />
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

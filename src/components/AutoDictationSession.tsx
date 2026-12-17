import React, { useEffect, useRef, useState } from 'react';
import {
  Check,
  Pause,
  Play,
  RotateCcw,
  SkipForward,
  Sparkles,
  Volume2
} from 'lucide-react';
import { getCatBuddyById } from '../data/cats';
import type { ReviewRating, StudyItem } from '../types';
import { englishSpeech } from '../utils/englishSpeech';
import { sound } from '../utils/sound';
import { CatBuddyCard } from './CatBuddyCard';

interface AutoDictationSessionProps {
  childName: string;
  catId?: string;
  deck: StudyItem[];
  onRateItem: (item: StudyItem, rating: ReviewRating) => void;
  onToggleExcluded?: (itemId: string, forceExcluded?: boolean) => void;
  onCompleteSession: (stars: number) => void;
  onFinishToSummary: (summary: { unfamiliar: number; fuzzy: number; mastered: number }) => void;
}

type AutoStage = 'ready' | 'playing' | 'review';
type BroadcastCueMode = 'en-twice' | 'cn-once';
type SubStep = 'speak-1' | 'speak-2' | 'write';

const PAUSE_OPTIONS = [6, 8, 12] as const;

export const AutoDictationSession: React.FC<AutoDictationSessionProps> = ({
  childName,
  catId,
  deck,
  onRateItem,
  onToggleExcluded,
  onCompleteSession,
  onFinishToSummary
}) => {
  const [stage, setStage] = useState<AutoStage>('ready');
  const [cueMode, setCueMode] = useState<BroadcastCueMode>('en-twice');
  const [basePauseSec, setBasePauseSec] = useState<number>(8);
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [subStep, setSubStep] = useState<SubStep>('speak-1');
  const [countdown, setCountdown] = useState(0);
  const [replayNonce, setReplayNonce] = useState(0);

  // Unified grading map after paper dictation finishes (defaults to 'mastered' so parent only taps misses!)
  const [grades, setGrades] = useState<Record<string, ReviewRating | 'exclude'>>({});
  const [completedCount, setCompletedCount] = useState(0);

  const pausedRef = useRef(paused);
  pausedRef.current = paused;

  const activeCat = getCatBuddyById(catId);
  const current = deck[idx];

  // Reset cleanly if deck identity/length changes before starting
  useEffect(() => {
    englishSpeech.stop();
    setStage('ready');
    setIdx(0);
    setPaused(false);
    setCountdown(0);
    setGrades({});
    setCompletedCount(0);
  }, [deck]);

  // Preload first few items when entering ready stage
  useEffect(() => {
    if (stage !== 'ready' || deck.length === 0) return;
    deck.slice(0, 3).forEach((item) => {
      englishSpeech.preload(cueMode === 'cn-once' ? item.chinese : item.english, cueMode === 'cn-once' ? 'zh-CN' : undefined);
    });
  }, [stage, deck, cueMode]);

  // Core sequential broadcaster: Speak 1 (normal) -> Speak 2 (slow) -> Countdown -> Next item
  useEffect(() => {
    if (stage !== 'playing' || !current) return;

    let cancelled = false;
    const waitMs = (ms: number) =>
      new Promise<void>((resolve) => {
        const timer = window.setTimeout(resolve, ms);
        // Check cancel via polling-free guard on resolve
        void timer;
      });

    const waitWhilePaused = async () => {
      while (!cancelled && pausedRef.current) {
        await new Promise((r) => window.setTimeout(r, 150));
      }
    };

    const runStep = async () => {
      // Preload next 2 items silently
      deck.slice(idx + 1, idx + 3).forEach((nextIt) => {
        englishSpeech.preload(
          cueMode === 'cn-once' ? nextIt.chinese : nextIt.english,
          cueMode === 'cn-once' ? 'zh-CN' : undefined
        );
      });

      await waitWhilePaused();
      if (cancelled) return;

      // 1st read
      setSubStep('speak-1');
      setCountdown(0);
      if (cueMode === 'cn-once') {
        await englishSpeech.speakChinese(current.chinese);
      } else {
        await englishSpeech.speakEnglish(current.english, 'normal');
      }
      if (cancelled) return;
      await waitWhilePaused();
      if (cancelled) return;

      // 2nd read (slow phonics for English, or repeat Chinese meaning)
      await waitMs(650);
      if (cancelled) return;
      await waitWhilePaused();
      if (cancelled) return;

      setSubStep('speak-2');
      if (cueMode === 'cn-once') {
        await englishSpeech.speakChinese(current.chinese);
      } else {
        await englishSpeech.speakEnglish(current.english, 'slow');
      }
      if (cancelled) return;

      // Writing countdown (phrases/sentences get +3s extra writing time)
      const totalSec = basePauseSec + (current.kind === 'word' ? 0 : 3);
      setSubStep('write');
      for (let sec = totalSec; sec > 0; sec -= 1) {
        if (cancelled) return;
        await waitWhilePaused();
        if (cancelled) return;
        setCountdown(sec);
        await waitMs(1000);
      }
      if (cancelled) return;
      await waitWhilePaused();
      if (cancelled) return;

      setCompletedCount((c) => Math.max(c, idx + 1));

      if (idx + 1 < deck.length) {
        sound.pop();
        setIdx((i) => i + 1);
      } else {
        sound.fanfare();
        enterReviewStage(deck.length);
      }
    };

    void runStep();

    return () => {
      cancelled = true;
      englishSpeech.stop();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [stage, idx, replayNonce, cueMode, basePauseSec]);

  const enterReviewStage = (countUpTo: number) => {
    englishSpeech.stop();
    const targetCount = Math.max(1, Math.min(deck.length, countUpTo));
    const initialGrades: Record<string, ReviewRating | 'exclude'> = {};
    deck.slice(0, targetCount).forEach((item) => {
      initialGrades[item.id] = 'mastered';
    });
    setCompletedCount(targetCount);
    setGrades(initialGrades);
    setStage('review');
  };

  const handleStart = () => {
    if (deck.length === 0) return;
    sound.pop();
    setIdx(0);
    setPaused(false);
    setCompletedCount(0);
    setStage('playing');
  };

  const handleTogglePause = () => {
    sound.click();
    if (!paused) {
      englishSpeech.stop();
      setPaused(true);
    } else {
      setPaused(false);
      // Re-read current item cleanly when resuming so child isn't lost
      setReplayNonce((n) => n + 1);
    }
  };

  const handleReplayCurrent = () => {
    sound.click();
    setPaused(false);
    setReplayNonce((n) => n + 1);
  };

  const handleSkipNext = () => {
    sound.click();
    englishSpeech.stop();
    setCompletedCount((c) => Math.max(c, idx + 1));
    if (idx + 1 < deck.length) {
      setPaused(false);
      setIdx((i) => i + 1);
    } else {
      sound.fanfare();
      enterReviewStage(deck.length);
    }
  };

  const handleSubmitGrades = () => {
    const reviewedItems = deck.slice(0, completedCount || deck.length);
    const summary = { unfamiliar: 0, fuzzy: 0, mastered: 0 };

    for (const item of reviewedItems) {
      const choice = grades[item.id] ?? 'mastered';
      if (choice === 'exclude') {
        onToggleExcluded?.(item.id, true);
      } else {
        onRateItem(item, choice);
        summary[choice] += 1;
      }
    }

    const earnedStars = Math.max(2, summary.mastered * 2 + summary.fuzzy + summary.unfamiliar);
    sound.fanfare();
    onCompleteSession(earnedStars);
    onFinishToSummary(summary);
  };

  // ===== Stage A: Ready setup =====
  if (stage === 'ready') {
    return (
      <div className="citrus-card p-5 sm:p-6 bg-white space-y-5">
        <div className="flex items-center gap-3">
          <CatBuddyCard catId={activeCat.id} mood="listening" size={68} />
          <div className="min-w-0">
            <div className="font-black text-base text-[#2D2A32]">
              🎧 自主听写播报（共 {deck.length} 题）
            </div>
            <p className="text-xs font-bold text-[#7A7168] mt-0.5 leading-relaxed">
              孩子拿纸笔自己听写：每题自动念 2 遍并留写字倒计时，全部播完后统一亮出答案核对打分！
            </p>
          </div>
        </div>

        <div className="rounded-2xl bg-[#FFFBF4] border-2 border-[#F1E2CC] p-4 space-y-3.5">
          <div className="space-y-1.5">
            <div className="text-xs font-black text-[#6E6358]">播报方式</div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setCueMode('en-twice');
                }}
                className={`citrus-btn py-2 px-3 rounded-xl font-black text-xs whitespace-nowrap ${
                  cueMode === 'en-twice' ? 'citrus-btn-orange' : 'citrus-btn-cream'
                }`}
              >
                🔊 英文正常 + 慢读
              </button>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setCueMode('cn-once');
                }}
                className={`citrus-btn py-2 px-3 rounded-xl font-black text-xs whitespace-nowrap ${
                  cueMode === 'cn-once' ? 'citrus-btn-orange' : 'citrus-btn-cream'
                }`}
              >
                🈶 播中文默写英文
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <div className="flex items-center justify-between text-xs font-black text-[#6E6358]">
              <span>每题写字间隔</span>
              <span className="text-[11px] font-bold text-[#9A8975]">短语/句子自动 +3秒</span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              {PAUSE_OPTIONS.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setBasePauseSec(sec);
                  }}
                  className={`citrus-btn py-2 rounded-xl font-black text-xs whitespace-nowrap ${
                    basePauseSec === sec ? 'citrus-btn-mint' : 'citrus-btn-cream'
                  }`}
                >
                  {sec} 秒
                </button>
              ))}
            </div>
          </div>
        </div>

        <button
          type="button"
          onClick={handleStart}
          className="citrus-btn citrus-btn-orange w-full py-3.5 rounded-2xl font-black text-base inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Play className="w-5 h-5 fill-current shrink-0" />
          <span>开始自动播报（{deck.length} 题）</span>
        </button>
      </div>
    );
  }

  // ===== Stage B: Live Auto-Broadcasting =====
  if (stage === 'playing' && current) {
    const kindLabel = current.kind === 'word' ? '单词' : current.kind === 'phrase' ? '短语' : '句子';
    const statusText = paused
      ? '⏸ 已暂停播报'
      : subStep === 'speak-1'
        ? cueMode === 'cn-once'
          ? '🔊 正在播报第 1 遍中文…'
          : '🔊 第 1 遍：正常语速朗读…'
        : subStep === 'speak-2'
          ? cueMode === 'cn-once'
            ? '🔊 正在重复第 2 遍中文…'
            : '🐢 第 2 遍：慢速自然拼读…'
          : `✏️ 请写在纸上（${countdown} 秒后下一题）`;

    return (
      <div className="citrus-card p-5 sm:p-6 bg-white space-y-5">
        {/* Progress header */}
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
                  自主听写 · 第 {idx + 1} / {deck.length} 题
                </div>
                <div className="text-[11px] font-bold text-[#8A7E72] truncate">
                  {childName}请在纸上按序号写下答案
                </div>
              </div>
            </div>
            <span className="px-2.5 py-1 rounded-full bg-[#FFF3DF] text-[#B8520A] text-xs font-black whitespace-nowrap shrink-0">
              {kindLabel}
            </span>
          </div>
          <div className="h-2 bg-[#F2E9DD] rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-[#FF9D4D] to-[#24B47E] rounded-full transition-all duration-300"
              style={{ width: `${((idx + 1) / deck.length) * 100}%` }}
            />
          </div>
        </div>

        {/* Focused listening card (English completely hidden!) */}
        <div className="rounded-3xl bg-[#FFFBF4] border-2 border-[#F1E2CC] px-4 py-8 text-center space-y-4">
          <div className="text-5xl font-black text-[#FF832B] leading-none">#{idx + 1}</div>

          {cueMode === 'cn-once' ? (
            <div className="text-2xl font-black text-[#2D2A32]">{current.chinese}</div>
          ) : (
            <div className="text-sm font-black text-[#8A7E72]">🙈 答案已隐藏，专心听发音写下来</div>
          )}

          <div
            className={`inline-flex items-center gap-1.5 px-4 py-2 rounded-2xl text-xs sm:text-sm font-black ${
              subStep === 'write' && !paused
                ? 'bg-[#E8FBF2] text-[#127A55]'
                : paused
                  ? 'bg-[#F3EFE9] text-[#6E6358]'
                  : 'bg-[#FFF0DB] text-[#C24D00]'
            }`}
          >
            <span>{statusText}</span>
          </div>
        </div>

        {/* Clean 3-button controls (zero wrapping) */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={handleTogglePause}
            className="citrus-btn citrus-btn-cream py-2.5 px-2 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1 whitespace-nowrap"
          >
            {paused ? <Play className="w-4 h-4 shrink-0" /> : <Pause className="w-4 h-4 shrink-0" />}
            <span>{paused ? '继续' : '暂停'}</span>
          </button>
          <button
            type="button"
            onClick={handleReplayCurrent}
            className="citrus-btn citrus-btn-cream py-2.5 px-2 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1 whitespace-nowrap"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>重读</span>
          </button>
          <button
            type="button"
            onClick={handleSkipNext}
            className="citrus-btn citrus-btn-mint py-2.5 px-2 rounded-2xl font-black text-xs sm:text-sm inline-flex items-center justify-center gap-1 whitespace-nowrap"
          >
            <SkipForward className="w-4 h-4 shrink-0" />
            <span>{idx + 1 < deck.length ? '下一题' : '去核对'}</span>
          </button>
        </div>

        <div className="text-center">
          <button
            type="button"
            onClick={() => enterReviewStage(idx + 1)}
            className="text-xs font-black text-[#8A7E72] hover:text-[#2D2A32] whitespace-nowrap py-1"
          >
            提前结束，去核对已写的 {idx + 1} 题 →
          </button>
        </div>
      </div>
    );
  }

  // ===== Stage C: Unified Answer Check & Quick Grade Sheet =====
  const reviewedItems = deck.slice(0, completedCount || deck.length);
  const missCount = reviewedItems.filter((it) => grades[it.id] === 'unfamiliar').length;
  const fuzzyCount = reviewedItems.filter((it) => grades[it.id] === 'fuzzy').length;
  const excludeCount = reviewedItems.filter((it) => grades[it.id] === 'exclude').length;
  const masteredCount = reviewedItems.length - missCount - fuzzyCount - excludeCount;

  return (
    <div className="citrus-card p-4 sm:p-6 bg-white space-y-4">
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-2">
          <h3 className="font-black text-base sm:text-lg text-[#2D2A32]">
            ✅ 听写完毕 · 核对纸面答案 ({reviewedItems.length} 题)
          </h3>
        </div>
        <p className="text-xs font-bold text-[#7A7168]">
          默认全对（🟢很熟），只需点出写错或犹豫的词，一键同步艾宾浩斯复习曲线！
        </p>
      </div>

      <div className="space-y-2.5">
        {reviewedItems.map((item, i) => {
          const val = grades[item.id] ?? 'mastered';
          return (
            <div
              key={item.id}
              className={`rounded-2xl border-2 p-3 space-y-2 transition-colors ${
                val === 'unfamiliar'
                  ? 'bg-[#FFF5F6] border-[#F8B4BC]'
                  : val === 'fuzzy'
                    ? 'bg-[#FFFBF0] border-[#F3D27A]'
                    : val === 'exclude'
                      ? 'bg-[#F7FBF9] border-[#CFE8DA] border-dashed'
                      : 'bg-[#FFFDF9] border-[#EFE3D2]'
              }`}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-xs font-black text-[#FF832B]">#{i + 1}</span>
                    <span className="font-black text-base sm:text-lg text-[#2D2A32] break-words">
                      {item.kind === 'word' ? item.chunks.join(' · ') : item.english}
                    </span>
                  </div>
                  <div className="text-xs font-bold text-[#6E6358] mt-0.5">{item.chinese}</div>
                </div>
                <button
                  type="button"
                  onClick={() => englishSpeech.speakEnglish(item.english)}
                  className="p-1.5 rounded-xl bg-[#FFF3DF] text-[#D4560A] shrink-0"
                  aria-label="播放发音"
                >
                  <Volume2 className="w-4 h-4" />
                </button>
              </div>

              {/* Compact 4-option rating row (single line, zero wrap) */}
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setGrades((g) => ({ ...g, [item.id]: 'unfamiliar' }));
                  }}
                  className={`py-1.5 px-1 rounded-xl text-[11px] font-black border whitespace-nowrap ${
                    val === 'unfamiliar'
                      ? 'bg-[#E53E51] text-white border-[#E53E51]'
                      : 'bg-white text-[#C93040] border-[#F5C6CC]'
                  }`}
                >
                  不熟
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setGrades((g) => ({ ...g, [item.id]: 'fuzzy' }));
                  }}
                  className={`py-1.5 px-1 rounded-xl text-[11px] font-black border whitespace-nowrap ${
                    val === 'fuzzy'
                      ? 'bg-[#E69A00] text-white border-[#E69A00]'
                      : 'bg-white text-[#9C6400] border-[#F2D992]'
                  }`}
                >
                  不完全熟
                </button>
                <button
                  type="button"
                  onClick={() => {
                    sound.click();
                    setGrades((g) => ({ ...g, [item.id]: 'mastered' }));
                  }}
                  className={`py-1.5 px-1 rounded-xl text-[11px] font-black border whitespace-nowrap ${
                    val === 'mastered'
                      ? 'bg-[#1EA372] text-white border-[#1EA372]'
                      : 'bg-white text-[#127A55] border-[#A8E3C6]'
                  }`}
                >
                  很熟
                </button>
                {onToggleExcluded ? (
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      setGrades((g) => ({ ...g, [item.id]: 'exclude' }));
                    }}
                    className={`py-1.5 px-1 rounded-xl text-[11px] font-black border inline-flex items-center justify-center gap-0.5 whitespace-nowrap ${
                      val === 'exclude'
                        ? 'bg-[#2D2A32] text-white border-[#2D2A32]'
                        : 'bg-white text-[#6E6358] border-[#E5DACB]'
                    }`}
                  >
                    <Check className="w-3 h-3 shrink-0" />
                    <span>不用背</span>
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary & save button */}
      <div className="pt-2 border-t border-[#F2E6D6] space-y-2.5">
        <div className="flex flex-wrap items-center justify-center gap-2 text-xs font-black text-[#6E6358]">
          <span className="text-[#127A55]">🟢 很熟 {masteredCount}</span>
          <span className="text-[#9C6400]">🟡 不完全熟 {fuzzyCount}</span>
          <span className="text-[#C93040]">🔴 不熟 {missCount}</span>
          {excludeCount > 0 && <span className="text-[#5C7A6B]">✓ 免背 {excludeCount}</span>}
        </div>
        <button
          type="button"
          onClick={handleSubmitGrades}
          className="citrus-btn citrus-btn-mint w-full py-3.5 rounded-2xl font-black text-sm sm:text-base inline-flex items-center justify-center gap-2 whitespace-nowrap"
        >
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>保存结果并更新记忆曲线</span>
        </button>
      </div>
    </div>
  );
};

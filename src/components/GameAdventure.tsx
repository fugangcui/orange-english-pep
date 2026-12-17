import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Flame,
  HelpCircle,
  RotateCcw,
  Sparkles,
  Turtle,
  Volume2
} from 'lucide-react';
import { CAT_BUDDIES } from '../data/cats';
import type { ErrorReason, ReviewRating, SRSProgress, StudyItem } from '../types';
import { englishSpeech } from '../utils/englishSpeech';
import { diffSpelling, guessErrorReason, normalizeEnglish } from '../utils/phonics';
import { sound } from '../utils/sound';
import { CatBuddyCard } from './CatBuddyCard';
import { PhonicsWordView } from './PhonicsWordView';
import { TouchAlphaPad } from './TouchAlphaPad';

interface GameAdventureProps {
  title: string;
  catId?: string;
  items: StudyItem[];
  progressMap: Record<string, SRSProgress>;
  autoPlayAudio: boolean;
  onRateItem: (
    item: StudyItem,
    rating: ReviewRating,
    options?: { errorReason?: ErrorReason; wrongInput?: string; usedHints?: boolean }
  ) => void;
  onFinishSession: (earnedStars: number) => void;
  onExit: () => void;
}

type ChallengePhase = 'learn' | 'play';
type PlayKind = 'chunks' | 'spell' | 'sentence-order';

function shuffleList<T>(arr: readonly T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

const PHONICS_DISTRACTORS = ['ee', 'ea', 'ar', 'or', 'er', 'oo', 'th', 'sh', 'ch', 'ing', 'ly', 'ful'];
const GRAMMAR_DISTRACTORS: Record<string, string[]> = {
  to: ['in', 'at'],
  on: ['in', 'by'],
  in: ['on', 'at'],
  at: ['in', 'on'],
  likes: ['like'],
  goes: ['go'],
  has: ['have'],
  are: ['is'],
  is: ['are'],
  the: ['a']
};

export const GameAdventure: React.FC<GameAdventureProps> = ({
  title,
  catId,
  items,
  progressMap,
  autoPlayAudio,
  onRateItem,
  onFinishSession,
  onExit
}) => {
  const [queue, setQueue] = useState<StudyItem[]>(() => [...items]);
  const [idx, setIdx] = useState(0);
  const [retryIds, setRetryIds] = useState<Set<string>>(() => new Set());
  const [phase, setPhase] = useState<ChallengePhase>(() => {
    const first = items[0];
    const p = first ? progressMap[first.id] : undefined;
    return !p || p.status === 'new' || p.status === 'unfamiliar' ? 'learn' : 'play';
  });
  const [playKind, setPlayKind] = useState<PlayKind>(() => {
    const first = items[0];
    if (!first) return 'spell';
    if (first.kind !== 'word') return 'sentence-order';
    const p = progressMap[first.id];
    return (!p || p.status === 'new') && first.chunks.length >= 2 ? 'chunks' : 'spell';
  });

  // Play state
  const [typed, setTyped] = useState('');
  const [pickedIndices, setPickedIndices] = useState<number[]>([]);
  const [hintLevel, setHintLevel] = useState(0); // 0..3
  const [resultState, setResultState] = useState<'idle' | 'correct' | 'wrong'>('idle');
  const [wrongSnapshot, setWrongSnapshot] = useState('');
  const [hadWrongOnThisRound, setHadWrongOnThisRound] = useState(false);
  const [conqueredCount, setConqueredCount] = useState(0);
  const [finished, setFinished] = useState(false);

  const current = queue[idx];

  // Build shuffled tile bank for chunk-builder / sentence-order
  const tileBank = useMemo(() => {
    if (!current) return [];
    const base = [...current.chunks];
    const extras: string[] = [];
    if (current.kind === 'word' && current.chunks.length >= 2) {
      const candidate = PHONICS_DISTRACTORS.find(
        (d) => !base.some((b) => b.toLowerCase() === d)
      );
      if (candidate) extras.push(candidate);
    } else if (current.kind !== 'word') {
      for (const tok of base) {
        const key = tok.toLowerCase();
        if (GRAMMAR_DISTRACTORS[key]) {
          const d = GRAMMAR_DISTRACTORS[key].find((x) => !base.map((b) => b.toLowerCase()).includes(x));
          if (d) {
            extras.push(d);
            break;
          }
        }
      }
    }
    return shuffleList([...base, ...extras]);
  }, [current, idx]);

  useEffect(() => {
    if (current && autoPlayAudio && !finished) {
      englishSpeech.speakEnglish(current.english, phase === 'learn' ? 'slow' : undefined);
    }
    if (!finished) {
      queue.slice(idx + 1, idx + 3).forEach((nextIt) => englishSpeech.preload(nextIt.english));
    }
    return () => englishSpeech.stop();
  }, [current, idx, phase, autoPlayAudio, finished, queue]);

  if (!current) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12 text-center space-y-4">
        <CatBuddyCard catId={catId} mood="happy" size={100} />
        <h2 className="text-2xl font-black">当前队列没有待练词句哦！</h2>
        <button onClick={onExit} className="citrus-btn citrus-btn-orange px-6 py-3 rounded-2xl font-black">
          返回今日乐园
        </button>
      </div>
    );
  }

  const resetForItem = (nextItem: StudyItem, isRetryRound: boolean) => {
    const p = progressMap[nextItem.id];
    const needsLearn = !isRetryRound && (!p || p.status === 'new');
    setPhase(needsLearn ? 'learn' : 'play');
    if (nextItem.kind !== 'word') {
      setPlayKind('sentence-order');
    } else if (needsLearn && nextItem.chunks.length >= 2) {
      setPlayKind('chunks');
    } else {
      setPlayKind('spell');
    }
    setTyped('');
    setPickedIndices([]);
    setHintLevel(0);
    setResultState('idle');
    setWrongSnapshot('');
    setHadWrongOnThisRound(false);
  };

  const handleSuccess = () => {
    sound.correct();
    if (autoPlayAudio) {
      englishSpeech.speakEnglish(current.english, 'normal');
    }
    setResultState('correct');

    const isRetryCard = retryIds.has(current.id);
    if (!hadWrongOnThisRound) {
      const rating: ReviewRating = hintLevel >= 2 ? 'fuzzy' : 'mastered';
      onRateItem(current, rating, { usedHints: hintLevel > 0 });
      if (!isRetryCard) setConqueredCount((c) => c + 1);
    } else {
      // Corrected after mistake in same round: record mastered on same day -> SRS anti-false-mastery keeps tomorrow!
      onRateItem(current, 'mastered', { usedHints: true });
    }
  };

  const handleMistake = (submitted: string) => {
    sound.encourage();
    setResultState('wrong');
    setWrongSnapshot(submitted);

    if (!hadWrongOnThisRound) {
      setHadWrongOnThisRound(true);
      const guessedReason = guessErrorReason(current.english, submitted, current.kind);
      onRateItem(current, 'unfamiliar', {
        errorReason: guessedReason,
        wrongInput: submitted
      });
      // Queue same-day monster retry at the end of this session if not already queued!
      if (!retryIds.has(current.id)) {
        setRetryIds((prev) => new Set(prev).add(current.id));
        setQueue((q) => [...q, current]);
      }
    }
    if (hintLevel < 1) setHintLevel(1);
  };

  const submitSpelling = () => {
    if (resultState === 'correct') return;
    const expected = normalizeEnglish(current.english);
    const actual = normalizeEnglish(typed);
    if (actual === expected) handleSuccess();
    else handleMistake(typed.trim());
  };

  const submitTiles = () => {
    if (resultState === 'correct') return;
    const built =
      current.kind === 'word'
        ? pickedIndices.map((i) => tileBank[i]).join('')
        : pickedIndices.map((i) => tileBank[i]).join(' ');
    if (normalizeEnglish(built) === normalizeEnglish(current.english)) {
      handleSuccess();
    } else {
      handleMistake(built);
    }
  };

  const goNext = () => {
    sound.click();
    if (idx + 1 < queue.length) {
      const nextIdx = idx + 1;
      const nextItem = queue[nextIdx];
      setIdx(nextIdx);
      resetForItem(nextItem, nextIdx >= items.length);
    } else {
      sound.fanfare();
      const stars = Math.max(2, Math.min(8, Math.ceil(items.length / 2)));
      setFinished(true);
      onFinishSession(stars);
    }
  };

  // ---------- 通关庆祝页 ----------
  if (finished) {
    const stars = Math.max(2, Math.min(8, Math.ceil(items.length / 2)));
    const retryCount = retryIds.size;
    return (
      <div className="max-w-2xl mx-auto px-4 py-8">
        <div className="citrus-card p-6 sm:p-8 text-center space-y-5 bg-gradient-to-b from-[#FFFDF9] to-[#FFF0F4] animate-pop">
          <div className="flex justify-center">
            <CatBuddyCard catId="calico-duo" mood="cheer" size={118} />
          </div>
          <div>
            <h2 className="text-3xl font-black text-[#D4560A]">🐾 今日小猫闯关大胜利！</h2>
            <p className="text-sm sm:text-base font-bold text-[#635D6B] mt-1">
              一共完成 {items.length} 项词句闯关，其中一次独立过关 {conqueredCount} 项！
            </p>
          </div>

          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF0C2] text-[#7A4900] font-black text-lg">
            <Sparkles className="w-5 h-5 text-[#E09600]" />
            <span>收获 +{stars} 颗英语智慧星 ⭐</span>
          </div>

          <div className="rounded-2xl bg-white border-2 border-[#EFE0C9] p-4 text-left space-y-2 text-xs sm:text-sm font-bold text-[#4A4356]">
            <div className="font-black text-[#127A55]">📈 艾宾浩斯记忆曲线已自动更新：</div>
            <div>• 一次独立写对的词：下次复习已推迟到 <strong>4天 → 7天 → 14天后</strong>！</div>
            {retryCount > 0 && (
              <div className="text-[#C93040]">
                • 本轮出现过拼错的 <strong>{retryCount} 项</strong>：虽然今天已回炉订正写对，为防假熟练，系统已强制安排在 <strong>明天 (+1天)</strong> 再检验一次！
              </div>
            )}
          </div>

          <button
            onClick={() => {
              sound.click();
              onExit();
            }}
            className="citrus-btn citrus-btn-orange px-8 py-3.5 rounded-2xl font-black text-base"
          >
            回到今日乐园
          </button>
        </div>
      </div>
    );
  }

  const isMonsterRetry = idx >= items.length;
  const roundCat = CAT_BUDDIES[idx % CAT_BUDDIES.length];
  const skeletonMask =
    current.kind === 'word'
      ? current.chunks.map((c) => '_'.repeat(c.length)).join(' · ')
      : current.chunks.map((c) => '_'.repeat(Math.min(4, c.length))).join(' ');

  return (
    <div className="max-w-3xl mx-auto px-3 sm:px-5 py-4 space-y-4">
      {/* 顶部进度条 */}
      <div className="flex items-center justify-between gap-3">
        <button
          onClick={() => {
            sound.click();
            englishSpeech.stop();
            onExit();
          }}
          className="citrus-btn citrus-btn-cream px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" /> 退出
        </button>

        <div className="flex-1 flex items-center gap-2">
          <div className="flex-1 h-4 bg-[#EFE4D4] rounded-full overflow-hidden p-0.5">
            <div
              className="h-full rounded-full bg-gradient-to-r from-[#FF9D4D] to-[#24B47E] transition-all duration-300"
              style={{ width: `${((idx + (resultState === 'correct' ? 1 : 0)) / queue.length) * 100}%` }}
            />
          </div>
          <span className="font-black text-xs sm:text-sm text-[#6E563B] shrink-0">
            {idx + 1} / {queue.length}
          </span>
        </div>

        {isMonsterRetry && (
          <span className="px-2.5 py-1 rounded-full bg-[#FFE4E6] text-[#C93040] font-black text-xs inline-flex items-center gap-1 animate-bounce">
            <Flame className="w-3.5 h-3.5" /> 错词复仇
          </span>
        )}
      </div>

      {/* 主闯关卡片 */}
      <div className="citrus-card p-5 sm:p-6 bg-white space-y-5">
        {/* ================= 阶段 A：自然拼读音形快闪学习 ================= */}
        {phase === 'learn' ? (
          <div className="space-y-5 animate-pop">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <img
                  src={`${import.meta.env.BASE_URL}${roundCat.photo}`}
                  alt={roundCat.name}
                  className="w-9 h-9 rounded-full object-cover border-2 border-[#F0D9B5] shadow-xs"
                />
                <span className="px-3 py-1 rounded-full bg-[#FFF3D1] text-[#8A5000] font-black text-xs">
                  🐾 {roundCat.breedCn}「{roundCat.name}」陪你听音识词
                </span>
              </div>
              <span className="text-xs font-bold text-[#8A7E72]">
                {current.kind === 'word' ? '单词' : current.kind === 'phrase' ? '固定短语' : '重点句子'}
              </span>
            </div>

            <PhonicsWordView item={current} />

            {current.example && (
              <div className="rounded-2xl bg-[#F4F9FF] border border-[#CFE4FC] p-3.5 text-center space-y-1">
                <div className="font-black text-sm text-[#1F5696]">📖 例句：{current.example}</div>
                {current.exampleCn && <div className="text-xs font-bold text-[#5C6E85]">{current.exampleCn}</div>}
              </div>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                onClick={() => {
                  sound.pop();
                  setPhase('play');
                }}
                className="citrus-btn citrus-btn-orange px-7 py-3.5 rounded-2xl font-black text-base inline-flex items-center gap-2 whitespace-nowrap"
              >
                <span>读熟了，开始挑战</span>
                <ArrowRight className="w-5 h-5 shrink-0" />
              </button>
            </div>
          </div>
        ) : (
          /* ================= 阶段 B：互动游戏闯关 ================= */
          <div className="space-y-5 animate-pop">
            {/* 标签 + 玩法切换 + 提示 */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="px-3 py-1 rounded-full bg-[#E8FBF2] text-[#127A55] font-black text-xs">
                {playKind === 'chunks'
                  ? '🧩 自然拼读音节拼图'
                  : playKind === 'spell'
                    ? '⌨️ 魔法字母拼写工厂'
                    : current.kind === 'phrase'
                      ? '🧱 短语介词搭积木'
                      : '🚂 句子小火车连词成句'}
              </span>

              <div className="flex items-center gap-2">
                {current.kind === 'word' && current.chunks.length >= 2 && resultState !== 'correct' && (
                  <button
                    onClick={() => {
                      sound.click();
                      setPlayKind((k) => (k === 'chunks' ? 'spell' : 'chunks'));
                      setPickedIndices([]);
                      setTyped('');
                      setResultState('idle');
                    }}
                    className="citrus-btn citrus-btn-cream px-2.5 py-1 rounded-xl font-black text-xs whitespace-nowrap"
                  >
                    {playKind === 'chunks' ? '全字母拼写' : '音节拼图'}
                  </button>
                )}

                <button
                  onClick={() => {
                    sound.click();
                    setHintLevel((h) => Math.min(3, h + 1));
                  }}
                  disabled={hintLevel >= 3 || resultState === 'correct'}
                  className="citrus-btn bg-[#F3EEFF] border-2 border-[#D4C2FF] text-[#533899] px-3 py-1 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-40"
                >
                  <HelpCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>提示 ({hintLevel}/3)</span>
                </button>
              </div>
            </div>

            {/* 题目提示区：听音 + 中文意思 */}
            <div className="text-center space-y-2.5">
              <div className="text-2xl sm:text-3xl font-black text-[#2D2A32]">{current.chinese}</div>
              <div className="flex items-center justify-center gap-2">
                <button
                  type="button"
                  onClick={() => englishSpeech.speakEnglish(current.english, 'normal')}
                  className="citrus-btn citrus-btn-orange px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Volume2 className="w-4 h-4 shrink-0" />
                  <span>听发音</span>
                </button>
                <button
                  type="button"
                  onClick={() => englishSpeech.speakEnglish(current.english, 'slow')}
                  className="citrus-btn citrus-btn-cream px-3.5 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
                >
                  <Turtle className="w-4 h-4 text-[#24B47E] shrink-0" />
                  <span>慢读</span>
                </button>
              </div>
            </div>

            {/* 3 阶自然拼读思考锦囊 */}
            {hintLevel > 0 && resultState !== 'correct' && (
              <div className="rounded-2xl bg-[#F7F3FF] border-2 border-[#DDD0FF] p-3.5 space-y-1.5 text-xs sm:text-sm font-bold text-[#462E87] animate-pop">
                <div>💡 线索 1（音节骨架）：<span className="font-mono font-black tracking-widest">{skeletonMask}</span></div>
                {hintLevel >= 2 && (
                  <div>
                    💡 线索 2（自然拼读规律）：{current.phonicsTip}（开头：<span className="font-mono font-black text-[#D4560A]">{current.english.slice(0, 2)}...</span>）
                  </div>
                )}
                {hintLevel >= 3 && (
                  <div className="text-[#C93040]">
                    👀 线索 3（照着拼一遍记住它）：<span className="font-mono font-black text-base">{current.english}</span>
                  </div>
                )}
              </div>
            )}

            {/* ===== 玩法 1：全字母拼写（内置触控糖果键盘） ===== */}
            {playKind === 'spell' && (
              <TouchAlphaPad
                value={typed}
                onChange={(next) => {
                  setTyped(next);
                  if (resultState === 'wrong') setResultState('idle');
                }}
                onSubmit={submitSpelling}
                allowSpace={current.kind !== 'word'}
                extraKeys={[
                  ...(current.english.includes("'") ? ["'"] : []),
                  ...(current.english.includes('-') ? ['-'] : [])
                ]}
                disabled={resultState === 'correct'}
                placeholderMask={skeletonMask}
              />
            )}

            {/* ===== 玩法 2 & 3：音节拼图 / 短语介词积木 / 句子小火车 ===== */}
            {(playKind === 'chunks' || playKind === 'sentence-order') && (
              <div className="space-y-4">
                {/* 拼装槽 */}
                <div className="min-h-[72px] rounded-2xl border-3 border-dashed border-[#FFB26B] bg-[#FFF9F0] p-3 flex flex-wrap items-center justify-center gap-2">
                  {pickedIndices.length === 0 ? (
                    <span className="text-sm font-bold text-[#B8A48E]">
                      {playKind === 'chunks' ? '按听到的顺序点击下方自然拼读积木块！' : '按顺序点击下方单词磁贴拼出正确短语/句子！'}
                    </span>
                  ) : (
                    pickedIndices.map((tileIdx, orderIdx) => (
                      <button
                        key={`${tileIdx}-${orderIdx}`}
                        disabled={resultState === 'correct'}
                        onClick={() => {
                          sound.click();
                          setPickedIndices((prev) => prev.filter((_, i) => i !== orderIdx));
                          if (resultState === 'wrong') setResultState('idle');
                        }}
                        className="citrus-btn px-3.5 py-2 rounded-xl bg-[#FFE5C2] border-2 border-[#FF8A33] font-black text-lg sm:text-xl text-[#B84100] animate-pop"
                      >
                        {tileBank[tileIdx]}
                      </button>
                    ))
                  )}
                </div>

                {/* 候选积木池 */}
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  {tileBank.map((tile, tIdx) => {
                    const used = pickedIndices.includes(tIdx);
                    return (
                      <button
                        key={`${tile}-${tIdx}`}
                        disabled={used || resultState === 'correct'}
                        onClick={() => {
                          sound.pop();
                          setPickedIndices((prev) => [...prev, tIdx]);
                          if (resultState === 'wrong') setResultState('idle');
                        }}
                        className={`citrus-btn px-4 py-2.5 rounded-2xl font-black text-lg sm:text-xl transition-all ${
                          used
                            ? 'bg-[#F2ECE4] text-[#C8BFB3] border-2 border-transparent opacity-40'
                            : 'citrus-btn-cream hover:bg-[#FFF0D6]'
                        }`}
                      >
                        {tile}
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-center gap-3">
                  <button
                    type="button"
                    disabled={pickedIndices.length === 0 || resultState === 'correct'}
                    onClick={() => {
                      sound.click();
                      setPickedIndices([]);
                    }}
                    className="citrus-btn citrus-btn-cream px-4 py-2.5 rounded-xl font-black text-sm inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-40"
                  >
                    <RotateCcw className="w-4 h-4 shrink-0" /> 重拼
                  </button>
                  <button
                    type="button"
                    disabled={pickedIndices.length === 0 || resultState === 'correct'}
                    onClick={submitTiles}
                    className="citrus-btn citrus-btn-orange px-7 py-2.5 rounded-xl font-black text-base whitespace-nowrap disabled:opacity-40"
                  >
                    检查答案 ✓
                  </button>
                </div>
              </div>
            )}

            {/* ===== 拼错精准对比诊断反馈 ===== */}
            {resultState === 'wrong' && (
              <div className="rounded-2xl bg-[#FFF2F3] border-2 border-[#FFC4CA] p-4 space-y-2.5 animate-wiggle">
                <div className="flex items-center gap-3">
                  <CatBuddyCard catId="fluffy-grey" mood="encourage" size={68} showNameTag={false} />
                  <div className="space-y-1">
                    <div className="font-black text-sm sm:text-base text-[#B82535]">
                      差一点点哦！已放入今日错词回炉罐，明天曲线也会再巩固一次！
                    </div>
                    {current.kind === 'word' && wrongSnapshot && (
                      <div className="flex flex-wrap items-center gap-1 font-mono text-base font-black">
                        <span className="text-xs font-sans text-[#7A6668] mr-1">你的拼写对比：</span>
                        {diffSpelling(current.english, wrongSnapshot).map((d, i) => (
                          <span
                            key={i}
                            className={`px-1.5 py-0.5 rounded ${
                              d.state === 'ok'
                                ? 'bg-[#E6F9F1] text-[#127A55]'
                                : 'bg-[#FFD6DB] text-[#C93040] underline'
                            }`}
                          >
                            {d.char}
                          </span>
                        ))}
                      </div>
                    )}
                    <div className="text-xs font-bold text-[#6E4D1F]">💡 {current.phonicsTip}</div>
                  </div>
                </div>
              </div>
            )}

            {/* ===== 答对欢呼 + 下一题 ===== */}
            {resultState === 'correct' && (
              <div className="rounded-2xl bg-[#E8FBF2] border-2 border-[#24B47E] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3 animate-pop">
                <div className="flex items-center gap-3">
                  <img
                    src={`${import.meta.env.BASE_URL}cats/bengal-highfive.jpg`}
                    alt="击掌小猫"
                    className="w-12 h-12 rounded-2xl object-cover border-2 border-white shadow-sm shrink-0"
                  />
                  <div>
                    <div className="font-black text-lg text-[#126142] flex items-center gap-1.5">
                      <CheckCircle2 className="w-5 h-5 text-[#20AD77] shrink-0" />
                      <span>
                        {hadWrongOnThisRound ? '订正成功！小猫和你击掌，明天再来复检！' : '太棒啦！小老虎伸爪和你击个掌！'}
                      </span>
                    </div>
                    <div className="text-sm font-black text-[#2D2A32]">
                      {current.english} <span className="font-bold text-[#5C5464]">· {current.chinese}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={goNext}
                  className="citrus-btn citrus-btn-mint px-6 py-3 rounded-2xl font-black text-base inline-flex items-center gap-1.5"
                >
                  <span>{idx + 1 < queue.length ? '下一个' : '完成今日闯关！'}</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

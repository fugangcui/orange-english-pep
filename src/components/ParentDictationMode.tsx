import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Eye,
  EyeOff,
  Play,
  RefreshCw,
  SkipForward,
  Square,
  Star,
  Turtle,
  Volume2
} from 'lucide-react';
import { getCatBuddyById } from '../data/cats';
import { ERROR_REASON_LABELS, type ErrorReason, type ReviewRating, type SRSProgress, type StudyItem } from '../types';
import { englishSpeech } from '../utils/englishSpeech';
import { sound } from '../utils/sound';
import { CatBuddyCard } from './CatBuddyCard';
import { PhonicsWordView } from './PhonicsWordView';

interface ParentDictationModeProps {
  childName: string;
  catId?: string;
  items: StudyItem[];
  progressMap: Record<string, SRSProgress>;
  today: string;
  onRateItem: (
    item: StudyItem,
    rating: ReviewRating,
    options?: { errorReason?: ErrorReason; wrongInput?: string }
  ) => void;
  onToggleStar: (itemId: string) => void;
  onCompleteSession: (stars: number) => void;
  onExit: () => void;
}

type DictationStyle = 'en-audio' | 'cn-prompt' | 'recite';

export const ParentDictationMode: React.FC<ParentDictationModeProps> = ({
  childName,
  catId,
  items,
  progressMap,
  today,
  onRateItem,
  onToggleStar,
  onCompleteSession,
  onExit
}) => {
  const [deck, setDeck] = useState<StudyItem[]>(() => [...items]);
  const [idx, setIdx] = useState(0);
  const [style, setStyle] = useState<DictationStyle>('en-audio');
  const [masked, setMasked] = useState(true);
  const [selectedReason, setSelectedReason] = useState<ErrorReason | null>(null);
  const [wrongText, setWrongText] = useState('');
  const [lastScheduleMsg, setLastScheduleMsg] = useState<string | null>(null);
  const [autoPlayLoop, setAutoPlayLoop] = useState(false);
  const [requeuedIds, setRequeuedIds] = useState<Set<string>>(() => new Set());
  const [stats, setStats] = useState({ mastered: 0, fuzzy: 0, unfamiliar: 0 });
  const [done, setDone] = useState(false);

  const current = deck[idx];
  const currentProg = current ? progressMap[current.id] : undefined;

  // Auto-play audio when card switches
  useEffect(() => {
    if (!current || done) return;
    if (style === 'en-audio') {
      englishSpeech.speakEnglish(current.english);
    } else if (style === 'cn-prompt') {
      englishSpeech.speakChinese(current.chinese);
    }
    return () => englishSpeech.stop();
  }, [idx, style, current, done]);

  // Hands-free repeat every 7 seconds when autoPlayLoop is on
  useEffect(() => {
    if (!autoPlayLoop || !current || done) return;
    const timer = window.setInterval(() => {
      if (style === 'cn-prompt') englishSpeech.speakChinese(current.chinese);
      else englishSpeech.speakEnglish(current.english, 'slow');
    }, 7000);
    return () => window.clearInterval(timer);
  }, [autoPlayLoop, current, style, done]);

  const activeCat = getCatBuddyById(catId);

  if (!current) {
    return (
      <div className="max-w-xl mx-auto px-4 py-12 text-center space-y-4">
        <CatBuddyCard catId={activeCat.id} mood="happy" size={100} />
        <h2 className="text-2xl font-black">当前没有待听写的词句啦！</h2>
        <button onClick={onExit} className="citrus-btn citrus-btn-orange px-6 py-3 rounded-2xl font-black">
          返回今日乐园
        </button>
      </div>
    );
  }

  const handleGrade = (rating: ReviewRating) => {
    const missedTodayAlready = currentProg?.missedTodayDate === today;

    if (rating === 'mastered') sound.correct();
    else if (rating === 'fuzzy') sound.pop();
    else sound.encourage();

    onRateItem(current, rating, {
      errorReason: rating !== 'mastered' ? selectedReason ?? undefined : undefined,
      wrongInput: rating !== 'mastered' && wrongText.trim() ? wrongText.trim() : undefined
    });

    setStats((s) => ({ ...s, [rating]: s[rating] + 1 }));

    // Friendly transparent SRS schedule toast (just like screenshot!)
    if (rating === 'unfamiliar') {
      setLastScheduleMsg(`🔴「${current.english}」已加入本轮末尾重练，并锁定【明天再测】！`);
      if (!requeuedIds.has(current.id)) {
        setRequeuedIds((prev) => new Set(prev).add(current.id));
        setDeck((prev) => [...prev, current]);
      }
    } else if (rating === 'fuzzy') {
      setLastScheduleMsg(
        missedTodayAlready
          ? `🟡「${current.english}」今天曾写错，已防假熟练锁定【明天再测】！`
          : `🟡「${current.english}」已安排【2 天后】复习巩固！`
      );
    } else {
      const nextDays = missedTodayAlready ? 1 : [4, 7, 14, 30][Math.min(currentProg?.streak ?? 0, 3)];
      setLastScheduleMsg(
        missedTodayAlready
          ? `🟢「${current.english}」当场订正写对啦！为防假熟练，明天再独立测一次！`
          : `🟢「${current.english}」很熟！下次记忆曲线复习：${nextDays} 天后！`
      );
    }

    // Advance card
    setSelectedReason(null);
    setWrongText('');
    setMasked(style !== 'recite');
    if (idx + 1 < deck.length) {
      setIdx((i) => i + 1);
    } else {
      sound.fanfare();
      setAutoPlayLoop(false);
      setDone(true);
      onCompleteSession(Math.max(2, Math.ceil(items.length / 2)));
    }
  };

  if (done) {
    return (
      <div className="max-w-xl mx-auto px-4 py-8">
        <div className="citrus-card p-6 sm:p-8 text-center space-y-5 bg-gradient-to-b from-[#FFFDF8] to-[#E8FBF2] animate-pop">
          <div className="flex justify-center">
            <CatBuddyCard catId="bengal-highfive" mood="cheer" size={112} />
          </div>
          <h2 className="text-2xl sm:text-3xl font-black text-[#126142]">🐾 亲子听写打卡完成！</h2>
          <p className="text-sm font-bold text-[#5A5463]">
            爸爸/妈妈陪 {childName} 完成了本轮全部听写与记忆曲线标注！
          </p>

          <div className="grid grid-cols-3 gap-3">
            <div className="rounded-2xl bg-[#FFF0F2] p-3">
              <div className="text-xs font-black text-[#C93040]">🔴 不熟</div>
              <div className="text-2xl font-black text-[#E03B4B]">{stats.unfamiliar}</div>
              <div className="text-[10px] font-bold text-[#8A5A60]">明天必再测</div>
            </div>
            <div className="rounded-2xl bg-[#FFF8E1] p-3">
              <div className="text-xs font-black text-[#9C6400]">🟡 不完全熟</div>
              <div className="text-2xl font-black text-[#D98200]">{stats.fuzzy}</div>
              <div className="text-[10px] font-bold text-[#8A7148]">2天后复习</div>
            </div>
            <div className="rounded-2xl bg-[#E8FBF2] p-3">
              <div className="text-xs font-black text-[#127A55]">🟢 很熟</div>
              <div className="text-2xl font-black text-[#20AD77]">{stats.mastered}</div>
              <div className="text-[10px] font-bold text-[#467A65]">4~30天长间隔</div>
            </div>
          </div>

          <button onClick={onExit} className="citrus-btn citrus-btn-orange px-8 py-3 rounded-2xl font-black text-base">
            回到今日乐园
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-2xl mx-auto px-3 sm:px-5 py-4 space-y-4">
      {/* 顶栏控制 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <button
          onClick={() => {
            sound.click();
            englishSpeech.stop();
            setAutoPlayLoop(false);
            onExit();
          }}
          className="citrus-btn citrus-btn-cream px-3 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" /> 返回
        </button>

        <div className="flex items-center gap-1.5">
          {[
            { k: 'en-audio' as const, label: '🎧 播英文听写' },
            { k: 'cn-prompt' as const, label: '🈳 报中文默写' },
            { k: 'recite' as const, label: '🗣️ 句子/短语背诵' }
          ].map((m) => (
            <button
              key={m.k}
              onClick={() => {
                sound.click();
                setStyle(m.k);
                setMasked(true);
              }}
              className={`citrus-btn px-2.5 sm:px-3 py-1.5 rounded-xl font-black text-xs ${
                style === m.k ? 'citrus-btn-orange' : 'citrus-btn-cream'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* 极简「小猫英语本」家长听写主卡 */}
      <div className="citrus-card p-5 sm:p-7 bg-white space-y-5">
        {/* 进度条 & 头部 */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <img
                src={`${import.meta.env.BASE_URL}${activeCat.photo}`}
                alt={activeCat.name}
                className="w-10 h-10 rounded-2xl object-cover border-2 border-[#EEDBC2]"
              />
              <div>
                <div className="font-black text-sm text-[#2D2A32]">{childName}的小猫英语本 · 家长陪练</div>
                <div className="text-[11px] font-bold text-[#8A7E72]">
                  {current.kind === 'word' ? '单词听写' : current.kind === 'phrase' ? '短语听写' : '句子背诵/默写'} · 第{' '}
                  {idx + 1} / {deck.length} 项
                  {idx >= items.length && '（本轮错词重练）'}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                onClick={() => {
                  sound.click();
                  onToggleStar(current.id);
                }}
                className={`p-2 rounded-xl border-2 ${
                  currentProg?.starred
                    ? 'bg-[#FFF3C4] border-[#FFB703] text-[#D97706]'
                    : 'bg-[#FFFDF8] border-[#EAD9C3] text-[#B3A79B]'
                }`}
                title="标记老师重点"
              >
                <Star className={`w-4 h-4 ${currentProg?.starred ? 'fill-current' : ''}`} />
              </button>

              <button
                onClick={() => {
                  sound.click();
                  setMasked((m) => !m);
                }}
                className="citrus-btn citrus-btn-cream px-2.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1"
              >
                {masked ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                <span>{masked ? '核对答案' : '遮住'}</span>
              </button>

              <button
                onClick={() => {
                  sound.click();
                  setIdx((i) => (i + 1) % deck.length);
                  setMasked(true);
                }}
                className="citrus-btn citrus-btn-cream px-2.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1"
                title="换下一题"
              >
                <SkipForward className="w-3.5 h-3.5" />
                <span>换题</span>
              </button>
            </div>
          </div>

          <div className="h-2 bg-[#F3E9DC] rounded-full overflow-hidden">
            <div
              className="h-full bg-[#FF832B] transition-all"
              style={{ width: `${((idx + 1) / deck.length) * 100}%` }}
            />
          </div>
        </div>

        {/* 核心听写卡片主体 */}
        <div className="rounded-3xl border-2 border-[#F3E5D0] bg-[#FFFDF9] p-5 sm:p-6 space-y-4">
          <PhonicsWordView item={current} masked={masked} showTip={!masked} />

          {/* 报中文 & 自动连播辅助 */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2 border-t border-[#F4EAE0]">
            <button
              type="button"
              onClick={() => englishSpeech.speakChinese(current.chinese)}
              className="citrus-btn citrus-btn-cream px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1"
            >
              <Volume2 className="w-3.5 h-3.5 text-[#3B88DF]" />
              <span>报中文意思</span>
            </button>

            <button
              type="button"
              onClick={() => {
                sound.click();
                setAutoPlayLoop((a) => !a);
              }}
              className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 ${
                autoPlayLoop ? 'citrus-btn-rose' : 'citrus-btn-cream'
              }`}
            >
              {autoPlayLoop ? <Square className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
              <span>{autoPlayLoop ? '停止自动复读 (7s)' : '每7秒自动复读'}</span>
            </button>
          </div>
        </div>

        {/* 可选错误原因标签（如截图第三部分：减轻家长负担，1秒选填！） */}
        <div className="rounded-2xl bg-[#FFF9F2] border border-[#EFE1CE] p-3.5 space-y-2.5">
          <div className="flex items-center justify-between">
            <span className="text-xs font-black text-[#6E563B]">
              🏷️ 若写错，可顺手标一下错误原因（选填，用于生成学情诊断）：
            </span>
            {selectedReason && (
              <button
                onClick={() => setSelectedReason(null)}
                className="text-[11px] font-bold text-[#9E876E] underline"
              >
                清除
              </button>
            )}
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(Object.keys(ERROR_REASON_LABELS) as ErrorReason[]).map((reason) => {
              const meta = ERROR_REASON_LABELS[reason];
              const active = selectedReason === reason;
              return (
                <button
                  key={reason}
                  type="button"
                  onClick={() => {
                    sound.click();
                    setSelectedReason(active ? null : reason);
                  }}
                  className={`px-2.5 py-1 rounded-xl text-xs font-black border transition-all ${
                    active
                      ? 'bg-[#FFE4E6] border-[#F05D67] text-[#B82535]'
                      : 'bg-white border-[#EAE0D3] text-[#635D6B] hover:bg-[#FFF3E5]'
                  }`}
                >
                  {meta.emoji} {meta.label}
                </button>
              );
            })}
          </div>
          {selectedReason && (
            <input
              id="parent-wrong-note"
              name="wrongText"
              type="text"
              value={wrongText}
              onChange={(e) => setWrongText(e.target.value)}
              placeholder={`可选记录孩子写错了什么（${ERROR_REASON_LABELS[selectedReason].example}）`}
              className="w-full px-3 py-1.5 rounded-xl border border-[#E6D5C0] bg-white text-xs font-bold"
            />
          )}
        </div>

        {/* 三档掌握程度按钮（完全还原截图设计） */}
        <div className="space-y-2">
          <div className="text-sm font-black text-[#2D2A32]">这次听写 / 背诵得怎么样？</div>
          <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
            <button
              onClick={() => handleGrade('unfamiliar')}
              className="citrus-btn rounded-2xl bg-[#FFECEE] hover:bg-[#FFDCE0] border-2 border-[#F8B8BF] shadow-[0_4px_0_#ED9FA8] py-3.5 px-2 text-center"
            >
              <div className="font-black text-base sm:text-lg text-[#C93040]">🔴 不熟</div>
              <div className="text-[11px] font-bold text-[#9A4B54] mt-0.5">写错或不会 · 明天再测</div>
            </button>

            <button
              onClick={() => handleGrade('fuzzy')}
              className="citrus-btn rounded-2xl bg-[#FFF6DC] hover:bg-[#FFEDBC] border-2 border-[#F4D37C] shadow-[0_4px_0_#E3BC58] py-3.5 px-2 text-center"
            >
              <div className="font-black text-base sm:text-lg text-[#9C6400]">🟡 不完全熟</div>
              <div className="text-[11px] font-bold text-[#8A6728] mt-0.5">要提示/犹豫 · 2天后</div>
            </button>

            <button
              onClick={() => handleGrade('mastered')}
              className="citrus-btn rounded-2xl bg-[#E5F9EE] hover:bg-[#CFF3DF] border-2 border-[#95E0B7] shadow-[0_4px_0_#72C99A] py-3.5 px-2 text-center"
            >
              <div className="font-black text-base sm:text-lg text-[#127A55]">🟢 很熟</div>
              <div className="text-[11px] font-bold text-[#35735B] mt-0.5">独立写对 · 4~30天后</div>
            </button>
          </div>
        </div>

        {/* 上一次曲线调度透明提示条 */}
        {lastScheduleMsg && (
          <div className="rounded-xl bg-[#F4F9FF] border border-[#CFE4FC] px-3.5 py-2 text-xs font-black text-[#1F5696] flex items-center gap-2 animate-pop">
            <RefreshCw className="w-3.5 h-3.5 shrink-0" />
            <span>{lastScheduleMsg}</span>
          </div>
        )}
      </div>
    </div>
  );
};

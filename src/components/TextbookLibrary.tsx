import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ClipboardCheck,
  Gamepad2,
  Headphones,
  Plus,
  Star,
  Trash2,
  Volume2
} from 'lucide-react';
import { getBookById, PEP_BOOKS } from '../data/books';
import { PHONICS_RULES } from '../data/phonicsRules';
import type { BookId, ItemKind, SRSProgress, StudyItem } from '../types';
import { englishSpeech } from '../utils/englishSpeech';
import { autoSplitChunks, detectPhonicsPattern, inferItemKind } from '../utils/phonics';
import { sound } from '../utils/sound';

interface TextbookLibraryProps {
  initialTab?: 'books' | 'phonics' | 'custom';
  activeBookId: Exclude<BookId, 'CUSTOM'>;
  allItems: StudyItem[];
  customItems: StudyItem[];
  progressMap: Record<string, SRSProgress>;
  onSelectActiveBook: (bookId: Exclude<BookId, 'CUSTOM'>) => void;
  onToggleStar: (itemId: string) => void;
  onAddCustomItems: (items: StudyItem[]) => void;
  onDeleteCustomItem: (id: string) => void;
  onPracticeList: (title: string, items: StudyItem[], mode: 'game' | 'dictation') => void;
  onBack: () => void;
}

const SAMPLE_TEACHER_TEXT = `beautiful | 漂亮的
go to school | 去上学
children | 孩子们（复数）
He likes apples. | 他喜欢苹果。
library | 图书馆`;

export const TextbookLibrary: React.FC<TextbookLibraryProps> = ({
  initialTab = 'books',
  activeBookId,
  allItems,
  customItems,
  progressMap,
  onSelectActiveBook,
  onToggleStar,
  onAddCustomItems,
  onDeleteCustomItem,
  onPracticeList,
  onBack
}) => {
  const [tab, setTab] = useState<'books' | 'phonics' | 'custom'>(initialTab);
  const [selectedBook, setSelectedBook] = useState<Exclude<BookId, 'CUSTOM'>>(activeBookId);
  const [selectedUnit, setSelectedUnit] = useState<number>(1);
  const [kindFilter, setKindFilter] = useState<'all' | ItemKind | 'starred' | 'unfamiliar'>('all');
  const [phonicsCat, setPhonicsCat] = useState<string>('全部');
  const [importText, setImportText] = useState('');
  const [importToast, setImportToast] = useState<string | null>(null);

  useEffect(() => {
    setSelectedBook(activeBookId);
  }, [activeBookId]);

  const bookInfo = getBookById(selectedBook);
  const unitInfo = bookInfo.units.find((u) => u.unitNumber === selectedUnit) ?? bookInfo.units[0];
  const starterBooks = PEP_BOOKS.filter((b) => b.grade <= 2);
  const pepBooks = PEP_BOOKS.filter((b) => b.grade >= 3);

  const filteredBookItems = allItems.filter((item) => {
    if (item.bookId !== selectedBook) return false;
    if (selectedUnit > 0 && item.unitNumber !== selectedUnit) return false;
    const p = progressMap[item.id];
    if (kindFilter === 'starred') return Boolean(p?.starred);
    if (kindFilter === 'unfamiliar') return p?.status === 'unfamiliar';
    if (kindFilter !== 'all') return item.kind === kindFilter;
    return true;
  });

  const handleBatchImport = () => {
    const lines = importText
      .split('\n')
      .map((l) => l.trim())
      .filter(Boolean);
    if (lines.length === 0) return;

    const created: StudyItem[] = lines.map((line, i) => {
      const parts = line.split(/[|｜\t—-]+/).map((s) => s.trim());
      const english = parts[0];
      const chinese = parts.slice(1).join(' ') || '老师布置重点词句';
      const kind = inferItemKind(english);
      const chunks = autoSplitChunks(english, kind);
      const match = detectPhonicsPattern(english);
      return {
        id: `custom-${Date.now()}-${i}-${Math.random().toString(36).slice(2, 5)}`,
        bookId: 'CUSTOM',
        unitNumber: 0,
        kind,
        english,
        chinese,
        chunks,
        phonicsPattern: match ? `${match.pattern} ${match.sound}` : undefined,
        phonicsTip: match
          ? match.tip
          : kind === 'word'
            ? `按自然拼读分成 ${chunks.join(' · ')} 分段记更牢固！`
            : '注意短语介词搭配与句子首字母大写及标点！',
        isCustom: true
      };
    });

    sound.correct();
    onAddCustomItems(created);
    setImportText('');
    setImportToast(`🎉 成功导入 ${created.length} 项老师重点词句，已自动拆好自然拼读音节并标星加入记忆曲线！`);
  };

  const renderStatusDot = (id: string) => {
    const p = progressMap[id];
    if (!p || p.status === 'new') return <span className="px-2 py-0.5 rounded-full bg-[#F3EFE9] text-[#8A7E72] text-[11px] font-black">⚪ 未学习</span>;
    if (p.status === 'unfamiliar') return <span className="px-2 py-0.5 rounded-full bg-[#FFE4E6] text-[#C93040] text-[11px] font-black">🔴 不熟 · 明天测</span>;
    if (p.status === 'fuzzy') return <span className="px-2 py-0.5 rounded-full bg-[#FFF3C4] text-[#9C6400] text-[11px] font-black">🟡 巩固 · {p.nextReviewDate.slice(5)}</span>;
    return <span className="px-2 py-0.5 rounded-full bg-[#E5F9EE] text-[#127A55] text-[11px] font-black">🟢 很熟 · {p.nextReviewDate.slice(5)}</span>;
  };

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-5 space-y-5">
      {/* 顶部返回与切换（单行不换行） */}
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="citrus-btn citrus-btn-cream px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>返回</span>
        </button>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
          <button
            onClick={() => {
              sound.click();
              setTab('books');
            }}
            className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0 ${tab === 'books' ? 'citrus-btn-orange' : 'citrus-btn-cream'}`}
          >
            教材词库
          </button>
          <button
            onClick={() => {
              sound.click();
              setTab('phonics');
            }}
            className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0 ${tab === 'phonics' ? 'citrus-btn-grape' : 'citrus-btn-cream'}`}
          >
            自然拼读
          </button>
          <button
            onClick={() => {
              sound.click();
              setTab('custom');
            }}
            className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0 ${tab === 'custom' ? 'citrus-btn-sky' : 'citrus-btn-cream'}`}
          >
            老师导入 ({customItems.length})
          </button>
        </div>
      </div>

      {/* ================== 1. PEP 同步词库 ================== */}
      {tab === 'books' && (
        <div className="space-y-4">
          <div className="citrus-card p-4 space-y-3">
            {/* 12册分系列切换 */}
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-black text-[#8A7E72]">
                  🌱 人教版新起点（一年级起点 · 1上~2下）
                </span>
                {selectedBook !== activeBookId ? (
                  <button
                    onClick={() => {
                      sound.correct();
                      onSelectActiveBook(selectedBook);
                    }}
                    className="citrus-btn citrus-btn-mint px-2.5 py-1 rounded-xl font-black text-[11px] inline-flex items-center gap-1"
                  >
                    <Check className="w-3.5 h-3.5" /> 设为当前同步教材（{bookInfo.label}）
                  </button>
                ) : (
                  <span className="text-[11px] font-black px-2.5 py-0.5 rounded-full bg-[#FFF3DF] text-[#B84A07]">
                    当前正在同步学习：{bookInfo.label}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {starterBooks.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      sound.click();
                      setSelectedBook(b.id);
                      setSelectedUnit(1);
                    }}
                    className={`citrus-btn py-2 rounded-xl font-black text-xs sm:text-sm ${
                      selectedBook === b.id ? 'citrus-btn-orange' : 'citrus-btn-cream'
                    }`}
                  >
                    {b.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="text-[11px] font-black text-[#8A7E72]">
                📘 人教版 PEP（三年级起点 · 3上~6下）
              </div>
              <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                {pepBooks.map((b) => (
                  <button
                    key={b.id}
                    onClick={() => {
                      sound.click();
                      setSelectedBook(b.id);
                      setSelectedUnit(1);
                    }}
                    className={`citrus-btn py-2 rounded-xl font-black text-xs sm:text-sm ${
                      selectedBook === b.id ? 'citrus-btn-orange' : 'citrus-btn-cream'
                    }`}
                  >
                    {b.shortLabel}
                  </button>
                ))}
              </div>
            </div>

            {/* 单元切换（单行横滑不换行） */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              <button
                onClick={() => {
                  sound.click();
                  setSelectedUnit(0);
                }}
                className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap shrink-0 ${
                  selectedUnit === 0 ? 'citrus-btn-mint' : 'citrus-btn-cream'
                }`}
              >
                全册 ({bookInfo.shortLabel})
              </button>
              {bookInfo.units.map((u) => (
                <button
                  key={u.unitNumber}
                  onClick={() => {
                    sound.click();
                    setSelectedUnit(u.unitNumber);
                  }}
                  className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap shrink-0 ${
                    selectedUnit === u.unitNumber ? 'citrus-btn-mint' : 'citrus-btn-cream'
                  }`}
                >
                  {u.emoji} U{u.unitNumber} {u.titleCn}
                </button>
              ))}
            </div>

            {/* 类型筛选 + 一键练本单元 */}
            <div className="pt-2 border-t border-[#F2E6D6] flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                {[
                  { k: 'all' as const, label: '全部' },
                  { k: 'word' as const, label: '单词' },
                  { k: 'phrase' as const, label: '短语' },
                  { k: 'sentence' as const, label: '句子' },
                  { k: 'starred' as const, label: '⭐重点' },
                  { k: 'unfamiliar' as const, label: '🔴不熟' }
                ].map((f) => (
                  <button
                    key={f.k}
                    onClick={() => setKindFilter(f.k)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-black whitespace-nowrap shrink-0 ${
                      kindFilter === f.k ? 'bg-[#2D2A32] text-white' : 'bg-[#F8F2E9] text-[#635D6B]'
                    }`}
                  >
                    {f.label}
                  </button>
                ))}
              </div>

              <div className="flex gap-2 shrink-0">
                <button
                  disabled={filteredBookItems.length === 0}
                  onClick={() => {
                    sound.pop();
                    onPracticeList(
                      `${bookInfo.label} ${selectedUnit > 0 ? `Unit ${selectedUnit}` : '全册'} 拼读闯关`,
                      filteredBookItems,
                      'game'
                    );
                  }}
                  className="citrus-btn citrus-btn-orange px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-40"
                >
                  <Gamepad2 className="w-3.5 h-3.5 shrink-0" /> 闯关 ({filteredBookItems.length})
                </button>
                <button
                  disabled={filteredBookItems.length === 0}
                  onClick={() => {
                    sound.pop();
                    onPracticeList(
                      `${bookInfo.label} ${selectedUnit > 0 ? `Unit ${selectedUnit}` : '全册'} 听写`,
                      filteredBookItems,
                      'dictation'
                    );
                  }}
                  className="citrus-btn citrus-btn-mint px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-40"
                >
                  <ClipboardCheck className="w-3.5 h-3.5 shrink-0" /> 听写
                </button>
              </div>
            </div>
          </div>

          {selectedUnit > 0 && (
            <div className="px-1 text-sm font-black text-[#6E563B] flex flex-wrap items-center gap-2">
              <span>
                {unitInfo.emoji} {bookInfo.label} Unit {unitInfo.unitNumber}: {unitInfo.titleEn}（{unitInfo.titleCn}）
              </span>
              <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FFF0DB] text-[#C24D00]">
                {bookInfo.edition}
              </span>
            </div>
          )}

          {/* 词条卡片列表 */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {filteredBookItems.map((item) => {
              const p = progressMap[item.id];
              return (
                <div key={item.id} className="citrus-card-soft p-4 flex flex-col justify-between gap-2.5 bg-white">
                  <div className="flex items-start justify-between gap-2">
                    <div className="space-y-1">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#FFF3DF] text-[#B8520A]">
                          {item.kind === 'word' ? '单词' : item.kind === 'phrase' ? '短语' : '句子'}
                        </span>
                        {renderStatusDot(item.id)}
                      </div>
                      <div className="text-xl font-black text-[#2D2A32]">
                        {item.kind === 'word' ? item.chunks.join(' · ') : item.english}
                        {item.ipa && <span className="ml-2 text-xs font-mono font-bold text-[#8A7E72]">{item.ipa}</span>}
                      </div>
                      <div className="text-sm font-bold text-[#5C5464]">{item.chinese}</div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => englishSpeech.speakEnglish(item.english)}
                        className="p-2 rounded-xl bg-[#FFF3E0] text-[#D4560A] hover:bg-[#FFE3BD]"
                        title="播放英文发音"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          sound.click();
                          onToggleStar(item.id);
                        }}
                        className={`p-2 rounded-xl border ${
                          p?.starred
                            ? 'bg-[#FFF3C4] border-[#FFB703] text-[#D97706]'
                            : 'bg-white border-[#EAE0D3] text-[#BDB1A4]'
                        }`}
                        title="标记为老师重点"
                      >
                        <Star className={`w-4 h-4 ${p?.starred ? 'fill-current' : ''}`} />
                      </button>
                    </div>
                  </div>
                  <div className="text-xs font-bold text-[#7A5B2C] bg-[#FFF9EE] px-3 py-1.5 rounded-xl">
                    💡 {item.phonicsTip}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* ================== 2. 自然拼读魔法墙 ================== */}
      {tab === 'phonics' && (
        <div className="space-y-4">
          <div className="citrus-card p-5 bg-gradient-to-r from-[#F6F0FF] to-[#EAF4FF] space-y-3">
            <div className="flex items-center gap-2 font-black text-xl text-[#462E87]">
              <Headphones className="w-6 h-6 text-[#7D5FD4]" />
              <span>🎧 小学 PEP 自然拼读魔法墙（点例词就能听标准发音！）</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {['全部', '长元音魔法e', '元音组合', 'R控元音', '辅音组合', '常见后缀'].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    sound.click();
                    setPhonicsCat(cat);
                  }}
                  className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs ${
                    phonicsCat === cat ? 'citrus-btn-grape' : 'citrus-btn-cream'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {PHONICS_RULES.filter((r) => phonicsCat === '全部' || r.category === phonicsCat).map((rule) => (
              <div key={rule.id} className="citrus-card p-4 bg-white space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <span className="px-3 py-1 rounded-2xl bg-[#FFF0DB] text-[#D4560A] font-black text-xl">
                      {rule.pattern}
                    </span>
                    <span className="font-mono font-black text-sm text-[#7D5FD4]">{rule.sound}</span>
                  </div>
                  <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#F3EEFF] text-[#5C3EA8]">
                    {rule.category}
                  </span>
                </div>
                <p className="text-xs font-bold text-[#5C5464] leading-relaxed">{rule.mnemonic}</p>
                <div className="flex flex-wrap gap-2">
                  {rule.examples.map((ex) => (
                    <button
                      key={ex.word}
                      onClick={() => {
                        sound.click();
                        englishSpeech.speakEnglish(ex.word, 'slow');
                      }}
                      className="citrus-btn bg-[#FFFBF4] border-2 border-[#EFE0C9] hover:border-[#FF832B] px-3 py-1.5 rounded-xl text-left"
                    >
                      <div className="font-black text-sm text-[#2D2A32] flex items-center gap-1">
                        <span>{ex.chunks.join('·')}</span>
                        <Volume2 className="w-3 h-3 text-[#FF832B]" />
                      </div>
                      <div className="text-[10px] font-bold text-[#8A7E72]">{ex.cn}</div>
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================== 3. 老师作业 10 秒自定义导入 ================== */}
      {tab === 'custom' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="citrus-card p-5 space-y-3 bg-white">
            <h3 className="font-black text-lg text-[#2D2A32]">➕ 一键导入老师微信群布置的单词 / 短语 / 句子</h3>
            <p className="text-xs font-bold text-[#6E6358] leading-relaxed">
              每行输入一条，用竖线 <code className="bg-[#FFF3DF] px-1 rounded">|</code> 分隔英文和中文（自动识别单词/短语/句子、自动拆自然拼读音节，并自动加入记忆曲线！）：
            </p>
            <textarea
              id="custom-import-textarea"
              name="customImport"
              rows={6}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder={`例如：\nbeautiful | 漂亮的\ngo to school | 去上学\nHe likes apples. | 他喜欢苹果。`}
              className="w-full p-3.5 rounded-2xl border-2 border-[#EAD9C3] bg-[#FFFDF9] font-mono text-sm focus:outline-none focus:border-[#FF832B]"
            />
            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setImportText(SAMPLE_TEACHER_TEXT);
                }}
                className="citrus-btn citrus-btn-cream px-3 py-2 rounded-xl font-black text-xs"
              >
                ✨ 填入截图同款易错词体验
              </button>
              <button
                type="button"
                disabled={!importText.trim()}
                onClick={handleBatchImport}
                className="citrus-btn citrus-btn-orange px-5 py-2.5 rounded-xl font-black text-sm inline-flex items-center gap-1 disabled:opacity-40"
              >
                <Plus className="w-4 h-4" /> 一键加入记忆曲线
              </button>
            </div>
            {importToast && (
              <div className="rounded-xl bg-[#E8FBF2] border border-[#9FE2C0] p-3 text-xs font-black text-[#126142] animate-pop">
                {importToast}
              </div>
            )}
          </div>

          <div className="citrus-card p-5 space-y-3 bg-white">
            <div className="flex items-center justify-between gap-2">
              <h3 className="font-black text-lg text-[#2D2A32]">📌 我的老师专属重点词本 ({customItems.length})</h3>
              {customItems.length > 0 && (
                <div className="flex gap-1.5">
                  <button
                    onClick={() => onPracticeList('老师重点词闯关', customItems, 'game')}
                    className="citrus-btn citrus-btn-orange px-3 py-1.5 rounded-xl font-black text-xs"
                  >
                    🎮 闯关
                  </button>
                  <button
                    onClick={() => onPracticeList('老师重点词听写', customItems, 'dictation')}
                    className="citrus-btn citrus-btn-mint px-3 py-1.5 rounded-xl font-black text-xs"
                  >
                    📋 听写
                  </button>
                </div>
              )}
            </div>

            {customItems.length === 0 ? (
              <div className="py-10 text-center text-sm font-bold text-[#8A7E72]">
                还没有自定义词句，点左边「填入截图同款易错词体验」或粘贴老师发来的单词试试吧！
              </div>
            ) : (
              <div className="space-y-2 max-h-[380px] overflow-y-auto pr-1">
                {customItems.map((it) => (
                  <div
                    key={it.id}
                    className="rounded-xl border border-[#EFE1CE] bg-[#FFFDF8] p-3 flex items-center justify-between gap-2"
                  >
                    <div>
                      <div className="font-black text-base text-[#2D2A32]">
                        {it.kind === 'word' ? it.chunks.join(' · ') : it.english}
                      </div>
                      <div className="text-xs font-bold text-[#6E6358]">{it.chinese}</div>
                    </div>
                    <div className="flex items-center gap-1.5">
                      {renderStatusDot(it.id)}
                      <button
                        onClick={() => englishSpeech.speakEnglish(it.english)}
                        className="p-1.5 rounded-lg bg-[#FFF3DF] text-[#D4560A]"
                      >
                        <Volume2 className="w-4 h-4" />
                      </button>
                      <button
                        onClick={() => {
                          sound.click();
                          onDeleteCustomItem(it.id);
                        }}
                        className="p-1.5 rounded-lg bg-[#FFF0F2] text-[#C93040]"
                        title="删除"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

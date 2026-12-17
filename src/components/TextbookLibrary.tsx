import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  Check,
  ClipboardCheck,
  Gamepad2,
  Headphones,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  Volume2
} from 'lucide-react';
import { getBookById, PEP_BOOKS } from '../data/books';
import { PHONICS_RULES } from '../data/phonicsRules';
import type { BookId, ItemKind, SRSProgress, StudyItem } from '../types';
import { englishSpeech } from '../utils/englishSpeech';
import { sound } from '../utils/sound';
import { buildCustomStudyItems, parseTeacherTextBlock } from '../utils/teacherImport';

interface TextbookLibraryProps {
  initialTab?: 'books' | 'phonics' | 'custom';
  activeBookId: Exclude<BookId, 'CUSTOM'>;
  allItems: StudyItem[];
  customItems: StudyItem[];
  progressMap: Record<string, SRSProgress>;
  onSelectActiveBook: (bookId: Exclude<BookId, 'CUSTOM'>) => void;
  onToggleStar: (itemId: string) => void;
  onToggleExcluded: (itemId: string, forceExcluded?: boolean) => void;
  onBatchSetExcluded: (itemIds: string[], excluded: boolean) => void;
  onAddCustomItems: (items: StudyItem[]) => void;
  onDeleteCustomItem: (id: string) => void;
  onPracticeList: (title: string, items: StudyItem[], mode: 'game' | 'dictation') => void;
  onBack: () => void;
}

const SAMPLE_TEACHER_TEXT = `今日英语听写与背诵任务：
1. library 图书馆
2、go to school 去上学
(3) children（孩子们，复数）
④ He likes apples. 他喜欢苹果。
5. make friends 交朋友`;

export const TextbookLibrary: React.FC<TextbookLibraryProps> = ({
  initialTab = 'books',
  activeBookId,
  allItems,
  customItems,
  progressMap,
  onSelectActiveBook,
  onToggleStar,
  onToggleExcluded,
  onBatchSetExcluded,
  onAddCustomItems,
  onDeleteCustomItem,
  onPracticeList,
  onBack
}) => {
  const [tab, setTab] = useState<'books' | 'phonics' | 'custom'>(initialTab);
  const [selectedBook, setSelectedBook] = useState<Exclude<BookId, 'CUSTOM'>>(activeBookId);
  const [selectedUnit, setSelectedUnit] = useState<number>(1);
  const [kindFilter, setKindFilter] = useState<'all' | ItemKind | 'starred' | 'unfamiliar' | 'excluded'>('all');
  const [phonicsCat, setPhonicsCat] = useState<string>('全部');
  const [importText, setImportText] = useState('');
  const [importToast, setImportToast] = useState<string | null>(null);
  const [batchToast, setBatchToast] = useState<{ message: string; ids: string[]; prevExcluded: boolean } | null>(null);

  useEffect(() => {
    setSelectedBook(activeBookId);
  }, [activeBookId]);

  useEffect(() => {
    setBatchToast(null);
  }, [selectedBook, selectedUnit, kindFilter]);

  const bookInfo = getBookById(selectedBook);
  const unitInfo = bookInfo.units.find((u) => u.unitNumber === selectedUnit) ?? bookInfo.units[0];
  const starterBooks = PEP_BOOKS.filter((b) => b.grade <= 2);
  const pepBooks = PEP_BOOKS.filter((b) => b.grade >= 3);

  const scopeBookItems = allItems.filter((item) => {
    if (item.bookId !== selectedBook) return false;
    if (selectedUnit > 0 && item.unitNumber !== selectedUnit) return false;
    return true;
  });

  const excludedCountInScope = scopeBookItems.filter((it) => Boolean(progressMap[it.id]?.excluded)).length;

  const filteredBookItems = scopeBookItems.filter((item) => {
    const p = progressMap[item.id];
    if (kindFilter === 'excluded') return Boolean(p?.excluded);
    if (kindFilter === 'starred') return Boolean(p?.starred);
    if (kindFilter === 'unfamiliar') return p?.status === 'unfamiliar' && !p?.excluded;
    if (kindFilter !== 'all') return item.kind === kindFilter;
    return true;
  });

  const practiceTargetItems =
    kindFilter === 'excluded'
      ? filteredBookItems
      : filteredBookItems.filter((it) => !progressMap[it.id]?.excluded);

  const unexcludedInView = filteredBookItems.filter((it) => !progressMap[it.id]?.excluded);
  const excludedInView = filteredBookItems.filter((it) => Boolean(progressMap[it.id]?.excluded));

  const parsedPreview = useMemo(() => parseTeacherTextBlock(importText), [importText]);

  const handleBatchImport = () => {
    if (parsedPreview.length === 0) return;
    const created = buildCustomStudyItems(parsedPreview);
    sound.correct();
    onAddCustomItems(created);
    setImportText('');
    setImportToast(`🎉 成功识别并导入 ${created.length} 项老师重点词句，已自动拆音节并加入记忆曲线！`);
  };

  const renderStatusDot = (id: string) => {
    const p = progressMap[id];
    if (p?.excluded) {
      return (
        <span className="px-2 py-0.5 rounded-full bg-[#E5F9EE] text-[#127A55] text-[11px] font-black whitespace-nowrap shrink-0">
          ✓ 已会免背
        </span>
      );
    }
    if (!p || p.status === 'new') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-[#F3EFE9] text-[#8A7E72] text-[11px] font-black whitespace-nowrap shrink-0">
          ⚪ 未学
        </span>
      );
    }
    if (p.status === 'unfamiliar') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-[#FFE4E6] text-[#C93040] text-[11px] font-black whitespace-nowrap shrink-0">
          🔴 不熟
        </span>
      );
    }
    if (p.status === 'fuzzy') {
      return (
        <span className="px-2 py-0.5 rounded-full bg-[#FFF3C4] text-[#9C6400] text-[11px] font-black whitespace-nowrap shrink-0">
          🟡 巩固 · {p.nextReviewDate.slice(5)}
        </span>
      );
    }
    return (
      <span className="px-2 py-0.5 rounded-full bg-[#E5F9EE] text-[#127A55] text-[11px] font-black whitespace-nowrap shrink-0">
        🟢 很熟 · {p.nextReviewDate.slice(5)}
      </span>
    );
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
                  { k: 'unfamiliar' as const, label: '🔴不熟' },
                  {
                    k: 'excluded' as const,
                    label: excludedCountInScope > 0 ? `✓已会 ${excludedCountInScope}` : '✓已会'
                  }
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

              <div className="flex items-center gap-1.5 shrink-0">
                <button
                  disabled={practiceTargetItems.length === 0}
                  onClick={() => {
                    sound.pop();
                    onPracticeList(
                      `${bookInfo.label} ${selectedUnit > 0 ? `Unit ${selectedUnit}` : '全册'} 拼读闯关`,
                      practiceTargetItems,
                      'game'
                    );
                  }}
                  className="citrus-btn citrus-btn-orange px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-40"
                >
                  <Gamepad2 className="w-3.5 h-3.5 shrink-0" /> 闯关 ({practiceTargetItems.length})
                </button>
                <button
                  disabled={practiceTargetItems.length === 0}
                  onClick={() => {
                    sound.pop();
                    onPracticeList(
                      `${bookInfo.label} ${selectedUnit > 0 ? `Unit ${selectedUnit}` : '全册'} 听写`,
                      practiceTargetItems,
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

          <div className="px-1 flex flex-wrap items-center justify-between gap-2">
            <div className="text-sm font-black text-[#6E563B] flex flex-wrap items-center gap-2">
              {selectedUnit > 0 ? (
                <>
                  <span>
                    {unitInfo.emoji} {bookInfo.label} Unit {unitInfo.unitNumber}: {unitInfo.titleEn}（{unitInfo.titleCn}）
                  </span>
                  <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#FFF0DB] text-[#C24D00] whitespace-nowrap">
                    {bookInfo.edition}
                  </span>
                </>
              ) : (
                <span>
                  📚 {bookInfo.label} 全册（共 {scopeBookItems.length} 项
                  {excludedCountInScope > 0 ? `，已会免背 ${excludedCountInScope} 项` : ''}）
                </span>
              )}
            </div>

            {filteredBookItems.length > 0 && (
              <div className="flex items-center gap-1.5 shrink-0">
                {kindFilter !== 'excluded' && unexcludedInView.length > 0 && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.pop();
                      const ids = unexcludedInView.map((i) => i.id);
                      onBatchSetExcluded(ids, true);
                      setBatchToast({
                        message: `已把当前 ${ids.length} 项标为「已会不用背」，不再出现在每日背诵与听写中`,
                        ids,
                        prevExcluded: false
                      });
                    }}
                    className="px-2.5 py-1 rounded-xl border border-[#BFE6D1] bg-[#F1FBF6] text-[#127A55] text-xs font-black inline-flex items-center gap-1 whitespace-nowrap hover:bg-[#E2F7EC]"
                  >
                    <Check className="w-3.5 h-3.5 shrink-0" />
                    <span>{selectedUnit > 0 && kindFilter === 'all' ? '本单元全标不用背' : '本页全标不用背'}</span>
                  </button>
                )}
                {excludedInView.length > 0 && (kindFilter === 'excluded' || unexcludedInView.length === 0) && (
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      const ids = excludedInView.map((i) => i.id);
                      onBatchSetExcluded(ids, false);
                      setBatchToast({
                        message: `已将 ${ids.length} 项恢复到背诵与记忆曲线中`,
                        ids,
                        prevExcluded: true
                      });
                    }}
                    className="px-2.5 py-1 rounded-xl border border-[#EAD9C3] bg-white text-[#6E563B] text-xs font-black inline-flex items-center gap-1 whitespace-nowrap hover:bg-[#FFF8EE]"
                  >
                    <RotateCcw className="w-3.5 h-3.5 shrink-0" />
                    <span>全部恢复背诵 ({excludedInView.length})</span>
                  </button>
                )}
              </div>
            )}
          </div>

          {batchToast && (
            <div className="rounded-2xl bg-[#E8FBF2] border border-[#9CE2C0] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-black text-[#126142]">
              <span>✓ {batchToast.message}</span>
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  onBatchSetExcluded(batchToast.ids, batchToast.prevExcluded);
                  setBatchToast(null);
                }}
                className="px-2.5 py-1 rounded-lg bg-white border border-[#9CE2C0] text-[#127A55] whitespace-nowrap shrink-0"
              >
                撤销
              </button>
            </div>
          )}

          {/* 词条卡片列表 */}
          {filteredBookItems.length === 0 ? (
            <div className="citrus-card-soft p-8 text-center bg-white space-y-2">
              <div className="font-black text-base text-[#2D2A32]">
                {kindFilter === 'excluded' ? '当前范围还没有标为「已会不用背」的词条' : '当前筛选下暂无词条'}
              </div>
              <div className="text-xs font-bold text-[#8A7E72]">
                {kindFilter === 'excluded'
                  ? '在词条右上角点「不用背」，就能把孩子早就滚瓜烂熟的词移出每日任务啦！'
                  : '可以切换上方类型筛选或单元查看全部内容。'}
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredBookItems.map((item) => {
                const p = progressMap[item.id];
                const isExcluded = Boolean(p?.excluded);
                return (
                  <div
                    key={item.id}
                    className={`citrus-card-soft p-3.5 sm:p-4 flex flex-col justify-between gap-2.5 transition-colors ${
                      isExcluded ? 'bg-[#F7FBF9] border-dashed' : 'bg-white'
                    }`}
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 min-w-0 overflow-hidden">
                          <span className="text-[10px] font-black px-2 py-0.5 rounded bg-[#FFF3DF] text-[#B8520A] whitespace-nowrap shrink-0">
                            {item.kind === 'word' ? '单词' : item.kind === 'phrase' ? '短语' : '句子'}
                          </span>
                          {renderStatusDot(item.id)}
                        </div>

                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => englishSpeech.speakEnglish(item.english)}
                            className="p-1.5 rounded-xl bg-[#FFF3E0] text-[#D4560A] hover:bg-[#FFE3BD]"
                            title="播放英文发音"
                            aria-label="播放英文发音"
                          >
                            <Volume2 className="w-4 h-4" />
                          </button>
                          <button
                            onClick={() => {
                              sound.click();
                              onToggleStar(item.id);
                            }}
                            className={`p-1.5 rounded-xl border ${
                              p?.starred
                                ? 'bg-[#FFF3C4] border-[#FFB703] text-[#D97706]'
                                : 'bg-white border-[#EAE0D3] text-[#BDB1A4]'
                            }`}
                            title="标记为老师重点"
                            aria-label="标记为老师重点"
                          >
                            <Star className={`w-4 h-4 ${p?.starred ? 'fill-current' : ''}`} />
                          </button>
                          <button
                            onClick={() => {
                              sound.click();
                              onToggleExcluded(item.id);
                            }}
                            className={`px-2 py-1.5 rounded-xl border text-[11px] font-black inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors ${
                              isExcluded
                                ? 'bg-[#E5F9EE] border-[#7FDAB0] text-[#127A55]'
                                : 'bg-white border-[#EAE0D3] text-[#7A7168] hover:border-[#7FDAB0] hover:text-[#127A55]'
                            }`}
                            title={isExcluded ? '点击恢复背诵' : '标为已会，不再加入每日背诵与听写'}
                          >
                            <Check className="w-3.5 h-3.5 shrink-0" />
                            <span>{isExcluded ? '恢复' : '不用背'}</span>
                          </button>
                        </div>
                      </div>

                      <div
                        className={`text-xl font-black break-words ${
                          isExcluded ? 'text-[#7A8780] line-through decoration-[#A6C9B8]' : 'text-[#2D2A32]'
                        }`}
                      >
                        {item.kind === 'word' ? item.chunks.join(' · ') : item.english}
                        {item.ipa && (
                          <span className="ml-2 text-xs font-mono font-bold text-[#8A7E72] no-underline inline-block">
                            {item.ipa}
                          </span>
                        )}
                      </div>
                      <div className="text-sm font-bold text-[#5C5464]">{item.chinese}</div>
                    </div>
                    <div className="text-xs font-bold text-[#7A5B2C] bg-[#FFF9EE] px-3 py-1.5 rounded-xl">
                      💡 {item.phonicsTip}
                    </div>
                  </div>
                );
              })}
            </div>
          )}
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

      {/* ================== 3. 老师作业微信原样粘贴智能导入 ================== */}
      {tab === 'custom' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
          <div className="citrus-card p-5 space-y-3 bg-white">
            <h3 className="font-black text-lg text-[#2D2A32]">➕ 微信作业清单 · 原样粘贴导入</h3>
            <p className="text-xs font-bold text-[#6E6358] leading-relaxed">
              直接把微信群里老师发的词单整段粘进来就行，自动去掉序号和标题、自动拆分中英文和音标，不用手动加竖线！
            </p>
            <textarea
              id="custom-import-textarea"
              name="customImport"
              rows={6}
              value={importText}
              onChange={(e) => setImportText(e.target.value)}
              placeholder={`直接粘贴微信群内容，例如：\n1. make friends 交朋友\n2、Nice to meet you. 很高兴认识你。\n3. library | 图书馆`}
              className="w-full p-3.5 rounded-2xl border-2 border-[#EAD9C3] bg-[#FFFDF9] font-mono text-sm focus:outline-none focus:border-[#FF832B]"
            />

            {parsedPreview.length > 0 && (
              <div className="rounded-2xl bg-[#FFFBF4] border border-[#EEDBC2] p-3 space-y-2">
                <div className="flex flex-wrap items-center justify-between gap-1 text-[11px] font-black text-[#8A5A20]">
                  <span>✨ 已智能识别 {parsedPreview.length} 条</span>
                  <span>
                    单词 {parsedPreview.filter((x) => x.kind === 'word').length} · 短语{' '}
                    {parsedPreview.filter((x) => x.kind === 'phrase').length} · 句子{' '}
                    {parsedPreview.filter((x) => x.kind === 'sentence').length}
                  </span>
                </div>
                <div className="space-y-1 max-h-36 overflow-y-auto pr-1">
                  {parsedPreview.slice(0, 8).map((entry, idx) => (
                    <div
                      key={`${entry.english}-${idx}`}
                      className="flex items-center justify-between gap-2 text-xs bg-white rounded-xl px-2.5 py-1.5 border border-[#F2E5D3]"
                    >
                      <div className="min-w-0 truncate">
                        <span className="text-[10px] font-black px-1.5 py-0.5 rounded bg-[#FFF3DF] text-[#B8520A] mr-1.5">
                          {entry.kind === 'word' ? '词' : entry.kind === 'phrase' ? '短语' : '句'}
                        </span>
                        <span className="font-black text-[#2D2A32]">{entry.english}</span>
                      </div>
                      <span className="font-bold text-[#6E6358] truncate max-w-[42%] shrink-0">{entry.chinese}</span>
                    </div>
                  ))}
                  {parsedPreview.length > 8 && (
                    <div className="text-[11px] font-bold text-[#8A7E72] text-center pt-0.5">
                      还有 {parsedPreview.length - 8} 条未展开，点下方按钮全部导入
                    </div>
                  )}
                </div>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  sound.click();
                  setImportText(SAMPLE_TEACHER_TEXT);
                }}
                className="citrus-btn citrus-btn-cream px-3 py-2 rounded-xl font-black text-xs whitespace-nowrap"
              >
                ✨ 填入微信作业示例
              </button>
              <button
                type="button"
                disabled={parsedPreview.length === 0}
                onClick={handleBatchImport}
                className="citrus-btn citrus-btn-orange px-4 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap disabled:opacity-40"
              >
                <Plus className="w-4 h-4 shrink-0" />
                <span>{parsedPreview.length > 0 ? `导入 ${parsedPreview.length} 项` : '一键加入记忆曲线'}</span>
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
                <div className="flex gap-1.5 shrink-0">
                  <button
                    onClick={() => {
                      const activeCustom = customItems.filter((c) => !progressMap[c.id]?.excluded);
                      onPracticeList('老师重点词闯关', activeCustom.length > 0 ? activeCustom : customItems, 'game');
                    }}
                    className="citrus-btn citrus-btn-orange px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap"
                  >
                    🎮 闯关
                  </button>
                  <button
                    onClick={() => {
                      const activeCustom = customItems.filter((c) => !progressMap[c.id]?.excluded);
                      onPracticeList('老师重点词听写', activeCustom.length > 0 ? activeCustom : customItems, 'dictation');
                    }}
                    className="citrus-btn citrus-btn-mint px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap"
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
                {customItems.map((it) => {
                  const isExcluded = Boolean(progressMap[it.id]?.excluded);
                  return (
                    <div
                      key={it.id}
                      className={`rounded-xl border border-[#EFE1CE] p-3 flex items-center justify-between gap-2 ${
                        isExcluded ? 'bg-[#F7FBF9] border-dashed' : 'bg-[#FFFDF8]'
                      }`}
                    >
                      <div className="min-w-0">
                        <div className={`font-black text-base truncate ${isExcluded ? 'text-[#7A8780] line-through' : 'text-[#2D2A32]'}`}>
                          {it.kind === 'word' ? it.chunks.join(' · ') : it.english}
                        </div>
                        <div className="text-xs font-bold text-[#6E6358] truncate">{it.chinese}</div>
                      </div>
                      <div className="flex items-center gap-1.5 shrink-0">
                        {renderStatusDot(it.id)}
                        <button
                          onClick={() => {
                            sound.click();
                            onToggleExcluded(it.id);
                          }}
                          className={`px-2 py-1 rounded-lg border text-[11px] font-black whitespace-nowrap ${
                            isExcluded
                              ? 'bg-[#E5F9EE] border-[#7FDAB0] text-[#127A55]'
                              : 'bg-white border-[#EAE0D3] text-[#7A7168]'
                          }`}
                        >
                          {isExcluded ? '恢复' : '不用背'}
                        </button>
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
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

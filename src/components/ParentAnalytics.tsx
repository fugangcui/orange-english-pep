import React, { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  Cloud,
  Download,
  Edit3,
  FastForward,
  Flame,
  Plus,
  Printer,
  Trash2,
  Upload,
  UserPlus
} from 'lucide-react';
import { getBookById, PEP_BOOKS } from '../data/books';
import { ERROR_REASON_LABELS, type BookId, type ChildProfile, type ErrorReason, type StudyItem } from '../types';
import type { CloudSyncConfig, CloudSyncStatus } from '../utils/cloudSync';
import { computeRetentionAnalytics } from '../utils/srs';
import { sound } from '../utils/sound';

interface ParentAnalyticsProps {
  profiles: ChildProfile[];
  activeProfile: ChildProfile;
  allItems: StudyItem[];
  dailyItems: StudyItem[];
  forecast: { date: string; dayLabel: string; count: number; errorCount: number }[];
  today: string;
  dayOffset: number;
  dailyGameCount: number;
  dailyDictationCount: number;
  onSimulateNextDay: () => void;
  onResetSimulatedDay: () => void;
  onSwitchProfile: (id: string) => void;
  onAddProfile: (name: string, avatar: string, bookId: Exclude<BookId, 'CUSTOM'>) => void;
  onEditProfile: (id: string, name: string, avatar: string) => void;
  onDeleteProfile: (id: string) => void;
  onUpdateDailyCounts: (gameCount: number, dictationCount: number) => void;
  syncConfig: CloudSyncConfig | null;
  syncStatus: CloudSyncStatus;
  onOpenCloudSync: () => void;
  onExportBackup: () => void;
  onImportBackup: (jsonStr: string) => boolean;
  onPracticeErrors: (items: StudyItem[]) => void;
  onBack: () => void;
}

const AVATARS = ['🐱', '🐈', '🐈‍⬛', '🐾', '🦊', '🐼', '🐰', '🐶'];

export const ParentAnalytics: React.FC<ParentAnalyticsProps> = ({
  profiles,
  activeProfile,
  allItems,
  dailyItems,
  forecast,
  today,
  dayOffset,
  dailyGameCount,
  dailyDictationCount,
  onSimulateNextDay,
  onResetSimulatedDay,
  onSwitchProfile,
  onAddProfile,
  onEditProfile,
  onDeleteProfile,
  onUpdateDailyCounts,
  syncConfig,
  syncStatus,
  onOpenCloudSync,
  onExportBackup,
  onImportBackup,
  onPracticeErrors,
  onBack
}) => {
  const [tab, setTab] = useState<'overview' | 'print' | 'profiles'>('overview');
  const [printSource, setPrintSource] = useState<'daily' | 'errors'>('daily');
  const [showPhonicsHintOnSheet, setShowPhonicsHintOnSheet] = useState(true);
  const [newName, setNewName] = useState('');
  const [newAvatar, setNewAvatar] = useState('🐱');
  const [newBookId, setNewBookId] = useState<Exclude<BookId, 'CUSTOM'>>(activeProfile.activeBookId);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [backupMsg, setBackupMsg] = useState<string | null>(null);
  const starterBooks = PEP_BOOKS.filter((b) => b.grade <= 2);
  const pepBooks = PEP_BOOKS.filter((b) => b.grade >= 3);

  const analytics = computeRetentionAnalytics(activeProfile.progress, today);

  // Stubborn error list sorted by lapseCount desc (skip already-known excluded items)
  const stubbornErrors = allItems
    .filter((it) => {
      const p = activeProfile.progress[it.id];
      return p && !p.excluded && (p.status === 'unfamiliar' || p.lapseCount > 0);
    })
    .sort((a, b) => (activeProfile.progress[b.id]?.lapseCount ?? 0) - (activeProfile.progress[a.id]?.lapseCount ?? 0));

  const reasonEntries = (Object.keys(ERROR_REASON_LABELS) as ErrorReason[])
    .map((key) => ({ key, count: analytics.errorBreakdown[key], meta: ERROR_REASON_LABELS[key] }))
    .sort((a, b) => b.count - a.count);

  const topReason = reasonEntries[0]?.count > 0 ? reasonEntries[0] : null;
  const maxReasonCount = Math.max(1, reasonEntries[0]?.count ?? 1);

  const sheetItems =
    printSource === 'errors' && stubbornErrors.length > 0
      ? stubbornErrors.slice(0, 12)
      : dailyItems.slice(0, 12);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-5 space-y-5">
      <div className="no-print flex items-center justify-between gap-2">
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
          {[
            { k: 'overview' as const, label: '学情分析' },
            { k: 'print' as const, label: '听写单打印' },
            { k: 'profiles' as const, label: '档案与云同步' }
          ].map((t) => (
            <button
              key={t.k}
              onClick={() => {
                sound.click();
                setTab(t.k);
              }}
              className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0 ${
                tab === t.k ? 'citrus-btn-grape' : 'citrus-btn-cream'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ================== 1. 学情总览 + 7日留存 + 错因分析 ================== */}
      {tab === 'overview' && (
        <div className="space-y-5">
          {/* 4 项核心指标 */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
            <div className="citrus-card p-4 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">已学词句总数</div>
              <div className="text-3xl font-black text-[#2D2A32] mt-1">{analytics.totalLearned}</div>
              <div className="text-[11px] font-bold text-[#24B47E]">
                🟢很熟 {analytics.masteredCount} · 🟡巩固 {analytics.fuzzyCount} · 🔴不熟 {analytics.unfamiliarCount}
                {analytics.excludedCount > 0 && ` · ✓免背 ${analytics.excludedCount}`}
              </div>
            </div>

            <div className="citrus-card p-4 text-center bg-gradient-to-b from-[#FFFDF8] to-[#E8FBF2]">
              <div className="text-xs font-bold text-[#127A55]">🎯 错词隔天独立攻克率</div>
              <div className="text-3xl font-black text-[#127A55] mt-1">
                {analytics.everMissedCount > 0 ? `${analytics.delayedRetentionRate}%` : '—'}
              </div>
              <div className="text-[11px] font-bold text-[#467A65]">
                {analytics.everMissedCount > 0
                  ? `曾错 ${analytics.everMissedCount} 词，已隔天独立写对 ${analytics.conqueredErrorsCount} 词`
                  : '有听写错词后自动追踪'}
              </div>
            </div>

            <div className="citrus-card p-4 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">📅 7日无提示留存验证</div>
              <div className="text-3xl font-black text-[#7D5FD4] mt-1">
                {analytics.sevenDayEligibleCount > 0
                  ? `${Math.round((analytics.sevenDayRetainedCount / analytics.sevenDayEligibleCount) * 100)}%`
                  : '蓄力中'}
              </div>
              <div className="text-[11px] font-bold text-[#7A7168]">
                试行 7 天后自动对比第 1 天错词
              </div>
            </div>

            <div className="citrus-card p-4 text-center">
              <div className="text-xs font-bold text-[#8A7E72]">⭐ 累计打卡 & 智慧星</div>
              <div className="text-3xl font-black text-[#E08A00] mt-1">⭐ {activeProfile.stars}</div>
              <div className="text-[11px] font-bold text-[#8A7148]">
                累计打卡 {activeProfile.completedDates.length} 天
              </div>
            </div>
          </div>

          {/* 艾宾浩斯未来 7 天记忆曲线预报（从首页移入家长学情，更清爽） */}
          <div className="citrus-card p-4 sm:p-5 bg-white space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-1">
              <h3 className="font-black text-base sm:text-lg text-[#2D2A32] flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-[#FF832B]" />
                <span>未来 7 天艾宾浩斯复习预报</span>
              </h3>
              <span className="text-[11px] font-bold text-[#8A7E72]">红灯明天必测 · 黄灯2天 · 绿灯4→30天</span>
            </div>
            <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
              {forecast.map((day, i) => (
                <div
                  key={day.date}
                  className={`rounded-xl border-2 py-2 px-1 text-center ${
                    i === 0 ? 'bg-[#FFF3E0] border-[#FF9B42]' : 'bg-[#FFFDF8] border-[#EFE3D2]'
                  }`}
                >
                  <div className="text-[10px] sm:text-xs font-black text-[#6E6358] whitespace-nowrap">{day.dayLabel}</div>
                  <div className="text-base sm:text-xl font-black text-[#2D2A32] mt-0.5">{day.count}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 错误原因诊断 + 家长精准辅导处方 */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="citrus-card p-5 space-y-3.5 bg-white">
              <h3 className="font-black text-lg text-[#2D2A32]">🔍 错误原因分布诊断（一眼对接英语老师）</h3>
              <div className="space-y-2.5">
                {reasonEntries.map((r) => (
                  <div key={r.key} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-black">
                      <span className="text-[#3D3542]">
                        {r.meta.emoji} {r.meta.label}
                        <span className="text-[#8A7E72] font-bold ml-1.5 hidden sm:inline">({r.meta.example})</span>
                      </span>
                      <span className="text-[#D4560A]">{r.count} 次</span>
                    </div>
                    <div className="h-2.5 bg-[#F4ECE1] rounded-full overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#FF9D4D] to-[#F05D67] transition-all"
                        style={{ width: `${r.count > 0 ? Math.max(10, (r.count / maxReasonCount) * 100) : 0}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>

              {topReason && (
                <div className="rounded-2xl bg-[#FFF6E5] border border-[#F0D9B5] p-3.5 text-xs sm:text-sm font-bold text-[#6E4400]">
                  <div className="font-black text-[#D4560A] mb-0.5">
                    💡 针对性提分建议（最高频错因：{topReason.meta.label}）：
                  </div>
                  {topReason.meta.tip}
                </div>
              )}
            </div>

            {/* 反复易错顽固词清单 */}
            <div className="citrus-card p-5 space-y-3 bg-white">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-black text-lg text-[#2D2A32] flex items-center gap-1.5">
                  <Flame className="w-5 h-5 text-[#E03B4B]" />
                  <span>高频顽固错词清单 ({stubbornErrors.length})</span>
                </h3>
                {stubbornErrors.length > 0 && (
                  <button
                    onClick={() => onPracticeErrors(stubbornErrors.slice(0, 10))}
                    className="citrus-btn citrus-btn-rose px-3 py-1.5 rounded-xl font-black text-xs"
                  >
                    ⚔️ 专项消灭
                  </button>
                )}
              </div>

              {stubbornErrors.length === 0 ? (
                <div className="py-10 text-center text-sm font-bold text-[#127A55]">
                  🌟 目前没有顽固错词！开始一次拼读闯关或家长听写后，系统会自动追踪每一个易错词。
                </div>
              ) : (
                <div className="space-y-2 max-h-[300px] overflow-y-auto pr-1">
                  {stubbornErrors.slice(0, 15).map((it) => {
                    const p = activeProfile.progress[it.id];
                    const lastLog = p?.errorLogs[0];
                    return (
                      <div
                        key={it.id}
                        className="rounded-xl border border-[#FFD6DB] bg-[#FFF8F9] p-3 flex items-center justify-between gap-2"
                      >
                        <div>
                          <div className="font-black text-base text-[#2D2A32]">
                            {it.english} <span className="text-xs font-bold text-[#6E6358]">· {it.chinese}</span>
                          </div>
                          <div className="text-[11px] font-bold text-[#B82535]">
                            累计错 {p?.lapseCount ?? 0} 次
                            {lastLog && ` · 最近错因：${ERROR_REASON_LABELS[lastLog.reason].label}`}
                            {lastLog?.wrongInput && `（曾写成 ${lastLog.wrongInput}）`}
                          </div>
                        </div>
                        <span className="text-[11px] font-black px-2 py-0.5 rounded-full bg-white text-[#C93040] shrink-0">
                          下次：{p?.nextReviewDate.slice(5)}
                        </span>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>

          {/* 家长演示体验小工具：模拟进入明天验证记忆曲线 */}
          <div className="citrus-card p-4 bg-[#F6F1FF] border-[#D7C8FA] flex flex-wrap items-center justify-between gap-3">
            <div className="text-xs sm:text-sm font-bold text-[#4A3285]">
              🧪 <strong>记忆曲线体验模式</strong>：当前模拟日期 <span className="font-mono font-black">{today}</span>
              {dayOffset > 0 && `（已快进 +${dayOffset} 天）`} —— 点右侧按钮可立刻模拟“明天到了”，亲眼验证今天错词会不会如约弹出！
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => {
                  sound.pop();
                  onSimulateNextDay();
                }}
                className="citrus-btn citrus-btn-grape px-3.5 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1"
              >
                <FastForward className="w-3.5 h-3.5" /> 模拟进入明天 (+1天)
              </button>
              {dayOffset > 0 && (
                <button
                  onClick={() => {
                    sound.click();
                    onResetSimulatedDay();
                  }}
                  className="citrus-btn citrus-btn-cream px-3 py-1.5 rounded-xl font-black text-xs"
                >
                  回到真实今天
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ================== 2. A4 四线三格纸面听写单 ================== */}
      {tab === 'print' && (
        <div className="space-y-4">
          <div className="no-print citrus-card p-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setPrintSource('daily')}
                className={`citrus-btn px-3.5 py-2 rounded-xl font-black text-xs ${printSource === 'daily' ? 'citrus-btn-orange' : 'citrus-btn-cream'}`}
              >
                今日曲线词 ({dailyItems.length})
              </button>
              <button
                onClick={() => setPrintSource('errors')}
                className={`citrus-btn px-3.5 py-2 rounded-xl font-black text-xs ${printSource === 'errors' ? 'citrus-btn-rose' : 'citrus-btn-cream'}`}
              >
                顽固错词专项 ({stubbornErrors.length})
              </button>
              <label className="inline-flex items-center gap-1.5 text-xs font-black text-[#5C5464] ml-2 cursor-pointer">
                <input
                  id="toggle-phonics-hint-sheet"
                  name="showPhonicsHint"
                  type="checkbox"
                  checked={showPhonicsHintOnSheet}
                  onChange={(e) => setShowPhonicsHintOnSheet(e.target.checked)}
                />
                印出音节格提示
              </label>
            </div>
            <button
              onClick={() => window.print()}
              className="citrus-btn citrus-btn-mint px-5 py-2.5 rounded-xl font-black text-sm inline-flex items-center gap-1.5"
            >
              <Printer className="w-4 h-4" /> 打印 / 另存 A4 PDF
            </button>
          </div>

          <div className="print-sheet bg-white border-2 border-[#EAD9C3] rounded-2xl p-6 sm:p-8 shadow-md space-y-6">
            <div className="border-b-2 border-[#2D2A32] pb-3 flex flex-wrap items-end justify-between gap-2">
              <div>
                <h1 className="text-2xl font-black text-[#2D2A32]">
                  🐱 {activeProfile.name}的小猫英语本 · A4 四线三格纸面听写单
                </h1>
                <p className="text-xs font-bold text-[#635D6B] mt-0.5">
                  日期：{today} · 默写完毕对照底部自然拼读答案自查，红灯错词请回到 App 标「不熟」自动安排明天复习！
                </p>
              </div>
              <div className="text-sm font-bold text-[#2D2A32]">
                得分：_____ / {sheetItems.length}　签字：________
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {sheetItems.map((it, i) => (
                <div key={it.id} className="space-y-1.5">
                  <div className="flex items-center justify-between text-sm font-black text-[#2D2A32]">
                    <span>
                      {i + 1}. {it.chinese}
                    </span>
                    {showPhonicsHintOnSheet && it.kind === 'word' && (
                      <span className="font-mono text-xs text-[#9C8D7E]">
                        {it.chunks.map((c) => '_'.repeat(c.length)).join(' · ')}
                      </span>
                    )}
                  </div>
                  <div className="four-line-ruled h-12 rounded-lg border border-[#E5DACB]" />
                </div>
              ))}
            </div>

            <div className="pt-3 border-t-2 border-dotted border-[#BDB1A4] text-xs text-[#5C5464] space-y-1">
              <div className="font-black text-[#462E87]">✂️ 折叠核对区（自然拼读标准答案）：</div>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5">
                {sheetItems.map((it, i) => (
                  <div key={`k-${it.id}`}>
                    <strong>{i + 1}.</strong> {it.kind === 'word' ? it.chunks.join('·') : it.english}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ================== 3. 多宝贝档案 + 控量 + JSON 跨设备备份 ================== */}
      {tab === 'profiles' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {/* 档案切换与新增 */}
          <div className="citrus-card p-5 space-y-4 bg-white">
            <h3 className="font-black text-lg text-[#2D2A32] flex items-center gap-2">
              <UserPlus className="w-5 h-5 text-[#FF832B]" />
              <span>多人独立档案（各自教材、记忆曲线与错词本）</span>
            </h3>
            <p className="text-xs font-bold text-[#6E6358]">
              同台设备可为大宝/二宝/同学建多个独立档案一键切换；不同设备打开网址天然各自独立保存数据。
            </p>
            <div className="space-y-2">
              {profiles.map((p) => {
                const pBook = getBookById(p.activeBookId);
                const isEditing = editingId === p.id;
                return (
                  <div
                    key={p.id}
                    className={`w-full p-3 rounded-2xl border-2 flex items-center justify-between gap-2 ${
                      p.id === activeProfile.id
                        ? 'bg-[#FFF5E5] border-[#FF832B]'
                        : 'bg-white border-[#EAD9C3]'
                    }`}
                  >
                    {isEditing ? (
                      <div className="flex-1 flex items-center gap-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          maxLength={10}
                          className="flex-1 px-2.5 py-1.5 rounded-xl border-2 border-[#FF832B] font-bold text-sm"
                        />
                        <button
                          onClick={() => {
                            if (!editName.trim()) return;
                            sound.correct();
                            onEditProfile(p.id, editName.trim(), p.avatar);
                            setEditingId(null);
                          }}
                          className="citrus-btn citrus-btn-orange px-3 py-1.5 rounded-xl font-black text-xs"
                        >
                          保存
                        </button>
                        <button
                          onClick={() => setEditingId(null)}
                          className="citrus-btn citrus-btn-cream px-2.5 py-1.5 rounded-xl font-black text-xs"
                        >
                          取消
                        </button>
                      </div>
                    ) : (
                      <>
                        <button
                          onClick={() => {
                            sound.pop();
                            onSwitchProfile(p.id);
                          }}
                          className="flex-1 flex items-center gap-3 text-left min-w-0"
                        >
                          <span className="text-3xl shrink-0">{p.avatar}</span>
                          <div className="min-w-0">
                            <div className="font-black text-base text-[#2D2A32] flex items-center gap-1.5">
                              <span className="truncate">{p.name}</span>
                              {p.id === activeProfile.id && (
                                <span className="px-2 py-0.5 rounded-full bg-[#FF832B] text-white text-[10px] font-black shrink-0">
                                  当前
                                </span>
                              )}
                            </div>
                            <div className="text-xs font-bold text-[#8A7E72] truncate">
                              {pBook.series.includes('新起点') ? '新起点' : 'PEP'} {pBook.label} · ⭐ {p.stars}
                            </div>
                          </div>
                        </button>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={() => {
                              setEditingId(p.id);
                              setEditName(p.name);
                              setConfirmDeleteId(null);
                            }}
                            className="p-1.5 rounded-lg bg-white border border-[#EAD9C3] text-[#6E6358]"
                            title="改名"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                          {profiles.length > 1 &&
                            (confirmDeleteId === p.id ? (
                              <button
                                onClick={() => {
                                  sound.click();
                                  onDeleteProfile(p.id);
                                  setConfirmDeleteId(null);
                                }}
                                className="px-2 py-1 rounded-lg bg-[#E03B4B] text-white text-[11px] font-black"
                              >
                                确认删
                              </button>
                            ) : (
                              <button
                                onClick={() => setConfirmDeleteId(p.id)}
                                className="p-1.5 rounded-lg bg-[#FFF0F2] text-[#C93040]"
                                title="删除档案"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            ))}
                        </div>
                      </>
                    )}
                  </div>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#EFE3D0] space-y-2.5">
              <div className="text-xs font-black text-[#635D6B]">添加新使用人（并选择对应教材年级）：</div>
              <div className="flex flex-wrap gap-1.5">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    onClick={() => setNewAvatar(av)}
                    className={`w-9 h-9 rounded-xl text-xl border-2 ${
                      newAvatar === av ? 'bg-[#FFF3D1] border-[#FF832B]' : 'bg-white border-[#EAD9C3]'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>
              <select
                id="new-english-profile-book"
                value={newBookId}
                onChange={(e) => setNewBookId(e.target.value as Exclude<BookId, 'CUSTOM'>)}
                className="w-full px-3 py-2 rounded-xl border-2 border-[#EAD9C3] bg-[#FFFDF9] font-bold text-sm"
              >
                <optgroup label="人教版新起点（一年级起点）">
                  {starterBooks.map((b) => (
                    <option key={b.id} value={b.id}>
                      人教新起点 · {b.label}（{b.shortLabel}）
                    </option>
                  ))}
                </optgroup>
                <optgroup label="人教版 PEP（三年级起点）">
                  {pepBooks.map((b) => (
                    <option key={b.id} value={b.id}>
                      人教 PEP · {b.label}（{b.shortLabel}）
                    </option>
                  ))}
                </optgroup>
              </select>
              <div className="flex gap-2">
                <input
                  id="new-english-profile-name"
                  name="childName"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="输入孩子昵称（如：大宝、二宝）"
                  maxLength={10}
                  className="flex-1 px-3 py-2 rounded-xl border-2 border-[#EAD9C3] font-bold text-sm"
                />
                <button
                  onClick={() => {
                    if (!newName.trim()) return;
                    sound.correct();
                    onAddProfile(newName.trim(), newAvatar, newBookId);
                    setNewName('');
                  }}
                  className="citrus-btn citrus-btn-orange px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1"
                >
                  <Plus className="w-4 h-4" /> 添加
                </button>
              </div>
            </div>
          </div>

          {/* 每日学习量控制 + 数据备份迁移 */}
          <div className="space-y-5">
            <div className="citrus-card p-5 space-y-3 bg-white">
              <h3 className="font-black text-lg text-[#2D2A32]">🎯 每日题数自定义（两项独立 · 支持设为 0）</h3>
              <div className="space-y-3.5 text-sm font-bold text-[#5C5464]">
                <div>
                  <div className="flex justify-between mb-1">
                    <span>🎮 孩子拼读闯关每日题数：</span>
                    <span className="font-black text-[#D4560A]">
                      {dailyGameCount === 0 ? '0 题（暂停）' : `${dailyGameCount} 题`}
                    </span>
                  </div>
                  <input
                    id="daily-game-range"
                    name="dailyGameCount"
                    type="range"
                    min={0}
                    max={40}
                    value={dailyGameCount}
                    onChange={(e) => onUpdateDailyCounts(Number(e.target.value), dailyDictationCount)}
                    className="w-full accent-[#FF832B]"
                  />
                </div>
                <div>
                  <div className="flex justify-between mb-1">
                    <span>📋 家长听写打卡每日题数：</span>
                    <span className="font-black text-[#20AD77]">
                      {dailyDictationCount === 0 ? '0 题（暂停）' : `${dailyDictationCount} 题`}
                    </span>
                  </div>
                  <input
                    id="daily-dictation-range"
                    name="dailyDictationCount"
                    type="range"
                    min={0}
                    max={40}
                    value={dailyDictationCount}
                    onChange={(e) => onUpdateDailyCounts(dailyGameCount, Number(e.target.value))}
                    className="w-full accent-[#24B47E]"
                  />
                </div>
              </div>
            </div>

            <div className="citrus-card p-5 space-y-3 bg-gradient-to-br from-[#FFFDF9] to-[#E8FBF2]">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-black text-lg text-[#2D2A32] flex items-center gap-1.5">
                  <Cloud className="w-5 h-5 text-[#20AD77]" />
                  <span>☁️ Cloudflare D1 云端实时同步</span>
                </h3>
                <span
                  className={`text-[11px] font-black px-2.5 py-0.5 rounded-full ${
                    syncConfig ? 'bg-[#D7F5E5] text-[#126142]' : 'bg-[#F3ECE1] text-[#7A7168]'
                  }`}
                >
                  {syncConfig ? (syncStatus === 'synced' ? '🟢 已开启' : '🔄 同步中') : '未开启'}
                </span>
              </div>
              <p className="text-xs font-bold text-[#5A5463]">
                {syncConfig
                  ? `当前同步码：${syncConfig.syncCode}（v${syncConfig.cloudVersion}）。孩子 iPad 和家长手机输入同一个同步码即可自动实时双向同步！`
                  : '开启免费云端数据库同步后，孩子在 iPad 练完，家长在手机上直接看到最新记忆曲线和错词本，无需手动导出文件！'}
              </p>
              <button
                onClick={() => {
                  sound.pop();
                  onOpenCloudSync();
                }}
                className="citrus-btn citrus-btn-mint px-4 py-2 rounded-xl font-black text-xs inline-flex items-center gap-1.5"
              >
                <Cloud className="w-4 h-4" />
                <span>{syncConfig ? '管理云端同步码 / 立即同步' : '开启云端同步（支持多设备）'}</span>
              </button>
            </div>

            <div className="citrus-card p-5 space-y-3 bg-white">
              <h3 className="font-black text-lg text-[#2D2A32]">💾 本地 JSON 手动备份（离线兜底）</h3>
              <p className="text-xs font-bold text-[#7A7168]">
                所有进度安全保存在本机浏览器里；如需同步到 iPad 或另一台手机，点「导出备份」发到微信，再在另一台设备点「导入恢复」即可！
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    sound.pop();
                    onExportBackup();
                    setBackupMsg('✅ 备份文件已下载！发到 iPad/手机即可导入同步。');
                  }}
                  className="citrus-btn citrus-btn-sky px-4 py-2 rounded-xl font-black text-xs inline-flex items-center gap-1.5"
                >
                  <Download className="w-4 h-4" /> 导出 JSON 备份
                </button>
                <label className="citrus-btn citrus-btn-cream px-4 py-2 rounded-xl font-black text-xs inline-flex items-center gap-1.5 cursor-pointer">
                  <Upload className="w-4 h-4" /> 导入恢复备份
                  <input
                    id="import-backup-file"
                    name="backupFile"
                    type="file"
                    accept="application/json"
                    className="hidden"
                    onChange={(e) => {
                      const file = e.target.files?.[0];
                      if (!file) return;
                      const reader = new FileReader();
                      reader.onload = () => {
                        const ok = onImportBackup(String(reader.result ?? ''));
                        setBackupMsg(ok ? '🎉 导入成功！全部记忆曲线与错词本已同步！' : '❌ 文件格式有误，请选择本应用导出的 JSON 文件。');
                      };
                      reader.readAsText(file);
                    }}
                  />
                </label>
              </div>
              {backupMsg && <div className="text-xs font-black text-[#127A55]">{backupMsg}</div>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

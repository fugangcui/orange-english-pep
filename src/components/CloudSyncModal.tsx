import React, { useState } from 'react';
import { Check, Cloud, CloudOff, Copy, Link2, RefreshCw, ShieldCheck, Sparkles, Unlink, X } from 'lucide-react';
import {
  buildCrossAppSyncUrl,
  generateFamilySyncCode,
  isValidSyncCode,
  normalizeSyncCodeInput,
  type CloudSyncConfig,
  type CloudSyncStatus
} from '../utils/cloudSync';
import { sound } from '../utils/sound';

interface CloudSyncModalProps {
  config: CloudSyncConfig | null;
  status: CloudSyncStatus;
  errorMessage: string | null;
  onCreateAndBind: (code: string) => Promise<void>;
  onJoinExisting: (code: string) => Promise<{ createdNew: boolean }>;
  onSyncNow: () => Promise<void>;
  onDisconnect: () => void;
  onClose: () => void;
}

function formatCloudError(e: unknown, fallback: string): string {
  const msg = e instanceof Error ? e.message : typeof e === 'string' ? e : '';
  if (/failed to fetch|load failed|networkerror|network request failed/i.test(msg)) {
    return '连接云端同步失败，请检查网络连接后重试（服务域名：meow.thebesttools.net）';
  }
  return msg || fallback;
}

export const CloudSyncModal: React.FC<CloudSyncModalProps> = ({
  config,
  status,
  errorMessage,
  onCreateAndBind,
  onJoinExisting,
  onSyncNow,
  onDisconnect,
  onClose
}) => {
  const [joinInput, setJoinInput] = useState('');
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [localError, setLocalError] = useState<string | null>(null);

  const handleCopy = (code: string) => {
    sound.pop();
    navigator.clipboard
      ?.writeText(code)
      .then(() => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => {});
  };

  const handleCreate = async () => {
    setBusy(true);
    setLocalError(null);
    setFeedback(null);
    try {
      const code = generateFamilySyncCode();
      await onCreateAndBind(code);
      sound.correct();
      setFeedback(`🎉 已开启云端同步！把同步码 ${code} 填进另一台手机/iPad 即可实时共享进度。`);
    } catch (e) {
      setLocalError(formatCloudError(e, '开启同步失败，请检查网络连接'));
    } finally {
      setBusy(false);
    }
  };

  const handleJoin = async () => {
    const cleaned = normalizeSyncCodeInput(joinInput);
    if (!isValidSyncCode(cleaned)) {
      setLocalError('请输入 6~48 位字母、数字或短横线组成的家庭同步码（例如 MEOW-7K9M-2P4X）');
      return;
    }
    setBusy(true);
    setLocalError(null);
    setFeedback(null);
    try {
      const res = await onJoinExisting(cleaned);
      sound.correct();
      setJoinInput('');
      setFeedback(
        res.createdNew
          ? `✨ 云端尚未有该口令记录，已直接用「${cleaned}」为你创建并上传当前进度！`
          : `🎉 已拉取并智能合并云端学习记录，手机与 iPad 现已开启自动双向同步！`
      );
    } catch (e) {
      setLocalError(formatCloudError(e, '连接云端失败，请检查网络或稍后再试'));
    } finally {
      setBusy(false);
    }
  };

  const handleManualSync = async () => {
    setBusy(true);
    setLocalError(null);
    setFeedback(null);
    try {
      await onSyncNow();
      sound.pop();
      setFeedback('✅ 已完成与 Cloudflare 云端数据库同步！');
    } catch (e) {
      setLocalError(formatCloudError(e, '同步失败，请稍后重试'));
    } finally {
      setBusy(false);
    }
  };

  const formatTime = (iso: string | null) => {
    if (!iso) return '尚未同步';
    try {
      return new Date(iso).toLocaleString('zh-CN', {
        month: 'numeric',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit'
      });
    } catch {
      return iso;
    }
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-lg max-h-[90vh] overflow-y-auto bg-[#FFFBF4] rounded-t-3xl sm:rounded-3xl border-t-2 sm:border-2 border-[#EAD9C3] shadow-2xl p-5 sm:p-6 space-y-4 animate-pop safe-bottom">
        {/* 头部 */}
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <div
              className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                config ? 'bg-[#E8FBF2] text-[#127A55]' : 'bg-[#EAF4FF] text-[#1D5F96]'
              }`}
            >
              {status === 'offline' || status === 'error' ? (
                <CloudOff className="w-6 h-6 text-[#D97706]" />
              ) : (
                <Cloud className="w-6 h-6" />
              )}
            </div>
            <div>
              <h3 className="text-lg font-black text-[#2D2A32]">☁️ 手机 & iPad 云端同步</h3>
              <p className="text-xs font-bold text-[#7A7168]">
                Cloudflare D1 云端数据库 · 本地优先 · 多设备自动双向合并
              </p>
            </div>
          </div>
          <button
            onClick={() => {
              sound.click();
              onClose();
            }}
            className="p-2 rounded-xl bg-white border-2 border-[#EAD9C3] text-[#6E6358]"
            aria-label="关闭"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {(feedback || localError || errorMessage) && (
          <div
            className={`rounded-2xl p-3 text-xs sm:text-sm font-black border ${
              localError || errorMessage
                ? 'bg-[#FFF0F2] border-[#FFC4CA] text-[#B82535]'
                : 'bg-[#E8FBF2] border-[#9FE2C0] text-[#126142]'
            }`}
          >
            {localError || (errorMessage ? formatCloudError(errorMessage, '同步异常') : feedback)}
          </div>
        )}

        {/* ================== 状态 A：已绑定云端同步 ================== */}
        {config ? (
          <div className="space-y-4">
            <div className="rounded-2xl bg-white border-2 border-[#AEE7C9] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-black text-[#127A55]">✅ 家庭云同步码（手机/iPad 输同一个即可同步）</span>
                <span className="text-[11px] font-mono font-bold text-[#8A7E72]">v{config.cloudVersion}</span>
              </div>

              <div className="flex items-center justify-between gap-2 bg-[#FFF8EC] border-2 border-[#EFE0C9] rounded-2xl px-3.5 py-2.5">
                <span className="font-mono font-black text-lg sm:text-xl tracking-wider text-[#2D2A32] select-all">
                  {config.syncCode}
                </span>
                <button
                  type="button"
                  onClick={() => handleCopy(config.syncCode)}
                  className="citrus-btn citrus-btn-orange px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 shrink-0"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? '已复制' : '复制'}</span>
                </button>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[#6E6358]">
                <span>上次同步：{formatTime(config.lastSyncedAt)}</span>
                <span>
                  状态：
                  {status === 'syncing'
                    ? '🔄 正在同步…'
                    : status === 'offline'
                      ? '📡 离线（联网后自动补传）'
                      : status === 'error'
                        ? '⚠️ 同步异常'
                        : '🟢 实时保护中'}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={busy}
                onClick={handleManualSync}
                className="citrus-btn citrus-btn-mint py-2.5 rounded-xl font-black text-sm inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <RefreshCw className={`w-4 h-4 ${busy || status === 'syncing' ? 'animate-spin' : ''}`} />
                <span>立即同步</span>
              </button>
              <button
                type="button"
                disabled={busy}
                onClick={() => {
                  sound.click();
                  onDisconnect();
                  setFeedback('已断开本机云同步（本机学习记录仍完整保留）。');
                }}
                className="citrus-btn citrus-btn-cream py-2.5 rounded-xl font-black text-sm inline-flex items-center justify-center gap-1.5 text-[#8A5A44]"
              >
                <Unlink className="w-4 h-4" />
                <span>断开本机同步</span>
              </button>
            </div>

            <a
              href={buildCrossAppSyncUrl('https://math.thebesttools.net', config.syncCode)}
              className="w-full rounded-2xl bg-[#FFF4E5] border-2 border-[#F5CBA0] px-3.5 py-2.5 flex items-center justify-between gap-2 text-xs font-black text-[#B84A07] hover:bg-[#FFEAD2] transition-colors"
            >
              <span>🧮 用同一个码一键开启「喵喵数学乐园」同步</span>
              <span className="whitespace-nowrap shrink-0">去同步 →</span>
            </a>
          </div>
        ) : (
          /* ================== 状态 B：尚未开启云同步 ================== */
          <div className="space-y-4">
            {/* 方式 1：首次开启，自动生成专属同步码 */}
            <div className="rounded-2xl bg-white border-2 border-[#EFE0C9] p-4 space-y-2.5">
              <div className="font-black text-sm text-[#2D2A32] flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-[#FF832B]" />
                <span>方式一：首次开启云同步（生成家庭专属同步码）</span>
              </div>
              <p className="text-xs font-bold text-[#6E6358]">
                一键生成随机家庭同步码，立即把本机所有档案、艾宾浩斯进度、错词本和老师导入词存到云端。
              </p>
              <button
                type="button"
                disabled={busy}
                onClick={handleCreate}
                className="w-full citrus-btn citrus-btn-orange py-2.5 rounded-xl font-black text-sm inline-flex items-center justify-center gap-1.5 disabled:opacity-50"
              >
                <Cloud className="w-4 h-4" />
                <span>{busy ? '正在上传到 Cloudflare D1…' : '✨ 生成同步码并立即上云'}</span>
              </button>
            </div>

            {/* 方式 2：另一台设备输入已有同步码 / 自定义口令 */}
            <div className="rounded-2xl bg-white border-2 border-[#EFE0C9] p-4 space-y-2.5">
              <div className="font-black text-sm text-[#2D2A32] flex items-center gap-1.5">
                <Link2 className="w-4 h-4 text-[#24B47E]" />
                <span>方式二：已有同步码 / 自定义家庭口令</span>
              </div>
              <p className="text-xs font-bold text-[#6E6358]">
                在另一台手机或 iPad 上输入相同的同步码（也可自设 6 位以上字母数字口令），自动双向合并进度！
              </p>
              <div className="flex items-center gap-2 min-w-0">
                <input
                  id="cloud-sync-code-input"
                  type="text"
                  value={joinInput}
                  onChange={(e) => setJoinInput(e.target.value)}
                  placeholder="如 MEOW-7K9M-2P4X"
                  maxLength={48}
                  className="flex-1 min-w-0 w-full px-3 py-2 rounded-xl border-2 border-[#EAD9C3] bg-[#FFFDF9] font-mono font-bold text-sm uppercase focus:outline-none focus:border-[#24B47E]"
                />
                <button
                  type="button"
                  disabled={busy || !joinInput.trim()}
                  onClick={handleJoin}
                  className="citrus-btn citrus-btn-mint px-4 py-2 rounded-xl font-black text-sm whitespace-nowrap shrink-0 disabled:opacity-45"
                >
                  {busy ? '同步中…' : '连接'}
                </button>
              </div>
            </div>
          </div>
        )}

        {/* 安全与本地优先说明 */}
        <div className="rounded-2xl bg-[#FFF6E8] border border-[#F0DCBE] p-3 text-[11px] sm:text-xs font-bold text-[#6E522B] space-y-1">
          <div className="flex items-center gap-1 font-black text-[#B84A07]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>本地优先 + 智能防覆盖机制</span>
          </div>
          <div>• 断网照常背单词，联网自动同步；iPad 和家长手机同时操作会自动合并，互不覆盖。</div>
          <div>• 同步码在 Cloudflare 云端经 SHA-256 哈希索引保存，未开启云同步则数据只留在本地。</div>
        </div>
      </div>
    </div>
  );
};

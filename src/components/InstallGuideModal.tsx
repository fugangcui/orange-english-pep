import React, { useState } from 'react';
import { Check, Copy, Smartphone, Tablet, Wifi, X } from 'lucide-react';
import { sound } from '../utils/sound';

export const InstallGuideModal: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const [copied, setCopied] = useState(false);
  const currentUrl = typeof window !== 'undefined' ? window.location.href : '';

  const copy = () => {
    sound.pop();
    navigator.clipboard?.writeText(currentUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }).catch(() => {});
  };

  return (
    <div
      className="no-print fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg bg-[#FFFDF8] border-t-3 sm:border-3 border-[#F0D9B5] rounded-t-3xl sm:rounded-3xl p-5 sm:p-6 space-y-4 shadow-2xl max-h-[90vh] overflow-y-auto animate-pop safe-bottom"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-3">
            <img
              src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
              alt="喵喵英语本"
              className="w-12 h-12 rounded-2xl shadow-sm"
            />
            <div>
              <h3 className="text-lg font-black text-[#2D2A32]">📱 安装到手机 & iPad 桌面</h3>
              <p className="text-xs font-bold text-[#7A7168]">全屏无地址栏，内置离线缓存，像原生 App 一样顺手！</p>
            </div>
          </div>
          <button onClick={onClose} className="p-2 rounded-xl bg-[#FFF3DF] text-[#6E563B]" aria-label="关闭">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="rounded-2xl bg-[#EAF4FF] border-2 border-[#C2DDFB] p-4 space-y-2">
          <div className="font-black text-sm text-[#1D5F96] flex items-center gap-1.5">
            <Tablet className="w-4 h-4" />
            <span>iPhone / iPad（推荐用 Safari 浏览器）</span>
          </div>
          <ol className="space-y-1 text-xs sm:text-sm font-bold text-[#2D3E50]">
            <li>1. 用 Safari 打开本网址。</li>
            <li>2. 点浏览器底部（iPad 右上角）的 <strong>分享按钮 ⬆️</strong>。</li>
            <li>3. 点击 <strong>「添加到主屏幕」→「添加」</strong>，桌面即出现 🐱 萌猫英语图标！</li>
          </ol>
        </div>

        <div className="rounded-2xl bg-[#E8FBF2] border-2 border-[#B0E8CF] p-4 space-y-1.5">
          <div className="font-black text-sm text-[#127A55] flex items-center gap-1.5">
            <Smartphone className="w-4 h-4" />
            <span>安卓手机 / 平板</span>
          </div>
          <p className="text-xs sm:text-sm font-bold text-[#245946]">
            在 Chrome / Edge / 系统浏览器点右上角菜单 <strong>「⋮」→「添加到主屏幕 / 安装应用」</strong> 即可。
          </p>
        </div>

        <div className="rounded-2xl bg-[#FFF6E5] border-2 border-[#F0D9B5] p-3.5 text-xs sm:text-sm font-bold text-[#6E4400] space-y-1">
          <div className="font-black text-[#D4560A]">✨ 手机 & iPad 贴心细节：</div>
          <div>• <strong>内置防作弊英文键盘</strong>：拼写单词不弹系统键盘、不自动联想泄题！</div>
          <div>• <strong>家长听写自动连播</strong>：放旁边自动报英文/中文，孩子纸笔默写，家长一键点红黄绿！</div>
          <div>• <strong>数据备份迁移</strong>：在「学情 → 档案」支持导出备份文件，换手机/iPad 随时恢复记忆曲线。</div>
        </div>

        <div className="rounded-2xl bg-white border-2 border-[#EFE0C9] p-3 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 min-w-0">
            <Wifi className="w-4 h-4 text-[#24B47E] shrink-0" />
            <span className="text-xs font-mono font-bold text-[#5C5464] truncate">{currentUrl}</span>
          </div>
          <button
            onClick={copy}
            className="citrus-btn citrus-btn-orange px-3 py-1.5 rounded-xl font-black text-xs shrink-0 inline-flex items-center gap-1"
          >
            {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            <span>{copied ? '已复制' : '复制网址'}</span>
          </button>
        </div>
      </div>
    </div>
  );
};

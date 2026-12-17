import React from 'react';
import { ArrowLeft, Lock, Sparkles } from 'lucide-react';
import { ORCHARD_BADGES } from '../data/phonicsRules';
import type { ChildProfile } from '../types';
import { sound } from '../utils/sound';
import { OrangeMascot } from './OrangeMascot';

interface OrchardGalleryProps {
  profile: ChildProfile;
  onBack: () => void;
}

export const OrchardGallery: React.FC<OrchardGalleryProps> = ({ profile, onBack }) => {
  return (
    <div className="max-w-5xl mx-auto px-3 sm:px-5 py-5 space-y-5">
      <div className="flex items-center justify-between gap-2">
        <button
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="citrus-btn citrus-btn-cream px-3.5 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1"
        >
          <ArrowLeft className="w-4 h-4" /> 返回今日乐园
        </button>

        <div className="px-4 py-1.5 rounded-full bg-[#FFF3D1] text-[#8A5000] font-black text-sm inline-flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-[#E09600]" />
          <span>
            已解锁勋章：{profile.unlockedBadges.length} / {ORCHARD_BADGES.length}
          </span>
        </div>
      </div>

      <div className="citrus-card p-5 sm:p-6 bg-gradient-to-br from-[#FFFDF8] via-[#FFF4E0] to-[#E8FBF2]">
        <OrangeMascot
          mood="cheer"
          size={92}
          message={`欢迎来到 ${profile.name} 的小橘宝英语果园！每攻克错词、坚持按记忆曲线打卡，就能收获闪闪发光的果园成就勋章哦！`}
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
        {ORCHARD_BADGES.map((b) => {
          const unlocked = profile.unlockedBadges.includes(b.id);
          return (
            <div
              key={b.id}
              className={`rounded-2xl border-2 p-4 text-center space-y-2 transition-all ${
                unlocked ? 'bg-white border-[#F0D9B5] shadow-sm' : 'bg-[#F5EFE6] border-[#E8DEC8] opacity-75'
              }`}
            >
              <div
                className="w-16 h-16 mx-auto rounded-2xl flex items-center justify-center text-4xl"
                style={{ backgroundColor: unlocked ? b.bgColor : '#E7DFD3' }}
              >
                {unlocked ? b.emoji : <Lock className="w-6 h-6 text-[#A3988C]" />}
              </div>
              <div className="font-black text-base text-[#2D2A32]">{unlocked ? b.name : '未解锁勋章'}</div>
              <div className="text-xs font-bold text-[#6E6358]">{unlocked ? b.desc : b.conditionText}</div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

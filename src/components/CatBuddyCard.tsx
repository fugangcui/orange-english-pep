import React from 'react';
import { RefreshCw } from 'lucide-react';
import { getCatBuddyById } from '../data/cats';
import { sound } from '../utils/sound';

export type CatMood = 'happy' | 'listening' | 'thinking' | 'cheer' | 'encourage';

interface CatBuddyCardProps {
  catId?: string;
  mood?: CatMood;
  size?: number;
  message?: string;
  showNameTag?: boolean;
  onSwitchCat?: () => void;
  className?: string;
}

const MOOD_BADGE: Record<CatMood, string> = {
  happy: '🐾',
  listening: '🎵',
  thinking: '💭',
  cheer: '✨',
  encourage: '💛'
};

export const CatBuddyCard: React.FC<CatBuddyCardProps> = ({
  catId,
  mood = 'happy',
  size = 92,
  message,
  showNameTag = true,
  onSwitchCat,
  className = ''
}) => {
  const cat = getCatBuddyById(catId);
  const src = `${import.meta.env.BASE_URL}${cat.photo}`;
  const badge = mood === 'happy' ? cat.emoji : MOOD_BADGE[mood];

  return (
    <div className={`inline-flex items-center gap-3.5 ${className}`}>
      <div className="relative shrink-0 flex flex-col items-center">
        {/* 真实萌猫暖纸拍立得相框 */}
        <div
          className="relative rounded-3xl p-1.5 bg-white border-2 border-[#EEDBC2] shadow-[0_5px_0_#E5CFAF,0_8px_20px_rgba(122,82,42,0.12)] transition-transform hover:scale-[1.03]"
          style={{ width: size, height: size }}
        >
          <img
            src={src}
            alt={`${cat.breedCn} ${cat.name}`}
            className="w-full h-full object-cover rounded-2xl select-none"
            draggable={false}
          />
          <span
            className="absolute -top-2 -right-2 w-7 h-7 rounded-full bg-white border-2 border-[#F0D9B5] shadow-sm flex items-center justify-center text-sm"
            aria-hidden="true"
          >
            {badge}
          </span>
        </div>

        {/* 名字标签 + 一键换猫 */}
        {(showNameTag || onSwitchCat) && (
          <div className="mt-1.5 flex items-center gap-1">
            {showNameTag && (
              <span
                className="px-2 py-0.5 rounded-full text-[11px] font-black whitespace-nowrap"
                style={{ backgroundColor: cat.tagBg, color: cat.tagText }}
              >
                {cat.breedCn}·{cat.name}
              </span>
            )}
            {onSwitchCat && (
              <button
                type="button"
                onClick={() => {
                  sound.pop();
                  onSwitchCat();
                }}
                className="px-2 py-0.5 rounded-full bg-white border border-[#E5D2B8] text-[11px] font-black text-[#6E563B] hover:bg-[#FFF3DF] inline-flex items-center gap-0.5 whitespace-nowrap transition-colors"
                title="换一只同主题萌宠陪你学习"
              >
                <RefreshCw className="w-3 h-3 shrink-0" />
                <span>换一只</span>
              </button>
            )}
          </div>
        )}
      </div>

      {message && (
        <div className="bg-white/95 border-2 border-[#F0DEC4] rounded-2xl px-4 py-3 shadow-sm max-w-lg">
          <div className="text-sm sm:text-base font-bold text-[#3D3542] leading-relaxed">{message}</div>
        </div>
      )}
    </div>
  );
};

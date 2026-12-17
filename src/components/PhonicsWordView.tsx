import React from 'react';
import { Turtle, Volume2 } from 'lucide-react';
import type { StudyItem } from '../types';
import { englishSpeech } from '../utils/englishSpeech';
import { sound } from '../utils/sound';

const CHUNK_COLORS = [
  'bg-[#FFF0DB] text-[#C84E10] border-[#F6C894]',
  'bg-[#E6F9F1] text-[#127A55] border-[#9CE2C6]',
  'bg-[#EAF3FF] text-[#2262AD] border-[#AED1FA]',
  'bg-[#F3EEFF] text-[#5C3EA8] border-[#CFC0FA]'
];

interface PhonicsWordViewProps {
  item: StudyItem;
  masked?: boolean;
  showTip?: boolean;
  showChinese?: boolean;
  showSpeakButtons?: boolean;
  size?: 'md' | 'lg';
}

export const PhonicsWordView: React.FC<PhonicsWordViewProps> = ({
  item,
  masked = false,
  showTip = true,
  showChinese = true,
  showSpeakButtons = true,
  size = 'lg'
}) => {
  return (
    <div className="flex flex-col items-center space-y-3 text-center">
      {/* 英文主体：自然拼读彩色音节拆解 or 遮罩状态 */}
      {masked ? (
        <div className="py-4 px-6 rounded-2xl bg-[#FFF6E8] border-2 border-dashed border-[#E8CAA3] text-[#9E876E] font-black text-lg">
          🙈 英文已遮住 · 请听发音或看中文默写
        </div>
      ) : (
        <div className="space-y-1.5">
          {item.kind === 'word' ? (
            <div className="flex flex-wrap items-center justify-center gap-1.5">
              {item.chunks.map((chunk, idx) => (
                <React.Fragment key={`${chunk}-${idx}`}>
                  <button
                    type="button"
                    onClick={() => {
                      sound.click();
                      englishSpeech.speakEnglish(item.english, 'slow');
                    }}
                    className={`px-3 py-1.5 rounded-2xl border-2 font-black tracking-wide transition-transform hover:scale-105 ${
                      CHUNK_COLORS[idx % CHUNK_COLORS.length]
                    } ${size === 'lg' ? 'text-3xl sm:text-4xl' : 'text-xl sm:text-2xl'}`}
                    title="点击慢速听自然拼读"
                  >
                    {chunk}
                  </button>
                  {idx < item.chunks.length - 1 && (
                    <span className="text-xl font-black text-[#D4BFA6] select-none">·</span>
                  )}
                </React.Fragment>
              ))}
            </div>
          ) : (
            <div
              className={`font-black text-[#2D2A32] leading-snug ${
                size === 'lg' ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl'
              }`}
            >
              {item.english}
            </div>
          )}

          {item.ipa && (
            <div className="text-sm font-bold text-[#8A7E72] font-mono">
              {item.ipa}
              {item.phonicsPattern && (
                <span className="ml-2 px-2 py-0.5 rounded-full bg-[#FFF3D1] text-[#8A5000] font-sans text-xs font-black">
                  ✨ {item.phonicsPattern}
                </span>
              )}
            </div>
          )}
        </div>
      )}

      {/* 中文释义 */}
      {showChinese && (
        <div className="text-lg sm:text-xl font-black text-[#5C5464]">{item.chinese}</div>
      )}

      {/* 发音按钮组：正常语速 + 龟速自然拼读 */}
      {showSpeakButtons && (
        <div className="flex flex-wrap items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => englishSpeech.speakEnglish(item.english, 'normal')}
            className="citrus-btn citrus-btn-orange px-4 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Volume2 className="w-4 h-4 shrink-0" />
            <span>听英文</span>
          </button>
          <button
            type="button"
            onClick={() => englishSpeech.speakEnglish(item.english, 'slow')}
            className="citrus-btn citrus-btn-cream px-3.5 py-2 rounded-xl font-black text-sm inline-flex items-center gap-1.5 whitespace-nowrap"
          >
            <Turtle className="w-4 h-4 text-[#24B47E] shrink-0" />
            <span>慢速拼读</span>
          </button>
        </div>
      )}

      {/* 自然拼读记忆锦囊 */}
      {showTip && !masked && (
        <div className="w-full max-w-md rounded-2xl bg-[#FFF8EB] border border-[#F0DCBA] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#6E4D1F] leading-relaxed">
          💡 <strong>自然拼读锦囊：</strong>
          {item.phonicsTip}
        </div>
      )}
    </div>
  );
};

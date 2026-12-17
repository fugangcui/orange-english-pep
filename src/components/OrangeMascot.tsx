import React from 'react';

export type OrangeMood = 'happy' | 'listening' | 'thinking' | 'cheer' | 'encourage';

interface OrangeMascotProps {
  mood?: OrangeMood;
  size?: number;
  message?: string;
  className?: string;
}

export const OrangeMascot: React.FC<OrangeMascotProps> = ({
  mood = 'happy',
  size = 84,
  message,
  className = ''
}) => {
  return (
    <div className={`inline-flex items-center gap-3 ${className}`}>
      <div className="relative shrink-0 animate-float" style={{ width: size, height: size }}>
        <svg viewBox="0 0 120 120" className="w-full h-full drop-shadow-md">
          {/* 耳机头梁 */}
          <path
            d="M 22 64 C 22 26, 98 26, 98 64"
            fill="none"
            stroke="#364152"
            strokeWidth="7"
            strokeLinecap="round"
          />
          {/* 左右耳罩 */}
          <rect x="13" y="54" width="13" height="24" rx="6" fill="#24B47E" stroke="#187E57" strokeWidth="2.5" />
          <rect x="94" y="54" width="13" height="24" rx="6" fill="#24B47E" stroke="#187E57" strokeWidth="2.5" />

          {/* 小橘子圆身体 */}
          <circle cx="60" cy="68" r="36" fill="#FF8A33" stroke="#C84E10" strokeWidth="3" />
          <ellipse cx="45" cy="50" rx="9" ry="5" transform="rotate(-24 45 50)" fill="#FFF" opacity="0.32" />

          {/* 茎叶 */}
          <path d="M 60 33 Q 61 25 65 21" fill="none" stroke="#7A4B1E" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M 60 32 C 50 22, 39 25, 42 34 C 48 37, 55 36, 60 32 Z" fill="#29C285" stroke="#187E57" strokeWidth="2" />
          <path d="M 61 31 C 70 21, 81 24, 78 33 C 72 36, 66 35, 61 31 Z" fill="#37D494" stroke="#187E57" strokeWidth="2" />

          {/* 眼睛表情 */}
          {mood === 'cheer' ? (
            <>
              <path d="M 41 66 Q 47 59 53 66" fill="none" stroke="#2D2A32" strokeWidth="3.5" strokeLinecap="round" />
              <path d="M 67 66 Q 73 59 79 66" fill="none" stroke="#2D2A32" strokeWidth="3.5" strokeLinecap="round" />
            </>
          ) : mood === 'thinking' ? (
            <>
              <circle cx="47" cy="65" r="4.2" fill="#2D2A32" />
              <circle cx="48.5" cy="63.5" r="1.5" fill="#FFF" />
              <circle cx="73" cy="63" r="4.2" fill="#2D2A32" />
              <circle cx="74.5" cy="61.5" r="1.5" fill="#FFF" />
            </>
          ) : (
            <>
              <circle cx="47" cy="66" r="4.4" fill="#2D2A32" />
              <circle cx="48.5" cy="64.5" r="1.6" fill="#FFF" />
              <circle cx="73" cy="66" r="4.4" fill="#2D2A32" />
              <circle cx="74.5" cy="64.5" r="1.6" fill="#FFF" />
            </>
          )}

          {/* 腮红 */}
          <ellipse cx="37" cy="74" rx="5.5" ry="3" fill="#FF5A5F" opacity="0.45" />
          <ellipse cx="83" cy="74" rx="5.5" ry="3" fill="#FF5A5F" opacity="0.45" />

          {/* 嘴巴 */}
          {mood === 'thinking' ? (
            <path d="M 55 78 Q 60 76 66 78" fill="none" stroke="#3D2618" strokeWidth="2.8" strokeLinecap="round" />
          ) : (
            <path d="M 51 75 Q 60 85 69 75" fill="none" stroke="#3D2618" strokeWidth="3" strokeLinecap="round" />
          )}
        </svg>

        {mood === 'listening' && (
          <span className="absolute -top-1 -right-1 text-lg animate-bounce">🎵</span>
        )}
        {mood === 'cheer' && (
          <span className="absolute -top-1 -right-1 text-lg animate-bounce">✨</span>
        )}
      </div>

      {message && (
        <div className="bg-white border-2 border-[#F2DFC4] rounded-2xl px-4 py-2.5 shadow-sm max-w-lg">
          <div className="text-sm sm:text-base font-bold text-[#3D3542] leading-relaxed">{message}</div>
        </div>
      )}
    </div>
  );
};

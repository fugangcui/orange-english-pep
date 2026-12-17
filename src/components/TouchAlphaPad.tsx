import React, { useEffect } from 'react';
import { Delete, RotateCcw } from 'lucide-react';
import { sound } from '../utils/sound';

const ROW1 = ['q', 'w', 'e', 'r', 't', 'y', 'u', 'i', 'o', 'p'];
const ROW2 = ['a', 's', 'd', 'f', 'g', 'h', 'j', 'k', 'l'];
const ROW3 = ['z', 'x', 'c', 'v', 'b', 'n', 'm'];

interface TouchAlphaPadProps {
  value: string;
  onChange: (next: string) => void;
  onSubmit: () => void;
  allowSpace?: boolean;
  extraKeys?: string[];
  disabled?: boolean;
  placeholderMask?: string;
}

export const TouchAlphaPad: React.FC<TouchAlphaPadProps> = ({
  value,
  onChange,
  onSubmit,
  allowSpace = false,
  extraKeys = [],
  disabled = false,
  placeholderMask
}) => {
  const pushChar = (ch: string) => {
    if (disabled || value.length >= 42) return;
    sound.click();
    onChange(value + ch);
  };

  const backspace = () => {
    if (disabled || !value) return;
    sound.click();
    onChange(value.slice(0, -1));
  };

  // Seamless physical keyboard support on Mac & iPad Keyboard Folio
  useEffect(() => {
    if (disabled) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
      if (/^[a-zA-Z]$/.test(e.key)) {
        e.preventDefault();
        sound.click();
        onChange((value + e.key.toLowerCase()).slice(0, 42));
      } else if (e.key === ' ' && allowSpace) {
        e.preventDefault();
        sound.click();
        onChange((value + ' ').slice(0, 42));
      } else if (e.key === "'" || e.key === '-') {
        e.preventDefault();
        sound.click();
        onChange((value + e.key).slice(0, 42));
      } else if (e.key === 'Backspace') {
        e.preventDefault();
        if (value) {
          sound.click();
          onChange(value.slice(0, -1));
        }
      } else if (e.key === 'Enter' && value.trim()) {
        e.preventDefault();
        onSubmit();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [value, disabled, allowSpace, onChange, onSubmit]);

  const renderRow = (keys: string[]) => (
    <div className="flex justify-center gap-1 sm:gap-1.5">
      {keys.map((k) => (
        <button
          key={k}
          type="button"
          disabled={disabled}
          onClick={() => pushChar(k)}
          className="citrus-btn bg-white border-2 border-[#EAD9C3] shadow-[0_3px_0_#DFC8AA] rounded-xl h-11 sm:h-12 flex-1 max-w-[44px] font-black text-lg sm:text-xl text-[#2D2A32] hover:bg-[#FFF5E5] active:bg-[#FFE4C2]"
        >
          {k}
        </button>
      ))}
    </div>
  );

  return (
    <div className="w-full max-w-lg mx-auto space-y-3 select-none">
      {/* 四线三格拼写显示区 */}
      <div className="four-line-ruled min-h-[68px] px-4 py-3 rounded-2xl border-3 border-[#FF9B42] bg-[#FFFDF9] flex items-center justify-center shadow-inner">
        {value ? (
          <span className="font-mono text-2xl sm:text-3xl font-black tracking-wider text-[#2D2A32] break-all text-center">
            {value}
            <span className="inline-block w-0.5 h-7 bg-[#FF832B] ml-0.5 align-middle animate-pulse" />
          </span>
        ) : (
          <span className="font-mono text-lg sm:text-xl font-bold tracking-widest text-[#C4B7A6]">
            {placeholderMask ?? '点下面字母键拼出单词…'}
          </span>
        )}
      </div>

      {/* 糖果色触控 QWERTY 字母键盘（不弹 iOS 系统键盘、不泄题纠错！） */}
      <div className="bg-[#FFF5E6] border-2 border-[#EEDBC0] rounded-2xl p-2 sm:p-3 space-y-1.5 sm:space-y-2">
        {renderRow(ROW1)}
        <div className="px-2 sm:px-4">{renderRow(ROW2)}</div>
        <div className="flex justify-center gap-1 sm:gap-1.5 px-1">
          {ROW3.map((k) => (
            <button
              key={k}
              type="button"
              disabled={disabled}
              onClick={() => pushChar(k)}
              className="citrus-btn bg-white border-2 border-[#EAD9C3] shadow-[0_3px_0_#DFC8AA] rounded-xl h-11 sm:h-12 flex-1 max-w-[44px] font-black text-lg sm:text-xl text-[#2D2A32] hover:bg-[#FFF5E5]"
            >
              {k}
            </button>
          ))}
          <button
            type="button"
            disabled={disabled || !value}
            onClick={backspace}
            className="citrus-btn bg-[#FFE4E6] border-2 border-[#F5B5BC] shadow-[0_3px_0_#E39AA2] rounded-xl h-11 sm:h-12 px-3 font-black text-[#C93040] flex items-center justify-center disabled:opacity-40"
            aria-label="退格删除"
          >
            <Delete className="w-5 h-5" />
          </button>
        </div>

        {/* 底部操作行 */}
        <div className="flex items-center gap-1.5 sm:gap-2 pt-1">
          <button
            type="button"
            disabled={disabled || !value}
            onClick={() => {
              sound.click();
              onChange('');
            }}
            className="citrus-btn citrus-btn-cream h-11 px-3 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0 disabled:opacity-40"
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            <span>清空</span>
          </button>

          {extraKeys.map((ek) => (
            <button
              key={ek}
              type="button"
              disabled={disabled}
              onClick={() => pushChar(ek)}
              className="citrus-btn bg-white border-2 border-[#EAD9C3] shadow-[0_3px_0_#DFC8AA] h-11 px-3.5 rounded-xl font-black text-lg text-[#2D2A32] whitespace-nowrap shrink-0"
              title={`输入符号 ${ek}`}
            >
              {ek}
            </button>
          ))}

          {allowSpace && (
            <button
              type="button"
              disabled={disabled}
              onClick={() => pushChar(' ')}
              className="citrus-btn citrus-btn-cream h-11 px-3 rounded-xl font-black text-xs sm:text-sm whitespace-nowrap shrink-0"
            >
              空格
            </button>
          )}

          <button
            type="button"
            disabled={disabled || !value.trim()}
            onClick={() => {
              if (value.trim()) onSubmit();
            }}
            className="citrus-btn citrus-btn-orange h-11 flex-1 rounded-xl font-black text-sm sm:text-base whitespace-nowrap disabled:opacity-40"
          >
            检查 ✓
          </button>
        </div>
      </div>
    </div>
  );
};

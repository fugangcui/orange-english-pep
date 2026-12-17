import React from 'react';
import { BarChart3, BookOpen, ClipboardCheck, Heart, Home } from 'lucide-react';
import { sound } from '../utils/sound';

export type NavTab = 'home' | 'dictation' | 'library' | 'orchard' | 'analytics';

interface MobileBottomNavProps {
  active: NavTab;
  onNavigate: (tab: NavTab) => void;
}

const TABS: { key: NavTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { key: 'home', label: '今日', icon: Home },
  { key: 'dictation', label: '听写', icon: ClipboardCheck },
  { key: 'library', label: '词库', icon: BookOpen },
  { key: 'orchard', label: '猫咖', icon: Heart },
  { key: 'analytics', label: '学情', icon: BarChart3 }
];

export const MobileBottomNav: React.FC<MobileBottomNavProps> = ({ active, onNavigate }) => {
  return (
    <nav className="no-print md:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF8]/96 backdrop-blur-md border-t-2 border-[#EFE0C9] safe-bottom shadow-[0_-4px_16px_rgba(158,102,42,0.08)]">
      <div className="grid grid-cols-5 px-1.5 py-1.5">
        {TABS.map(({ key, label, icon: Icon }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => {
                sound.click();
                onNavigate(key);
              }}
              className={`flex flex-col items-center justify-center py-1 rounded-2xl transition-all whitespace-nowrap ${
                isActive ? 'bg-[#FFF0DB] text-[#D4560A] font-black' : 'text-[#7A7168] font-bold'
              }`}
            >
              <Icon className={`w-5 h-5 mb-0.5 shrink-0 ${isActive ? 'text-[#FF832B]' : 'text-[#8A7E72]'}`} />
              <span className="text-[11px] leading-tight whitespace-nowrap">{label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
};

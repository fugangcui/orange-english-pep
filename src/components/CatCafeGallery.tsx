import React, { useState } from 'react';
import { ArrowLeft, Check, Heart, Lock, Sparkles, Volume2 } from 'lucide-react';
import { CAT_BUDDIES, getCatBuddyById, getPetCategoryMeta, PET_CATEGORIES, type PetCategory } from '../data/cats';
import { ORCHARD_BADGES } from '../data/phonicsRules';
import type { ChildProfile } from '../types';
import { englishSpeech } from '../utils/englishSpeech';
import { sound } from '../utils/sound';
import { CatBuddyCard } from './CatBuddyCard';

interface CatCafeGalleryProps {
  profile: ChildProfile;
  onSelectCat: (catId: string) => void;
  onBack: () => void;
}

const BADGE_CAT_PHOTO: Record<string, string> = {
  'badge-welcome': 'cats/orange-kitten.jpg',
  'badge-first-session': 'pets/corgi-puppy.jpg',
  'badge-phonics-master': 'pets/smiling-lamb.jpg',
  'badge-error-slayer': 'pets/red-squirrel.jpg',
  'badge-streak-3': 'pets/yellow-duckling.jpg',
  'badge-streak-7': 'pets/scarf-snowman.jpg',
  'badge-star-50': 'pets/panda-cub.jpg',
  'badge-custom-pro': 'pets/lop-bunny.jpg'
};

export const CatCafeGallery: React.FC<CatCafeGalleryProps> = ({ profile, onSelectCat, onBack }) => {
  const activePet = getCatBuddyById(profile.favoriteCatId);
  const activeTheme = getPetCategoryMeta(activePet.category);
  const [filter, setFilter] = useState<'all' | PetCategory>('all');

  const filtered = filter === 'all' ? CAT_BUDDIES : CAT_BUDDIES.filter((p) => p.category === filter);

  return (
    <div className="max-w-6xl mx-auto px-3 sm:px-5 py-5 space-y-6">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            sound.click();
            onBack();
          }}
          className="citrus-btn citrus-btn-cream px-3 py-1.5 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1 whitespace-nowrap shrink-0"
        >
          <ArrowLeft className="w-4 h-4 shrink-0" />
          <span>返回</span>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          <div className="px-3 py-1 rounded-full bg-[#FFF0F4] text-[#A83254] font-black text-xs inline-flex items-center gap-1 whitespace-nowrap">
            <Heart className="w-3.5 h-3.5 fill-current shrink-0" />
            <span>{CAT_BUDDIES.length}位萌宠</span>
          </div>
          <div className="px-3 py-1 rounded-full bg-[#FFF3D1] text-[#8A5000] font-black text-xs inline-flex items-center gap-1 whitespace-nowrap">
            <Sparkles className="w-3.5 h-3.5 text-[#E09600] shrink-0" />
            <span>
              成就 {profile.unlockedBadges.length}/{ORCHARD_BADGES.length}
            </span>
          </div>
        </div>
      </div>

      {/* 顶部当前陪学萌宠 */}
      <div className={`citrus-card p-5 sm:p-6 bg-gradient-to-br ${activeTheme.heroGradient}`}>
        <CatBuddyCard
          catId={activePet.id}
          mood="cheer"
          size={98}
          message={`欢迎来到 ${profile.name} 的萌宠乐园！这里有小猫、小狗、小羊、小松鼠、小鸭子、小雪人等 ${CAT_BUDDIES.length} 位真实萌宠，点任意一位就能请它陪你背单词，点小喇叭还能听英文打招呼哦！`}
        />
      </div>

      {/* 7 大萌宠主题分类筛选 */}
      <section className="space-y-3">
        <div className="flex items-center justify-between gap-2">
          <h2 className="font-black text-lg sm:text-xl text-[#2D2A32]">
            🐾 自由切换萌宠主题（{CAT_BUDDIES.length} 位真实伙伴）
          </h2>
          <span className="text-xs font-bold text-[#8A7E72] hidden sm:inline">点小喇叭听英文打招呼</span>
        </div>

        <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1">
          <button
            type="button"
            onClick={() => {
              sound.click();
              setFilter('all');
            }}
            className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap shrink-0 ${
              filter === 'all' ? 'citrus-btn-orange' : 'citrus-btn-cream'
            }`}
          >
            ✨ 全部 ({CAT_BUDDIES.length})
          </button>
          {PET_CATEGORIES.map((cat) => {
            const cnt = CAT_BUDDIES.filter((p) => p.category === cat.id).length;
            const isSel = filter === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => {
                  sound.click();
                  setFilter(cat.id);
                }}
                className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs inline-flex items-center gap-1 whitespace-nowrap shrink-0 ${
                  isSel ? cat.activeChipClass : 'citrus-btn-cream'
                }`}
              >
                <span>{cat.emoji}</span>
                <span>
                  {cat.shortLabel} ({cnt})
                </span>
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5">
          {filtered.map((pet) => {
            const isSelected = pet.id === activePet.id;
            return (
              <div
                key={pet.id}
                className={`rounded-3xl border-2 p-3 flex flex-col justify-between gap-2.5 transition-all bg-white ${
                  isSelected
                    ? 'border-[#FF832B] shadow-[0_5px_0_#F3B27A] ring-2 ring-[#FFE2C4]'
                    : 'border-[#EFE0CC] hover:border-[#F2B783] shadow-[0_4px_0_#EFE0CC]'
                }`}
              >
                <div className="space-y-2">
                  <div className="relative aspect-square rounded-2xl overflow-hidden bg-[#FAF2E6]">
                    <img
                      src={`${import.meta.env.BASE_URL}${pet.photo}`}
                      alt={`${pet.breedCn} ${pet.name}`}
                      className="w-full h-full object-cover"
                      loading="lazy"
                    />
                    {isSelected && (
                      <span className="absolute top-2 right-2 px-2 py-0.5 rounded-full bg-[#FF832B] text-white text-[10px] font-black shadow-sm inline-flex items-center gap-0.5 whitespace-nowrap">
                        <Check className="w-3 h-3 shrink-0" /> 陪读中
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => {
                        sound.click();
                        englishSpeech.speakEnglish(pet.englishGreeting);
                      }}
                      className="absolute bottom-2 right-2 p-2 rounded-full bg-white/90 text-[#D4560A] shadow hover:bg-white"
                      title={`听${pet.name}说英文：${pet.englishGreeting}`}
                    >
                      <Volume2 className="w-4 h-4" />
                    </button>
                  </div>

                  <div>
                    <div className="flex items-center justify-between gap-1">
                      <span className="font-black text-base text-[#2D2A32] truncate">
                        {pet.emoji} {pet.name}
                      </span>
                      <span
                        className="px-2 py-0.5 rounded-full text-[10px] font-black shrink-0 whitespace-nowrap"
                        style={{ backgroundColor: pet.tagBg, color: pet.tagText }}
                      >
                        {pet.breedCn}
                      </span>
                    </div>
                    <div className="text-[11px] font-mono font-bold text-[#8A7E72] truncate">{pet.breedEn}</div>
                    <p className="text-xs font-bold text-[#635D6B] mt-1 leading-relaxed">{pet.personality}</p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    sound.pop();
                    onSelectCat(pet.id);
                    englishSpeech.speakEnglish(pet.englishGreeting);
                  }}
                  className={`w-full citrus-btn py-2 px-2 rounded-xl font-black text-xs whitespace-nowrap ${
                    isSelected ? 'citrus-btn-mint' : 'citrus-btn-cream hover:bg-[#FFF0DB]'
                  }`}
                >
                  {isSelected ? '✓ 陪读中' : `选 ${pet.name}`}
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* 打卡纪念成就墙 */}
      <section className="space-y-3 pt-2">
        <h2 className="font-black text-lg sm:text-xl text-[#2D2A32]">
          🏅 打卡纪念成就墙（{profile.unlockedBadges.length} / {ORCHARD_BADGES.length}）
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3.5">
          {ORCHARD_BADGES.map((b) => {
            const unlocked = profile.unlockedBadges.includes(b.id);
            const photo = BADGE_CAT_PHOTO[b.id] ?? 'cats/orange-kitten.jpg';
            return (
              <div
                key={b.id}
                className={`rounded-2xl border-2 p-3.5 text-center space-y-2 transition-all ${
                  unlocked ? 'bg-white border-[#F0D9B5] shadow-sm' : 'bg-[#F5EFE6] border-[#E8DEC8] opacity-80'
                }`}
              >
                <div
                  className="relative w-20 h-20 mx-auto rounded-2xl overflow-hidden border-2 border-white shadow-sm"
                  style={{ backgroundColor: unlocked ? b.bgColor : '#E7DFD3' }}
                >
                  <img
                    src={`${import.meta.env.BASE_URL}${photo}`}
                    alt={b.name}
                    className={`w-full h-full object-cover ${unlocked ? '' : 'grayscale opacity-35 blur-[1px]'}`}
                    loading="lazy"
                  />
                  {!unlocked && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/15">
                      <Lock className="w-6 h-6 text-white drop-shadow" />
                    </div>
                  )}
                </div>
                <div className="font-black text-sm sm:text-base text-[#2D2A32]">
                  {unlocked ? `${b.emoji} ${b.name}` : '未解锁成就'}
                </div>
                <div className="text-xs font-bold text-[#6E6358]">{unlocked ? b.desc : b.conditionText}</div>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
};

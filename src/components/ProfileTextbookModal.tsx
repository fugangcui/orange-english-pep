import React, { useState } from 'react';
import { BookOpen, Check, Edit3, Plus, Trash2, Users, X } from 'lucide-react';
import { getBookById, PEP_BOOKS } from '../data/books';
import type { BookId, ChildProfile } from '../types';
import { sound } from '../utils/sound';

const AVATARS = ['🐱', '🐈', '🐈‍⬛', '🐾', '🦊', '🐼', '🐰', '🐶', '🦄', '🦁'];

interface ProfileTextbookModalProps {
  initialTab: 'textbook' | 'profiles';
  profiles: ChildProfile[];
  activeProfile: ChildProfile;
  onChangeBook: (bookId: Exclude<BookId, 'CUSTOM'>) => void;
  onChangeUnit: (unitNum: number) => void;
  onSwitchProfile: (id: string) => void;
  onAddProfile: (name: string, avatar: string, bookId: Exclude<BookId, 'CUSTOM'>) => void;
  onEditProfile: (id: string, name: string, avatar: string) => void;
  onDeleteProfile: (id: string) => void;
  onClose: () => void;
}

export const ProfileTextbookModal: React.FC<ProfileTextbookModalProps> = ({
  initialTab,
  profiles,
  activeProfile,
  onChangeBook,
  onChangeUnit,
  onSwitchProfile,
  onAddProfile,
  onEditProfile,
  onDeleteProfile,
  onClose
}) => {
  const [tab, setTab] = useState<'textbook' | 'profiles'>(initialTab);
  const [newName, setNewName] = useState('');
  const [newAvatar, setNewAvatar] = useState('🐱');
  const [newBookId, setNewBookId] = useState<Exclude<BookId, 'CUSTOM'>>(activeProfile.activeBookId);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState('');
  const [editAvatar, setEditAvatar] = useState('🐱');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);

  const activeBook = getBookById(activeProfile.activeBookId);
  const starterBooks = PEP_BOOKS.filter((b) => b.grade <= 2);
  const pepBooks = PEP_BOOKS.filter((b) => b.grade >= 3);

  const startEditing = (p: ChildProfile) => {
    setEditingId(p.id);
    setEditName(p.name);
    setEditAvatar(p.avatar);
    setConfirmDeleteId(null);
  };

  const saveEdit = () => {
    if (!editingId || !editName.trim()) return;
    sound.correct();
    onEditProfile(editingId, editName.trim(), editAvatar);
    setEditingId(null);
    setToast('✅ 已更新使用人信息');
  };

  const handleCreateProfile = () => {
    const trimmed = newName.trim();
    if (!trimmed) return;
    sound.correct();
    onAddProfile(trimmed, newAvatar, newBookId);
    setNewName('');
    const chosenBook = getBookById(newBookId);
    setToast(`🎉 已新建「${trimmed}」（${chosenBook.label}）并切换为当前使用人！`);
  };

  return (
    <div
      className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full sm:max-w-2xl max-h-[88vh] overflow-y-auto bg-[#FFFBF4] rounded-t-3xl sm:rounded-3xl border-t-2 sm:border-2 border-[#EAD9C3] shadow-2xl p-4 sm:p-6 space-y-4 animate-pop">
        {/* 顶部标签栏与关闭 */}
        <div className="flex items-center justify-between gap-2 sticky top-0 bg-[#FFFBF4]/95 backdrop-blur-xs pb-2 border-b border-[#F1E4D1] z-10">
          <div className="flex items-center gap-1 bg-[#F5ECDF] p-1 rounded-2xl">
            <button
              onClick={() => {
                sound.click();
                setTab('textbook');
                setToast(null);
              }}
              className={`px-3 sm:px-4 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap transition-all ${
                tab === 'textbook'
                  ? 'bg-[#FF832B] text-white shadow-sm'
                  : 'text-[#635D6B] hover:text-[#2D2A32]'
              }`}
            >
              <BookOpen className="w-4 h-4 shrink-0" />
              <span>选教材 / 年级</span>
            </button>
            <button
              onClick={() => {
                sound.click();
                setTab('profiles');
                setToast(null);
              }}
              className={`px-3 sm:px-4 py-2 rounded-xl font-black text-xs sm:text-sm inline-flex items-center gap-1.5 whitespace-nowrap transition-all ${
                tab === 'profiles'
                  ? 'bg-[#FF832B] text-white shadow-sm'
                  : 'text-[#635D6B] hover:text-[#2D2A32]'
              }`}
            >
              <Users className="w-4 h-4 shrink-0" />
              <span>使用人 ({profiles.length})</span>
            </button>
          </div>

          <button
            onClick={() => {
              sound.click();
              onClose();
            }}
            className="p-2 rounded-xl bg-white border-2 border-[#EAD9C3] text-[#6E6358] hover:text-[#2D2A32]"
            aria-label="关闭弹窗"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {toast && (
          <div className="rounded-2xl bg-[#E8FBF2] border border-[#9FE2C0] px-3.5 py-2 text-xs sm:text-sm font-black text-[#126142]">
            {toast}
          </div>
        )}

        {/* ================== Tab 1: 选择教材 / 年级 ================== */}
        {tab === 'textbook' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#FFF3DF] border border-[#F3D7AC] px-4 py-3 flex flex-wrap items-center justify-between gap-2">
              <div className="text-xs sm:text-sm font-bold text-[#6E4400]">
                正在为 <span className="font-black text-[#2D2A32]">{activeProfile.avatar} {activeProfile.name}</span> 选择教材：
                <span className="ml-1 font-black text-[#D4560A]">
                  {activeBook.series.includes('新起点') ? '人教版新起点' : '人教版 PEP'} · {activeBook.label}
                  {activeProfile.activeUnitNumber > 0 ? ` Unit ${activeProfile.activeUnitNumber}` : '（全册）'}
                </span>
              </div>
              <button
                onClick={() => {
                  sound.click();
                  setTab('profiles');
                }}
                className="text-xs font-black text-[#D4560A] underline underline-offset-2"
              >
                换个孩子设置 →
              </button>
            </div>

            {/* 系列 1：人教版新起点（1~2年级） */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="font-black text-sm text-[#2D2A32]">
                  🌱 人教版新起点（一年级起点）
                </div>
                <span className="text-[11px] font-bold text-[#8A7E72] bg-[#F5ECDF] px-2 py-0.5 rounded-full">
                  1~2 年级 · 4 册
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {starterBooks.map((book) => {
                  const isSel = book.id === activeProfile.activeBookId;
                  return (
                    <button
                      key={book.id}
                      onClick={() => {
                        sound.pop();
                        onChangeBook(book.id);
                      }}
                      className={`citrus-btn py-2.5 px-3 rounded-2xl text-left transition-all flex items-center justify-between ${
                        isSel ? 'citrus-btn-orange' : 'citrus-btn-cream hover:bg-[#FFF0DB]'
                      }`}
                    >
                      <div>
                        <div className="font-black text-sm">{book.shortLabel}</div>
                        <div className={`text-[11px] font-bold ${isSel ? 'text-white/90' : 'text-[#8A7E72]'}`}>
                          {book.label}
                        </div>
                      </div>
                      {isSel && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 系列 2：人教版 PEP（3~6年级） */}
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <div className="font-black text-sm text-[#2D2A32]">
                  📘 人教版 PEP（三年级起点 · 3–4年级已升级 2024–2026 新教材）
                </div>
                <span className="text-[11px] font-bold text-[#8A7E72] bg-[#F5ECDF] px-2 py-0.5 rounded-full">
                  3~6 年级 · 8 册
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {pepBooks.map((book) => {
                  const isSel = book.id === activeProfile.activeBookId;
                  return (
                    <button
                      key={book.id}
                      onClick={() => {
                        sound.pop();
                        onChangeBook(book.id);
                      }}
                      className={`citrus-btn py-2.5 px-3 rounded-2xl text-left transition-all flex items-center justify-between ${
                        isSel ? 'citrus-btn-orange' : 'citrus-btn-cream hover:bg-[#FFF0DB]'
                      }`}
                    >
                      <div>
                        <div className="font-black text-sm flex items-center gap-1">
                          <span>{book.shortLabel}</span>
                          <span
                            className={`text-[9px] px-1.5 py-0.5 rounded-full font-black ${
                              isSel
                                ? 'bg-white/25 text-white'
                                : book.edition.includes('新教材')
                                  ? 'bg-[#FFE8D1] text-[#C24D00]'
                                  : 'bg-[#EFE6D8] text-[#7A7168]'
                            }`}
                          >
                            {book.edition}
                          </span>
                        </div>
                        <div className={`text-[11px] font-bold ${isSel ? 'text-white/90' : 'text-[#8A7E72]'}`}>
                          {book.label}
                        </div>
                      </div>
                      {isSel && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 同步学习单元 */}
            <div className="space-y-2 pt-2 border-t border-[#EFE2CE]">
              <div className="font-black text-sm text-[#2D2A32]">
                🎯 锁定当前学校单元（{activeBook.label}）
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => {
                    sound.click();
                    onChangeUnit(0);
                  }}
                  className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap ${
                    activeProfile.activeUnitNumber === 0 ? 'citrus-btn-mint' : 'citrus-btn-cream'
                  }`}
                >
                  全部单元
                </button>
                {activeBook.units.map((u) => (
                  <button
                    key={u.unitNumber}
                    onClick={() => {
                      sound.click();
                      onChangeUnit(u.unitNumber);
                    }}
                    className={`citrus-btn px-3 py-1.5 rounded-xl font-black text-xs whitespace-nowrap ${
                      activeProfile.activeUnitNumber === u.unitNumber ? 'citrus-btn-mint' : 'citrus-btn-cream'
                    }`}
                  >
                    {u.emoji} U{u.unitNumber} {u.titleCn}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#EFE2CE]">
              <p className="text-[11px] font-bold text-[#7A7168]">
                💡 切换教材后，之前已经背过和答错的词会完整保留，继续按记忆曲线复习！
              </p>
              <button
                onClick={() => {
                  sound.correct();
                  onClose();
                }}
                className="citrus-btn citrus-btn-orange px-5 py-2.5 rounded-2xl font-black text-sm ml-auto"
              >
                ✅ 完成设置
              </button>
            </div>
          </div>
        )}

        {/* ================== Tab 2: 多人独立使用档案 ================== */}
        {tab === 'profiles' && (
          <div className="space-y-4">
            <div className="rounded-2xl bg-[#E8FBF2] border border-[#ADE8CA] p-3.5 text-xs font-bold text-[#155E42] space-y-1">
              <div>
                📱 <strong>同一台手机 / iPad 多人共用</strong>：在这里新建多个使用人，每人拥有完全独立的教材年级、艾宾浩斯进度、错词本与老师自定义词库！
              </div>
              <div>
                🌍 <strong>不同手机 / iPad 各自使用</strong>：直接把网站链接发给别人，各自在自己设备里保存数据，天然隔离互不干扰。
              </div>
            </div>

            {/* 已有档案列表 */}
            <div className="space-y-2.5">
              <div className="font-black text-sm text-[#2D2A32]">已有学习档案（点一下立即切换）</div>
              {profiles.map((p) => {
                const pBook = getBookById(p.activeBookId);
                const isActive = p.id === activeProfile.id;
                const learnedCount = Object.keys(p.progress).length;
                const isEditing = editingId === p.id;
                const isConfirmDelete = confirmDeleteId === p.id;

                if (isEditing) {
                  return (
                    <div
                      key={p.id}
                      className="rounded-2xl border-2 border-[#FF832B] bg-white p-3.5 space-y-2.5"
                    >
                      <div className="flex flex-wrap gap-1.5">
                        {AVATARS.map((av) => (
                          <button
                            key={av}
                            type="button"
                            onClick={() => setEditAvatar(av)}
                            className={`w-8 h-8 rounded-xl text-lg border-2 ${
                              editAvatar === av ? 'bg-[#FFF3D1] border-[#FF832B]' : 'bg-white border-[#EAD9C3]'
                            }`}
                          >
                            {av}
                          </button>
                        ))}
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={(e) => setEditName(e.target.value)}
                          maxLength={10}
                          placeholder="输入昵称"
                          className="flex-1 px-3 py-2 rounded-xl border-2 border-[#EAD9C3] font-bold text-sm"
                        />
                        <button
                          type="button"
                          onClick={saveEdit}
                          className="citrus-btn citrus-btn-orange px-3.5 py-2 rounded-xl font-black text-xs"
                        >
                          保存
                        </button>
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="citrus-btn citrus-btn-cream px-3 py-2 rounded-xl font-black text-xs"
                        >
                          取消
                        </button>
                      </div>
                    </div>
                  );
                }

                return (
                  <div
                    key={p.id}
                    className={`rounded-2xl border-2 p-3 flex items-center justify-between gap-2 transition-all ${
                      isActive ? 'bg-[#FFF5E5] border-[#FF832B]' : 'bg-white border-[#EAD9C3] hover:border-[#FFB47A]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        sound.pop();
                        onSwitchProfile(p.id);
                        setToast(`已切换为「${p.avatar} ${p.name}」（${pBook.label}）`);
                      }}
                      className="flex-1 flex items-center gap-3 text-left min-w-0"
                    >
                      <span className="text-3xl shrink-0">{p.avatar}</span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <span className="font-black text-base text-[#2D2A32] truncate">{p.name}</span>
                          {isActive && (
                            <span className="px-2 py-0.5 rounded-full bg-[#FF832B] text-white text-[10px] font-black">
                              当前使用
                            </span>
                          )}
                        </div>
                        <div className="text-xs font-bold text-[#7A7168] truncate">
                          {pBook.series.includes('新起点') ? '人教新起点' : '人教 PEP'} {pBook.label}
                          {p.activeUnitNumber > 0 ? ` U${p.activeUnitNumber}` : ''} · 已学 {learnedCount} 项 · ⭐ {p.stars}
                        </div>
                      </div>
                    </button>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => startEditing(p)}
                        className="p-2 rounded-xl bg-white border border-[#EAD9C3] text-[#6E6358] hover:text-[#2D2A32]"
                        title="修改昵称和头像"
                      >
                        <Edit3 className="w-3.5 h-3.5" />
                      </button>

                      {profiles.length > 1 &&
                        (isConfirmDelete ? (
                          <button
                            type="button"
                            onClick={() => {
                              sound.click();
                              onDeleteProfile(p.id);
                              setConfirmDeleteId(null);
                              setToast(`已删除档案「${p.name}」`);
                            }}
                            className="px-2.5 py-1.5 rounded-xl bg-[#E03B4B] text-white font-black text-[11px]"
                          >
                            确认删除
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => setConfirmDeleteId(p.id)}
                            className="p-2 rounded-xl bg-[#FFF0F2] border border-[#FFD4D8] text-[#C93040]"
                            title="删除该档案"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* 新建使用者 */}
            <div className="rounded-2xl bg-white border-2 border-[#EAD9C3] p-4 space-y-3">
              <div className="font-black text-sm text-[#2D2A32]">➕ 添加新的使用人（给二宝、同学或家长自己建档）</div>

              <div className="flex flex-wrap gap-1.5">
                {AVATARS.map((av) => (
                  <button
                    key={av}
                    type="button"
                    onClick={() => setNewAvatar(av)}
                    className={`w-9 h-9 rounded-xl text-xl border-2 transition-all ${
                      newAvatar === av ? 'bg-[#FFF3D1] border-[#FF832B] scale-105' : 'bg-white border-[#EAD9C3]'
                    }`}
                  >
                    {av}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <input
                  id="modal-new-profile-name"
                  type="text"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  placeholder="输入昵称（如：大宝、二宝、朵朵）"
                  maxLength={10}
                  className="px-3.5 py-2.5 rounded-xl border-2 border-[#EAD9C3] bg-[#FFFDF9] font-bold text-sm focus:outline-none focus:border-[#FF832B]"
                />
                <select
                  id="modal-new-profile-book"
                  value={newBookId}
                  onChange={(e) => setNewBookId(e.target.value as Exclude<BookId, 'CUSTOM'>)}
                  className="px-3.5 py-2.5 rounded-xl border-2 border-[#EAD9C3] bg-[#FFFDF9] font-bold text-sm focus:outline-none focus:border-[#FF832B]"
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
              </div>

              <button
                type="button"
                disabled={!newName.trim()}
                onClick={handleCreateProfile}
                className="w-full citrus-btn citrus-btn-orange py-2.5 rounded-xl font-black text-sm inline-flex items-center justify-center gap-1.5 disabled:opacity-45"
              >
                <Plus className="w-4 h-4" />
                <span>新建档案并立即切换</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

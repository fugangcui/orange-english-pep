export type BookId = '1A' | '1B' | '2A' | '2B' | '3A' | '3B' | '4A' | '4B' | '5A' | '5B' | '6A' | '6B' | 'CUSTOM';

export type TextbookSeries = '人教版新起点（一年级起点）' | '人教版 PEP（三年级起点）';

export type ItemKind = 'word' | 'phrase' | 'sentence';

export type MasteryStatus = 'new' | 'unfamiliar' | 'fuzzy' | 'mastered';

export type ReviewRating = 'unfamiliar' | 'fuzzy' | 'mastered';

export type ErrorReason =
  | 'spelling'
  | 'preposition'
  | 'plural'
  | 'third-person'
  | 'phonics'
  | 'punctuation';

export const ERROR_REASON_LABELS: Record<ErrorReason, { label: string; emoji: string; example: string; tip: string }> = {
  spelling: {
    label: '字母拼写',
    emoji: '🔤',
    example: '如 beautiful 写成 beautifull',
    tip: '建议放慢用自然拼读按音节拆分读（beau·ti·ful），不要按单个字母死背！'
  },
  preposition: {
    label: '漏掉/用错介词',
    emoji: '🔗',
    example: '如 go to school 漏写 to',
    tip: '把动词和介词当成一个“整体小积木”一起背，多玩短语搭积木关卡！'
  },
  plural: {
    label: '单复数错误',
    emoji: '✌️',
    example: '如 children 写成 childrens',
    tip: '重点区分规则加 s/es 与不规则变化（man→men, child→children, sheep不变）。'
  },
  'third-person': {
    label: '第三人称单数',
    emoji: '👤',
    example: '如 He like apples → likes',
    tip: '口诀：主语是“他/她/它（单个）”，一般现在时动词尾巴要戴 s/es 小帽子！'
  },
  phonics: {
    label: '发音/拼读听混',
    emoji: '🎧',
    example: '如 ee/ea 或 ar/er 听混',
    tip: '去「自然拼读魔法墙」对比听辨易混字母组合，先听音再落笔！'
  },
  punctuation: {
    label: '语法/大小写标点',
    emoji: '✏️',
    example: '句首漏大写或漏问号/句号',
    tip: '写完句子养成三检查习惯：句首大写、主谓搭配、句末标点！'
  }
};

export interface StudyItem {
  id: string;
  bookId: BookId;
  unitNumber: number; // 1..6 (0 for custom)
  kind: ItemKind;
  english: string;
  chinese: string;
  ipa?: string;
  chunks: string[]; // Phonics syllable chunks e.g. ["li", "bra", "ry"] or phrase/sentence tokens
  phonicsPattern?: string; // e.g. "ar /ɑː/", "a_e /eɪ/", "ee /iː/"
  phonicsTip: string; // Kid-friendly memory tip
  example?: string;
  exampleCn?: string;
  isCustom?: boolean;
}

export interface UnitInfo {
  bookId: Exclude<BookId, 'CUSTOM'>;
  unitNumber: number;
  titleEn: string;
  titleCn: string;
  emoji: string;
}

export interface BookInfo {
  id: Exclude<BookId, 'CUSTOM'>;
  series: TextbookSeries;
  edition: string;
  grade: 1 | 2 | 3 | 4 | 5 | 6;
  semester: '上册' | '下册';
  label: string;
  shortLabel: string;
  color: string;
  bgGradient: string;
  units: UnitInfo[];
}

export interface ErrorLogEntry {
  date: string; // YYYY-MM-DD
  reason: ErrorReason;
  wrongInput?: string;
}

export interface SRSProgress {
  itemId: string;
  status: MasteryStatus;
  intervalDays: number;
  nextReviewDate: string; // YYYY-MM-DD
  lastReviewedDate: string | null;
  missedTodayDate: string | null; // Protects anti-false-mastery: if missed today, next review MUST stay tomorrow!
  firstErrorDate: string | null; // For 7-day independent retention tracking
  lastErrorDate: string | null;
  conqueredAfterErrorDate: string | null; // First day independently mastered AFTER an error on an earlier day
  streak: number;
  reviewCount: number;
  lapseCount: number;
  starred: boolean; // ⭐ Teacher highlighted
  excluded?: boolean; // ✓ Already mastered / skip from daily SRS & dictation
  excludedUpdatedAt?: string; // ISO timestamp for multi-device cloud merge of excluded toggle
  errorLogs: ErrorLogEntry[];
}

export interface DailyPlan {
  today: string;
  retryErrors: StudyItem[]; // Priority 1: unfamiliar & due (yesterday's mistakes / high risk)
  dueReviews: StudyItem[]; // Priority 2: fuzzy / mastered due today
  newItems: StudyItem[]; // Priority 3: new from active book/unit (auto-throttled if review load is high)
  allQueue: StudyItem[];
  estimatedMinutes: number;
  wasThrottled: boolean;
  throttleMessage?: string;
}

export interface ChildProfile {
  id: string;
  name: string;
  avatar: string;
  favoriteCatId?: string;
  activeBookId: Exclude<BookId, 'CUSTOM'>;
  activeUnitNumber: number; // 0 = all units in book, 1..6 = focus unit
  dailyLimit: number; // legacy total cap
  dailyNewQuota: number; // legacy new quota
  dailyGameCount?: number; // 0..40 independent daily count for kid phonics game
  dailyDictationCount?: number; // 0..40 independent daily count for parent dictation
  stars: number;
  streakDays: number;
  lastActiveDate: string;
  completedDates: string[]; // YYYY-MM-DD list for calendar streak
  unlockedBadges: string[];
  progress: Record<string, SRSProgress>;
  customItems: StudyItem[];
}

export interface AppSettings {
  soundEnabled: boolean;
  accent: 'en-US' | 'en-GB';
  speechSpeed: 'normal' | 'slow';
  autoPlayAudio: boolean;
  autoAudioMigratedV2?: boolean;
}

export interface PhonicsRule {
  id: string;
  pattern: string;
  sound: string;
  category: '长元音魔法e' | '元音组合' | 'R控元音' | '辅音组合' | '常见后缀';
  mnemonic: string;
  examples: { word: string; cn: string; chunks: string[] }[];
}

export interface OrchardBadge {
  id: string;
  name: string;
  emoji: string;
  desc: string;
  conditionText: string;
  bgColor: string;
}

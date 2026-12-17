import type {
  DailyPlan,
  ErrorReason,
  ReviewRating,
  SRSProgress,
  StudyItem
} from '../types';

export function getTodayStr(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function addDays(dateStr: string, days: number): string {
  const [y, m, d] = dateStr.split('-').map(Number);
  const dt = new Date(y, m - 1, d);
  dt.setDate(dt.getDate() + days);
  return getTodayStr(dt);
}

export function diffDays(fromDateStr: string, toDateStr: string): number {
  const [y1, m1, d1] = fromDateStr.split('-').map(Number);
  const [y2, m2, d2] = toDateStr.split('-').map(Number);
  const t1 = Date.UTC(y1, m1 - 1, d1);
  const t2 = Date.UTC(y2, m2 - 1, d2);
  return Math.round((t2 - t1) / (24 * 60 * 60 * 1000));
}

export function createInitialProgress(itemId: string, today = getTodayStr()): SRSProgress {
  return {
    itemId,
    status: 'new',
    intervalDays: 0,
    nextReviewDate: today,
    lastReviewedDate: null,
    missedTodayDate: null,
    firstErrorDate: null,
    lastErrorDate: null,
    conqueredAfterErrorDate: null,
    streak: 0,
    reviewCount: 0,
    lapseCount: 0,
    starred: false,
    errorLogs: []
  };
}

// Ebbinghaus mastery interval ladder (days): 4 -> 7 -> 14 -> 30
const MASTERED_LADDER = [4, 7, 14, 30];

/**
 * Core Ebbinghaus SRS state transition with ANTI-FALSE-MASTERY protection:
 * - Unfamiliar (🔴): Must retry today AND nextReviewDate locked to tomorrow (+1 day).
 * - Fuzzy (🟡): 2 days later — EXCEPT if already missed earlier today, stays locked to tomorrow (+1 day).
 * - Mastered (🟢):
 *   - If already missed earlier today (same-day correction!), do NOT grant 4-day jump:
 *     keep nextReviewDate = tomorrow (+1 day) and status = 'fuzzy' so real delayed recall is tested tomorrow!
 *   - Otherwise, advance streak along [4, 7, 14, 30] days and mark 'mastered'.
 *     If this item had an error on an EARLIER day and is now mastered independently without hints, record conqueredAfterErrorDate!
 */
export function applyReviewRating(
  existing: SRSProgress | undefined,
  itemId: string,
  rating: ReviewRating,
  today: string,
  options?: { errorReason?: ErrorReason; wrongInput?: string; usedHints?: boolean }
): SRSProgress {
  const prev = existing ? { ...existing, errorLogs: [...existing.errorLogs] } : createInitialProgress(itemId, today);
  const missedEarlierToday = prev.missedTodayDate === today;

  prev.reviewCount += 1;
  prev.lastReviewedDate = today;

  if (rating === 'unfamiliar') {
    prev.status = 'unfamiliar';
    prev.streak = 0;
    prev.lapseCount += 1;
    prev.intervalDays = 1;
    prev.nextReviewDate = addDays(today, 1);
    prev.missedTodayDate = today;
    prev.lastErrorDate = today;
    if (!prev.firstErrorDate) prev.firstErrorDate = today;
    prev.conqueredAfterErrorDate = null;
    if (options?.errorReason) {
      prev.errorLogs.unshift({
        date: today,
        reason: options.errorReason,
        wrongInput: options.wrongInput
      });
      prev.errorLogs = prev.errorLogs.slice(0, 20);
    }
    return prev;
  }

  if (rating === 'fuzzy') {
    prev.status = 'fuzzy';
    prev.streak = 0;
    if (missedEarlierToday) {
      prev.intervalDays = 1;
      prev.nextReviewDate = addDays(today, 1);
    } else {
      prev.intervalDays = 2;
      prev.nextReviewDate = addDays(today, 2);
    }
    if (options?.errorReason) {
      prev.errorLogs.unshift({
        date: today,
        reason: options.errorReason,
        wrongInput: options.wrongInput
      });
      prev.errorLogs = prev.errorLogs.slice(0, 20);
    }
    return prev;
  }

  // rating === 'mastered'
  if (missedEarlierToday) {
    // Anti-false-mastery rule: correcting a mistake on the same day STILL schedules tomorrow!
    prev.status = 'fuzzy';
    prev.streak = 0;
    prev.intervalDays = 1;
    prev.nextReviewDate = addDays(today, 1);
    return prev;
  }

  // Independent delayed recall success!
  const nextStreak = prev.streak + 1;
  const ladderIdx = Math.min(nextStreak - 1, MASTERED_LADDER.length - 1);
  const nextInterval = MASTERED_LADDER[ladderIdx];

  prev.status = 'mastered';
  prev.streak = nextStreak;
  prev.intervalDays = nextInterval;
  prev.nextReviewDate = addDays(today, nextInterval);

  if (prev.lastErrorDate && diffDays(prev.lastErrorDate, today) >= 1 && !options?.usedHints) {
    prev.conqueredAfterErrorDate = today;
  }

  return prev;
}

/**
 * Generates today's balanced Ebbinghaus study queue with priority + automatic load throttling:
 * 1. Yesterday's / overdue unfamiliar mistakes (highest priority!)
 * 2. Due reviews (fuzzy / mastered with nextReviewDate <= today)
 * 3. New items from current book/unit (auto-reduced if review load is high to prevent burnout)
 */
export function buildDailyPlan(
  allItems: StudyItem[],
  activeItems: StudyItem[],
  progressMap: Record<string, SRSProgress>,
  today: string,
  dailyLimit = 14,
  dailyNewQuota = 5
): DailyPlan {
  const retryErrors: StudyItem[] = [];
  const dueReviews: StudyItem[] = [];

  // Check ALL tracked items across books so past mistakes never get forgotten even after switching units
  for (const item of allItems) {
    const p = progressMap[item.id];
    if (!p || p.status === 'new') continue;
    const isDue = p.nextReviewDate <= today;
    const isUnresolvedTodayError = p.missedTodayDate === today && p.status === 'unfamiliar';
    if (p.status === 'unfamiliar' && (isDue || isUnresolvedTodayError)) {
      retryErrors.push(item);
    } else if (isDue) {
      dueReviews.push(item);
    }
  }

  // Sort starred & higher-lapse items first
  const sortByUrgency = (a: StudyItem, b: StudyItem) => {
    const pa = progressMap[a.id];
    const pb = progressMap[b.id];
    const starDiff = Number(pb?.starred ?? false) - Number(pa?.starred ?? false);
    if (starDiff !== 0) return starDiff;
    return (pb?.lapseCount ?? 0) - (pa?.lapseCount ?? 0);
  };
  retryErrors.sort(sortByUrgency);
  dueReviews.sort(sortByUrgency);

  // Cap total reviews softly so child isn't overwhelmed
  const cappedRetries = retryErrors.slice(0, Math.min(8, dailyLimit));
  const remainingAfterRetries = Math.max(0, dailyLimit - cappedRetries.length);
  const cappedReviews = dueReviews.slice(0, remainingAfterRetries);

  const reviewCount = cappedRetries.length + cappedReviews.length;

  // Dynamic throttling to prevent burnout (explicitly highlighted in parent screenshots!)
  let allowedNew = dailyNewQuota;
  let wasThrottled = false;
  let throttleMessage: string | undefined;

  if (reviewCount >= dailyLimit) {
    allowedNew = 0;
    wasThrottled = true;
    throttleMessage = '今天错词和到期复习较饱满，系统已自动暂停派发新词，先把旧词巩固好再轻装上阵！';
  } else if (reviewCount >= Math.ceil(dailyLimit * 0.65)) {
    allowedNew = Math.min(dailyNewQuota, Math.max(1, dailyLimit - reviewCount), 2);
    if (allowedNew < dailyNewQuota) {
      wasThrottled = true;
      throttleMessage = `今天需要复习 ${reviewCount} 项，已贴心把新学数量调减为 ${allowedNew} 项，控制在 15 分钟内防抵触！`;
    }
  } else {
    allowedNew = Math.min(dailyNewQuota, dailyLimit - reviewCount);
  }

  // Pick new items from active scope (teacher-starred custom/unit items first, balanced word/phrase/sentence)
  const unseenCandidates = activeItems
    .filter((item) => {
      const p = progressMap[item.id];
      return !p || p.status === 'new';
    })
    .sort((a, b) => Number(progressMap[b.id]?.starred ?? false) - Number(progressMap[a.id]?.starred ?? false));

  const newItems = unseenCandidates.slice(0, Math.max(0, allowedNew));
  const allQueue = [...cappedRetries, ...cappedReviews, ...newItems];
  const estimatedMinutes = Math.max(3, Math.round(allQueue.length * 1.1));

  return {
    today,
    retryErrors: cappedRetries,
    dueReviews: cappedReviews,
    newItems,
    allQueue,
    estimatedMinutes,
    wasThrottled,
    throttleMessage
  };
}

/**
 * Forecast next 7 days review counts (Day 0 = today .. Day 6)
 */
export function build7DayForecast(
  allItems: StudyItem[],
  progressMap: Record<string, SRSProgress>,
  today: string
): { date: string; dayLabel: string; count: number; errorCount: number }[] {
  const labels = ['今天', '明天', '后天', '第4天', '第5天', '第6天', '第7天'];
  return labels.map((dayLabel, offset) => {
    const date = addDays(today, offset);
    let count = 0;
    let errorCount = 0;
    for (const item of allItems) {
      const p = progressMap[item.id];
      if (!p || p.status === 'new') continue;
      if (offset === 0 ? p.nextReviewDate <= today : p.nextReviewDate === date) {
        count += 1;
        if (p.status === 'unfamiliar') errorCount += 1;
      }
    }
    return { date, dayLabel, count, errorCount };
  });
}

export interface RetentionAnalytics {
  totalLearned: number;
  masteredCount: number;
  fuzzyCount: number;
  unfamiliarCount: number;
  everMissedCount: number;
  conqueredErrorsCount: number;
  delayedRetentionRate: number; // % of previously missed items independently mastered on a later day!
  sevenDayEligibleCount: number;
  sevenDayRetainedCount: number;
  errorBreakdown: Record<ErrorReason, number>;
}

export function computeRetentionAnalytics(
  progressMap: Record<string, SRSProgress>,
  today: string
): RetentionAnalytics {
  let totalLearned = 0;
  let masteredCount = 0;
  let fuzzyCount = 0;
  let unfamiliarCount = 0;
  let everMissedCount = 0;
  let conqueredErrorsCount = 0;
  let sevenDayEligibleCount = 0;
  let sevenDayRetainedCount = 0;

  const errorBreakdown: Record<ErrorReason, number> = {
    spelling: 0,
    preposition: 0,
    plural: 0,
    'third-person': 0,
    phonics: 0,
    punctuation: 0
  };

  for (const p of Object.values(progressMap)) {
    if (p.status !== 'new') totalLearned += 1;
    if (p.status === 'mastered') masteredCount += 1;
    else if (p.status === 'fuzzy') fuzzyCount += 1;
    else if (p.status === 'unfamiliar') unfamiliarCount += 1;

    if (p.lapseCount > 0 || p.firstErrorDate) {
      everMissedCount += 1;
      if (p.conqueredAfterErrorDate && p.status === 'mastered') {
        conqueredErrorsCount += 1;
      }
      if (p.firstErrorDate && diffDays(p.firstErrorDate, today) >= 6) {
        sevenDayEligibleCount += 1;
        if (p.status === 'mastered' && p.conqueredAfterErrorDate) {
          sevenDayRetainedCount += 1;
        }
      }
    }

    for (const log of p.errorLogs) {
      if (errorBreakdown[log.reason] !== undefined) {
        errorBreakdown[log.reason] += 1;
      }
    }
  }

  const delayedRetentionRate =
    everMissedCount > 0 ? Math.round((conqueredErrorsCount / everMissedCount) * 100) : 100;

  return {
    totalLearned,
    masteredCount,
    fuzzyCount,
    unfamiliarCount,
    everMissedCount,
    conqueredErrorsCount,
    delayedRetentionRate,
    sevenDayEligibleCount,
    sevenDayRetainedCount,
    errorBreakdown
  };
}

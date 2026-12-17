import { describe, expect, it } from 'vitest';
import { PEP_BOOKS } from '../data/books';
import { BUILTIN_PEP_ITEMS } from '../data/curriculumIndex';
import { PHONICS_RULES } from '../data/phonicsRules';
import type { SRSProgress } from '../types';
import { autoSplitChunks, detectPhonicsPattern, diffSpelling, guessErrorReason } from '../utils/phonics';
import {
  addDays,
  applyReviewRating,
  build7DayForecast,
  buildDailyPlan,
  buildTargetedPlan,
  computeRetentionAnalytics,
  diffDays,
  setItemExcluded
} from '../utils/srs';
import { DEFAULT_SETTINGS } from '../utils/storage';

describe('Orange English PEP - Ebbinghaus SRS & Anti-False-Mastery Engine', () => {
  const day1 = '2026-12-17';

  it('locks tomorrow review when missed today, even if corrected to mastered on the same day', () => {
    // Child gets 'library' wrong on Day 1
    const afterMiss = applyReviewRating(undefined, '4B-1-1', 'unfamiliar', day1, {
      errorReason: 'spelling',
      wrongInput: 'libary'
    });
    expect(afterMiss.status).toBe('unfamiliar');
    expect(afterMiss.nextReviewDate).toBe(addDays(day1, 1));
    expect(afterMiss.missedTodayDate).toBe(day1);
    expect(afterMiss.lapseCount).toBe(1);
    expect(afterMiss.errorLogs).toHaveLength(1);

    // Same day retry: child writes it correctly right after correction!
    // Must STILL schedule tomorrow (+1 day), NOT +4 days!
    const afterSameDayFix = applyReviewRating(afterMiss, '4B-1-1', 'mastered', day1);
    expect(afterSameDayFix.nextReviewDate).toBe(addDays(day1, 1));
    expect(afterSameDayFix.intervalDays).toBe(1);
    expect(afterSameDayFix.status).not.toBe('mastered');
    expect(afterSameDayFix.conqueredAfterErrorDate).toBeNull();

    // Next day (Day 2): child recalls independently without hints -> NOW earns mastered +4 days & conquered!
    const day2 = addDays(day1, 1);
    const afterNextDayMastery = applyReviewRating(afterSameDayFix, '4B-1-1', 'mastered', day2, {
      usedHints: false
    });
    expect(afterNextDayMastery.status).toBe('mastered');
    expect(afterNextDayMastery.intervalDays).toBe(4);
    expect(afterNextDayMastery.nextReviewDate).toBe(addDays(day2, 4));
    expect(afterNextDayMastery.conqueredAfterErrorDate).toBe(day2);

    // Subsequent mastered reviews follow Ebbinghaus ladder: 4 -> 7 -> 14 -> 30
    const day6 = addDays(day2, 4);
    const m2 = applyReviewRating(afterNextDayMastery, '4B-1-1', 'mastered', day6);
    expect(m2.intervalDays).toBe(7);
    const m3 = applyReviewRating(m2, '4B-1-1', 'mastered', addDays(day6, 7));
    expect(m3.intervalDays).toBe(14);
    const m4 = applyReviewRating(m3, '4B-1-1', 'mastered', addDays(day6, 21));
    expect(m4.intervalDays).toBe(30);
  });

  it('schedules fuzzy items 2 days later unless missed earlier today', () => {
    const f1 = applyReviewRating(undefined, '4B-1-2', 'fuzzy', day1);
    expect(f1.intervalDays).toBe(2);
    expect(f1.nextReviewDate).toBe(addDays(day1, 2));

    const missed = applyReviewRating(undefined, '4B-1-3', 'unfamiliar', day1);
    const sameDayFuzzy = applyReviewRating(missed, '4B-1-3', 'fuzzy', day1);
    expect(sameDayFuzzy.intervalDays).toBe(1);
    expect(sameDayFuzzy.nextReviewDate).toBe(addDays(day1, 1));
  });

  it('prioritizes past errors & throttles new words when review backlog is heavy', () => {
    const progressMap: Record<string, SRSProgress> = {};
    const yesterday = addDays(day1, -1);

    // Simulate 10 items due today (6 errors + 4 fuzzy)
    BUILTIN_PEP_ITEMS.slice(0, 6).forEach((it) => {
      progressMap[it.id] = applyReviewRating(undefined, it.id, 'unfamiliar', yesterday);
    });
    BUILTIN_PEP_ITEMS.slice(6, 10).forEach((it) => {
      progressMap[it.id] = applyReviewRating(undefined, it.id, 'fuzzy', addDays(day1, -2));
    });

    const plan = buildDailyPlan(BUILTIN_PEP_ITEMS, BUILTIN_PEP_ITEMS, progressMap, day1, 12, 5);
    expect(plan.retryErrors).toHaveLength(6);
    expect(plan.dueReviews).toHaveLength(4);
    expect(plan.wasThrottled).toBe(true);
    expect(plan.newItems.length).toBeLessThanOrEqual(2);
    expect(plan.allQueue.length).toBeLessThanOrEqual(12);
    expect(plan.throttleMessage).toBeTruthy();

    const forecast = build7DayForecast(BUILTIN_PEP_ITEMS, progressMap, day1);
    expect(forecast).toHaveLength(7);
    expect(forecast[0].count).toBe(10);
  });

  it('balances words, phrases, and sentences in daily new items from day 1', () => {
    const scope3A = BUILTIN_PEP_ITEMS.filter((i) => i.bookId === '3A');
    const plan5 = buildDailyPlan(BUILTIN_PEP_ITEMS, scope3A, {}, day1, 14, 5);
    expect(plan5.newItems).toHaveLength(5);
    expect(plan5.newItems.some((i) => i.kind === 'word')).toBe(true);
    expect(plan5.newItems.some((i) => i.kind === 'phrase')).toBe(true);
    expect(plan5.newItems.some((i) => i.kind === 'sentence')).toBe(true);

    const plan8 = buildDailyPlan(BUILTIN_PEP_ITEMS, scope3A, {}, day1, 16, 8);
    expect(plan8.newItems).toHaveLength(8);
    expect(plan8.newItems.filter((i) => i.kind === 'word').length).toBeGreaterThanOrEqual(3);
    expect(plan8.newItems.filter((i) => i.kind === 'phrase').length).toBeGreaterThanOrEqual(2);
    expect(plan8.newItems.filter((i) => i.kind === 'sentence').length).toBeGreaterThanOrEqual(1);
  });

  it('tracks delayed retention & error breakdown accurately', () => {
    const pMap: Record<string, SRSProgress> = {};
    const d0 = '2026-12-01';
    const d8 = addDays(d0, 8);
    expect(diffDays(d0, d8)).toBe(8);

    // Word 1: missed on d0, mastered on d8 -> retained!
    let p1 = applyReviewRating(undefined, 'w1', 'unfamiliar', d0, { errorReason: 'spelling', wrongInput: 'beautifull' });
    p1 = applyReviewRating(p1, 'w1', 'mastered', d8, { usedHints: false });
    pMap['w1'] = p1;

    // Word 2: missed on d0, still unfamiliar on d8 -> not yet retained
    pMap['w2'] = applyReviewRating(undefined, 'w2', 'unfamiliar', d0, { errorReason: 'preposition', wrongInput: 'go school' });

    const stats = computeRetentionAnalytics(pMap, d8);
    expect(stats.everMissedCount).toBe(2);
    expect(stats.conqueredErrorsCount).toBe(1);
    expect(stats.delayedRetentionRate).toBe(50);
    expect(stats.sevenDayEligibleCount).toBe(2);
    expect(stats.sevenDayRetainedCount).toBe(1);
    expect(stats.errorBreakdown.spelling).toBe(1);
    expect(stats.errorBreakdown.preposition).toBe(1);
  });

  it('excludes known/skipped items from daily plan & 7-day forecast and restores cleanly', () => {
    const scope3A = BUILTIN_PEP_ITEMS.filter((i) => i.bookId === '3A' && i.unitNumber === 1);
    const firstWord = scope3A.find((i) => i.kind === 'word')!;
    const secondWord = scope3A.filter((i) => i.kind === 'word')[1]!;

    const yesterday = addDays(day1, -1);
    const pMap: Record<string, SRSProgress> = {
      // Unseen item marked known -> must not appear in newItems
      [firstWord.id]: setItemExcluded(undefined, firstWord.id, true, day1),
      // Previously unfamiliar item marked known -> must not appear in retryErrors or 7-day forecast
      [secondWord.id]: setItemExcluded(
        applyReviewRating(undefined, secondWord.id, 'unfamiliar', yesterday),
        secondWord.id,
        true,
        day1
      )
    };

    const plan = buildDailyPlan(BUILTIN_PEP_ITEMS, scope3A, pMap, day1, 16, 8);
    expect(plan.allQueue.some((i) => i.id === firstWord.id)).toBe(false);
    expect(plan.allQueue.some((i) => i.id === secondWord.id)).toBe(false);
    expect(plan.retryErrors).toHaveLength(0);

    const forecast = build7DayForecast(BUILTIN_PEP_ITEMS, pMap, day1);
    expect(forecast[0].count).toBe(0);

    const stats = computeRetentionAnalytics(pMap, day1);
    expect(stats.excludedCount).toBe(2);
    expect(stats.unfamiliarCount).toBe(0);

    // Restoring secondWord brings back its prior 'unfamiliar' state into retryErrors immediately
    pMap[secondWord.id] = setItemExcluded(pMap[secondWord.id], secondWord.id, false, day1);
    const restoredPlan = buildDailyPlan(BUILTIN_PEP_ITEMS, scope3A, pMap, day1, 16, 8);
    expect(restoredPlan.retryErrors.some((i) => i.id === secondWord.id)).toBe(true);
  });

  it('supports independent daily game & dictation counts including 0, and defaults autoPlayAudio to false', () => {
    const scope3A = BUILTIN_PEP_ITEMS.filter((i) => i.bookId === '3A');
    const zeroPlan = buildTargetedPlan(BUILTIN_PEP_ITEMS, scope3A, {}, day1, 0);
    expect(zeroPlan.allQueue).toHaveLength(0);
    expect(zeroPlan.estimatedMinutes).toBe(0);

    const game5 = buildTargetedPlan(BUILTIN_PEP_ITEMS, scope3A, {}, day1, 5);
    const dict12 = buildTargetedPlan(BUILTIN_PEP_ITEMS, scope3A, {}, day1, 12);
    expect(game5.allQueue).toHaveLength(5);
    expect(dict12.allQueue).toHaveLength(12);
    expect(dict12.allQueue.some((i) => i.kind === 'phrase')).toBe(true);
    expect(dict12.allQueue.some((i) => i.kind === 'sentence')).toBe(true);

    expect(DEFAULT_SETTINGS.autoPlayAudio).toBe(false);
  });
});

describe('Orange English PEP - Phonics Analyzer & Textbook Data Integrity', () => {
  it('detects phonics patterns, auto-splits words, diffs spelling, and guesses error types', () => {
    expect(detectPhonicsPattern('library')?.pattern).toBeDefined();
    expect(detectPhonicsPattern('teacher')?.pattern).toBe('ea');
    expect(detectPhonicsPattern('dictionary')?.pattern).toBe('tion');

    const chunks = autoSplitChunks('beautiful', 'word');
    expect(chunks.join('')).toBe('beautiful');
    expect(chunks.length).toBeGreaterThanOrEqual(2);

    const diff = diffSpelling('beautiful', 'beautifull');
    expect(diff[diff.length - 1]).toEqual({ char: 'l', state: 'extra' });

    expect(guessErrorReason('go to school', 'go school', 'phrase')).toBe('preposition');
    expect(guessErrorReason('children', 'childrens', 'word')).toBe('plural');
    expect(guessErrorReason('He likes apples.', 'He like apples.', 'sentence')).toBe('third-person');
  });

  it('validates all 12 textbook books (1A-2B Starter + 3A-4B New 2024-2026 PEP + 5A-6B PEP), unique IDs, phonics tips, and valid chunks', () => {
    expect(PEP_BOOKS).toHaveLength(12);
    expect(BUILTIN_PEP_ITEMS.length).toBeGreaterThan(550);
    expect(PHONICS_RULES.length).toBeGreaterThanOrEqual(15);

    // Verify 2024 New Edition 3A full coverage
    const items3A = BUILTIN_PEP_ITEMS.filter((i) => i.bookId === '3A');
    expect(items3A.length).toBeGreaterThanOrEqual(190);
    for (let u = 1; u <= 6; u++) {
      expect(items3A.filter((i) => i.unitNumber === u).length).toBeGreaterThanOrEqual(25);
    }

    const ids = new Set<string>();
    for (const book of PEP_BOOKS) {
      const bookItems = BUILTIN_PEP_ITEMS.filter((i) => i.bookId === book.id);
      expect(bookItems.length).toBeGreaterThanOrEqual(15);
      for (const item of bookItems) {
        expect(ids.has(item.id)).toBe(false);
        ids.add(item.id);
        expect(item.english.trim().length).toBeGreaterThan(1);
        expect(item.chinese.trim().length).toBeGreaterThan(0);
        expect(item.chunks.length).toBeGreaterThan(0);
        if (item.kind === 'word') {
          expect(item.chunks.join('')).toBe(item.english);
        } else {
          expect(item.chunks.join(' ')).toBe(item.english);
        }
        expect(item.phonicsTip.trim().length).toBeGreaterThan(4);
      }
    }
  });
});

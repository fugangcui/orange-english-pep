import { describe, expect, it } from 'vitest';
import {
  buildCrossAppSyncUrl,
  extractSyncCodeFromHash,
  generateFamilySyncCode,
  isPristineDefaultState,
  isValidSyncCode,
  mergePersistedStates
} from '../utils/cloudSync';
import { applyReviewRating, setItemExcluded } from '../utils/srs';
import { createProfile, DEFAULT_SETTINGS, type PersistedState } from '../utils/storage';

describe('Cloudflare D1 Cloud Sync & Bidirectional Merge Engine', () => {
  it('generates valid unambiguous MEOW family sync codes', () => {
    for (let i = 0; i < 10; i++) {
      const code = generateFamilySyncCode();
      expect(code).toMatch(/^MEOW-[A-HJ-NP-Z2-9]{4}-[A-HJ-NP-Z2-9]{4}$/);
      expect(isValidSyncCode(code)).toBe(true);
    }
    expect(isValidSyncCode('ab')).toBe(false);
    expect(isValidSyncCode('MEOW-1234')).toBe(true);
  });

  it('replaces pristine default local profile when joining an existing family cloud code', () => {
    const freshLocal: PersistedState = {
      profiles: [createProfile('小喵', '🐱', '3A')],
      activeProfileId: 'ignored',
      settings: { ...DEFAULT_SETTINGS }
    };
    freshLocal.activeProfileId = freshLocal.profiles[0].id;
    expect(isPristineDefaultState(freshLocal)).toBe(true);

    const existingCloudProfile = createProfile('橙汁', '🐱', '3A', 'ragdoll');
    existingCloudProfile.stars = 24;
    existingCloudProfile.progress['3A-1-w01'] = applyReviewRating(undefined, '3A-1-w01', 'mastered', '2026-12-17');

    const remote: PersistedState = {
      profiles: [existingCloudProfile],
      activeProfileId: existingCloudProfile.id,
      settings: { ...DEFAULT_SETTINGS, accent: 'en-GB' }
    };

    const merged = mergePersistedStates(freshLocal, remote, 'remote');
    expect(merged.profiles).toHaveLength(1);
    expect(merged.profiles[0].name).toBe('橙汁');
    expect(merged.profiles[0].stars).toBe(24);
    expect(merged.profiles[0].favoriteCatId).toBe('ragdoll');
    expect(merged.settings.accent).toBe('en-GB');

    // Even when Device A hasn't studied any words yet (only changed book & cat), Device B joining shouldn't duplicate profiles!
    const deviceAOnlyConfigured = createProfile('小喵', '🐱', '3B', 'ragdoll');
    const remoteZeroProgress: PersistedState = {
      profiles: [deviceAOnlyConfigured],
      activeProfileId: deviceAOnlyConfigured.id,
      settings: { ...DEFAULT_SETTINGS }
    };
    const mergedZero = mergePersistedStates(freshLocal, remoteZeroProgress, 'remote');
    expect(mergedZero.profiles).toHaveLength(1);
    expect(mergedZero.profiles[0].activeBookId).toBe('3B');
    expect(mergedZero.profiles[0].favoriteCatId).toBe('ragdoll');
  });

  it('merges concurrent iPad + Parent Phone updates without losing either device data', () => {
    const shared = createProfile('橙汁', '🐱', '3A', 'orange-kitten');

    // Device A (iPad): child practices word 1 (wrong -> tomorrow) and earns 10 stars
    const ipadProfile = structuredClone(shared);
    ipadProfile.stars = 10;
    ipadProfile.completedDates = ['2026-12-16'];
    ipadProfile.progress['3A-1-w01'] = applyReviewRating(undefined, '3A-1-w01', 'unfamiliar', '2026-12-17', {
      errorReason: 'spelling',
      wrongInput: 'frend'
    });

    // Device B (Mom Phone): mom marks word 2 mastered, adds a custom teacher word, earns 15 stars
    const phoneProfile = structuredClone(shared);
    phoneProfile.stars = 15;
    phoneProfile.completedDates = ['2026-12-17'];
    phoneProfile.progress['3A-1-w02'] = applyReviewRating(undefined, '3A-1-w02', 'mastered', '2026-12-17');
    phoneProfile.customItems = [
      {
        id: 'custom-teacher-1',
        bookId: 'CUSTOM',
        unitNumber: 0,
        kind: 'word',
        english: 'beautiful',
        chinese: '漂亮的',
        chunks: ['beau', 'ti', 'ful'],
        phonicsTip: '三拍拼读',
        isCustom: true
      }
    ];

    const localState: PersistedState = {
      profiles: [ipadProfile],
      activeProfileId: ipadProfile.id,
      settings: { ...DEFAULT_SETTINGS }
    };
    const remoteState: PersistedState = {
      profiles: [phoneProfile],
      activeProfileId: phoneProfile.id,
      settings: { ...DEFAULT_SETTINGS }
    };

    const merged = mergePersistedStates(localState, remoteState, 'local');
    expect(merged.profiles).toHaveLength(1);
    const p = merged.profiles[0];
    expect(p.stars).toBe(15);
    expect(p.completedDates).toEqual(['2026-12-16', '2026-12-17']);
    expect(p.progress['3A-1-w01'].status).toBe('unfamiliar');
    expect(p.progress['3A-1-w02'].status).toBe('mastered');
    expect(p.customItems).toHaveLength(1);
    expect(p.customItems[0].english).toBe('beautiful');
  });

  it('merges excluded (已会免背) toggle & restore across devices by timestamp', () => {
    const shared = createProfile('小喵', '🐱', '3A', 'orange-kitten');

    const deviceA = structuredClone(shared);
    deviceA.progress['3A-1-w01'] = setItemExcluded(undefined, '3A-1-w01', true, '2026-12-17', '2026-12-17T10:00:00.000Z');
    deviceA.progress['3A-1-w02'] = setItemExcluded(undefined, '3A-1-w02', true, '2026-12-17', '2026-12-17T10:00:00.000Z');

    const deviceB = structuredClone(shared);
    // Device B later restores w02 at 10:05
    deviceB.progress['3A-1-w02'] = setItemExcluded(
      deviceA.progress['3A-1-w02'],
      '3A-1-w02',
      false,
      '2026-12-17',
      '2026-12-17T10:05:00.000Z'
    );

    const merged = mergePersistedStates(
      { profiles: [deviceA], activeProfileId: deviceA.id, settings: { ...DEFAULT_SETTINGS } },
      { profiles: [deviceB], activeProfileId: deviceB.id, settings: { ...DEFAULT_SETTINGS } },
      'local'
    );
    const mergedProgress = merged.profiles[0].progress;
    expect(mergedProgress['3A-1-w01'].excluded).toBe(true);
    expect(mergedProgress['3A-1-w02'].excluded).toBe(false);
  });

  it('builds and parses cross-app #sync hash safely', () => {
    expect(buildCrossAppSyncUrl('https://math.thebesttools.net', 'MEOW-7K9M-2P4X')).toBe(
      'https://math.thebesttools.net/#sync=MEOW-7K9M-2P4X'
    );
    expect(buildCrossAppSyncUrl('https://math.thebesttools.net', null)).toBe('https://math.thebesttools.net');
    expect(extractSyncCodeFromHash('#sync=math-7k9m-2p4x')).toBe('MATH-7K9M-2P4X');
    expect(extractSyncCodeFromHash('#sync=bad')).toBeNull();
  });
});

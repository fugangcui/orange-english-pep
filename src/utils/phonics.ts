import type { ErrorReason, ItemKind } from '../types';

export interface PhonicsPatternMatch {
  pattern: string;
  sound: string;
  tip: string;
}

const KNOWN_PATTERNS: { regex: RegExp; pattern: string; sound: string; tip: string }[] = [
  { regex: /tion/i, pattern: 'tion', sound: '/ʃn/', tip: '组合 tion 常常整体读作 /ʃn/（像 station, dictionary）' },
  { regex: /igh/i, pattern: 'igh', sound: '/aɪ/', tip: '组合 igh 读字母 I 本音 /aɪ/，gh 不发音（light, night, right）' },
  { regex: /ee/i, pattern: 'ee', sound: '/iː/', tip: '双 e 组合 ee 微笑拉长读 /iː/（green, tree, sheep）' },
  { regex: /ea/i, pattern: 'ea', sound: '/iː/ 或 /e/', tip: '组合 ea 多数读长音 /iː/（tea, eat, read），少数读 /e/（bread, head）' },
  { regex: /oo/i, pattern: 'oo', sound: '/uː/ 或 /ʊ/', tip: '双 o 组合常读长音 /uː/（food, school）或短音 /ʊ/（book, foot, look）' },
  { regex: /ar/i, pattern: 'ar', sound: '/ɑː/', tip: 'R控元音 ar 张大嘴读 /ɑː/（car, park, farm, card）' },
  { regex: /or/i, pattern: 'or', sound: '/ɔː/', tip: 'R控元音 or 读长音 /ɔː/（fork, horse, short, morning）' },
  { regex: /er\b/i, pattern: 'er', sound: '/ə/', tip: '词尾 er 轻读卷舌 /ə/（water, tiger, sister, teacher）' },
  { regex: /ir/i, pattern: 'ir', sound: '/ɜː/', tip: 'R控元音 ir 读 /ɜː/（bird, girl, shirt, skirt）' },
  { regex: /ur/i, pattern: 'ur', sound: '/ɜː/', tip: 'R控元音 ur 读 /ɜː/（nurse, turn, hamburger, purple）' },
  { regex: /sh/i, pattern: 'sh', sound: '/ʃ/', tip: '辅音组合 sh 发出“嘘”的音 /ʃ/（fish, sheep, short, wash）' },
  { regex: /ch/i, pattern: 'ch', sound: '/tʃ/', tip: '辅音组合 ch 读 /tʃ/（chair, chicken, China, lunch）' },
  { regex: /th/i, pattern: 'th', sound: '/θ/ 或 /ð/', tip: '组合 th 舌尖轻咬轻轻吹气（three, thin, mother, brother）' },
  { regex: /ai/i, pattern: 'ai', sound: '/eɪ/', tip: '组合 ai 读字母 A 本音 /eɪ/（rainy, paint, train, wait）' },
  { regex: /ay/i, pattern: 'ay', sound: '/eɪ/', tip: '词尾 ay 读字母 A 本音 /eɪ/（day, play, say, May）' },
  { regex: /ow/i, pattern: 'ow', sound: '/aʊ/ 或 /əʊ/', tip: '组合 ow 常见两音：/aʊ/（cow, brown, how）或 /əʊ/（snow, yellow, window）' },
  { regex: /ou/i, pattern: 'ou', sound: '/aʊ/', tip: '组合 ou 常读 /aʊ/（house, mouse, mouth, cloudy）' },
  { regex: /ng/i, pattern: 'ng', sound: '/ŋ/', tip: '词尾 ng 鼻音轻哼 /ŋ/（sing, long, strong, spring）' },
  { regex: /ck/i, pattern: 'ck', sound: '/k/', tip: '短元音后面的 ck 合体读清脆的 /k/（duck, black, clock, sock）' },
  { regex: /ph/i, pattern: 'ph', sound: '/f/', tip: '组合 ph 变身读 /f/（phone, photo, elephant）' },
  { regex: /wh/i, pattern: 'wh', sound: '/w/', tip: '开头 wh 常读 /w/（white, what, where, when）' },
  { regex: /[a][bcdfghjklmnpqrstvwxyz]e\b/i, pattern: 'a_e', sound: '/eɪ/', tip: '魔法静音 e 站在末尾，让前面的 a 喊出字母名 /eɪ/（cake, face, make, lake）' },
  { regex: /[i][bcdfghjklmnpqrstvwxyz]e\b/i, pattern: 'i_e', sound: '/aɪ/', tip: '魔法静音 e 让前面的 i 读字母名 /aɪ/（bike, rice, five, nice, kite）' },
  { regex: /[o][bcdfghjklmnpqrstvwxyz]e\b/i, pattern: 'o_e', sound: '/əʊ/', tip: '魔法静音 e 让前面的 o 读字母名 /əʊ/（nose, home, note, rose）' }
];

export function detectPhonicsPattern(word: string): PhonicsPatternMatch | null {
  for (const item of KNOWN_PATTERNS) {
    if (item.regex.test(word)) {
      return { pattern: item.pattern, sound: item.sound, tip: item.tip };
    }
  }
  return null;
}

/**
 * Automatically split a custom English word/phrase/sentence into kid-friendly chunks
 * so parent-imported vocabulary works seamlessly with Phonics tile games!
 */
export function autoSplitChunks(text: string, kind: ItemKind): string[] {
  const trimmed = text.trim();
  if (kind === 'phrase' || kind === 'sentence' || trimmed.includes(' ')) {
    return trimmed.split(/\s+/).filter(Boolean);
  }
  // Single word heuristic syllable/phonics splitter
  if (trimmed.length <= 4) {
    return [trimmed];
  }
  const chunks: string[] = [];
  let remaining = trimmed;
  // Pull common suffixes cleanly
  const suffixMatch = remaining.match(/(tion|sion|ing|ment|ful|less|er|ly|ed)$/i);
  let tail = '';
  if (suffixMatch && remaining.length - suffixMatch[0].length >= 3) {
    tail = suffixMatch[0];
    remaining = remaining.slice(0, remaining.length - tail.length);
  }
  // Split remaining into 2-3 letter readable phonics blocks around vowel groups
  const regex = /[^aeiouy]*[aeiouy]+(?:[^aeiouy](?=[^aeiouy]))?/gi;
  let m: RegExpExecArray | null;
  let consumed = 0;
  while ((m = regex.exec(remaining)) !== null) {
    if (m[0]) {
      chunks.push(m[0]);
      consumed = regex.lastIndex;
    }
  }
  if (consumed < remaining.length) {
    const rest = remaining.slice(consumed);
    if (chunks.length > 0 && rest.length <= 2) {
      chunks[chunks.length - 1] += rest;
    } else {
      chunks.push(rest);
    }
  }
  if (tail) chunks.push(tail);
  return chunks.length > 0 ? chunks : [trimmed];
}

export function inferItemKind(english: string): ItemKind {
  const t = english.trim();
  if (/[.!?]$/.test(t) || t.split(/\s+/).length >= 5) return 'sentence';
  if (t.includes(' ')) return 'phrase';
  return 'word';
}

export function normalizeEnglish(text: string): string {
  return text.trim().replace(/\s+/g, ' ').toLowerCase();
}

export interface CharDiff {
  char: string;
  state: 'ok' | 'wrong' | 'missing' | 'extra';
}

/**
 * Highlight exact letter-level diff when a child misspells a word (e.g. beautifull vs beautiful)
 */
export function diffSpelling(expected: string, actual: string): CharDiff[] {
  const exp = expected.trim();
  const act = actual.trim();
  const out: CharDiff[] = [];
  const maxLen = Math.max(exp.length, act.length);
  for (let i = 0; i < maxLen; i++) {
    const ec = exp[i];
    const ac = act[i];
    if (ec !== undefined && ac !== undefined) {
      out.push({ char: ac, state: ec.toLowerCase() === ac.toLowerCase() ? 'ok' : 'wrong' });
    } else if (ac !== undefined) {
      out.push({ char: ac, state: 'extra' });
    } else if (ec !== undefined) {
      out.push({ char: '_', state: 'missing' });
    }
  }
  return out;
}

/**
 * Smartly suggest an ErrorReason tag based on what the child wrote vs expected
 */
export function guessErrorReason(expected: string, actual: string, kind: ItemKind): ErrorReason {
  const exp = normalizeEnglish(expected);
  const act = normalizeEnglish(actual);
  if (kind === 'phrase') {
    const preps = ['to', 'in', 'on', 'at', 'for', 'of', 'with', 'from', 'by', 'the'];
    const expWords = exp.split(' ');
    const actWords = act.split(' ');
    const missedPrep = expWords.some((w) => preps.includes(w) && !actWords.includes(w));
    if (missedPrep) return 'preposition';
  }
  if (kind === 'sentence') {
    if (/[.!?]$/.test(expected.trim()) && !/[.!?]$/.test(actual.trim())) return 'punctuation';
    if (/\b(he|she|it)\b/i.test(exp) && exp.replace(/s\b/g, '') === act.replace(/s\b/g, '')) {
      return 'third-person';
    }
    return 'punctuation';
  }
  if (exp.endsWith('s') !== act.endsWith('s') && exp.replace(/e?s$/, '') === act.replace(/e?s$/, '')) {
    return 'plural';
  }
  return 'spelling';
}

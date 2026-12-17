import type { ItemKind, StudyItem } from '../types';
import { autoSplitChunks, detectPhonicsPattern, inferItemKind } from './phonics';

export interface ParsedTeacherEntry {
  english: string;
  chinese: string;
  ipa?: string;
  kind: ItemKind;
}

const LEADING_BULLET_RE =
  /^\s*(?:(?:\(|（)?\d{1,3}(?:\)|）|[.、,，:：])|[①②③④⑤⑥⑦⑧⑨⑩⑪⑫⑬⑭⑮⑯⑰⑱⑲⑳]|[•·▪▫●○◆◇★☆✅☑️👉📌🔹🔸\-*]+)\s*/;

const IPA_RE = /(\/[^/\n\u4e00-\u9fff]{1,36}\/|\[[^\]\n\u4e00-\u9fff]{1,36}\])/;
const CJK_RE = /[\u4e00-\u9fff]/;
const LATIN_RE = /[A-Za-z]/;

function stripWrappingParens(str: string): string {
  const s = str.trim();
  if ((s.startsWith('（') && s.endsWith('）')) || (s.startsWith('(') && s.endsWith(')'))) {
    return s.slice(1, -1).trim();
  }
  return s;
}

function cleanEnglish(raw: string): string {
  return raw
    .replace(/^[\s\-—–:：|｜/、,，;；]+/, '')
    .replace(/[\s\-—–:：|｜/、,，;；]+$/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function cleanChinese(raw: string): string {
  const trimmed = raw
    .replace(/^[\s\-—–:：|｜/、,，;；]+/, '')
    .replace(/\s+/g, ' ')
    .trim();
  return stripWrappingParens(trimmed);
}

/**
 * Parse a single line from a teacher's WeChat homework message.
 * Handles numbered lists ("1. make friends 交朋友", "② Nice to meet you. 很高兴认识你"),
 * pipe/tab/dash formats ("library | 图书馆", "hand - 手"), inline IPA ("ear /ɪə/ 耳朵"),
 * and Chinese-first lines ("交朋友 make friends").
 * Returns null for header/noise lines containing no English letters.
 */
export function parseTeacherLine(rawLine: string): ParsedTeacherEntry | null {
  let line = rawLine.trim();
  if (!line || !LATIN_RE.test(line)) return null;

  // Strip up to 2 layers of leading list numbers/bullets/emojis (e.g. "📌 1. ...")
  for (let i = 0; i < 2; i++) {
    const next = line.replace(LEADING_BULLET_RE, '').trim();
    if (next === line) break;
    line = next;
  }
  if (!line || !LATIN_RE.test(line)) return null;

  // Skip obvious pure-title header lines like "Unit 1 单词：" or "PEP 三上" without actual pair
  if (/^(?:unit\s*\d+|lesson\s*\d+|part\s*[a-z]|pep\b)/i.test(line) && !/[|｜\t]/.test(line) && CJK_RE.test(line)) {
    const afterPrefix = line.replace(/^(?:unit\s*\d+|lesson\s*\d+|part\s*[a-z]|pep\b)/i, '').trim();
    if (!LATIN_RE.test(afterPrefix)) return null;
  }

  // Extract optional inline IPA like /hænd/ or [ɪə(r)]
  let ipa: string | undefined;
  const ipaMatch = line.match(IPA_RE);
  if (ipaMatch) {
    ipa = ipaMatch[1];
    line = `${line.slice(0, ipaMatch.index)} ${line.slice((ipaMatch.index ?? 0) + ipaMatch[0].length)}`.trim();
  }

  let english = '';
  let chinese = '';

  // Strategy 1: Explicit strong separator (| ｜ tab —— — or spaced hyphen " - ")
  const strongSepMatch = line.match(/\s*(?:[|｜\t]|——|—|\s+[-–]\s+)\s*/);
  if (strongSepMatch && strongSepMatch.index !== undefined) {
    const left = line.slice(0, strongSepMatch.index).trim();
    const right = line.slice(strongSepMatch.index + strongSepMatch[0].length).trim();
    if (LATIN_RE.test(left) && (!LATIN_RE.test(right) || CJK_RE.test(right))) {
      english = cleanEnglish(left);
      chinese = cleanChinese(right);
    } else if (CJK_RE.test(left) && LATIN_RE.test(right)) {
      chinese = cleanChinese(left);
      english = cleanEnglish(right);
    }
  }

  // Strategy 2: Colon separator when one side is English and the other is Chinese (avoiding times like "7:30")
  if (!english) {
    const colonMatch = line.match(/\s*[：:]\s*/);
    if (colonMatch && colonMatch.index !== undefined) {
      const left = line.slice(0, colonMatch.index).trim();
      const right = line.slice(colonMatch.index + colonMatch[0].length).trim();
      if (LATIN_RE.test(left) && CJK_RE.test(right)) {
        english = cleanEnglish(left);
        chinese = cleanChinese(right);
      } else if (CJK_RE.test(left) && LATIN_RE.test(right)) {
        chinese = cleanChinese(left);
        english = cleanEnglish(right);
      }
    }
  }

  // Strategy 3: Zero-delimiter mixed English + Chinese (the #1 WeChat copy-paste format!)
  if (!english) {
    const firstCjkIdx = line.search(CJK_RE);
    const firstLatinIdx = line.search(LATIN_RE);

    if (firstCjkIdx === -1) {
      // Pure English line
      english = cleanEnglish(line);
      chinese = '';
    } else if (firstLatinIdx < firstCjkIdx) {
      // English first, Chinese second (e.g. "make friends 交朋友" or "children（孩子们，复数）")
      let splitAt = firstCjkIdx;
      // Include opening Chinese/ASCII paren right before CJK in the Chinese part
      const before = line.slice(0, firstCjkIdx);
      const parenMatch = before.match(/\s*[（(]\s*$/);
      if (parenMatch && parenMatch.index !== undefined) {
        splitAt = parenMatch.index;
      }
      english = cleanEnglish(line.slice(0, splitAt));
      chinese = cleanChinese(line.slice(splitAt));
    } else {
      // Chinese first, English second (e.g. "交朋友 make friends" or "你好吗？How are you?")
      chinese = cleanChinese(line.slice(0, firstLatinIdx));
      english = cleanEnglish(line.slice(firstLatinIdx));
    }
  }

  if (!english || !LATIN_RE.test(english)) return null;

  return {
    english,
    chinese: chinese || '老师布置重点词句',
    ...(ipa ? { ipa } : {}),
    kind: inferItemKind(english)
  };
}

/**
 * Parse a full pasted WeChat message or word list into deduplicated ParsedTeacherEntry items.
 */
export function parseTeacherTextBlock(text: string): ParsedTeacherEntry[] {
  const seen = new Set<string>();
  const results: ParsedTeacherEntry[] = [];

  for (const rawLine of text.split(/\r?\n/)) {
    const parsed = parseTeacherLine(rawLine);
    if (!parsed) continue;
    const dedupeKey = parsed.english.toLowerCase();
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    results.push(parsed);
  }

  return results;
}

export function buildCustomStudyItems(entries: ParsedTeacherEntry[]): StudyItem[] {
  const stamp = Date.now();
  return entries.map((entry, i) => {
    const chunks = autoSplitChunks(entry.english, entry.kind);
    const match = detectPhonicsPattern(entry.english);
    return {
      id: `custom-${stamp}-${i}-${Math.random().toString(36).slice(2, 5)}`,
      bookId: 'CUSTOM',
      unitNumber: 0,
      kind: entry.kind,
      english: entry.english,
      chinese: entry.chinese,
      ...(entry.ipa ? { ipa: entry.ipa } : {}),
      chunks,
      phonicsPattern: match ? `${match.pattern} ${match.sound}` : undefined,
      phonicsTip: match
        ? match.tip
        : entry.kind === 'word'
          ? `按自然拼读分成 ${chunks.join(' · ')} 分段记更牢固！`
          : '注意短语介词搭配与句子首字母大写及标点！',
      isCustom: true
    };
  });
}

import { describe, expect, it } from 'vitest';
import { buildCloudTtsUrl, buildDirectYoudaoTtsUrl } from '../utils/englishSpeech';
import { buildCustomStudyItems, parseTeacherLine, parseTeacherTextBlock } from '../utils/teacherImport';

describe('Teacher WeChat Homework Parser & Cloud TTS URL Builder', () => {
  it('parses messy WeChat homework lists (numbers, bullets, mixed EN/ZH, IPA, pipes, Chinese-first) while skipping headers', () => {
    const wechatDump = `
      今日英语听写与背诵任务：
      【重点词句】
      Unit 1 单词：
      1. make friends 交朋友
      2、smile 微笑
      (3) Nice to meet you. 很高兴认识你。
      ④ children（孩子们，复数）
      5) library - 图书馆
      6. go to school｜去上学
      • hand /hænd/ 手
      - 动物朋友 animal friends
      7. ice-cream 冰淇淋
      8. make friends 交朋友
      请家长签字打卡！
    `;

    const parsed = parseTeacherTextBlock(wechatDump);
    expect(parsed.map((x) => [x.english, x.chinese, x.kind])).toEqual([
      ['make friends', '交朋友', 'phrase'],
      ['smile', '微笑', 'word'],
      ['Nice to meet you.', '很高兴认识你。', 'sentence'],
      ['children', '孩子们，复数', 'word'],
      ['library', '图书馆', 'word'],
      ['go to school', '去上学', 'phrase'],
      ['hand', '手', 'word'],
      ['animal friends', '动物朋友', 'phrase'],
      ['ice-cream', '冰淇淋', 'word']
    ]);

    expect(parsed.find((x) => x.english === 'hand')?.ipa).toBe('/hænd/');

    const items = buildCustomStudyItems(parsed);
    expect(items).toHaveLength(9);
    expect(items[0].isCustom).toBe(true);
    expect(items[0].chunks).toEqual(['make', 'friends']);
    expect(items.find((x) => x.english === 'library')?.chunks.join('')).toBe('library');
  });

  it('handles pure English lines and strips double bullets cleanly', () => {
    expect(parseTeacherLine('📌 1. beautiful')).toEqual({
      english: 'beautiful',
      chinese: '老师布置重点词句',
      kind: 'word'
    });
    expect(parseTeacherLine('纯中文标题行')).toBeNull();
  });

  it('builds valid direct China-CDN Youdao & Cloudflare Edge TTS audio URLs', () => {
    const directEn = buildDirectYoudaoTtsUrl('make friends', 'en-US');
    expect(directEn).toBe('https://dict.youdao.com/dictvoice?audio=make%20friends&type=2');
    expect(buildDirectYoudaoTtsUrl('make friends', 'en-GB')).toContain('type=1');
    expect(buildDirectYoudaoTtsUrl('交朋友', 'zh-CN')).toContain('le=zh');

    const url = buildCloudTtsUrl('  make   friends ', 'en-US', 'https://example.workers.dev');
    expect(url).toBe('https://example.workers.dev/api/tts?text=make%20friends&lang=en-US');

    const zhUrl = buildCloudTtsUrl('交朋友', 'zh-CN', 'https://example.workers.dev');
    expect(zhUrl).toContain('/api/tts?text=%E4%BA%A4%E6%9C%8B%E5%8F%8B&lang=zh-CN');
  });
});

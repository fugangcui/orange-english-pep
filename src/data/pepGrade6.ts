import type { StudyItem } from '../types';

// 人教版 PEP 六年级上册 (6A) & 六年级下册 (6B) + 小学高频易错词攻坚
export const PEP_GRADE_6: StudyItem[] = [
  // ===== 6A Unit 1 =====
  {
    id: '6A-1-1', bookId: '6A', unitNumber: 1, kind: 'word',
    english: 'museum', chinese: '博物馆', ipa: '/mjuːˈziːəm/',
    chunks: ['mu', 'se', 'um'], phonicsPattern: '三音节',
    phonicsTip: '三拍 mu · se · um，科学博物馆 science museum！'
  },
  {
    id: '6A-1-2', bookId: '6A', unitNumber: 1, kind: 'word',
    english: 'hospital', chinese: '医院', ipa: '/ˈhɒspɪtl/',
    chunks: ['hos', 'pi', 'tal'], phonicsPattern: '三音节',
    phonicsTip: 'hos · pi · tal，结尾是 tal 不是 tel！'
  },
  {
    id: '6A-1-3', bookId: '6A', unitNumber: 1, kind: 'phrase',
    english: 'go straight', chinese: '直走',
    chunks: ['go', 'straight'],
    phonicsTip: '高频难拼词 straight：str + aigh + t（gh 不发音）！'
  },
  {
    id: '6A-1-4', bookId: '6A', unitNumber: 1, kind: 'phrase',
    english: 'turn left', chinese: '左转',
    chunks: ['turn', 'left'],
    phonicsTip: 'turn 里有 R 控元音 ur /ɜː/！'
  },
  {
    id: '6A-1-5', bookId: '6A', unitNumber: 1, kind: 'sentence',
    english: 'Turn right at the bookstore.', chinese: '在书店处右转。',
    chunks: ['Turn', 'right', 'at', 'the', 'bookstore.'],
    phonicsTip: '在某个地点转弯用介词 at（at the bookstore）！'
  },

  // ===== 6A Unit 2 =====
  {
    id: '6A-2-1', bookId: '6A', unitNumber: 2, kind: 'word',
    english: 'subway', chinese: '地铁', ipa: '/ˈsʌbweɪ/',
    chunks: ['sub', 'way'], phonicsPattern: 'ay /eɪ/',
    phonicsTip: 'sub（在地下）+ way（道路）= 地下铁！'
  },
  {
    id: '6A-2-2', bookId: '6A', unitNumber: 2, kind: 'phrase',
    english: 'on foot', chinese: '步行',
    chunks: ['on', 'foot'],
    phonicsTip: '必考陷阱！坐车用 by（by bus），唯独步行用 on foot（绝不能写 by foot）！'
  },
  {
    id: '6A-2-3', bookId: '6A', unitNumber: 2, kind: 'phrase',
    english: 'slow down', chinese: '慢下来',
    chunks: ['slow', 'down'],
    phonicsTip: '两个 ow 读音不同：slow 读 /əʊ/，down 读 /aʊ/！'
  },
  {
    id: '6A-2-4', bookId: '6A', unitNumber: 2, kind: 'phrase',
    english: 'pay attention to', chinese: '注意',
    chunks: ['pay', 'attention', 'to'],
    phonicsTip: '三词固定搭配，attention 里有 tion /ʃn/，结尾介词 to 别漏！'
  },
  {
    id: '6A-2-5', bookId: '6A', unitNumber: 2, kind: 'sentence',
    english: 'I usually come to school by bike.', chinese: '我通常骑自行车来学校。',
    chunks: ['I', 'usually', 'come', 'to', 'school', 'by', 'bike.'],
    phonicsTip: 'by + 交通工具中间不加 a 或 the（by bike / by subway）！'
  },

  // ===== 6A Unit 3 =====
  {
    id: '6A-3-1', bookId: '6A', unitNumber: 3, kind: 'word',
    english: 'dictionary', chinese: '词典', ipa: '/ˈdɪkʃənri/',
    chunks: ['dic', 'tion', 'a', 'ry'], phonicsPattern: 'tion /ʃn/',
    phonicsTip: '长词切四块：dic · tion · a · ry，记准中间 tion！'
  },
  {
    id: '6A-3-2', bookId: '6A', unitNumber: 3, kind: 'word',
    english: 'tomorrow', chinese: '明天', ipa: '/təˈmɒrəʊ/',
    chunks: ['to', 'mor', 'row'], phonicsPattern: 'ow /əʊ/',
    phonicsTip: '易错单双字母！1 个 m，2 个 r：to · mor · row！'
  },
  {
    id: '6A-3-3', bookId: '6A', unitNumber: 3, kind: 'phrase',
    english: 'take a trip', chinese: '去旅行',
    chunks: ['take', 'a', 'trip'],
    phonicsTip: 'take 里魔法 e 读 /eɪ/，别漏冠词 a！'
  },
  {
    id: '6A-3-4', bookId: '6A', unitNumber: 3, kind: 'phrase',
    english: 'see a film', chinese: '看电影',
    chunks: ['see', 'a', 'film'],
    phonicsTip: 'see 双 e 读 /iː/，别漏 a！'
  },
  {
    id: '6A-3-5', bookId: '6A', unitNumber: 3, kind: 'sentence',
    english: 'I am going to visit my grandparents tonight.', chinese: '我今晚打算去拜访祖父母。',
    chunks: ['I', 'am', 'going', 'to', 'visit', 'my', 'grandparents', 'tonight.'],
    phonicsTip: '一般将来时结构：be going to + 动词原形 visit！'
  },

  // ===== 6A Unit 4 (第三人称单数重点！) =====
  {
    id: '6A-4-1', bookId: '6A', unitNumber: 4, kind: 'word',
    english: 'studies', chinese: '学习（第三人称单数）', ipa: '/ˈstʌdiz/',
    chunks: ['stu', 'dies'], phonicsPattern: 'y 变 i 加 es',
    phonicsTip: '辅音字母+y 结尾（study），变三单要把 y 变 i 再加 es！'
  },
  {
    id: '6A-4-2', bookId: '6A', unitNumber: 4, kind: 'word',
    english: 'puzzle', chinese: '谜', ipa: '/ˈpʌzl/',
    chunks: ['puz', 'zle'], phonicsPattern: '双 z',
    phonicsTip: '中间有两个 z：puz · zle，猜字谜 do word puzzles！'
  },
  {
    id: '6A-4-3', bookId: '6A', unitNumber: 4, kind: 'phrase',
    english: 'go hiking', chinese: '去远足',
    chunks: ['go', 'hiking'],
    phonicsTip: 'hike 去 e 加 ing 变 hiking！'
  },
  {
    id: '6A-4-4', bookId: '6A', unitNumber: 4, kind: 'sentence',
    english: 'He likes reading stories.', chinese: '他喜欢读故事。',
    chunks: ['He', 'likes', 'reading', 'stories.'],
    phonicsTip: '两处易错！① He 三单用 likes；② like + 动词ing（reading）；③ story 复数 stories！'
  },
  {
    id: '6A-4-5', bookId: '6A', unitNumber: 4, kind: 'sentence',
    english: 'Does he live in Sydney?', chinese: '他住在悉尼吗？',
    chunks: ['Does', 'he', 'live', 'in', 'Sydney?'],
    phonicsTip: '助动词 Does 已经戴了三单帽子，后面的动词 live 要还原成原形！'
  },

  // ===== 6A Unit 5 & 6 =====
  {
    id: '6A-5-1', bookId: '6A', unitNumber: 5, kind: 'word',
    english: 'scientist', chinese: '科学家', ipa: '/ˈsaɪəntɪst/',
    chunks: ['sci', 'en', 'tist'], phonicsPattern: '后缀 ist',
    phonicsTip: '先记科学 science，把 ce 换成 tist 就是科学家！'
  },
  {
    id: '6A-5-2', bookId: '6A', unitNumber: 5, kind: 'word',
    english: 'pilot', chinese: '飞行员', ipa: '/ˈpaɪlət/',
    chunks: ['pi', 'lot'], phonicsPattern: 'i /aɪ/',
    phonicsTip: 'pi + lot，前面开音节 i 读字母名 /aɪ/！'
  },
  {
    id: '6A-5-3', bookId: '6A', unitNumber: 5, kind: 'word',
    english: 'coach', chinese: '教练', ipa: '/kəʊtʃ/',
    chunks: ['c', 'oa', 'ch'], phonicsPattern: 'oa /əʊ/ + ch /tʃ/',
    phonicsTip: 'oa 读 /əʊ/ + ch 读 /tʃ/！'
  },
  {
    id: '6A-6-1', bookId: '6A', unitNumber: 6, kind: 'word',
    english: 'worried', chinese: '担心的', ipa: '/ˈwʌrid/',
    chunks: ['wor', 'ried'], phonicsPattern: '双 r + y 变 i 加 ed',
    phonicsTip: 'worry 变形容词：把 y 变 i 再加 ed = worried！'
  },
  {
    id: '6A-6-2', bookId: '6A', unitNumber: 6, kind: 'phrase',
    english: 'take a deep breath', chinese: '深深吸一口气',
    chunks: ['take', 'a', 'deep', 'breath'],
    phonicsTip: 'deep 双 e 读 /iː/，breath 里 ea 读短音 /e/（名词末尾没有 e）！'
  },
  {
    id: '6A-6-3', bookId: '6A', unitNumber: 6, kind: 'sentence',
    english: 'You should see a doctor.', chinese: '你应该去看医生。',
    chunks: ['You', 'should', 'see', 'a', 'doctor.'],
    phonicsTip: '情态动词 should（l 不发音）后接动词原形 see！'
  },

  // ===== 6B Unit 1 (比较级) =====
  {
    id: '6B-1-1', bookId: '6B', unitNumber: 1, kind: 'word',
    english: 'heavier', chinese: '更重的', ipa: '/ˈheviə/',
    chunks: ['hea', 'vi', 'er'], phonicsPattern: 'y 变 i 加 er',
    phonicsTip: 'heavy 变比较级：去 y 变 i 再加 er！'
  },
  {
    id: '6B-1-2', bookId: '6B', unitNumber: 1, kind: 'word',
    english: 'thinner', chinese: '更瘦的', ipa: '/ˈθɪnə/',
    chunks: ['thin', 'ner'], phonicsPattern: '双写尾字母加 er',
    phonicsTip: '重读闭音节双写尾字母：thin → thinner，big → bigger！'
  },
  {
    id: '6B-1-3', bookId: '6B', unitNumber: 1, kind: 'word',
    english: 'dinosaur', chinese: '恐龙', ipa: '/ˈdaɪnəsɔː/',
    chunks: ['di', 'no', 'saur'], phonicsPattern: 'au /ɔː/',
    phonicsTip: '三拍 di · no · saur，结尾 saur 读 /sɔː/！'
  },
  {
    id: '6B-1-4', bookId: '6B', unitNumber: 1, kind: 'sentence',
    english: 'You are taller than me.', chinese: '你比我更高。',
    chunks: ['You', 'are', 'taller', 'than', 'me.'],
    phonicsTip: '比较级标志词 than（不是 then），后面接宾格 me！'
  },

  // ===== 6B Unit 2 & 3 (过去式) =====
  {
    id: '6B-2-1', bookId: '6B', unitNumber: 2, kind: 'phrase',
    english: 'stayed at home', chinese: '待在家里',
    chunks: ['stayed', 'at', 'home'],
    phonicsTip: 'stay 直接加 ed（ay 是元音+y 不变 i），在家用介词 at！'
  },
  {
    id: '6B-2-2', bookId: '6B', unitNumber: 2, kind: 'word',
    english: 'slept', chinese: '睡觉（过去式）', ipa: '/slept/',
    chunks: ['sl', 'e', 'pt'], phonicsPattern: '不规则过去式',
    phonicsTip: 'sleep 的不规则过去式是 slept（绝对不能写 sleeped）！'
  },
  {
    id: '6B-2-3', bookId: '6B', unitNumber: 2, kind: 'sentence',
    english: 'What did you do last weekend?', chinese: '你上周末做了什么？',
    chunks: ['What', 'did', 'you', 'do', 'last', 'weekend?'],
    phonicsTip: '过去时疑问句用 did，后面的动词 do 恢复原形！'
  },
  {
    id: '6B-3-1', bookId: '6B', unitNumber: 3, kind: 'phrase',
    english: 'went camping', chinese: '去野营（过去式）',
    chunks: ['went', 'camping'],
    phonicsTip: 'go 的不规则过去式是 went！'
  },
  {
    id: '6B-3-2', bookId: '6B', unitNumber: 3, kind: 'word',
    english: 'bought', chinese: '买（过去式）', ipa: '/bɔːt/',
    chunks: ['b', 'ough', 't'], phonicsPattern: 'ough /ɔː/',
    phonicsTip: 'buy 的过去式是 bought，ough 读 /ɔː/（gh 不发音）！'
  },
  {
    id: '6B-3-3', bookId: '6B', unitNumber: 3, kind: 'sentence',
    english: 'I took lots of pictures yesterday.', chinese: '我昨天拍了很多照片。',
    chunks: ['I', 'took', 'lots', 'of', 'pictures', 'yesterday.'],
    phonicsTip: 'take 的过去式是 took，lots of 别漏 s 和 of！'
  },

  // ===== 6B Unit 4 =====
  {
    id: '6B-4-1', bookId: '6B', unitNumber: 4, kind: 'phrase',
    english: 'dining hall', chinese: '饭厅',
    chunks: ['dining', 'hall'],
    phonicsTip: 'dine 去 e 加 ing 变 dining（只有一个 n，别写成 dinning）！'
  },
  {
    id: '6B-4-2', bookId: '6B', unitNumber: 4, kind: 'phrase',
    english: 'go cycling', chinese: '去骑自行车',
    chunks: ['go', 'cycling'],
    phonicsTip: 'cycle 去 e 加 ing 变 cycling！'
  },
  {
    id: '6B-4-3', bookId: '6B', unitNumber: 4, kind: 'sentence',
    english: 'There was no gym in my old school.', chinese: '我以前的学校里没有体育馆。',
    chunks: ['There', 'was', 'no', 'gym', 'in', 'my', 'old', 'school.'],
    phonicsTip: '描述过去的“有”，单数用 There was，复数用 There were！'
  },

  // ===== 6B Unit 5 & 6 (小学高频易错词 & 核心句型总攻坚 — 含截图经典例题!) =====
  {
    id: '6B-5-1', bookId: '6B', unitNumber: 5, kind: 'word',
    english: 'beautiful', chinese: '漂亮的；美丽的', ipa: '/ˈbjuːtɪfl/',
    chunks: ['beau', 'ti', 'ful'], phonicsPattern: '后缀 ful',
    phonicsTip: '超级高频错词！记住：末尾 ful 只有【1 个 l】，绝不是 beautifull！'
  },
  {
    id: '6B-5-2', bookId: '6B', unitNumber: 5, kind: 'word',
    english: 'children', chinese: '孩子们（复数）', ipa: '/ˈtʃɪldrən/',
    chunks: ['chil', 'dren'], phonicsPattern: '不规则复数',
    phonicsTip: 'child 的不规则复数是 children，后面绝对不能再加 s（不是 childrens）！'
  },
  {
    id: '6B-5-3', bookId: '6B', unitNumber: 5, kind: 'word',
    english: 'different', chinese: '不同的', ipa: '/ˈdɪfrənt/',
    chunks: ['dif', 'fer', 'ent'], phonicsPattern: '双 f',
    phonicsTip: '三拍 dif · fer · ent，注意中间有两个 f 和一个 e！'
  },
  {
    id: '6B-5-4', bookId: '6B', unitNumber: 5, kind: 'phrase',
    english: 'listen to music', chinese: '听音乐',
    chunks: ['listen', 'to', 'music'],
    phonicsTip: '易漏介词！listen 后面必须跟 to 才能接宾语！'
  },
  {
    id: '6B-6-1', bookId: '6B', unitNumber: 6, kind: 'sentence',
    english: 'He likes apples.', chinese: '他喜欢苹果。',
    chunks: ['He', 'likes', 'apples.'],
    phonicsTip: '三单铁律！主语 He 是第三人称单数，动词 like 必须加 s 变成 likes！'
  },
  {
    id: '6B-6-2', bookId: '6B', unitNumber: 6, kind: 'sentence',
    english: 'She goes to school on foot every day.', chinese: '她每天步行去上学。',
    chunks: ['She', 'goes', 'to', 'school', 'on', 'foot', 'every', 'day.'],
    phonicsTip: '集齐三大考点：① She 三单 goes；② go to school 有 to；③ 步行 on foot！'
  },
  {
    id: '6B-6-3', bookId: '6B', unitNumber: 6, kind: 'sentence',
    english: 'They are playing football on the playground.', chinese: '他们正在操场上踢足球。',
    chunks: ['They', 'are', 'playing', 'football', 'on', 'the', 'playground.'],
    phonicsTip: '现在进行时 are playing + 球类不加 the（football）+ 在操场 on the playground！'
  }
];

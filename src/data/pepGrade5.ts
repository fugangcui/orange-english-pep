import type { StudyItem } from '../types';

// 人教版 PEP 五年级上册 (5A) & 五年级下册 (5B) 核心单词、短语与重点句子
export const PEP_GRADE_5: StudyItem[] = [
  // ===== 5A Unit 1 =====
  {
    id: '5A-1-1', bookId: '5A', unitNumber: 1, kind: 'word',
    english: 'polite', chinese: '有礼貌的', ipa: '/pəˈlaɪt/',
    chunks: ['po', 'lite'], phonicsPattern: 'i_e /aɪ/',
    phonicsTip: 'po + lite（魔法静音 e 让 i 读本音 /aɪ/）！'
  },
  {
    id: '5A-1-2', bookId: '5A', unitNumber: 1, kind: 'word',
    english: 'helpful', chinese: '乐于助人的', ipa: '/ˈhelpfl/',
    chunks: ['help', 'ful'], phonicsPattern: '后缀 ful',
    phonicsTip: 'help（帮助）+ ful（注意后缀 ful 只有一个 l，绝不要写两个 l）！'
  },
  {
    id: '5A-1-3', bookId: '5A', unitNumber: 1, kind: 'word',
    english: 'clever', chinese: '聪明的', ipa: '/ˈklevə/',
    chunks: ['cle', 'ver'], phonicsPattern: 'er /ə/',
    phonicsTip: '两拍 cle · ver，结尾 er 轻读 /ə/！'
  },
  {
    id: '5A-1-4', bookId: '5A', unitNumber: 1, kind: 'word',
    english: 'strict', chinese: '严厉的', ipa: '/strɪkt/',
    chunks: ['str', 'i', 'ct'], phonicsPattern: 'str 辅音连缀',
    phonicsTip: 'str 开头 + 短音 i + ct，结尾 t 别忘写！'
  },
  {
    id: '5A-1-5', bookId: '5A', unitNumber: 1, kind: 'sentence',
    english: 'What is he like?', chinese: '他是什么样的人？',
    chunks: ['What', 'is', 'he', 'like?'],
    phonicsTip: '问外貌或性格用 What’s ... like，这里 like 是介词“像”！'
  },

  // ===== 5A Unit 2 =====
  {
    id: '5A-2-1', bookId: '5A', unitNumber: 2, kind: 'word',
    english: 'Wednesday', chinese: '星期三', ipa: '/ˈwenzdeɪ/',
    chunks: ['Wed', 'nes', 'day'], phonicsPattern: '静音 d + ay /eɪ/',
    phonicsTip: '小学最易拼错星期！拆成 Wed · nes · day 记，中间 d 不发音但必须写！'
  },
  {
    id: '5A-2-2', bookId: '5A', unitNumber: 2, kind: 'word',
    english: 'Thursday', chinese: '星期四', ipa: '/ˈθɜːzdeɪ/',
    chunks: ['Thurs', 'day'], phonicsPattern: 'th /θ/ + ur /ɜː/',
    phonicsTip: '对比 Tuesday（周二，Tues）与 Thursday（周四，Thurs）！首字母大写！'
  },
  {
    id: '5A-2-3', bookId: '5A', unitNumber: 2, kind: 'word',
    english: 'weekend', chinese: '周末', ipa: '/ˌwiːkˈend/',
    chunks: ['week', 'end'], phonicsPattern: 'ee /iː/',
    phonicsTip: 'week（周）+ end（结束）= 一周的末尾就是周末！'
  },
  {
    id: '5A-2-4', bookId: '5A', unitNumber: 2, kind: 'phrase',
    english: 'wash my clothes', chinese: '洗我的衣服',
    chunks: ['wash', 'my', 'clothes'],
    phonicsTip: 'wash 里 sh 读 /ʃ/，clothes 记住复数拼写！'
  },
  {
    id: '5A-2-5', bookId: '5A', unitNumber: 2, kind: 'phrase',
    english: 'play football', chinese: '踢足球',
    chunks: ['play', 'football'],
    phonicsTip: '球类运动前面【不加 the】！play football / play basketball！'
  },
  {
    id: '5A-2-6', bookId: '5A', unitNumber: 2, kind: 'sentence',
    english: 'I often read books on the weekend.', chinese: '我经常在周末看书。',
    chunks: ['I', 'often', 'read', 'books', 'on', 'the', 'weekend.'],
    phonicsTip: '“在周末”搭配介词 on the weekend，often 里 t 不发音！'
  },

  // ===== 5A Unit 3 =====
  {
    id: '5A-3-1', bookId: '5A', unitNumber: 3, kind: 'word',
    english: 'sandwich', chinese: '三明治', ipa: '/ˈsænwɪtʃ/',
    chunks: ['sand', 'wich'], phonicsPattern: 'ch /tʃ/',
    phonicsTip: 'sand（沙子）+ wich，复数要加 es：sandwiches！'
  },
  {
    id: '5A-3-2', bookId: '5A', unitNumber: 3, kind: 'word',
    english: 'delicious', chinese: '美味的', ipa: '/dɪˈlɪʃəs/',
    chunks: ['de', 'li', 'cious'], phonicsPattern: 'cious /ʃəs/',
    phonicsTip: '三拍拼读 de · li · cious，记准结尾 cious！'
  },
  {
    id: '5A-3-3', bookId: '5A', unitNumber: 3, kind: 'word',
    english: 'healthy', chinese: '健康的', ipa: '/ˈhelθi/',
    chunks: ['heal', 'thy'], phonicsPattern: 'ea /e/ + th /θ/',
    phonicsTip: 'ea 读短音 /e/（像 bread），th 轻咬舌尖，加 y 变形容词！'
  },
  {
    id: '5A-3-4', bookId: '5A', unitNumber: 3, kind: 'word',
    english: 'fresh', chinese: '新鲜的', ipa: '/freʃ/',
    chunks: ['fr', 'e', 'sh'], phonicsPattern: 'sh /ʃ/',
    phonicsTip: 'fr + 短音 e + sh /ʃ/！'
  },
  {
    id: '5A-3-5', bookId: '5A', unitNumber: 3, kind: 'sentence',
    english: 'My favourite food is salad.', chinese: '我最喜欢的食物是沙拉。',
    chunks: ['My', 'favourite', 'food', 'is', 'salad.'],
    phonicsTip: 'food 是不可数名词，搭配单数 is！'
  },

  // ===== 5A Unit 4 =====
  {
    id: '5A-4-1', bookId: '5A', unitNumber: 4, kind: 'word',
    english: 'wonderful', chinese: '极好的', ipa: '/ˈwʌndəfl/',
    chunks: ['won', 'der', 'ful'], phonicsPattern: '后缀 ful',
    phonicsTip: 'won · der · ful 三拍，末尾 ful 只有一个 l！'
  },
  {
    id: '5A-4-2', bookId: '5A', unitNumber: 4, kind: 'phrase',
    english: 'play the pipa', chinese: '弹琵琶',
    chunks: ['play', 'the', 'pipa'],
    phonicsTip: '必考易错对比！乐器前【必须加 the】（play the pipa），球类前不加 the！'
  },
  {
    id: '5A-4-3', bookId: '5A', unitNumber: 4, kind: 'phrase',
    english: 'draw cartoons', chinese: '画漫画',
    chunks: ['draw', 'cartoons'],
    phonicsTip: 'draw 里 aw 读 /ɔː/，cartoon 里 ar /ɑː/ + oo /uː/！'
  },
  {
    id: '5A-4-4', bookId: '5A', unitNumber: 4, kind: 'phrase',
    english: 'do kung fu', chinese: '练武术',
    chunks: ['do', 'kung', 'fu'],
    phonicsTip: '记住动词用 do（不是 play），kung fu 分开写！'
  },
  {
    id: '5A-4-5', bookId: '5A', unitNumber: 4, kind: 'sentence',
    english: 'I can sing English songs.', chinese: '我会唱英文歌。',
    chunks: ['I', 'can', 'sing', 'English', 'songs.'],
    phonicsTip: '情态动词 can 后面永远跟动词原形 sing！'
  },

  // ===== 5A Unit 5 =====
  {
    id: '5A-5-1', bookId: '5A', unitNumber: 5, kind: 'word',
    english: 'clock', chinese: '时钟', ipa: '/klɒk/',
    chunks: ['cl', 'o', 'ck'], phonicsPattern: 'ck /k/',
    phonicsTip: 'cl + 短音 o + ck /k/！'
  },
  {
    id: '5A-5-2', bookId: '5A', unitNumber: 5, kind: 'word',
    english: 'between', chinese: '在……中间', ipa: '/bɪˈtwiːn/',
    chunks: ['be', 'tween'], phonicsPattern: 'ee /iː/',
    phonicsTip: 'be + tween（tw 联想 two 两者之间）+ 双 e！'
  },
  {
    id: '5A-5-3', bookId: '5A', unitNumber: 5, kind: 'word',
    english: 'behind', chinese: '在……后面', ipa: '/bɪˈhaɪnd/',
    chunks: ['be', 'hind'], phonicsPattern: 'i /aɪ/',
    phonicsTip: 'be + hind，i 读长音 /aɪ/！'
  },
  {
    id: '5A-5-4', bookId: '5A', unitNumber: 5, kind: 'phrase',
    english: 'in front of', chinese: '在……前面',
    chunks: ['in', 'front', 'of'],
    phonicsTip: '三词组合介词短语，in 和 of 一个都不能漏！'
  },
  {
    id: '5A-5-5', bookId: '5A', unitNumber: 5, kind: 'sentence',
    english: 'There is a water bottle on the desk.', chinese: '书桌上有一个水瓶。',
    chunks: ['There', 'is', 'a', 'water', 'bottle', 'on', 'the', 'desk.'],
    phonicsTip: 'There be 句型遵循“就近原则”，后面单数 a water bottle 用 is！'
  },

  // ===== 5A Unit 6 =====
  {
    id: '5A-6-1', bookId: '5A', unitNumber: 6, kind: 'word',
    english: 'forest', chinese: '森林', ipa: '/ˈfɒrɪst/',
    chunks: ['fo', 'rest'], phonicsPattern: '两音节',
    phonicsTip: 'fo + rest（休息），想象在森林里休息！'
  },
  {
    id: '5A-6-2', bookId: '5A', unitNumber: 6, kind: 'word',
    english: 'mountain', chinese: '高山', ipa: '/ˈmaʊntən/',
    chunks: ['moun', 'tain'], phonicsPattern: 'ou /aʊ/',
    phonicsTip: 'moun（ou 读 /aʊ/）+ tain，别漏字母 a！'
  },
  {
    id: '5A-6-3', bookId: '5A', unitNumber: 6, kind: 'word',
    english: 'bridge', chinese: '桥', ipa: '/brɪdʒ/',
    chunks: ['br', 'i', 'dge'], phonicsPattern: 'dge /dʒ/',
    phonicsTip: '短元音后面的 /dʒ/ 常写作 dge（像 fridge, bridge）！'
  },
  {
    id: '5A-6-4', bookId: '5A', unitNumber: 6, kind: 'word',
    english: 'village', chinese: '村庄', ipa: '/ˈvɪlɪdʒ/',
    chunks: ['vil', 'lage'], phonicsPattern: '双 l + ge',
    phonicsTip: 'vil · lage，记得中间有两个 l！'
  },
  {
    id: '5A-6-5', bookId: '5A', unitNumber: 6, kind: 'sentence',
    english: 'Are there any tall buildings in the nature park?', chinese: '自然公园里有高楼吗？',
    chunks: ['Are', 'there', 'any', 'tall', 'buildings', 'in', 'the', 'nature', 'park?'],
    phonicsTip: '一般疑问句里要把 some 变成 any，搭配复数 buildings！'
  },

  // ===== 5B Unit 1 =====
  {
    id: '5B-1-1', bookId: '5B', unitNumber: 1, kind: 'phrase',
    english: 'do morning exercises', chinese: '做早操',
    chunks: ['do', 'morning', 'exercises'],
    phonicsTip: '早操有多节动作，所以 exercises 要加复数 s！'
  },
  {
    id: '5B-1-2', bookId: '5B', unitNumber: 1, kind: 'phrase',
    english: 'go for a walk', chinese: '去散步',
    chunks: ['go', 'for', 'a', 'walk'],
    phonicsTip: '易漏介词与冠词：for 和 a 都不能少！'
  },
  {
    id: '5B-1-3', bookId: '5B', unitNumber: 1, kind: 'phrase',
    english: 'take a dancing class', chinese: '上舞蹈课',
    chunks: ['take', 'a', 'dancing', 'class'],
    phonicsTip: 'dance 去 e 加 ing 变成 dancing！'
  },
  {
    id: '5B-1-4', bookId: '5B', unitNumber: 1, kind: 'word',
    english: 'usually', chinese: '通常地', ipa: '/ˈjuːʒuəli/',
    chunks: ['u', 'su', 'al', 'ly'], phonicsPattern: '双 l',
    phonicsTip: 'usual（平常的）+ ly = usually，注意有两个 l！'
  },
  {
    id: '5B-1-5', bookId: '5B', unitNumber: 1, kind: 'sentence',
    english: 'When do you finish class in the morning?', chinese: '你们上午的课到几点结束？',
    chunks: ['When', 'do', 'you', 'finish', 'class', 'in', 'the', 'morning?'],
    phonicsTip: '“在上午”固定用 in the morning！'
  },

  // ===== 5B Unit 2 =====
  {
    id: '5B-2-1', bookId: '5B', unitNumber: 2, kind: 'word',
    english: 'spring', chinese: '春天', ipa: '/sprɪŋ/',
    chunks: ['spr', 'i', 'ng'], phonicsPattern: 'ng /ŋ/',
    phonicsTip: 'spr + 短音 i + 鼻音 ng！'
  },
  {
    id: '5B-2-2', bookId: '5B', unitNumber: 2, kind: 'word',
    english: 'autumn', chinese: '秋天', ipa: '/ˈɔːtəm/',
    chunks: ['au', 'tumn'], phonicsPattern: 'au /ɔː/ + 静音 n',
    phonicsTip: '超高频易错词！au 读 /ɔː/，末尾 n 不发音但千万别漏！'
  },
  {
    id: '5B-2-3', bookId: '5B', unitNumber: 2, kind: 'word',
    english: 'season', chinese: '季节', ipa: '/ˈsiːzn/',
    chunks: ['sea', 'son'], phonicsPattern: 'ea /iː/',
    phonicsTip: '大海 sea + 儿子 son = 季节 season！'
  },
  {
    id: '5B-2-4', bookId: '5B', unitNumber: 2, kind: 'phrase',
    english: 'go on a picnic', chinese: '去野餐',
    chunks: ['go', 'on', 'a', 'picnic'],
    phonicsTip: '记住介词用 on（go on a picnic），不是 in！'
  },
  {
    id: '5B-2-5', bookId: '5B', unitNumber: 2, kind: 'phrase',
    english: 'make a snowman', chinese: '堆雪人',
    chunks: ['make', 'a', 'snowman'],
    phonicsTip: 'snow（雪）+ man（人）合成 snowman，别漏冠词 a！'
  },
  {
    id: '5B-2-6', bookId: '5B', unitNumber: 2, kind: 'sentence',
    english: 'Which season do you like best?', chinese: '你最喜欢哪个季节？',
    chunks: ['Which', 'season', 'do', 'you', 'like', 'best?'],
    phonicsTip: '有范围选择问“哪一个”用 Which！'
  },

  // ===== 5B Unit 3 =====
  {
    id: '5B-3-1', bookId: '5B', unitNumber: 3, kind: 'word',
    english: 'January', chinese: '一月', ipa: '/ˈdʒænjuəri/',
    chunks: ['Jan', 'u', 'a', 'ry'], phonicsPattern: '月份大写',
    phonicsTip: '月份首字母必须大写！拆成 Jan · u · a · ry，缩写 Jan.！'
  },
  {
    id: '5B-3-2', bookId: '5B', unitNumber: 3, kind: 'word',
    english: 'February', chinese: '二月', ipa: '/ˈfebruəri/',
    chunks: ['Feb', 'ru', 'a', 'ry'], phonicsPattern: '月份易错词',
    phonicsTip: '最容易漏 r 的月份！Feb · ru · a · ry，有两个 r！'
  },
  {
    id: '5B-3-3', bookId: '5B', unitNumber: 3, kind: 'word',
    english: 'September', chinese: '九月', ipa: '/sepˈtembə/',
    chunks: ['Sep', 'tem', 'ber'], phonicsPattern: 'ber 家族',
    phonicsTip: '9~12 月尾巴都是 ber：September, October, November, December！'
  },
  {
    id: '5B-3-4', bookId: '5B', unitNumber: 3, kind: 'word',
    english: 'August', chinese: '八月', ipa: '/ˈɔːɡəst/',
    chunks: ['Au', 'gust'], phonicsPattern: 'au /ɔː/',
    phonicsTip: 'Au（读 /ɔː/，和 autumn 一样）+ gust！'
  },
  {
    id: '5B-3-5', bookId: '5B', unitNumber: 3, kind: 'sentence',
    english: 'The school trip is in October.', chinese: '学校旅行在十月。',
    chunks: ['The', 'school', 'trip', 'is', 'in', 'October.'],
    phonicsTip: '在某个月份前一定用介词 in（in October）！'
  },

  // ===== 5B Unit 4 =====
  {
    id: '5B-4-1', bookId: '5B', unitNumber: 4, kind: 'word',
    english: 'third', chinese: '第三', ipa: '/θɜːd/',
    chunks: ['th', 'ir', 'd'], phonicsPattern: 'th /θ/ + ir /ɜː/',
    phonicsTip: '咬舌音 th + ir /ɜː/ + d，缩写 3rd！'
  },
  {
    id: '5B-4-2', bookId: '5B', unitNumber: 4, kind: 'word',
    english: 'fifth', chinese: '第五', ipa: '/fɪfθ/',
    chunks: ['fif', 'th'], phonicsPattern: 've 变 f 加 th',
    phonicsTip: '口诀“八去t、九去e、ve要用f替”：five → fifth，twelve → twelfth！'
  },
  {
    id: '5B-4-3', bookId: '5B', unitNumber: 4, kind: 'word',
    english: 'twelfth', chinese: '第十二', ipa: '/twelfθ/',
    chunks: ['twel', 'fth'], phonicsPattern: 've 变 f 加 th',
    phonicsTip: '超级高频错词！twelve 去掉 ve 换成 f 再加 th = twelfth！'
  },
  {
    id: '5B-4-4', bookId: '5B', unitNumber: 4, kind: 'word',
    english: 'twentieth', chinese: '第二十', ipa: '/ˈtwentiəθ/',
    chunks: ['twen', 'ti', 'eth'], phonicsPattern: 'y 变 ie 加 th',
    phonicsTip: '整十序数词：twenty 把 y 变 ie 再加 th！'
  },
  {
    id: '5B-4-5', bookId: '5B', unitNumber: 4, kind: 'sentence',
    english: 'My birthday is on April fourth.', chinese: '我的生日在四月四日。',
    chunks: ['My', 'birthday', 'is', 'on', 'April', 'fourth.'],
    phonicsTip: '具体到某一天前面用介词 on（区别于月份用 in）！'
  },

  // ===== 5B Unit 5 & 6 =====
  {
    id: '5B-5-1', bookId: '5B', unitNumber: 5, kind: 'word',
    english: 'theirs', chinese: '他们的（名词性物主代词）', ipa: '/ðeəz/',
    chunks: ['their', 's'], phonicsPattern: '名词性物主代词',
    phonicsTip: 'their（形容词性，后接名词）+ s = theirs（单独使用不接名词）！'
  },
  {
    id: '5B-5-2', bookId: '5B', unitNumber: 5, kind: 'word',
    english: 'climbing', chinese: '正在攀爬', ipa: '/ˈklaɪmɪŋ/',
    chunks: ['climb', 'ing'], phonicsPattern: '静音 b + ing',
    phonicsTip: 'climb 里末尾 b 不发音但不能漏写！'
  },
  {
    id: '5B-5-3', bookId: '5B', unitNumber: 5, kind: 'sentence',
    english: 'The yellow picture is mine.', chinese: '那幅黄色的画是我的。',
    chunks: ['The', 'yellow', 'picture', 'is', 'mine.'],
    phonicsTip: '后面没有名词时用 mine（我的），不能写 my！'
  },
  {
    id: '5B-6-1', bookId: '5B', unitNumber: 6, kind: 'phrase',
    english: 'keep to the right', chinese: '靠右',
    chunks: ['keep', 'to', 'the', 'right'],
    phonicsTip: 'right 里 igh 读 /aɪ/，不要漏掉介词 to 和 the！'
  },
  {
    id: '5B-6-2', bookId: '5B', unitNumber: 6, kind: 'phrase',
    english: 'talk quietly', chinese: '小声讲话',
    chunks: ['talk', 'quietly'],
    phonicsTip: 'quiet（安静的）加 ly 变成副词 quietly 修饰动词 talk！'
  },
  {
    id: '5B-6-3', bookId: '5B', unitNumber: 6, kind: 'sentence',
    english: 'She is listening to music.', chinese: '她正在听音乐。',
    chunks: ['She', 'is', 'listening', 'to', 'music.'],
    phonicsTip: '现在进行时：be + 动词ing！listen 后面千万别漏介词 to！'
  }
];

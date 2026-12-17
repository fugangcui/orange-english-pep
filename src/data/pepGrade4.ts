import type { StudyItem } from '../types';

/**
 * 2025 秋 & 2026 春新课标改版 · 人教版 PEP 小学英语四年级上下册 (4A / 4B 新教材)
 * 4A: Helping at home / My friends / Places we live in / Helping in the community / The weather and us / Changing for the seasons
 * 4B: Class rules / Family rules / Time for school / Going shopping / Farms and us / From farm to table
 */
export const PEP_GRADE_4: StudyItem[] = [
  // ==================== 4A Unit 1 Helping at home (ch /tʃ/) ====================
  {
    id: '4A-1-w01', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'job', chinese: '工作；职业', ipa: '/dʒɒb/',
    chunks: ['j', 'o', 'b'], phonicsPattern: 'o /ɒ/',
    phonicsTip: '短元音词 j · o · b，问职业用 What\'s your father\'s job?'
  },
  {
    id: '4A-1-w02', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'doctor', chinese: '医生', ipa: '/ˈdɒktə(r)/',
    chunks: ['doc', 'tor'], phonicsPattern: 'or /ə/',
    phonicsTip: '易错结尾！医生是 or 结尾（doc-tor），不要写成 er！'
  },
  {
    id: '4A-1-w03', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'farmer', chinese: '农场主；农民', ipa: '/ˈfɑːmə(r)/',
    chunks: ['farm', 'er'], phonicsPattern: 'ar /ɑː/ + er /ə/',
    phonicsTip: 'farm（农场）+ er（人）= 农民！'
  },
  {
    id: '4A-1-w04', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'nurse', chinese: '护士', ipa: '/nɜːs/',
    chunks: ['n', 'ur', 'se'], phonicsPattern: 'ur /ɜː/',
    phonicsTip: 'R控元音 ur 读 /ɜː/，结尾 se 读 /s/！'
  },
  {
    id: '4A-1-w05', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'busy', chinese: '忙碌的', ipa: '/ˈbɪzi/',
    chunks: ['bu', 'sy'], phonicsPattern: 'u 读 /ɪ/',
    phonicsTip: '特例拼写！读音像 bizi，但拼写是 b-u-s-y！'
  },
  {
    id: '4A-1-w06', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'tired', chinese: '疲倦的', ipa: '/ˈtaɪəd/',
    chunks: ['ti', 'red'], phonicsPattern: 'ire /aɪə/',
    phonicsTip: '拆成 ti + red（红色），累得脸都红了！'
  },
  {
    id: '4A-1-w07', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'chore', chinese: '家庭杂务', ipa: '/tʃɔː(r)/',
    chunks: ['ch', 'ore'], phonicsPattern: 'ch /tʃ/',
    phonicsTip: '本单元语音 ch 读 /tʃ/（chair, child, chore）！'
  },
  {
    id: '4A-1-w08', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'cook', chinese: '烹饪；厨师', ipa: '/kʊk/',
    chunks: ['c', 'oo', 'k'], phonicsPattern: 'oo /ʊ/',
    phonicsTip: '双 o 在 k 前读短音 /ʊ/，既是动词“做饭”也是名词“厨师”！'
  },
  {
    id: '4A-1-w09', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'clean', chinese: '打扫；干净的', ipa: '/kliːn/',
    chunks: ['cl', 'ea', 'n'], phonicsPattern: 'ea /iː/',
    phonicsTip: 'cl + ea（微笑长音 /iː/）+ n！'
  },
  {
    id: '4A-1-w10', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'sweep', chinese: '扫', ipa: '/swiːp/',
    chunks: ['sw', 'ee', 'p'], phonicsPattern: 'ee /iː/',
    phonicsTip: 'sw + 双 e 读 /iː/ + p，扫地 sweep the floor！'
  },
  {
    id: '4A-1-w11', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'floor', chinese: '地板；地面', ipa: '/flɔː(r)/',
    chunks: ['fl', 'oor'], phonicsPattern: 'oor /ɔː/',
    phonicsTip: 'fl + oor（和门 door 押韵）！'
  },
  {
    id: '4A-1-w12', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'children', chinese: '儿童（child 的复数）', ipa: '/ˈtʃɪldrən/',
    chunks: ['chil', 'dren'], phonicsPattern: 'ch /tʃ/ + 不规则复数',
    phonicsTip: '高频易错！child 的复数是 children，千万别再多加 s！'
  },
  {
    id: '4A-1-p01', bookId: '4A', unitNumber: 1, kind: 'phrase',
    english: 'office worker', chinese: '公司职员',
    chunks: ['office', 'worker'],
    phonicsTip: 'office（双 f）+ worker（工作的人）！'
  },
  {
    id: '4A-1-p02', bookId: '4A', unitNumber: 1, kind: 'phrase',
    english: 'factory worker', chinese: '工厂工人',
    chunks: ['factory', 'worker'],
    phonicsTip: 'factory 拆成 fac · to · ry！'
  },
  {
    id: '4A-1-p03', bookId: '4A', unitNumber: 1, kind: 'phrase',
    english: 'sweep the floor', chinese: '扫地',
    chunks: ['sweep', 'the', 'floor'],
    phonicsTip: '记住别漏定冠词 the！'
  },
  {
    id: '4A-1-p04', bookId: '4A', unitNumber: 1, kind: 'phrase',
    english: 'look after', chinese: '照顾',
    chunks: ['look', 'after'],
    phonicsTip: '固定动词短语：look after my sister（照顾妹妹）！'
  },
  {
    id: '4A-1-s01', bookId: '4A', unitNumber: 1, kind: 'sentence',
    english: "What's your father's job?", chinese: '你爸爸是做什么工作的？',
    chunks: ["What's", 'your', "father's", 'job?'],
    phonicsTip: "所有格 father's 的撇号 s 不能丢！"
  },
  {
    id: '4A-1-s02', bookId: '4A', unitNumber: 1, kind: 'sentence',
    english: 'I can sweep the floor and clean my room.', chinese: '我会扫地和打扫我的房间。',
    chunks: ['I', 'can', 'sweep', 'the', 'floor', 'and', 'clean', 'my', 'room.'],
    phonicsTip: '情态动词 can 后两个动词 sweep 和 clean 都用原形！'
  },

  // ==================== 4A Unit 2 My friends (sh /ʃ/) ====================
  {
    id: '4A-2-w01', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'strong', chinese: '强壮的', ipa: '/strɒŋ/',
    chunks: ['str', 'o', 'ng'], phonicsPattern: 'ng /ŋ/',
    phonicsTip: '三辅音开头 str + o + 鼻音 ng！'
  },
  {
    id: '4A-2-w02', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'hair', chinese: '头发', ipa: '/heə(r)/',
    chunks: ['h', 'air'], phonicsPattern: 'air /eə/',
    phonicsTip: 'h + air（空气），头发不可数，不加 a 也不加 s！'
  },
  {
    id: '4A-2-w03', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'kind', chinese: '友好的；善良的', ipa: '/kaɪnd/',
    chunks: ['k', 'i', 'nd'], phonicsPattern: 'ind /aɪnd/',
    phonicsTip: 'i 在 nd 前读字母名 /aɪ/（kind, find）！'
  },
  {
    id: '4A-2-w04', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'quiet', chinese: '文静的；安静的', ipa: '/ˈkwaɪət/',
    chunks: ['qu', 'i', 'et'], phonicsPattern: 'qu /kw/',
    phonicsTip: 'qu 读 /kw/，别和“非常 quite”写混（quiet 是 e 在 t 前）！'
  },
  {
    id: '4A-2-w05', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'best', chinese: '最好的', ipa: '/best/',
    chunks: ['b', 'e', 'st'], phonicsPattern: 'e /e/',
    phonicsTip: 'good 的最高级就是 best（my best friend）！'
  },
  {
    id: '4A-2-w06', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'read', chinese: '阅读', ipa: '/riːd/',
    chunks: ['r', 'ea', 'd'], phonicsPattern: 'ea /iː/',
    phonicsTip: 'ea 微笑拉长读 /iː/！'
  },
  {
    id: '4A-2-w07', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'Chinese', chinese: '中文；中国的', ipa: '/ˌtʃaɪˈniːz/',
    chunks: ['Chi', 'nese'], phonicsPattern: 'ch /tʃ/ + 大写',
    phonicsTip: '首字母 C 必须大写，由 China 变来！'
  },
  {
    id: '4A-2-w08', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'football', chinese: '足球运动', ipa: '/ˈfʊtbɔːl/',
    chunks: ['foot', 'ball'], phonicsPattern: '合成词',
    phonicsTip: 'foot（脚）+ ball（球）= 足球！'
  },
  {
    id: '4A-2-w09', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'basketball', chinese: '篮球运动', ipa: '/ˈbɑːskɪtbɔːl/',
    chunks: ['bas', 'ket', 'ball'], phonicsPattern: '合成词',
    phonicsTip: 'basket（篮子）+ ball（球）= 篮球！'
  },
  {
    id: '4A-2-w10', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'always', chinese: '总是', ipa: '/ˈɔːlweɪz/',
    chunks: ['al', 'ways'], phonicsPattern: 'ay /eɪ/',
    phonicsTip: 'al（只有一个 l）+ ways = 总是！'
  },
  {
    id: '4A-2-w11', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'afternoon', chinese: '下午', ipa: '/ˌɑːftəˈnuːn/',
    chunks: ['af', 'ter', 'noon'], phonicsPattern: 'oo /uː/',
    phonicsTip: 'after（之后）+ noon（中午）= 下午！'
  },
  {
    id: '4A-2-p01', bookId: '4A', unitNumber: 2, kind: 'phrase',
    english: 'tall and strong', chinese: '又高又壮',
    chunks: ['tall', 'and', 'strong'],
    phonicsTip: '两个形容词用 and 连接描述外貌！'
  },
  {
    id: '4A-2-p02', bookId: '4A', unitNumber: 2, kind: 'phrase',
    english: 'help each other', chinese: '互相帮助',
    chunks: ['help', 'each', 'other'],
    phonicsTip: '固定搭配 each other（互相）！'
  },
  {
    id: '4A-2-s01', bookId: '4A', unitNumber: 2, kind: 'sentence',
    english: 'He is tall and strong.', chinese: '他又高又壮。',
    chunks: ['He', 'is', 'tall', 'and', 'strong.'],
    phonicsTip: '主语 He 配 is！'
  },
  {
    id: '4A-2-s02', bookId: '4A', unitNumber: 2, kind: 'sentence',
    english: 'She has long hair and big eyes.', chinese: '她有长头发和大眼睛。',
    chunks: ['She', 'has', 'long', 'hair', 'and', 'big', 'eyes.'],
    phonicsTip: '三单 She 用 has，hair 不可数不加 a/s，eyes 要加 s！'
  },

  // ==================== 4A Unit 3 Places we live in (ck /k/) ====================
  {
    id: '4A-3-w01', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'playground', chinese: '游乐场；操场', ipa: '/ˈpleɪɡraʊnd/',
    chunks: ['play', 'ground'], phonicsPattern: '合成词 + ou /aʊ/',
    phonicsTip: 'play（玩耍）+ ground（地面）= 操场/游乐场！'
  },
  {
    id: '4A-3-w02', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'park', chinese: '公园', ipa: '/pɑːk/',
    chunks: ['p', 'ar', 'k'], phonicsPattern: 'ar /ɑː/',
    phonicsTip: 'R控元音 ar 读 /ɑː/ + k！'
  },
  {
    id: '4A-3-w03', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'hospital', chinese: '医院', ipa: '/ˈhɒspɪtl/',
    chunks: ['hos', 'pi', 'tal'], phonicsPattern: '三音节',
    phonicsTip: '三拍 hos · pi · tal，结尾是 al 不是 el！'
  },
  {
    id: '4A-3-w04', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'shop', chinese: '商店', ipa: '/ʃɒp/',
    chunks: ['sh', 'o', 'p'], phonicsPattern: 'sh /ʃ/',
    phonicsTip: 'sh 读“嘘” + 短音 o + p！'
  },
  {
    id: '4A-3-w05', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'toilet', chinese: '厕所；卫生间', ipa: '/ˈtɔɪlət/',
    chunks: ['toi', 'let'], phonicsPattern: 'oi /ɔɪ/',
    phonicsTip: 'oi 读 /ɔɪ/ + let，两拍轻松拼！'
  },
  {
    id: '4A-3-w06', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'library', chinese: '图书馆', ipa: '/ˈlaɪbrəri/',
    chunks: ['li', 'bra', 'ry'], phonicsPattern: '三音节',
    phonicsTip: '高频易错词！li · bra · ry，别把第一个 r 漏掉！'
  },
  {
    id: '4A-3-w07', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'sport', chinese: '体育运动', ipa: '/spɔːt/',
    chunks: ['sp', 'or', 't'], phonicsPattern: 'or /ɔː/',
    phonicsTip: 'sp + or（读 /ɔː/）+ t，做运动常说 play sports！'
  },
  {
    id: '4A-3-w08', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'everyone', chinese: '每人；所有人', ipa: '/ˈevriwʌn/',
    chunks: ['eve', 'ry', 'one'], phonicsPattern: '合成词',
    phonicsTip: 'every（每一个）+ one（人）= 每个人！'
  },
  {
    id: '4A-3-p01', bookId: '4A', unitNumber: 3, kind: 'phrase',
    english: 'bus stop', chinese: '公共汽车站',
    chunks: ['bus', 'stop'],
    phonicsTip: 'bus（公交车）+ stop（停靠站）！'
  },
  {
    id: '4A-3-p02', bookId: '4A', unitNumber: 3, kind: 'phrase',
    english: 'near my home', chinese: '在我家附近',
    chunks: ['near', 'my', 'home'],
    phonicsTip: 'near（在……附近，ear 读 /ɪə/）+ my home！'
  },
  {
    id: '4A-3-s01', bookId: '4A', unitNumber: 3, kind: 'sentence',
    english: 'Is there a park near your home?', chinese: '你家附近有一个公园吗？',
    chunks: ['Is', 'there', 'a', 'park', 'near', 'your', 'home?'],
    phonicsTip: 'There be 疑问句：单数公园用 Is there a...? 回答 Yes, there is.'
  },
  {
    id: '4A-3-s02', bookId: '4A', unitNumber: 3, kind: 'sentence',
    english: 'There is a library and a park.', chinese: '那里有一座图书馆和一个公园。',
    chunks: ['There', 'is', 'a', 'library', 'and', 'a', 'park.'],
    phonicsTip: 'There be 遵循“就近原则”，靠近单数 a library 用 is！'
  },

  // ==================== 4A Unit 4 Helping in the community ====================
  {
    id: '4A-4-w01', bookId: '4A', unitNumber: 4, kind: 'word',
    english: 'firefighter', chinese: '消防队员', ipa: '/ˈfaɪəfaɪtə(r)/',
    chunks: ['fire', 'figh', 'ter'], phonicsPattern: 'igh /aɪ/ + er /ə/',
    phonicsTip: 'fire（火）+ fighter（战士，igh 读 /aɪ/）= 消防员！'
  },
  {
    id: '4A-4-w02', bookId: '4A', unitNumber: 4, kind: 'word',
    english: 'cleaner', chinese: '清洁工', ipa: '/ˈkliːnə(r)/',
    chunks: ['clean', 'er'], phonicsPattern: 'ea /iː/ + er /ə/',
    phonicsTip: 'clean（打扫）+ er（人）= 清洁工！'
  },
  {
    id: '4A-4-w03', bookId: '4A', unitNumber: 4, kind: 'word',
    english: 'driver', chinese: '司机', ipa: '/ˈdraɪvə(r)/',
    chunks: ['dri', 'ver'], phonicsPattern: 'er /ə/',
    phonicsTip: 'drive（开车）+ r = 司机（bus driver 公交车司机）！'
  },
  {
    id: '4A-4-w04', bookId: '4A', unitNumber: 4, kind: 'word',
    english: 'community', chinese: '社区', ipa: '/kəˈmjuːnəti/',
    chunks: ['com', 'mu', 'ni', 'ty'], phonicsPattern: '双写 mm',
    phonicsTip: '四拍 com · mu · ni · ty，中间有两个 m！'
  },
  {
    id: '4A-4-w05', bookId: '4A', unitNumber: 4, kind: 'word',
    english: 'why', chinese: '为什么', ipa: '/waɪ/',
    chunks: ['wh', 'y'], phonicsPattern: 'wh /w/ + y /aɪ/',
    phonicsTip: '疑问词 why，回答常常用 because！'
  },
  {
    id: '4A-4-p01', bookId: '4A', unitNumber: 4, kind: 'phrase',
    english: 'delivery worker', chinese: '快递员',
    chunks: ['delivery', 'worker'],
    phonicsTip: 'delivery 拆成 de · li · ve · ry！'
  },
  {
    id: '4A-4-p02', bookId: '4A', unitNumber: 4, kind: 'phrase',
    english: 'police officer', chinese: '警察',
    chunks: ['police', 'officer'],
    phonicsTip: 'police（警察）+ officer（双 f）！'
  },
  {
    id: '4A-4-p03', bookId: '4A', unitNumber: 4, kind: 'phrase',
    english: 'make the bed', chinese: '铺床',
    chunks: ['make', 'the', 'bed'],
    phonicsTip: '固定搭配 make the bed，别漏定冠词 the！'
  },
  {
    id: '4A-4-p04', bookId: '4A', unitNumber: 4, kind: 'phrase',
    english: 'a lot of', chinese: '大量；许多',
    chunks: ['a', 'lot', 'of'],
    phonicsTip: 'a lot of 后面既可接复数名词也可接不可数名词！'
  },
  {
    id: '4A-4-s01', bookId: '4A', unitNumber: 4, kind: 'sentence',
    english: 'Our neighbour is a firefighter.', chinese: '我们的邻居是一名消防员。',
    chunks: ['Our', 'neighbour', 'is', 'a', 'firefighter.'],
    phonicsTip: '介绍职业前别漏冠词 a！'
  },
  {
    id: '4A-4-s02', bookId: '4A', unitNumber: 4, kind: 'sentence',
    english: 'Chen Jie is making the bed.', chinese: '陈杰正在铺床。',
    chunks: ['Chen', 'Jie', 'is', 'making', 'the', 'bed.'],
    phonicsTip: '现在进行时：be + 动词ing，make 去 e 加 ing → making！'
  },

  // ==================== 4A Unit 5 The weather and us ====================
  {
    id: '4A-5-w01', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'weather', chinese: '天气', ipa: '/ˈweðə(r)/',
    chunks: ['w', 'ea', 'ther'], phonicsPattern: 'ea /e/ + er /ə/',
    phonicsTip: 'ea 读短音 /e/，不可数名词，不能说 a weather！'
  },
  {
    id: '4A-5-w02', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'sunny', chinese: '晴朗的', ipa: '/ˈsʌni/',
    chunks: ['sun', 'ny'], phonicsPattern: '双写 nn',
    phonicsTip: '太阳 sun 双写 n 再加 y → sunny！'
  },
  {
    id: '4A-5-w03', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'cloudy', chinese: '多云的', ipa: '/ˈklaʊdi/',
    chunks: ['cl', 'ou', 'dy'], phonicsPattern: 'ou /aʊ/',
    phonicsTip: 'cloud（云）+ y = 多云的！'
  },
  {
    id: '4A-5-w04', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'rainy', chinese: '下雨的', ipa: '/ˈreɪni/',
    chunks: ['r', 'ai', 'ny'], phonicsPattern: 'ai /eɪ/',
    phonicsTip: 'rain（雨，ai /eɪ/）+ y = 下雨的！'
  },
  {
    id: '4A-5-w05', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'windy', chinese: '多风的', ipa: '/ˈwɪndi/',
    chunks: ['win', 'dy'], phonicsPattern: '词尾 y /i/',
    phonicsTip: 'wind（风）+ y = 多风的！'
  },
  {
    id: '4A-5-w06', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'snowy', chinese: '下雪的', ipa: '/ˈsnəʊi/',
    chunks: ['sn', 'ow', 'y'], phonicsPattern: 'ow /əʊ/',
    phonicsTip: 'snow（雪，ow /əʊ/）+ y = 下雪的！'
  },
  {
    id: '4A-5-w07', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'warm', chinese: '温暖的', ipa: '/wɔːm/',
    chunks: ['w', 'ar', 'm'], phonicsPattern: 'w后 ar /ɔː/',
    phonicsTip: '特例！ar 遇到 w 变身读 /ɔː/（warm）！'
  },
  {
    id: '4A-5-w08', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'cold', chinese: '寒冷的', ipa: '/kəʊld/',
    chunks: ['c', 'o', 'ld'], phonicsPattern: 'old /əʊld/',
    phonicsTip: 'c + old，和 old 押韵！'
  },
  {
    id: '4A-5-w09', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'hot', chinese: '炎热的', ipa: '/hɒt/',
    chunks: ['h', 'o', 't'], phonicsPattern: 'o /ɒ/',
    phonicsTip: '短元音词 h · o · t，反义词是 cold！'
  },
  {
    id: '4A-5-w10', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'umbrella', chinese: '雨伞', ipa: '/ʌmˈbrelə/',
    chunks: ['um', 'brel', 'la'], phonicsPattern: '双写 ll',
    phonicsTip: '三拍 um · brel · la，一把雨伞要用 an umbrella！'
  },
  {
    id: '4A-5-s01', bookId: '4A', unitNumber: 5, kind: 'sentence',
    english: "What's the weather like today?", chinese: '今天天气怎么样？',
    chunks: ["What's", 'the', 'weather', 'like', 'today?'],
    phonicsTip: '必背问天气句型：What\'s the weather like...? 别漏 like！'
  },
  {
    id: '4A-5-s02', bookId: '4A', unitNumber: 5, kind: 'sentence',
    english: "It's sunny and warm today.", chinese: '今天晴朗又温暖。',
    chunks: ["It's", 'sunny', 'and', 'warm', 'today.'],
    phonicsTip: "描述天气用 It's + 天气形容词！"
  },

  // ==================== 4A Unit 6 Changing for the seasons ====================
  {
    id: '4A-6-w01', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'season', chinese: '季节', ipa: '/ˈsiːzn/',
    chunks: ['s', 'ea', 'son'], phonicsPattern: 'ea /iː/',
    phonicsTip: 'ea 读长音 /iː/ + son，一年有四个季节 four seasons！'
  },
  {
    id: '4A-6-w02', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'spring', chinese: '春天', ipa: '/sprɪŋ/',
    chunks: ['spr', 'i', 'ng'], phonicsPattern: 'ng /ŋ/',
    phonicsTip: '三辅音开头 spr + i + 鼻音 ng！'
  },
  {
    id: '4A-6-w03', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'summer', chinese: '夏天', ipa: '/ˈsʌmə(r)/',
    chunks: ['sum', 'mer'], phonicsPattern: '双写 mm + er /ə/',
    phonicsTip: '两拍 sum · mer，夏天热要双写 m！'
  },
  {
    id: '4A-6-w04', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'autumn', chinese: '秋天', ipa: '/ˈɔːtəm/',
    chunks: ['au', 'tumn'], phonicsPattern: '不发音 n',
    phonicsTip: '易错词！au 读 /ɔː/，末尾字母 n 不发音但一定要写！'
  },
  {
    id: '4A-6-w05', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'winter', chinese: '冬天', ipa: '/ˈwɪntə(r)/',
    chunks: ['win', 'ter'], phonicsPattern: 'er /ə/',
    phonicsTip: '两拍 win · ter，词尾 er 轻读 /ə/！'
  },
  {
    id: '4A-6-w06', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'sweater', chinese: '毛衣', ipa: '/ˈswetə(r)/',
    chunks: ['sw', 'ea', 'ter'], phonicsPattern: 'ea /e/ + er /ə/',
    phonicsTip: 'ea 读短音 /e/（和 bread, weather 同家族）！'
  },
  {
    id: '4A-6-w07', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'coat', chinese: '大衣；外套', ipa: '/kəʊt/',
    chunks: ['c', 'oa', 't'], phonicsPattern: 'oa /əʊ/',
    phonicsTip: 'oa 读字母 O 本音 /əʊ/（和 boat 押韵）！'
  },
  {
    id: '4A-6-w08', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'shirt', chinese: '衬衫', ipa: '/ʃɜːt/',
    chunks: ['sh', 'ir', 't'], phonicsPattern: 'sh /ʃ/ + ir /ɜː/',
    phonicsTip: 'sh + ir（读 /ɜː/）+ t，和短裙 skirt 只差开头！'
  },
  {
    id: '4A-6-w09', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'dress', chinese: '连衣裙', ipa: '/dres/',
    chunks: ['dr', 'e', 'ss'], phonicsPattern: '双写 ss',
    phonicsTip: 'dr + e + 双写 ss，复数加 es → dresses！'
  },
  {
    id: '4A-6-w10', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'sock', chinese: '短袜', ipa: '/sɒk/',
    chunks: ['s', 'o', 'ck'], phonicsPattern: 'ck /k/',
    phonicsTip: 'ck 读 /k/，穿袜子成双用复数 socks！'
  },
  {
    id: '4A-6-w11', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'whose', chinese: '谁的', ipa: '/huːz/',
    chunks: ['wh', 'o', 'se'], phonicsPattern: 'wh /h/',
    phonicsTip: '问归属用 whose（谁的），别和 who\'s（谁是）写混！'
  },
  {
    id: '4A-6-w12', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'wear', chinese: '穿；戴', ipa: '/weə(r)/',
    chunks: ['w', 'ear'], phonicsPattern: 'ear /eə/',
    phonicsTip: '和“大熊 bear”押韵，w + ear！'
  },
  {
    id: '4A-6-s01', bookId: '4A', unitNumber: 6, kind: 'sentence',
    english: 'Whose sweater is this?', chinese: '这是谁的毛衣？',
    chunks: ['Whose', 'sweater', 'is', 'this?'],
    phonicsTip: '问单件物品归属用 Whose + 单数名词 + is this?'
  },
  {
    id: '4A-6-s02', bookId: '4A', unitNumber: 6, kind: 'sentence',
    english: 'Which season do you like best?', chinese: '你最喜欢哪个季节？',
    chunks: ['Which', 'season', 'do', 'you', 'like', 'best?'],
    phonicsTip: '问“哪一个”用 Which，最喜欢用 like...best！'
  },

  // ==================== 4B Unit 1 Class rules (2026春新教材) ====================
  {
    id: '4B-1-w01', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'rule', chinese: '规则；规章', ipa: '/ruːl/',
    chunks: ['r', 'u', 'le'], phonicsPattern: 'u_e /uː/',
    phonicsTip: 'r + u_e 读长音 /uː/，班级规则 class rules！'
  },
  {
    id: '4B-1-w02', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'classroom', chinese: '教室', ipa: '/ˈklɑːsruːm/',
    chunks: ['class', 'room'], phonicsPattern: '合成词 + oo /uː/',
    phonicsTip: 'class（班级）+ room（房间）= 教室！'
  },
  {
    id: '4B-1-w03', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'ready', chinese: '准备好的', ipa: '/ˈredi/',
    chunks: ['r', 'ea', 'dy'], phonicsPattern: 'ea /e/',
    phonicsTip: 'ea 读短音 /e/（和 bread, head 同家族）！'
  },
  {
    id: '4B-1-w04', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'light', chinese: '灯；光', ipa: '/laɪt/',
    chunks: ['l', 'igh', 't'], phonicsPattern: 'igh /aɪ/',
    phonicsTip: '组合 igh 读 /aɪ/，gh 不发音（light, night, right）！'
  },
  {
    id: '4B-1-w05', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'blackboard', chinese: '黑板', ipa: '/ˈblækbɔːd/',
    chunks: ['black', 'board'], phonicsPattern: '合成词',
    phonicsTip: 'black（黑色）+ board（木板）= 黑板！'
  },
  {
    id: '4B-1-w06', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'desk', chinese: '书桌', ipa: '/desk/',
    chunks: ['d', 'e', 'sk'], phonicsPattern: 'e /e/',
    phonicsTip: '短元音 e + sk，和 chair（椅子）常一起考！'
  },
  {
    id: '4B-1-w07', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'chair', chinese: '椅子', ipa: '/tʃeə(r)/',
    chunks: ['ch', 'air'], phonicsPattern: 'ch /tʃ/ + air /eə/',
    phonicsTip: 'ch + air（空气）= 椅子！'
  },
  {
    id: '4B-1-w08', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'tidy', chinese: '整洁的；整齐的', ipa: '/ˈtaɪdi/',
    chunks: ['ti', 'dy'], phonicsPattern: '开音节 i /aɪ/',
    phonicsTip: '两拍 ti · dy，保持教室整洁 keep the classroom tidy！'
  },
  {
    id: '4B-1-w09', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'window', chinese: '窗户', ipa: '/ˈwɪndəʊ/',
    chunks: ['win', 'dow'], phonicsPattern: 'ow /əʊ/',
    phonicsTip: '两拍 win · dow，结尾 ow 读 /əʊ/！'
  },
  {
    id: '4B-1-w10', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'door', chinese: '门', ipa: '/dɔː(r)/',
    chunks: ['d', 'oor'], phonicsPattern: 'oor /ɔː/',
    phonicsTip: 'd + oor，和地板 floor 押韵！'
  },
  {
    id: '4B-1-p01', bookId: '4B', unitNumber: 1, kind: 'phrase',
    english: 'turn off', chinese: '关掉（灯、电器等）',
    chunks: ['turn', 'off'],
    phonicsTip: 'turn（ur /ɜː/）+ off（双 f）= 关掉；打开是 turn on！'
  },
  {
    id: '4B-1-p02', bookId: '4B', unitNumber: 1, kind: 'phrase',
    english: 'hurry up', chinese: '快点；赶快',
    chunks: ['hurry', 'up'],
    phonicsTip: 'hurry（双 r）+ up = 快点！'
  },
  {
    id: '4B-1-s01', bookId: '4B', unitNumber: 1, kind: 'sentence',
    english: 'Please turn off the lights.', chinese: '请关灯。',
    chunks: ['Please', 'turn', 'off', 'the', 'lights.'],
    phonicsTip: '礼貌祈使句 Please + 动词原形，别漏 off 的双 f！'
  },

  // ==================== 4B Unit 2 Family rules ====================
  {
    id: '4B-2-w01', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'understand', chinese: '懂；理解', ipa: '/ˌʌndəˈstænd/',
    chunks: ['un', 'der', 'stand'], phonicsPattern: '合成词',
    phonicsTip: 'under（在下面）+ stand（站立）= 理解！'
  },
  {
    id: '4B-2-w02', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'homework', chinese: '家庭作业', ipa: '/ˈhəʊmwɜːk/',
    chunks: ['home', 'work'], phonicsPattern: '合成词 + or /ɜː/',
    phonicsTip: 'home（家）+ work（工作）= 家庭作业，不可数不加 s！'
  },
  {
    id: '4B-2-w03', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'first', chinese: '首先；第一', ipa: '/fɜːst/',
    chunks: ['f', 'ir', 'st'], phonicsPattern: 'ir /ɜː/',
    phonicsTip: 'R控元音 ir 读 /ɜː/，先做作业 do homework first！'
  },
  {
    id: '4B-2-w04', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'safe', chinese: '安全的', ipa: '/seɪf/',
    chunks: ['s', 'a', 'fe'], phonicsPattern: 'a_e /eɪ/',
    phonicsTip: '魔法静音 e 让 a 读字母名 /eɪ/！'
  },
  {
    id: '4B-2-w05', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'wash', chinese: '洗', ipa: '/wɒʃ/',
    chunks: ['w', 'a', 'sh'], phonicsPattern: 'sh /ʃ/',
    phonicsTip: 'w 后面的 a 读 /ɒ/ + sh 读 /ʃ/！'
  },
  {
    id: '4B-2-w06', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'loud', chinese: '吵闹的；大声的', ipa: '/laʊd/',
    chunks: ['l', 'ou', 'd'], phonicsPattern: 'ou /aʊ/',
    phonicsTip: 'ou 张大嘴读 /aʊ/，和云 cloud 押韵！'
  },
  {
    id: '4B-2-w07', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'bedroom', chinese: '卧室', ipa: '/ˈbedruːm/',
    chunks: ['bed', 'room'], phonicsPattern: '合成词',
    phonicsTip: 'bed（床）+ room（房间）= 卧室！'
  },
  {
    id: '4B-2-w08', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'kitchen', chinese: '厨房', ipa: '/ˈkɪtʃɪn/',
    chunks: ['kit', 'chen'], phonicsPattern: 'ch /tʃ/',
    phonicsTip: '两拍 kit · chen，注意中间的 t 不能漏！'
  },
  {
    id: '4B-2-w09', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'study', chinese: '书房；学习', ipa: '/ˈstʌdi/',
    chunks: ['stu', 'dy'], phonicsPattern: 'u /ʌ/',
    phonicsTip: '两拍 stu · dy，既可以表示“书房”也可以表示“学习”！'
  },
  {
    id: '4B-2-w10', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'bathroom', chinese: '浴室；洗手间', ipa: '/ˈbɑːθruːm/',
    chunks: ['bath', 'room'], phonicsPattern: 'th /θ/ + oo /uː/',
    phonicsTip: 'bath（洗澡）+ room（房间）= 浴室！'
  },
  {
    id: '4B-2-p01', bookId: '4B', unitNumber: 2, kind: 'phrase',
    english: 'living room', chinese: '客厅',
    chunks: ['living', 'room'],
    phonicsTip: 'living 和 room 中间有空格，不要连成一词！'
  },
  {
    id: '4B-2-p02', bookId: '4B', unitNumber: 2, kind: 'phrase',
    english: 'watch TV', chinese: '看电视',
    chunks: ['watch', 'TV'],
    phonicsTip: 'watch 中间有 t，TV 两个字母都大写！'
  },
  {
    id: '4B-2-s01', bookId: '4B', unitNumber: 2, kind: 'sentence',
    english: 'Do your homework first.', chinese: '先写你的家庭作业。',
    chunks: ['Do', 'your', 'homework', 'first.'],
    phonicsTip: 'homework 不可数，绝不能加 s！'
  },

  // ==================== 4B Unit 3 Time for school ====================
  {
    id: '4B-3-w01', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'schedule', chinese: '日程表；时间表', ipa: '/ˈskedʒuːl/',
    chunks: ['sche', 'dule'], phonicsPattern: 'sch /sk/',
    phonicsTip: '两拍 sche · dule，记成 school 的开头 sch！'
  },
  {
    id: '4B-3-w02', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'lunch', chinese: '午餐', ipa: '/lʌntʃ/',
    chunks: ['l', 'u', 'nch'], phonicsPattern: 'ch /tʃ/',
    phonicsTip: '短元音 u + nch，三餐前通常不加 the！'
  },
  {
    id: '4B-3-w03', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'dinner', chinese: '晚餐；正餐', ipa: '/ˈdɪnə(r)/',
    chunks: ['din', 'ner'], phonicsPattern: '双写 nn + er /ə/',
    phonicsTip: '两拍 din · ner，晚餐丰盛有两个 n！'
  },
  {
    id: '4B-3-w04', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'music', chinese: '音乐（课）', ipa: '/ˈmjuːzɪk/',
    chunks: ['mu', 'sic'], phonicsPattern: '两音节',
    phonicsTip: '两拍 mu · sic，音乐课 music class！'
  },
  {
    id: '4B-3-w05', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'follow', chinese: '遵循；听从', ipa: '/ˈfɒləʊ/',
    chunks: ['fol', 'low'], phonicsPattern: '双写 ll + ow /əʊ/',
    phonicsTip: '两拍 fol · low，中间双写 l，结尾 ow 读 /əʊ/！'
  },
  {
    id: '4B-3-p01', bookId: '4B', unitNumber: 3, kind: 'phrase',
    english: 'get up', chinese: '起床',
    chunks: ['get', 'up'],
    phonicsTip: '固定动词短语 get up！'
  },
  {
    id: '4B-3-p02', bookId: '4B', unitNumber: 3, kind: 'phrase',
    english: 'go to school', chinese: '去上学',
    chunks: ['go', 'to', 'school'],
    phonicsTip: '高频防漏介词：go 和 school 之间一定有 to！'
  },
  {
    id: '4B-3-p03', bookId: '4B', unitNumber: 3, kind: 'phrase',
    english: 'go to bed', chinese: '去睡觉',
    chunks: ['go', 'to', 'bed'],
    phonicsTip: '固定搭配 go to bed，中间不加 the！'
  },
  {
    id: '4B-3-s01', bookId: '4B', unitNumber: 3, kind: 'sentence',
    english: "It's time to get up.", chinese: '该起床了。',
    chunks: ["It's", 'time', 'to', 'get', 'up.'],
    phonicsTip: '易混考点：It\'s time to + 动词（get up），It\'s time for + 名词（breakfast）！'
  },
  {
    id: '4B-3-s02', bookId: '4B', unitNumber: 3, kind: 'sentence',
    english: "It's time for English class.", chinese: '该上英语课了。',
    chunks: ["It's", 'time', 'for', 'English', 'class.'],
    phonicsTip: '名词短语 English class 前必须用介词 for，且 English 大写！'
  },

  // ==================== 4B Unit 4 Going shopping ====================
  {
    id: '4B-4-w01', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'clothes', chinese: '衣服；服装', ipa: '/kləʊðz/',
    chunks: ['cl', 'o', 'thes'], phonicsPattern: 'th /ð/',
    phonicsTip: '易错词！总是复数形式，中间别忘字母 e（clo-thes）！'
  },
  {
    id: '4B-4-w02', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'skirt', chinese: '短裙', ipa: '/skɜːt/',
    chunks: ['sk', 'ir', 't'], phonicsPattern: 'ir /ɜː/',
    phonicsTip: 'sk + ir（读 /ɜː/）+ t！'
  },
  {
    id: '4B-4-w03', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'jacket', chinese: '夹克衫', ipa: '/ˈdʒækɪt/',
    chunks: ['ja', 'cket'], phonicsPattern: 'ck /k/',
    phonicsTip: 'ja + ck（读 /k/）+ et！'
  },
  {
    id: '4B-4-w04', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'shorts', chinese: '短裤', ipa: '/ʃɔːts/',
    chunks: ['sh', 'or', 'ts'], phonicsPattern: 'sh /ʃ/ + or /ɔː/',
    phonicsTip: '短裤有两条裤腿，永远加 s（和 pants 一样）！'
  },
  {
    id: '4B-4-w05', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'pants', chinese: '裤子', ipa: '/pænts/',
    chunks: ['p', 'a', 'nts'], phonicsPattern: '复数名词',
    phonicsTip: '裤子常以复数 pants 出现，搭配 are / these！'
  },
  {
    id: '4B-4-w06', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'expensive', chinese: '昂贵的', ipa: '/ɪkˈspensɪv/',
    chunks: ['ex', 'pen', 'sive'], phonicsPattern: '三音节',
    phonicsTip: '三拍 ex · pen · sive，中间藏着钢笔 pen！'
  },
  {
    id: '4B-4-w07', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'cheap', chinese: '便宜的', ipa: '/tʃiːp/',
    chunks: ['ch', 'ea', 'p'], phonicsPattern: 'ch /tʃ/ + ea /iː/',
    phonicsTip: 'ch + ea（读长音 /iː/）+ p，反义词 expensive！'
  },
  {
    id: '4B-4-w08', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'pretty', chinese: '漂亮的', ipa: '/ˈprɪti/',
    chunks: ['pret', 'ty'], phonicsPattern: '双写 tt',
    phonicsTip: '两拍 pret · ty，注意中间双写 t！'
  },
  {
    id: '4B-4-s01', bookId: '4B', unitNumber: 4, kind: 'sentence',
    english: 'How much is this skirt?', chinese: '这条短裙多少钱？',
    chunks: ['How', 'much', 'is', 'this', 'skirt?'],
    phonicsTip: '问单件物品价格用 How much is...，问裤子/袜子等复数用 How much are...'
  },
  {
    id: '4B-4-s02', bookId: '4B', unitNumber: 4, kind: 'sentence',
    english: 'Can I try it on?', chinese: '我可以试穿一下吗？',
    chunks: ['Can', 'I', 'try', 'it', 'on?'],
    phonicsTip: '代词 it/them 必须夹在 try 和 on 中间（不能说 try on it）！'
  },

  // ==================== 4B Unit 5 Farms and us ====================
  {
    id: '4B-5-w01', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'horse', chinese: '马', ipa: '/hɔːs/',
    chunks: ['h', 'or', 'se'], phonicsPattern: 'or /ɔː/',
    phonicsTip: 'or 读长音 /ɔː/，别和房子 house（ou）写混！'
  },
  {
    id: '4B-5-w02', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'cow', chinese: '奶牛', ipa: '/kaʊ/',
    chunks: ['c', 'ow'], phonicsPattern: 'ow /aʊ/',
    phonicsTip: 'c + ow（张大嘴读 /aʊ/）！'
  },
  {
    id: '4B-5-w03', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'sheep', chinese: '绵羊', ipa: '/ʃiːp/',
    chunks: ['sh', 'ee', 'p'], phonicsPattern: 'sh /ʃ/ + ee /iː/',
    phonicsTip: '超级考点！绵羊单复数同形（one sheep, ten sheep，绝不加 s）！'
  },
  {
    id: '4B-5-w04', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'hen', chinese: '母鸡', ipa: '/hen/',
    chunks: ['h', 'e', 'n'], phonicsPattern: 'e /e/',
    phonicsTip: '短元音 e 读 /e/，复数 hens！'
  },
  {
    id: '4B-5-w05', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'carrot', chinese: '胡萝卜', ipa: '/ˈkærət/',
    chunks: ['car', 'rot'], phonicsPattern: '双写 rr',
    phonicsTip: 'car（汽车）+ rot，小汽车运胡萝卜，注意双写 r！'
  },
  {
    id: '4B-5-w06', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'tomato', chinese: '西红柿', ipa: '/təˈmɑːtəʊ/',
    chunks: ['to', 'ma', 'to'], phonicsPattern: '复数 +es',
    phonicsTip: '三拍 to · ma · to，有生命以 o 结尾复数加 es → tomatoes！'
  },
  {
    id: '4B-5-w07', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'potato', chinese: '土豆', ipa: '/pəˈteɪtəʊ/',
    chunks: ['po', 'ta', 'to'], phonicsPattern: '复数 +es',
    phonicsTip: '三拍 po · ta · to，和 tomato 一样复数加 es → potatoes！'
  },
  {
    id: '4B-5-p01', bookId: '4B', unitNumber: 5, kind: 'phrase',
    english: 'green beans', chinese: '豆角；四季豆',
    chunks: ['green', 'beans'],
    phonicsTip: '豆角论根很多，bean 记得加复数 s！'
  },
  {
    id: '4B-5-s01', bookId: '4B', unitNumber: 5, kind: 'sentence',
    english: 'Are these carrots? Yes, they are.', chinese: '这些是胡萝卜吗？是的，它们是。',
    chunks: ['Are', 'these', 'carrots?', 'Yes,', 'they', 'are.'],
    phonicsTip: '问 Are these/those...? 回答必须用 they（不能用 these/those）！'
  },

  // ==================== 4B Unit 6 From farm to table ====================
  {
    id: '4B-6-w01', bookId: '4B', unitNumber: 6, kind: 'word',
    english: 'table', chinese: '桌子；餐桌', ipa: '/ˈteɪbl/',
    chunks: ['ta', 'ble'], phonicsPattern: 'ble /bl/',
    phonicsTip: '两拍 ta · ble，从农场到餐桌 from farm to table！'
  },
  {
    id: '4B-6-w02', bookId: '4B', unitNumber: 6, kind: 'word',
    english: 'food', chinese: '食物', ipa: '/fuːd/',
    chunks: ['f', 'oo', 'd'], phonicsPattern: 'oo /uː/',
    phonicsTip: '双 o 读长音 /uː/，不可数名词！'
  },
  {
    id: '4B-6-w03', bookId: '4B', unitNumber: 6, kind: 'word',
    english: 'feed', chinese: '喂养', ipa: '/fiːd/',
    chunks: ['f', 'ee', 'd'], phonicsPattern: 'ee /iː/',
    phonicsTip: '双 e 读长音 /iː/，喂动物 feed the animals！'
  },
  {
    id: '4B-6-w04', bookId: '4B', unitNumber: 6, kind: 'word',
    english: 'pick', chinese: '采摘', ipa: '/pɪk/',
    chunks: ['p', 'i', 'ck'], phonicsPattern: 'ck /k/',
    phonicsTip: '短元音 i + ck 读 /k/，采摘苹果 pick apples！'
  },
  {
    id: '4B-6-w05', bookId: '4B', unitNumber: 6, kind: 'word',
    english: 'meal', chinese: '一餐；饭', ipa: '/miːl/',
    chunks: ['m', 'ea', 'l'], phonicsPattern: 'ea /iː/',
    phonicsTip: 'ea 读长音 /iː/，饭前洗手 before meals！'
  },
  {
    id: '4B-6-p01', bookId: '4B', unitNumber: 6, kind: 'phrase',
    english: 'from farm to table', chinese: '从农场到餐桌',
    chunks: ['from', 'farm', 'to', 'table'],
    phonicsTip: '固定结构 from A to B（从 A 到 B）！'
  },
  {
    id: '4B-6-s01', bookId: '4B', unitNumber: 6, kind: 'sentence',
    english: 'Where does milk come from?', chinese: '牛奶是从哪里来的？',
    chunks: ['Where', 'does', 'milk', 'come', 'from?'],
    phonicsTip: 'milk 是不可数名词视为三单，疑问助动词用 does，后面 come 用原形！'
  },
  {
    id: '4B-6-s02', bookId: '4B', unitNumber: 6, kind: 'sentence',
    english: 'It comes from cows.', chinese: '它来自奶牛。',
    chunks: ['It', 'comes', 'from', 'cows.'],
    phonicsTip: '主语 It 是三单，动词 come 尾巴要加 s → comes！'
  },
  {
    id: '4B-6-s03', bookId: '4B', unitNumber: 6, kind: 'sentence',
    english: 'Please wash your hands before meals.', chinese: '饭前请洗手。',
    chunks: ['Please', 'wash', 'your', 'hands', 'before', 'meals.'],
    phonicsTip: '两只手用 hands，before（在……之前）+ meals！'
  }
];

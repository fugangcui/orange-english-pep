import type { OrchardBadge, PhonicsRule } from '../types';

export const PHONICS_RULES: PhonicsRule[] = [
  {
    id: 'ph-ae',
    pattern: 'a_e',
    sound: '/eɪ/',
    category: '长元音魔法e',
    mnemonic: '末尾不发音的魔法 e，施法让前面的 a 喊出自己字母名 /eɪ/！',
    examples: [
      { word: 'cake', cn: '蛋糕', chunks: ['c', 'a', 'ke'] },
      { word: 'face', cn: '脸', chunks: ['f', 'a', 'ce'] },
      { word: 'lake', cn: '湖泊', chunks: ['l', 'a', 'ke'] }
    ]
  },
  {
    id: 'ph-ie',
    pattern: 'i_e',
    sound: '/aɪ/',
    category: '长元音魔法e',
    mnemonic: '末尾魔法静音 e，让前面的 i 大声读出字母名 /aɪ/！',
    examples: [
      { word: 'five', cn: '五', chunks: ['f', 'i', 've'] },
      { word: 'bike', cn: '自行车', chunks: ['b', 'i', 'ke'] },
      { word: 'white', cn: '白色的', chunks: ['wh', 'i', 'te'] }
    ]
  },
  {
    id: 'ph-oe',
    pattern: 'o_e',
    sound: '/əʊ/',
    category: '长元音魔法e',
    mnemonic: '末尾魔法静音 e，让前面的 o 读出字母名 /əʊ/！',
    examples: [
      { word: 'nose', cn: '鼻子', chunks: ['n', 'o', 'se'] },
      { word: 'home', cn: '家', chunks: ['h', 'o', 'me'] },
      { word: 'note', cn: '笔记', chunks: ['n', 'o', 'te'] }
    ]
  },
  {
    id: 'ph-ee',
    pattern: 'ee',
    sound: '/iː/',
    category: '元音组合',
    mnemonic: '双胞胎 ee 嘴角微笑拉长读 /iː/！',
    examples: [
      { word: 'green', cn: '绿色', chunks: ['gr', 'ee', 'n'] },
      { word: 'sheep', cn: '绵羊', chunks: ['sh', 'ee', 'p'] },
      { word: 'beef', cn: '牛肉', chunks: ['b', 'ee', 'f'] }
    ]
  },
  {
    id: 'ph-ea',
    pattern: 'ea',
    sound: '/iː/ 或 /e/',
    category: '元音组合',
    mnemonic: '好朋友 ea 多数读长音 /iː/（teacher, clean），在 bread/head/weather 里读短音 /e/！',
    examples: [
      { word: 'teacher', cn: '老师', chunks: ['tea', 'cher'] },
      { word: 'bread', cn: '面包', chunks: ['br', 'ea', 'd'] },
      { word: 'weather', cn: '天气', chunks: ['wea', 'ther'] }
    ]
  },
  {
    id: 'ph-oo',
    pattern: 'oo',
    sound: '/uː/ 或 /ʊ/',
    category: '元音组合',
    mnemonic: '圆圆的双 o：在食物/房间里常拉长读 /uː/，在书/脚里短促读 /ʊ/！',
    examples: [
      { word: 'school', cn: '学校', chunks: ['sch', 'oo', 'l'] },
      { word: 'noodles', cn: '面条', chunks: ['noo', 'dles'] },
      { word: 'foot', cn: '脚', chunks: ['f', 'oo', 't'] }
    ]
  },
  {
    id: 'ph-ai-ay',
    pattern: 'ai / ay',
    sound: '/eɪ/',
    category: '元音组合',
    mnemonic: 'ai 喜欢住词中间（rainy, train），ay 喜欢站词尾巴（play, Monday），都读 /eɪ/！',
    examples: [
      { word: 'rainy', cn: '多雨的', chunks: ['rain', 'y'] },
      { word: 'train', cn: '火车', chunks: ['tr', 'ai', 'n'] },
      { word: 'Monday', cn: '星期一', chunks: ['Mon', 'day'] }
    ]
  },
  {
    id: 'ph-oa',
    pattern: 'oa',
    sound: '/əʊ/',
    category: '元音组合',
    mnemonic: '两个元音一起走，第一个 o 开口说话读 /əʊ/！',
    examples: [
      { word: 'boat', cn: '小船', chunks: ['b', 'oa', 't'] },
      { word: 'coat', cn: '外套', chunks: ['c', 'oa', 't'] },
      { word: 'road', cn: '道路', chunks: ['r', 'oa', 'd'] }
    ]
  },
  {
    id: 'ph-ou-ow',
    pattern: 'ou / ow',
    sound: '/aʊ/ 或 /əʊ/',
    category: '元音组合',
    mnemonic: 'ou/ow 像被针扎喊“嗷 /aʊ/”（house, brown），ow 在词尾常读 /əʊ/（window, yellow）！',
    examples: [
      { word: 'mouth', cn: '嘴巴', chunks: ['m', 'ou', 'th'] },
      { word: 'brown', cn: '棕色', chunks: ['br', 'ow', 'n'] },
      { word: 'window', cn: '窗户', chunks: ['win', 'dow'] }
    ]
  },
  {
    id: 'ph-ar',
    pattern: 'ar',
    sound: '/ɑː/',
    category: 'R控元音',
    mnemonic: 'R 控元音 ar 像看牙医张大嘴读“啊”/ɑː/！',
    examples: [
      { word: 'park', cn: '公园', chunks: ['p', 'ar', 'k'] },
      { word: 'scarf', cn: '围巾', chunks: ['sc', 'ar', 'f'] },
      { word: 'March', cn: '三月', chunks: ['M', 'ar', 'ch'] }
    ]
  },
  {
    id: 'ph-or',
    pattern: 'or',
    sound: '/ɔː/',
    category: 'R控元音',
    mnemonic: 'R 控元音 or 读圆圆的长音 /ɔː/！',
    examples: [
      { word: 'horse', cn: '马', chunks: ['h', 'or', 'se'] },
      { word: 'short', cn: '矮/短的', chunks: ['sh', 'or', 't'] },
      { word: 'morning', cn: '早晨', chunks: ['mor', 'ning'] }
    ]
  },
  {
    id: 'ph-er-ir-ur',
    pattern: 'er / ir / ur',
    sound: '/ɜː/ 或 /ə/',
    category: 'R控元音',
    mnemonic: '三兄弟 ir/ur 重读 /ɜː/（bird, nurse），词尾 er 轻读 /ə/（water, tiger）！',
    examples: [
      { word: 'bird', cn: '鸟', chunks: ['b', 'ir', 'd'] },
      { word: 'nurse', cn: '护士', chunks: ['n', 'ur', 'se'] },
      { word: 'water', cn: '水', chunks: ['wa', 'ter'] }
    ]
  },
  {
    id: 'ph-sh',
    pattern: 'sh',
    sound: '/ʃ/',
    category: '辅音组合',
    mnemonic: '食指放嘴边发出“嘘”的声音 /ʃ/！',
    examples: [
      { word: 'fish', cn: '鱼', chunks: ['f', 'i', 'sh'] },
      { word: 'sheep', cn: '绵羊', chunks: ['sh', 'ee', 'p'] },
      { word: 'wash', cn: '洗', chunks: ['w', 'a', 'sh'] }
    ]
  },
  {
    id: 'ph-ch',
    pattern: 'ch',
    sound: '/tʃ/',
    category: '辅音组合',
    mnemonic: '像小火车开动“吃吃吃”/tʃ/！',
    examples: [
      { word: 'chair', cn: '椅子', chunks: ['ch', 'air'] },
      { word: 'chicken', cn: '鸡肉', chunks: ['chi', 'cken'] },
      { word: 'China', cn: '中国', chunks: ['Chi', 'na'] }
    ]
  },
  {
    id: 'ph-th',
    pattern: 'th',
    sound: '/θ/ 或 /ð/',
    category: '辅音组合',
    mnemonic: '小舌尖轻轻探出来咬住吹气：清音（three, thin），浊音带振动（mother, brother）！',
    examples: [
      { word: 'three', cn: '三', chunks: ['th', 'r', 'ee'] },
      { word: 'mother', cn: '妈妈', chunks: ['mo', 'ther'] },
      { word: 'Thursday', cn: '星期四', chunks: ['Thurs', 'day'] }
    ]
  },
  {
    id: 'ph-ng-ck',
    pattern: 'ng / ck',
    sound: '/ŋ/ · /k/',
    category: '辅音组合',
    mnemonic: 'ng 鼻音像钟声“咚”，短元音后 ck 读清脆的 /k/！',
    examples: [
      { word: 'strong', cn: '强壮的', chunks: ['str', 'o', 'ng'] },
      { word: 'spring', cn: '春天', chunks: ['spr', 'i', 'ng'] },
      { word: 'duck', cn: '鸭子', chunks: ['d', 'u', 'ck'] }
    ]
  },
  {
    id: 'ph-ph-wh',
    pattern: 'ph / wh',
    sound: '/f/ · /w/',
    category: '辅音组合',
    mnemonic: 'ph 偷偷变身读 /f/（photo, elephant）；wh 常常读 /w/（where, white）！',
    examples: [
      { word: 'elephant', cn: '大象', chunks: ['el', 'e', 'phant'] },
      { word: 'photo', cn: '照片', chunks: ['pho', 'to'] },
      { word: 'white', cn: '白色', chunks: ['wh', 'i', 'te'] }
    ]
  },
  {
    id: 'ph-tion-ful',
    pattern: 'tion / ful',
    sound: '/ʃn/ · /fl/',
    category: '常见后缀',
    mnemonic: '认识常见长尾巴，超级长单词一秒砍成两段记！',
    examples: [
      { word: 'dictionary', cn: '词典', chunks: ['dic', 'tion', 'a', 'ry'] },
      { word: 'helpful', cn: '乐于助人的', chunks: ['help', 'ful'] },
      { word: 'beautiful', cn: '漂亮的', chunks: ['beau', 'ti', 'ful'] }
    ]
  }
];

export const ORCHARD_BADGES: OrchardBadge[] = [
  { id: 'badge-welcome', name: '小猫书桌启程', emoji: '🐱', desc: '欢迎来到喵喵英语乐园，和小猫搭子一起出发啦！', conditionText: '初始解锁', bgColor: '#FFE8D2' },
  { id: 'badge-first-session', name: '首次喵喵打卡', emoji: '⭐', desc: '完成了第一次英语闯关或家长听写打卡！', conditionText: '累计学习 ≥ 5 词', bgColor: '#FFF3C4' },
  { id: 'badge-phonics-master', name: '拼读小猫达人', emoji: '🎧', desc: '掌握 15 个以上词句，自然拼读拆音越来越溜！', conditionText: '掌握 ≥ 15 项', bgColor: '#DDF7EC' },
  { id: 'badge-error-slayer', name: '错词击掌克星', emoji: '🐾', desc: '把之前写错的词隔天独立写对了，和小老虎击个掌！', conditionText: '隔天攻克 ≥ 3 个历史错词', bgColor: '#FFE0EA' },
  { id: 'badge-streak-3', name: '三日暖窝小猫', emoji: '🌿', desc: '坚持 3 天按记忆曲线打卡，小脑袋越背越灵光！', conditionText: '累计打卡 ≥ 3 天', bgColor: '#E1F7E7' },
  { id: 'badge-streak-7', name: '七日布偶皇冠', emoji: '🏆', desc: '完成了 7 天记忆曲线大循环，单词真正记牢啦！', conditionText: '累计打卡 ≥ 7 天', bgColor: '#FFEAC2' },
  { id: 'badge-star-50', name: '小鱼干摘星手', emoji: '🐟', desc: '一共收集了 50 颗英语智慧星，小猫们都在给你鼓掌！', conditionText: '智慧星 ≥ 50', bgColor: '#EFE6FF' },
  { id: 'badge-custom-pro', name: '老师重点小助手', emoji: '📌', desc: '导入或标星了老师布置的专属重点词句！', conditionText: '添加自定义词句或标星', bgColor: '#DFF0FF' }
];

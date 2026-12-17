import type { StudyItem } from '../types';

// 人教版（一年级起点 / 新起点）一年级上册(1A)、下册(1B)、二年级上册(2A)、下册(2B) 核心单词、短语与句子
export const PEP_GRADE_1_2: StudyItem[] = [
  // ===== 1A (一年级上册) =====
  {
    id: '1A-1-1', bookId: '1A', unitNumber: 1, kind: 'word',
    english: 'book', chinese: '书', ipa: '/bʊk/',
    chunks: ['b', 'oo', 'k'], phonicsPattern: 'oo /ʊ/',
    phonicsTip: '双 o 读短音 /ʊ/，b + oo + k！'
  },
  {
    id: '1A-1-2', bookId: '1A', unitNumber: 1, kind: 'word',
    english: 'ruler', chinese: '尺子', ipa: '/ˈruːlə/',
    chunks: ['ru', 'ler'], phonicsPattern: 'er /ə/',
    phonicsTip: '两拍 ru · ler，词尾 er 轻读 /ə/！'
  },
  {
    id: '1A-1-3', bookId: '1A', unitNumber: 1, kind: 'word',
    english: 'schoolbag', chinese: '书包', ipa: '/ˈskuːlbæɡ/',
    chunks: ['school', 'bag'], phonicsPattern: 'oo /uː/',
    phonicsTip: 'school（学校）+ bag（包）合成书包！'
  },
  {
    id: '1A-2-1', bookId: '1A', unitNumber: 2, kind: 'word',
    english: 'nose', chinese: '鼻子', ipa: '/nəʊz/',
    chunks: ['n', 'o', 'se'], phonicsPattern: 'o_e /əʊ/',
    phonicsTip: '魔法静音 e 让前面的 o 读字母本音 /əʊ/！'
  },
  {
    id: '1A-2-2', bookId: '1A', unitNumber: 2, kind: 'word',
    english: 'mouth', chinese: '嘴巴', ipa: '/maʊθ/',
    chunks: ['m', 'ou', 'th'], phonicsPattern: 'ou /aʊ/ + th /θ/',
    phonicsTip: 'ou 读 /aʊ/，结尾 th 轻轻咬舌吹气！'
  },
  {
    id: '1A-3-1', bookId: '1A', unitNumber: 3, kind: 'word',
    english: 'panda', chinese: '熊猫', ipa: '/ˈpændə/',
    chunks: ['pan', 'da'], phonicsPattern: '两音节',
    phonicsTip: '节奏两拍 pan · da，超好记！'
  },
  {
    id: '1A-3-2', bookId: '1A', unitNumber: 3, kind: 'word',
    english: 'tiger', chinese: '老虎', ipa: '/ˈtaɪɡə/',
    chunks: ['ti', 'ger'], phonicsPattern: 'er /ə/',
    phonicsTip: 'ti + ger，i 读字母名 /aɪ/！'
  },
  {
    id: '1A-4-1', bookId: '1A', unitNumber: 4, kind: 'word',
    english: 'seven', chinese: '七', ipa: '/ˈsevn/',
    chunks: ['se', 'ven'], phonicsPattern: '两音节',
    phonicsTip: '两拍 se · ven，里面有两个 e！'
  },
  {
    id: '1A-4-2', bookId: '1A', unitNumber: 4, kind: 'word',
    english: 'nine', chinese: '九', ipa: '/naɪn/',
    chunks: ['n', 'i', 'ne'], phonicsPattern: 'i_e /aɪ/',
    phonicsTip: '魔法静音 e 让 i 读字母名 /aɪ/！'
  },
  {
    id: '1A-5-1', bookId: '1A', unitNumber: 5, kind: 'word',
    english: 'black', chinese: '黑色的', ipa: '/blæk/',
    chunks: ['bl', 'a', 'ck'], phonicsPattern: 'ck /k/',
    phonicsTip: 'bl + 短音 a + 好朋友 ck /k/！'
  },
  {
    id: '1A-5-2', bookId: '1A', unitNumber: 5, kind: 'word',
    english: 'green', chinese: '绿色的', ipa: '/ɡriːn/',
    chunks: ['gr', 'ee', 'n'], phonicsPattern: 'ee /iː/',
    phonicsTip: 'gr + 双 e 长音 /iː/ + n！'
  },
  {
    id: '1A-6-1', bookId: '1A', unitNumber: 6, kind: 'word',
    english: 'apple', chinese: '苹果', ipa: '/ˈæpl/',
    chunks: ['ap', 'ple'], phonicsPattern: '双 p',
    phonicsTip: 'ap · ple，中间有两个 p！'
  },
  {
    id: '1A-6-2', bookId: '1A', unitNumber: 6, kind: 'word',
    english: 'orange', chinese: '橙子', ipa: '/ˈɒrɪndʒ/',
    chunks: ['or', 'ange'], phonicsPattern: 'ge /dʒ/',
    phonicsTip: 'or + ange，小橘猫的颜色就是 orange！'
  },
  {
    id: '1A-6-3', bookId: '1A', unitNumber: 6, kind: 'sentence',
    english: 'I like apples.', chinese: '我喜欢苹果。',
    chunks: ['I', 'like', 'apples.'],
    phonicsTip: '表达喜欢一类水果时，apple 要加 s 变成复数 apples！'
  },
  {
    id: '1A-1-4', bookId: '1A', unitNumber: 1, kind: 'sentence',
    english: 'I have a pencil.', chinese: '我有一支铅笔。',
    chunks: ['I', 'have', 'a', 'pencil.'],
    phonicsTip: '单数可数名词 pencil 前面别漏掉冠词 a！'
  },

  // ===== 1B (一年级下册) =====
  {
    id: '1B-1-1', bookId: '1B', unitNumber: 1, kind: 'word',
    english: 'chair', chinese: '椅子', ipa: '/tʃeə/',
    chunks: ['ch', 'air'], phonicsPattern: 'ch /tʃ/ + air /eə/',
    phonicsTip: '小火车 ch + air！'
  },
  {
    id: '1B-1-2', bookId: '1B', unitNumber: 1, kind: 'word',
    english: 'under', chinese: '在……下面', ipa: '/ˈʌndə/',
    chunks: ['un', 'der'], phonicsPattern: 'er /ə/',
    phonicsTip: '两拍 un · der！'
  },
  {
    id: '1B-1-3', bookId: '1B', unitNumber: 1, kind: 'phrase',
    english: 'on the desk', chinese: '在课桌上',
    chunks: ['on', 'the', 'desk'],
    phonicsTip: '方位介词短语别漏 the！'
  },
  {
    id: '1B-2-1', bookId: '1B', unitNumber: 2, kind: 'word',
    english: 'light', chinese: '电灯', ipa: '/laɪt/',
    chunks: ['l', 'igh', 't'], phonicsPattern: 'igh /aɪ/',
    phonicsTip: 'igh 组合读 /aɪ/，gh 不发音！'
  },
  {
    id: '1B-2-2', bookId: '1B', unitNumber: 2, kind: 'word',
    english: 'behind', chinese: '在……后面', ipa: '/bɪˈhaɪnd/',
    chunks: ['be', 'hind'], phonicsPattern: 'i /aɪ/',
    phonicsTip: 'be + hind，i 读长音 /aɪ/！'
  },
  {
    id: '1B-3-1', bookId: '1B', unitNumber: 3, kind: 'word',
    english: 'plane', chinese: '飞机', ipa: '/pleɪn/',
    chunks: ['pl', 'a', 'ne'], phonicsPattern: 'a_e /eɪ/',
    phonicsTip: 'pl + 魔法静音 e 让 a 读 /eɪ/！'
  },
  {
    id: '1B-3-2', bookId: '1B', unitNumber: 3, kind: 'word',
    english: 'train', chinese: '火车', ipa: '/treɪn/',
    chunks: ['tr', 'ai', 'n'], phonicsPattern: 'ai /eɪ/',
    phonicsTip: 'tr + ai（读字母 A 本音 /eɪ/）+ n！'
  },
  {
    id: '1B-4-1', bookId: '1B', unitNumber: 4, kind: 'word',
    english: 'chicken', chinese: '鸡肉', ipa: '/ˈtʃɪkɪn/',
    chunks: ['chi', 'cken'], phonicsPattern: 'ch /tʃ/ + ck /k/',
    phonicsTip: 'chi + cken，中间 ck 读 /k/！'
  },
  {
    id: '1B-4-2', bookId: '1B', unitNumber: 4, kind: 'word',
    english: 'hungry', chinese: '饥饿的', ipa: '/ˈhʌŋɡri/',
    chunks: ['hun', 'gry'], phonicsPattern: '两音节',
    phonicsTip: 'hun + gry，结尾 y 读 /i/！'
  },
  {
    id: '1B-5-1', bookId: '1B', unitNumber: 5, kind: 'word',
    english: 'water', chinese: '水', ipa: '/ˈwɔːtə/',
    chunks: ['wa', 'ter'], phonicsPattern: 'er /ə/',
    phonicsTip: 'wa · ter 两拍！'
  },
  {
    id: '1B-5-2', bookId: '1B', unitNumber: 5, kind: 'word',
    english: 'thirsty', chinese: '口渴的', ipa: '/ˈθɜːsti/',
    chunks: ['thir', 'sty'], phonicsPattern: 'th /θ/ + ir /ɜː/',
    phonicsTip: '咬舌音 th + ir /ɜː/ + sty！'
  },
  {
    id: '1B-6-1', bookId: '1B', unitNumber: 6, kind: 'word',
    english: 'shirt', chinese: '衬衫', ipa: '/ʃɜːt/',
    chunks: ['sh', 'ir', 't'], phonicsPattern: 'sh /ʃ/ + ir /ɜː/',
    phonicsTip: 'sh + R控元音 ir /ɜː/ + t！'
  },
  {
    id: '1B-6-2', bookId: '1B', unitNumber: 6, kind: 'word',
    english: 'dress', chinese: '连衣裙', ipa: '/dres/',
    chunks: ['dr', 'e', 'ss'], phonicsPattern: '双 s',
    phonicsTip: 'dr + 短音 e + 双 s！'
  },
  {
    id: '1B-6-3', bookId: '1B', unitNumber: 6, kind: 'word',
    english: 'shorts', chinese: '短裤', ipa: '/ʃɔːts/',
    chunks: ['sh', 'or', 'ts'], phonicsPattern: 'sh /ʃ/ + or /ɔː/',
    phonicsTip: '两条裤腿，所以 shorts 必须加复数 s！'
  },
  {
    id: '1B-5-3', bookId: '1B', unitNumber: 5, kind: 'sentence',
    english: 'I want some juice.', chinese: '我想要一些果汁。',
    chunks: ['I', 'want', 'some', 'juice.'],
    phonicsTip: 'juice 是不可数名词，后面不能加 s！'
  },

  // ===== 2A (二年级上册) =====
  {
    id: '2A-1-1', bookId: '2A', unitNumber: 1, kind: 'word',
    english: 'father', chinese: '爸爸', ipa: '/ˈfɑːðə/',
    chunks: ['fa', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: 'fa + ther，家人词尾全是 ther！'
  },
  {
    id: '2A-1-2', bookId: '2A', unitNumber: 1, kind: 'word',
    english: 'mother', chinese: '妈妈', ipa: '/ˈmʌðə/',
    chunks: ['mo', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: 'mo + ther，o 读短音 /ʌ/！'
  },
  {
    id: '2A-1-3', bookId: '2A', unitNumber: 1, kind: 'word',
    english: 'brother', chinese: '兄弟', ipa: '/ˈbrʌðə/',
    chunks: ['bro', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: 'bro + ther！'
  },
  {
    id: '2A-2-1', bookId: '2A', unitNumber: 2, kind: 'word',
    english: 'friend', chinese: '朋友', ipa: '/frend/',
    chunks: ['fri', 'end'], phonicsPattern: 'ie /e/',
    phonicsTip: 'fri + end（记成“朋友在一起直到最后 end”），绝不会拼错 ie！'
  },
  {
    id: '2A-2-2', bookId: '2A', unitNumber: 2, kind: 'word',
    english: 'classmate', chinese: '同班同学', ipa: '/ˈklɑːsmeɪt/',
    chunks: ['class', 'mate'], phonicsPattern: 'a_e /eɪ/',
    phonicsTip: 'class（班级）+ mate（伙伴，魔法 e）= 同班同学！'
  },
  {
    id: '2A-2-3', bookId: '2A', unitNumber: 2, kind: 'sentence',
    english: 'What does she look like?', chinese: '她长什么样子？',
    chunks: ['What', 'does', 'she', 'look', 'like?'],
    phonicsTip: '主语是 she（三单），助动词用 does，动词 look 用原形！'
  },
  {
    id: '2A-3-1', bookId: '2A', unitNumber: 3, kind: 'word',
    english: 'hand', chinese: '手', ipa: '/hænd/',
    chunks: ['h', 'a', 'nd'], phonicsPattern: '短元音 a',
    phonicsTip: 'h + 短音 a /æ/ + nd！'
  },
  {
    id: '2A-3-2', bookId: '2A', unitNumber: 3, kind: 'word',
    english: 'foot', chinese: '脚', ipa: '/fʊt/',
    chunks: ['f', 'oo', 't'], phonicsPattern: 'oo /ʊ/',
    phonicsTip: '双 o 读短音 /ʊ/，复数是 feet！'
  },
  {
    id: '2A-4-1', bookId: '2A', unitNumber: 4, kind: 'word',
    english: 'bedroom', chinese: '卧室', ipa: '/ˈbedruːm/',
    chunks: ['bed', 'room'], phonicsPattern: 'oo /uː/',
    phonicsTip: 'bed（床）+ room（房间）！'
  },
  {
    id: '2A-4-2', bookId: '2A', unitNumber: 4, kind: 'phrase',
    english: 'living room', chinese: '客厅',
    chunks: ['living', 'room'],
    phonicsTip: '中间有空格哦：living + room！'
  },
  {
    id: '2A-4-3', bookId: '2A', unitNumber: 4, kind: 'word',
    english: 'kitchen', chinese: '厨房', ipa: '/ˈkɪtʃɪn/',
    chunks: ['kit', 'chen'], phonicsPattern: 'ch /tʃ/',
    phonicsTip: 'kit · chen，别漏字母 t！'
  },
  {
    id: '2A-5-1', bookId: '2A', unitNumber: 5, kind: 'word',
    english: 'bread', chinese: '面包', ipa: '/bred/',
    chunks: ['br', 'ea', 'd'], phonicsPattern: 'ea /e/',
    phonicsTip: 'ea 读短音 /e/，和 head 是好朋友！'
  },
  {
    id: '2A-5-2', bookId: '2A', unitNumber: 5, kind: 'word',
    english: 'fork', chinese: '叉子', ipa: '/fɔːk/',
    chunks: ['f', 'or', 'k'], phonicsPattern: 'or /ɔː/',
    phonicsTip: 'f + R控元音 or /ɔː/ + k！'
  },
  {
    id: '2A-6-1', bookId: '2A', unitNumber: 6, kind: 'word',
    english: 'breakfast', chinese: '早餐', ipa: '/ˈbrekfəst/',
    chunks: ['break', 'fast'], phonicsPattern: 'ea /e/',
    phonicsTip: 'break + fast，每天早上的第一顿！'
  },
  {
    id: '2A-6-2', bookId: '2A', unitNumber: 6, kind: 'sentence',
    english: 'Dinner is ready!', chinese: '晚餐准备好了！',
    chunks: ['Dinner', 'is', 'ready!'],
    phonicsTip: 'ready 里的 ea 读短音 /e/！'
  },

  // ===== 2B (二年级下册) =====
  {
    id: '2B-1-1', bookId: '2B', unitNumber: 1, kind: 'word',
    english: 'spring', chinese: '春天', ipa: '/sprɪŋ/',
    chunks: ['spr', 'i', 'ng'], phonicsPattern: 'ng /ŋ/',
    phonicsTip: 'spr + 短音 i + 鼻音 ng！'
  },
  {
    id: '2B-1-2', bookId: '2B', unitNumber: 1, kind: 'word',
    english: 'summer', chinese: '夏天', ipa: '/ˈsʌmə/',
    chunks: ['sum', 'mer'], phonicsPattern: '双 m + er /ə/',
    phonicsTip: 'sum · mer，注意中间有两个 m！'
  },
  {
    id: '2B-1-3', bookId: '2B', unitNumber: 1, kind: 'word',
    english: 'winter', chinese: '冬天', ipa: '/ˈwɪntə/',
    chunks: ['win', 'ter'], phonicsPattern: 'er /ə/',
    phonicsTip: 'win（胜利）+ ter = 冬天！'
  },
  {
    id: '2B-2-1', bookId: '2B', unitNumber: 2, kind: 'word',
    english: 'sunny', chinese: '晴朗的', ipa: '/ˈsʌni/',
    chunks: ['sun', 'ny'], phonicsPattern: '双 n',
    phonicsTip: '太阳 sun 双写 n 再加 y！'
  },
  {
    id: '2B-2-2', bookId: '2B', unitNumber: 2, kind: 'word',
    english: 'rainy', chinese: '下雨的', ipa: '/ˈreɪni/',
    chunks: ['rain', 'y'], phonicsPattern: 'ai /eɪ/',
    phonicsTip: 'rain（ai 读 /eɪ/）加 y！'
  },
  {
    id: '2B-2-3', bookId: '2B', unitNumber: 2, kind: 'word',
    english: 'snowy', chinese: '下雪的', ipa: '/ˈsnəʊi/',
    chunks: ['snow', 'y'], phonicsPattern: 'ow /əʊ/',
    phonicsTip: 'snow（ow 读 /əʊ/）加 y！'
  },
  {
    id: '2B-3-1', bookId: '2B', unitNumber: 3, kind: 'phrase',
    english: 'fly a kite', chinese: '放风筝',
    chunks: ['fly', 'a', 'kite'],
    phonicsTip: 'kite 是魔法静音 e（i_e /aɪ/），中间别漏冠词 a！'
  },
  {
    id: '2B-3-2', bookId: '2B', unitNumber: 3, kind: 'phrase',
    english: 'ride a bike', chinese: '骑自行车',
    chunks: ['ride', 'a', 'bike'],
    phonicsTip: 'ride 和 bike 都是 i_e 魔法静音 e！'
  },
  {
    id: '2B-3-3', bookId: '2B', unitNumber: 3, kind: 'phrase',
    english: 'make a snowman', chinese: '堆雪人',
    chunks: ['make', 'a', 'snowman'],
    phonicsTip: 'make（a_e）+ a + snowman！'
  },
  {
    id: '2B-4-1', bookId: '2B', unitNumber: 4, kind: 'word',
    english: 'teacher', chinese: '老师', ipa: '/ˈtiːtʃə/',
    chunks: ['tea', 'cher'], phonicsPattern: 'ea /iː/ + ch /tʃ/',
    phonicsTip: 'tea + cher！'
  },
  {
    id: '2B-4-2', bookId: '2B', unitNumber: 4, kind: 'word',
    english: 'doctor', chinese: '医生', ipa: '/ˈdɒktə/',
    chunks: ['doc', 'tor'], phonicsPattern: 'or /ə/',
    phonicsTip: '结尾是 or 不是 er！'
  },
  {
    id: '2B-5-1', bookId: '2B', unitNumber: 5, kind: 'word',
    english: 'library', chinese: '图书馆', ipa: '/ˈlaɪbrəri/',
    chunks: ['li', 'bra', 'ry'], phonicsPattern: '三音节拼读',
    phonicsTip: '三拍 li · bra · ry，别漏中间的 r！'
  },
  {
    id: '2B-5-2', bookId: '2B', unitNumber: 5, kind: 'word',
    english: 'park', chinese: '公园', ipa: '/pɑːk/',
    chunks: ['p', 'ar', 'k'], phonicsPattern: 'ar /ɑː/',
    phonicsTip: 'R控元音 ar 读 /ɑː/！'
  },
  {
    id: '2B-6-1', bookId: '2B', unitNumber: 6, kind: 'word',
    english: 'shoes', chinese: '鞋子', ipa: '/ʃuːz/',
    chunks: ['sh', 'oe', 's'], phonicsPattern: 'sh /ʃ/',
    phonicsTip: '鞋子一双两只，常以复数 shoes 出现！'
  },
  {
    id: '2B-6-2', bookId: '2B', unitNumber: 6, kind: 'sentence',
    english: 'It is sunny today.', chinese: '今天天气晴朗。',
    chunks: ['It', 'is', 'sunny', 'today.'],
    phonicsTip: '描述天气用主语 It is + 天气形容词！'
  }
];

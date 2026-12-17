import type { BookId, BookInfo } from '../types';

export const PEP_BOOKS: BookInfo[] = [
  {
    id: '3A',
    grade: 3,
    semester: '上册',
    label: '三年级上册',
    shortLabel: '3上',
    color: '#FF832B',
    bgGradient: 'from-[#FFF2E4] to-[#FFE0C2]',
    units: [
      { bookId: '3A', unitNumber: 1, titleEn: 'Hello & Friends', titleCn: '文具与交朋友', emoji: '✏️' },
      { bookId: '3A', unitNumber: 2, titleEn: 'Colours', titleCn: '多彩的颜色', emoji: '🎨' },
      { bookId: '3A', unitNumber: 3, titleEn: 'Look at me!', titleCn: '身体部位', emoji: '👀' },
      { bookId: '3A', unitNumber: 4, titleEn: 'We love animals', titleCn: '奇妙的动物', emoji: '🐼' },
      { bookId: '3A', unitNumber: 5, titleEn: 'Let’s eat!', titleCn: '食物与饮料', emoji: '🍰' },
      { bookId: '3A', unitNumber: 6, titleEn: 'Happy birthday!', titleCn: '数字与生日', emoji: '🎂' }
    ]
  },
  {
    id: '3B',
    grade: 3,
    semester: '下册',
    label: '三年级下册',
    shortLabel: '3下',
    color: '#24B47E',
    bgGradient: 'from-[#E8FBF2] to-[#CBF4E2]',
    units: [
      { bookId: '3B', unitNumber: 1, titleEn: 'Welcome back!', titleCn: '国家与校园人物', emoji: '🌍' },
      { bookId: '3B', unitNumber: 2, titleEn: 'My family', titleCn: '我的家人', emoji: '👨‍👩‍👧' },
      { bookId: '3B', unitNumber: 3, titleEn: 'At the zoo', titleCn: '动物外貌特征', emoji: '🦒' },
      { bookId: '3B', unitNumber: 4, titleEn: 'Where is my car?', titleCn: '方位与玩具', emoji: '🚗' },
      { bookId: '3B', unitNumber: 5, titleEn: 'Do you like pears?', titleCn: '美味水果', emoji: '🍓' },
      { bookId: '3B', unitNumber: 6, titleEn: 'How many?', titleCn: '数字 11~20', emoji: '🔢' }
    ]
  },
  {
    id: '4A',
    grade: 4,
    semester: '上册',
    label: '四年级上册',
    shortLabel: '4上',
    color: '#4A90E2',
    bgGradient: 'from-[#EAF4FF] to-[#D1E8FF]',
    units: [
      { bookId: '4A', unitNumber: 1, titleEn: 'My classroom', titleCn: '教室设施与清洁', emoji: '🏫' },
      { bookId: '4A', unitNumber: 2, titleEn: 'My schoolbag', titleCn: '书包与课本', emoji: '🎒' },
      { bookId: '4A', unitNumber: 3, titleEn: 'My friends', titleCn: '朋友性格与外貌', emoji: '🤝' },
      { bookId: '4A', unitNumber: 4, titleEn: 'My home', titleCn: '家居与房间', emoji: '🏡' },
      { bookId: '4A', unitNumber: 5, titleEn: 'Dinner’s ready', titleCn: '美食与餐具', emoji: '🍜' },
      { bookId: '4A', unitNumber: 6, titleEn: 'Meet my family!', titleCn: '亲戚与职业', emoji: '👩‍⚕️' }
    ]
  },
  {
    id: '4B',
    grade: 4,
    semester: '下册',
    label: '四年级下册',
    shortLabel: '4下',
    color: '#F59E0B',
    bgGradient: 'from-[#FFF8E1] to-[#FFE7A3]',
    units: [
      { bookId: '4B', unitNumber: 1, titleEn: 'My school', titleCn: '校园场馆与楼层', emoji: '📚' },
      { bookId: '4B', unitNumber: 2, titleEn: 'What time is it?', titleCn: '时间与日常作息', emoji: '⏰' },
      { bookId: '4B', unitNumber: 3, titleEn: 'Weather', titleCn: '天气与冷暖', emoji: '⛅' },
      { bookId: '4B', unitNumber: 4, titleEn: 'At the farm', titleCn: '农场蔬菜与动物', emoji: '🍅' },
      { bookId: '4B', unitNumber: 5, titleEn: 'My clothes', titleCn: '服装与穿戴', emoji: '👗' },
      { bookId: '4B', unitNumber: 6, titleEn: 'Shopping', titleCn: '购物与价格评价', emoji: '🛍️' }
    ]
  },
  {
    id: '5A',
    grade: 5,
    semester: '上册',
    label: '五年级上册',
    shortLabel: '5上',
    color: '#8B6CE3',
    bgGradient: 'from-[#F3EEFF] to-[#E0D4FF]',
    units: [
      { bookId: '5A', unitNumber: 1, titleEn: 'What’s he like?', titleCn: '人物性格与外貌', emoji: '🧑‍🏫' },
      { bookId: '5A', unitNumber: 2, titleEn: 'My week', titleCn: '星期与周末活动', emoji: '📅' },
      { bookId: '5A', unitNumber: 3, titleEn: 'What would you like?', titleCn: '饮食与口味评价', emoji: '🍔' },
      { bookId: '5A', unitNumber: 4, titleEn: 'What can you do?', titleCn: '才艺与文体活动', emoji: '🎵' },
      { bookId: '5A', unitNumber: 5, titleEn: 'There is a big bed', titleCn: '房间陈设与方位', emoji: '🪴' },
      { bookId: '5A', unitNumber: 6, titleEn: 'In a nature park', titleCn: '自然公园景物', emoji: '🏞️' }
    ]
  },
  {
    id: '5B',
    grade: 5,
    semester: '下册',
    label: '五年级下册',
    shortLabel: '5下',
    color: '#E85D75',
    bgGradient: 'from-[#FFF0F4] to-[#FFD6E2]',
    units: [
      { bookId: '5B', unitNumber: 1, titleEn: 'My day', titleCn: '日常作息短语', emoji: '🌅' },
      { bookId: '5B', unitNumber: 2, titleEn: 'My favourite season', titleCn: '四季与户外活动', emoji: '🌸' },
      { bookId: '5B', unitNumber: 3, titleEn: 'My school calendar', titleCn: '十二个月与节日', emoji: '🗓️' },
      { bookId: '5B', unitNumber: 4, titleEn: 'When is the art show?', titleCn: '序数词与日期', emoji: '🎨' },
      { bookId: '5B', unitNumber: 5, titleEn: 'Whose dog is it?', titleCn: '物主代词与动作', emoji: '🐶' },
      { bookId: '5B', unitNumber: 6, titleEn: 'Work quietly!', titleCn: '现在进行时与规则', emoji: '🤫' }
    ]
  },
  {
    id: '6A',
    grade: 6,
    semester: '上册',
    label: '六年级上册',
    shortLabel: '6上',
    color: '#0D9488',
    bgGradient: 'from-[#E6FAF8] to-[#C2F2EC]',
    units: [
      { bookId: '6A', unitNumber: 1, titleEn: 'How can I get there?', titleCn: '场所问路与指路', emoji: '🧭' },
      { bookId: '6A', unitNumber: 2, titleEn: 'Ways to go to school', titleCn: '交通方式与规则', emoji: '🚇' },
      { bookId: '6A', unitNumber: 3, titleEn: 'My weekend plan', titleCn: '周末计划(将来时)', emoji: '🎬' },
      { bookId: '6A', unitNumber: 4, titleEn: 'I have a pen pal', titleCn: '爱好与第三人称单数', emoji: '✉️' },
      { bookId: '6A', unitNumber: 5, titleEn: 'What does he do?', titleCn: '职业与理想', emoji: '👩‍🔬' },
      { bookId: '6A', unitNumber: 6, titleEn: 'How do you feel?', titleCn: '情绪与健康建议', emoji: '😊' }
    ]
  },
  {
    id: '6B',
    grade: 6,
    semester: '下册',
    label: '六年级下册',
    shortLabel: '6下',
    color: '#D97706',
    bgGradient: 'from-[#FEF3DF] to-[#FDE0B0]',
    units: [
      { bookId: '6B', unitNumber: 1, titleEn: 'How tall are you?', titleCn: '形容词比较级', emoji: '🦕' },
      { bookId: '6B', unitNumber: 2, titleEn: 'Last weekend', titleCn: '上周末(一般过去时)', emoji: '🛋️' },
      { bookId: '6B', unitNumber: 3, titleEn: 'Where did you go?', titleCn: '假期旅行(不规则过去式)', emoji: '🏕️' },
      { bookId: '6B', unitNumber: 4, titleEn: 'Then and now', titleCn: '过去与现在的校园', emoji: '⭐' },
      { bookId: '6B', unitNumber: 5, titleEn: 'Grammar Booster 1', titleCn: '小学高频易错词攻坚', emoji: '🔥' },
      { bookId: '6B', unitNumber: 6, titleEn: 'Grammar Booster 2', titleCn: '小学必背核心句型汇总', emoji: '🏆' }
    ]
  }
];

export function getBookById(id: BookId): BookInfo {
  return PEP_BOOKS.find((b) => b.id === id) ?? PEP_BOOKS[3];
}

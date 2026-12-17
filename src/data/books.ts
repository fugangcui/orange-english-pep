import type { BookId, BookInfo } from '../types';

export const PEP_BOOKS: BookInfo[] = [
  // ===== 人教版新起点（一年级起点 · 1上 ~ 2下） =====
  {
    id: '1A',
    series: '人教版新起点（一年级起点）',
    edition: '新起点',
    grade: 1,
    semester: '上册',
    label: '一年级上册',
    shortLabel: '1上',
    color: '#F97316',
    bgGradient: 'from-[#FFF3E6] to-[#FFE1C4]',
    units: [
      { bookId: '1A', unitNumber: 1, titleEn: 'School', titleCn: '文具与学校', emoji: '🎒' },
      { bookId: '1A', unitNumber: 2, titleEn: 'Face', titleCn: '五官与面部', emoji: '😊' },
      { bookId: '1A', unitNumber: 3, titleEn: 'Animals', titleCn: '可爱小动物', emoji: '🐶' },
      { bookId: '1A', unitNumber: 4, titleEn: 'Numbers', titleCn: '数字 1~10', emoji: '🔢' },
      { bookId: '1A', unitNumber: 5, titleEn: 'Colours', titleCn: '认识颜色', emoji: '🌈' },
      { bookId: '1A', unitNumber: 6, titleEn: 'Fruit', titleCn: '美味水果', emoji: '🍎' }
    ]
  },
  {
    id: '1B',
    series: '人教版新起点（一年级起点）',
    edition: '新起点',
    grade: 1,
    semester: '下册',
    label: '一年级下册',
    shortLabel: '1下',
    color: '#10B981',
    bgGradient: 'from-[#E9FBF3] to-[#CBF5E2]',
    units: [
      { bookId: '1B', unitNumber: 1, titleEn: 'Classroom', titleCn: '教室与方位', emoji: '🪑' },
      { bookId: '1B', unitNumber: 2, titleEn: 'Room & Toys', titleCn: '房间与位置', emoji: '🛏️' },
      { bookId: '1B', unitNumber: 3, titleEn: 'Toys', titleCn: '玩具与交通', emoji: '🧸' },
      { bookId: '1B', unitNumber: 4, titleEn: 'Food', titleCn: '日常美食', emoji: '🍚' },
      { bookId: '1B', unitNumber: 5, titleEn: 'Drinks', titleCn: '饮品与口渴', emoji: '🧃' },
      { bookId: '1B', unitNumber: 6, titleEn: 'Clothes', titleCn: '服装穿戴', emoji: '👕' }
    ]
  },
  {
    id: '2A',
    series: '人教版新起点（一年级起点）',
    edition: '新起点',
    grade: 2,
    semester: '上册',
    label: '二年级上册',
    shortLabel: '2上',
    color: '#EC4899',
    bgGradient: 'from-[#FFF0F6] to-[#FFD6E8]',
    units: [
      { bookId: '2A', unitNumber: 1, titleEn: 'My family', titleCn: '家庭成员', emoji: '👨‍👩‍👧' },
      { bookId: '2A', unitNumber: 2, titleEn: 'My friends', titleCn: '同学与朋友', emoji: '🤝' },
      { bookId: '2A', unitNumber: 3, titleEn: 'My body', titleCn: '身体部位', emoji: '🙌' },
      { bookId: '2A', unitNumber: 4, titleEn: 'My home', titleCn: '家居房间', emoji: '🏡' },
      { bookId: '2A', unitNumber: 5, titleEn: 'Dinner is ready', titleCn: '美食与餐具', emoji: '🍲' },
      { bookId: '2A', unitNumber: 6, titleEn: 'Meals', titleCn: '一日三餐', emoji: '🥐' }
    ]
  },
  {
    id: '2B',
    series: '人教版新起点（一年级起点）',
    edition: '新起点',
    grade: 2,
    semester: '下册',
    label: '二年级下册',
    shortLabel: '2下',
    color: '#06B6D4',
    bgGradient: 'from-[#E8FAFD] to-[#C8F1F8]',
    units: [
      { bookId: '2B', unitNumber: 1, titleEn: 'Seasons', titleCn: '四季与冷暖', emoji: '🌸' },
      { bookId: '2B', unitNumber: 2, titleEn: 'Weather', titleCn: '天气变化', emoji: '☀️' },
      { bookId: '2B', unitNumber: 3, titleEn: 'Activities', titleCn: '户外活动', emoji: '🪁' },
      { bookId: '2B', unitNumber: 4, titleEn: 'Jobs', titleCn: '常见职业', emoji: '👩‍⚕️' },
      { bookId: '2B', unitNumber: 5, titleEn: 'Places', titleCn: '城市场所', emoji: '🏛️' },
      { bookId: '2B', unitNumber: 6, titleEn: 'Shopping', titleCn: '小小购物', emoji: '🛒' }
    ]
  },

  // ===== 人教版 PEP（三年级起点 · 3上~4下 2024–2026 新教材 + 5上~6下经典版） =====
  {
    id: '3A',
    series: '人教版 PEP（三年级起点）',
    edition: '2024新教材',
    grade: 3,
    semester: '上册',
    label: '三年级上册',
    shortLabel: '3上',
    color: '#FF832B',
    bgGradient: 'from-[#FFF2E4] to-[#FFE0C2]',
    units: [
      { bookId: '3A', unitNumber: 1, titleEn: 'Making friends', titleCn: '交朋友与五官', emoji: '🤝' },
      { bookId: '3A', unitNumber: 2, titleEn: 'Different families', titleCn: '不同的家庭', emoji: '👨‍👩‍👧' },
      { bookId: '3A', unitNumber: 3, titleEn: 'Our animal friends', titleCn: '我们的动物朋友', emoji: '🐼' },
      { bookId: '3A', unitNumber: 4, titleEn: 'Plants around us', titleCn: '身边的植物', emoji: '🌱' },
      { bookId: '3A', unitNumber: 5, titleEn: 'The colourful world', titleCn: '多彩的世界', emoji: '🎨' },
      { bookId: '3A', unitNumber: 6, titleEn: 'Useful numbers', titleCn: '有用的数字', emoji: '🔢' }
    ]
  },
  {
    id: '3B',
    series: '人教版 PEP（三年级起点）',
    edition: '2025新教材',
    grade: 3,
    semester: '下册',
    label: '三年级下册',
    shortLabel: '3下',
    color: '#24B47E',
    bgGradient: 'from-[#E8FBF2] to-[#CBF4E2]',
    units: [
      { bookId: '3B', unitNumber: 1, titleEn: 'Meeting new people', titleCn: '结识新朋友', emoji: '🌍' },
      { bookId: '3B', unitNumber: 2, titleEn: 'Expressing yourself', titleCn: '表达你自己', emoji: '💝' },
      { bookId: '3B', unitNumber: 3, titleEn: 'Learning better', titleCn: '学会更好学习', emoji: '✏️' },
      { bookId: '3B', unitNumber: 4, titleEn: 'Healthy food', titleCn: '健康饮食', emoji: '🥗' },
      { bookId: '3B', unitNumber: 5, titleEn: 'Old toys', titleCn: '旧玩具与方位', emoji: '🧸' },
      { bookId: '3B', unitNumber: 6, titleEn: 'Numbers in life', titleCn: '生活中的数字', emoji: '💰' }
    ]
  },
  {
    id: '4A',
    series: '人教版 PEP（三年级起点）',
    edition: '2025新教材',
    grade: 4,
    semester: '上册',
    label: '四年级上册',
    shortLabel: '4上',
    color: '#4A90E2',
    bgGradient: 'from-[#EAF4FF] to-[#D1E8FF]',
    units: [
      { bookId: '4A', unitNumber: 1, titleEn: 'Helping at home', titleCn: '在家帮忙与职业', emoji: '🧹' },
      { bookId: '4A', unitNumber: 2, titleEn: 'My friends', titleCn: '朋友外貌与性格', emoji: '🤝' },
      { bookId: '4A', unitNumber: 3, titleEn: 'Places we live in', titleCn: '居住环境与设施', emoji: '🏡' },
      { bookId: '4A', unitNumber: 4, titleEn: 'Helping in the community', titleCn: '社区志愿与职业', emoji: '🚒' },
      { bookId: '4A', unitNumber: 5, titleEn: 'The weather and us', titleCn: '天气与生活', emoji: '⛅' },
      { bookId: '4A', unitNumber: 6, titleEn: 'Changing for the seasons', titleCn: '四季与穿衣', emoji: '🧥' }
    ]
  },
  {
    id: '4B',
    series: '人教版 PEP（三年级起点）',
    edition: '2026新教材',
    grade: 4,
    semester: '下册',
    label: '四年级下册',
    shortLabel: '4下',
    color: '#F59E0B',
    bgGradient: 'from-[#FFF8E1] to-[#FFE7A3]',
    units: [
      { bookId: '4B', unitNumber: 1, titleEn: 'Class rules', titleCn: '班级规则与教室', emoji: '🏫' },
      { bookId: '4B', unitNumber: 2, titleEn: 'Family rules', titleCn: '家庭规则与房间', emoji: '🏠' },
      { bookId: '4B', unitNumber: 3, titleEn: 'Time for school', titleCn: '时间与校园作息', emoji: '⏰' },
      { bookId: '4B', unitNumber: 4, titleEn: 'Going shopping', titleCn: '衣物与购物选择', emoji: '🛍️' },
      { bookId: '4B', unitNumber: 5, titleEn: 'Farms and us', titleCn: '农场动物与蔬菜', emoji: '🐄' },
      { bookId: '4B', unitNumber: 6, titleEn: 'From farm to table', titleCn: '从农场到餐桌', emoji: '🌾' }
    ]
  },
  {
    id: '5A',
    series: '人教版 PEP（三年级起点）',
    edition: '经典版',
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
    series: '人教版 PEP（三年级起点）',
    edition: '经典版',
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
    series: '人教版 PEP（三年级起点）',
    edition: '经典版',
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
      { bookId: '6A', unitNumber: 5, titleEn: 'What does she do?', titleCn: '职业与理想', emoji: '👩‍🔬' },
      { bookId: '6A', unitNumber: 6, titleEn: 'How do you feel?', titleCn: '情绪与健康建议', emoji: '😊' }
    ]
  },
  {
    id: '6B',
    series: '人教版 PEP（三年级起点）',
    edition: '经典版',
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
  return PEP_BOOKS.find((b) => b.id === id) ?? PEP_BOOKS.find((b) => b.id === '3A')!;
}

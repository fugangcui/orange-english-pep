export type PetCategory = 'cat' | 'dog' | 'sheep' | 'squirrel' | 'duck' | 'snowman' | 'more';

export interface PetCategoryMeta {
  id: PetCategory;
  label: string;
  shortLabel: string;
  emoji: string;
  heroGradient: string;
  activeChipClass: string;
}

export const PET_CATEGORIES: PetCategoryMeta[] = [
  {
    id: 'cat',
    label: '小猫家族',
    shortLabel: '小猫',
    emoji: '🐱',
    heroGradient: 'from-[#FFFDF9] via-[#FFF6EC] to-[#FFECF2]',
    activeChipClass: 'bg-[#FF832B] text-white border-[#FF832B]'
  },
  {
    id: 'dog',
    label: '汪汪小狗',
    shortLabel: '小狗',
    emoji: '🐶',
    heroGradient: 'from-[#FFFDF7] via-[#FFF7E0] to-[#FFE8BD]',
    activeChipClass: 'bg-[#E69200] text-white border-[#E69200]'
  },
  {
    id: 'sheep',
    label: '软萌小羊',
    shortLabel: '小羊',
    emoji: '🐑',
    heroGradient: 'from-[#FBFFF8] via-[#F1FCEB] to-[#E3F7DC]',
    activeChipClass: 'bg-[#3EA35D] text-white border-[#3EA35D]'
  },
  {
    id: 'squirrel',
    label: '小松鼠',
    shortLabel: '小松鼠',
    emoji: '🐿️',
    heroGradient: 'from-[#FFFDF7] via-[#FFF2E0] to-[#FADEC0]',
    activeChipClass: 'bg-[#C46A2B] text-white border-[#C46A2B]'
  },
  {
    id: 'duck',
    label: '小鸭子',
    shortLabel: '小鸭子',
    emoji: '🦆',
    heroGradient: 'from-[#FFFDF4] via-[#FFF9DB] to-[#E6FAF3]',
    activeChipClass: 'bg-[#20AD77] text-white border-[#20AD77]'
  },
  {
    id: 'snowman',
    label: '小雪人',
    shortLabel: '小雪人',
    emoji: '⛄',
    heroGradient: 'from-[#F7FCFF] via-[#EAF6FF] to-[#DCEEFF]',
    activeChipClass: 'bg-[#3B88DF] text-white border-[#3B88DF]'
  },
  {
    id: 'more',
    label: '更多萌宠',
    shortLabel: '更多萌宠',
    emoji: '🐰',
    heroGradient: 'from-[#FCFFF9] via-[#EEFBF2] to-[#E5F6FF]',
    activeChipClass: 'bg-[#7D5FD4] text-white border-[#7D5FD4]'
  }
];

export interface CatBuddy {
  id: string;
  category: PetCategory;
  emoji: string;
  name: string;
  breedCn: string;
  breedEn: string;
  photo: string;
  personality: string;
  englishGreeting: string;
  tagBg: string;
  tagText: string;
}

export const CAT_BUDDIES: CatBuddy[] = [
  // =============== 🐱 小猫家族 (12) ===============
  {
    id: 'orange-kitten',
    category: 'cat',
    emoji: '🐱',
    name: '橘团子',
    breedCn: '小橘猫',
    breedEn: 'Orange Tabby Kitten',
    photo: 'cats/orange-kitten.jpg',
    personality: '爱托着下巴听你读单词的软萌小橘猫，最喜欢小鱼干和夸夸。',
    englishGreeting: 'Hi! Let us learn English together!',
    tagBg: '#FFF0DF',
    tagText: '#B84A07'
  },
  {
    id: 'ragdoll',
    category: 'cat',
    emoji: '🐱',
    name: '棉花糖',
    breedCn: '布偶猫',
    breedEn: 'Ragdoll Cat',
    photo: 'cats/ragdoll.jpg',
    personality: '蓝眼睛粉鼻子的毛茸茸小仙女，写对单词就会轻轻蹭你手心。',
    englishGreeting: 'Hello! You are doing a great job!',
    tagBg: '#EAF4FF',
    tagText: '#1F5FA8'
  },
  {
    id: 'british-blue',
    category: 'cat',
    emoji: '🐱',
    name: '蓝胖子',
    breedCn: '英短蓝猫',
    breedEn: 'British Shorthair',
    photo: 'cats/british-blue.jpg',
    personality: '圆滚滚大腮帮子的温柔学霸猫，最擅长陪你安安静静听写。',
    englishGreeting: 'Take your time. You can spell it!',
    tagBg: '#EEF2F9',
    tagText: '#3E5272'
  },
  {
    id: 'siamese',
    category: 'cat',
    emoji: '🐱',
    name: '小煤球',
    breedCn: '暹罗猫',
    breedEn: 'Siamese Cat',
    photo: 'cats/siamese.jpg',
    personality: '黑脸蛋宝石蓝眼的机灵小话痨，最爱跟你一起练自然拼读发音！',
    englishGreeting: 'Listen carefully and say it with me!',
    tagBg: '#F2ECFA',
    tagText: '#55368F'
  },
  {
    id: 'cow-kitten',
    category: 'cat',
    emoji: '🐱',
    name: '奥利奥',
    breedCn: '奶牛猫',
    breedEn: 'Tuxedo Kitten',
    photo: 'cats/cow-kitten.jpg',
    personality: '穿着黑白小礼服、爱歪着头看你的调皮鬼，背单词从不无聊。',
    englishGreeting: 'Meow! Ready for a fun game?',
    tagBg: '#F1EFEA',
    tagText: '#3F3A36'
  },
  {
    id: 'fluffy-grey',
    category: 'cat',
    emoji: '🐱',
    name: '小灰云',
    breedCn: '长毛灰猫',
    breedEn: 'Fluffy Grey Kitten',
    photo: 'cats/fluffy-grey.jpg',
    personality: '像一团软绵绵小云朵的奶猫，答错了也会眨眨眼给你加油。',
    englishGreeting: 'Try again! I believe in you!',
    tagBg: '#EDF3F5',
    tagText: '#395A66'
  },
  {
    id: 'bengal-highfive',
    category: 'cat',
    emoji: '🐱',
    name: '小老虎',
    breedCn: '虎斑豹猫',
    breedEn: 'Bengal Tabby',
    photo: 'cats/bengal-highfive.jpg',
    personality: '充满活力的击掌冠军猫，每消灭一个顽固错词就伸爪击掌！',
    englishGreeting: 'High five! You got it right!',
    tagBg: '#FFF4DA',
    tagText: '#9C5B00'
  },
  {
    id: 'fold-kitten',
    category: 'cat',
    emoji: '🐱',
    name: '小汤圆',
    breedCn: '折耳狸花猫',
    breedEn: 'Fold-ear Kitten',
    photo: 'cats/fold-kitten.jpg',
    personality: '耷拉着软乎乎小耳朵的迷你奶猫，一听到你的英语声就竖起小尾巴。',
    englishGreeting: 'Good morning! Nice to meet you!',
    tagBg: '#FDEFF3',
    tagText: '#A83254'
  },
  {
    id: 'leaf-kitten',
    category: 'cat',
    emoji: '🐱',
    name: '小叶子',
    breedCn: '绿叶躲猫猫',
    breedEn: 'Peekaboo Tabby',
    photo: 'cats/leaf-kitten.jpg',
    personality: '总爱躲在绿叶后面探头偷看你背单词的好奇宝宝！',
    englishGreeting: 'Peekaboo! Look at the new words!',
    tagBg: '#E6F9EF',
    tagText: '#146C49'
  },
  {
    id: 'cream-blue',
    category: 'cat',
    emoji: '🐱',
    name: '小奶糖',
    breedCn: '奶油重点色',
    breedEn: 'Cream Point Cat',
    photo: 'cats/cream-blue.jpg',
    personality: '气质温柔的奶油色蓝眼猫，陪你每天轻松坚持 10 分钟记忆曲线。',
    englishGreeting: 'Step by step, every day!',
    tagBg: '#FDF4E7',
    tagText: '#8C5B23'
  },
  {
    id: 'tabby-tiny',
    category: 'cat',
    emoji: '🐱',
    name: '小豆豆',
    breedCn: '中华田园狸花',
    breedEn: 'Chinese Li Hua Kitten',
    photo: 'cats/tabby-tiny.jpg',
    personality: '站在铅笔和书本旁认真陪读的小狸花，是最靠谱的写作业搭子。',
    englishGreeting: 'Open your book and let us play!',
    tagBg: '#F6EFE6',
    tagText: '#6E4C2A'
  },
  {
    id: 'calico-duo',
    category: 'cat',
    emoji: '🐱',
    name: '招财双宝',
    breedCn: '三花与虎斑',
    breedEn: 'Calico & Tabby Friends',
    photo: 'cats/calico-duo.jpg',
    personality: '在暖洋洋的阳光下一起洗脸的好朋友，祝你每次听写都拿满分！',
    englishGreeting: 'We are good friends! We can share!',
    tagBg: '#FFF1E6',
    tagText: '#B34D1E'
  },

  // =============== 🐶 汪汪小狗 (3) ===============
  {
    id: 'dog-corgi',
    category: 'dog',
    emoji: '🐶',
    name: '豆包',
    breedCn: '小柯基',
    breedEn: 'Welsh Corgi Puppy',
    photo: 'pets/corgi-puppy.jpg',
    personality: '摇着小尾巴陪你自然拼读，每拼对一个单词就开心地蹦一蹦！',
    englishGreeting: 'Woof! Let us spell new words together!',
    tagBg: '#FFF4DF',
    tagText: '#9C5B00'
  },
  {
    id: 'dog-shiba',
    category: 'dog',
    emoji: '🐶',
    name: '旺财',
    breedCn: '微笑柴犬',
    breedEn: 'Smiling Shiba Inu',
    photo: 'pets/shiba-smile.jpg',
    personality: '永远笑眯眯的元气学伴，最擅长陪你攻克难记的长短语！',
    englishGreeting: 'Smile! You can remember every phrase!',
    tagBg: '#FFF2DE',
    tagText: '#A85610'
  },
  {
    id: 'dog-golden',
    category: 'dog',
    emoji: '🐶',
    name: '蛋黄',
    breedCn: '金毛宝宝',
    breedEn: 'Golden Retriever Puppy',
    photo: 'pets/golden-puppy.jpg',
    personality: '暖烘烘的小暖男，听写卡壳时也会温柔地陪你慢慢回忆。',
    englishGreeting: 'Good job! Take a deep breath and try!',
    tagBg: '#FFF7E2',
    tagText: '#8C6200'
  },

  // =============== 🐑 软萌小羊 (2) ===============
  {
    id: 'sheep-smile',
    category: 'sheep',
    emoji: '🐑',
    name: '咩咩',
    breedCn: '微笑小羊',
    breedEn: 'Smiling Baby Lamb',
    photo: 'pets/smiling-lamb.jpg',
    personality: '软绵绵爱笑的小羊宝宝，陪你把今天的新词稳稳记住。',
    englishGreeting: 'Baa! Practice makes perfect!',
    tagBg: '#ECF9E8',
    tagText: '#2A753F'
  },
  {
    id: 'sheep-meadow',
    category: 'sheep',
    emoji: '🐑',
    name: '云朵羊',
    breedCn: '草地小羊',
    breedEn: 'Fluffy Meadow Lamb',
    photo: 'pets/meadow-lamb.jpg',
    personality: '在青草地上听你大声朗读英语句子，最爱夸你发音标准！',
    englishGreeting: 'Read aloud with me! You sound great!',
    tagBg: '#E9F7EC',
    tagText: '#1F6D45'
  },

  // =============== 🐿️ 小松鼠 (2) ===============
  {
    id: 'squirrel-red',
    category: 'squirrel',
    emoji: '🐿️',
    name: '果果',
    breedCn: '小红松鼠',
    breedEn: 'Red Squirrel',
    photo: 'pets/red-squirrel.jpg',
    personality: '像囤松果一样帮你把每天的新单词存进长期记忆库！',
    englishGreeting: 'Collect new words like little acorns!',
    tagBg: '#FFF1E2',
    tagText: '#9E4C1B'
  },
  {
    id: 'squirrel-chipmunk',
    category: 'squirrel',
    emoji: '🐿️',
    name: '条纹宝',
    breedCn: '小花栗鼠',
    breedEn: 'Cute Chipmunk',
    photo: 'pets/chipmunk.jpg',
    personality: '鼓着腮帮子专攻自然拼读字母组合规律，一记记一串！',
    englishGreeting: 'Phonics makes spelling super easy!',
    tagBg: '#F8EFE4',
    tagText: '#754C24'
  },

  // =============== 🦆 小鸭子 (2) ===============
  {
    id: 'duck-yellow',
    category: 'duck',
    emoji: '🦆',
    name: '嘎嘎',
    breedCn: '毛绒小黄鸭',
    breedEn: 'Yellow Duckling',
    photo: 'pets/yellow-duckling.jpg',
    personality: '毛茸茸的元气小黄鸭，听写全对就会拍着小翅膀为你鼓掌！',
    englishGreeting: 'Quack quack! You are a spelling star!',
    tagBg: '#FFF9DC',
    tagText: '#946600'
  },
  {
    id: 'duck-swim',
    category: 'duck',
    emoji: '🦆',
    name: '波波',
    breedCn: '戏水小鸭',
    breedEn: 'Swimming Duckling',
    photo: 'pets/swim-duckling.jpg',
    personality: '在池塘里悠哉游水，提醒你每天轻松复习一点点不积压。',
    englishGreeting: 'Keep going, little by little every day!',
    tagBg: '#E6F9F2',
    tagText: '#127A55'
  },

  // =============== ⛄ 小雪人 (2) ===============
  {
    id: 'snowman-scarf',
    category: 'snowman',
    emoji: '⛄',
    name: '雪宝',
    breedCn: '蓝围巾雪人',
    breedEn: 'Scarf Snowman',
    photo: 'pets/scarf-snowman.jpg',
    personality: '戴着蓝围巾的微笑小雪人，让背单词像下雪天堆雪人一样开心！',
    englishGreeting: 'Hello winter friend! Let us study!',
    tagBg: '#EAF5FF',
    tagText: '#1D5F96'
  },
  {
    id: 'snowman-redhat',
    category: 'snowman',
    emoji: '⛄',
    name: '团团雪',
    breedCn: '红帽小雪人',
    breedEn: 'Red Hat Snowman',
    photo: 'pets/redhat-snowman.jpg',
    personality: '圆滚滚的红帽小雪人，每次连续打卡都会送你双倍好运！',
    englishGreeting: 'Awesome! Keep your daily streak going!',
    tagBg: '#EEF4FF',
    tagText: '#2A4E9B'
  },

  // =============== 🐰 更多萌宠 (4) ===============
  {
    id: 'more-bunny',
    category: 'more',
    emoji: '🐰',
    name: '糯米',
    breedCn: '垂耳小兔',
    breedEn: 'Lop-ear Bunny',
    photo: 'pets/lop-bunny.jpg',
    personality: '爱窝在绘本旁竖起耳朵听你读英语的软萌小兔子。',
    englishGreeting: 'My long ears are listening! Say it again!',
    tagBg: '#FFF3EC',
    tagText: '#A84E24'
  },
  {
    id: 'more-panda',
    category: 'more',
    emoji: '🐼',
    name: '滚滚',
    breedCn: '大熊猫宝宝',
    breedEn: 'Giant Panda Cub',
    photo: 'pets/panda-cub.jpg',
    personality: '稳坐竹林的国宝学霸，陪你把每个顽固错词都彻底消灭！',
    englishGreeting: 'Hello from Chengdu! You are amazing!',
    tagBg: '#EAF8EE',
    tagText: '#1C6B3A'
  },
  {
    id: 'more-penguin',
    category: 'more',
    emoji: '🐧',
    name: '胖墩',
    breedCn: '毛绒小企鹅',
    breedEn: 'Fluffy Penguin Chick',
    photo: 'pets/penguin-chick.jpg',
    personality: '圆鼓鼓的毛绒企鹅宝宝，最喜欢听你流利地读出整句对话！',
    englishGreeting: 'Nice job! Let us read a full sentence!',
    tagBg: '#EEF4FA',
    tagText: '#2F5275'
  },
  {
    id: 'more-hamster',
    category: 'more',
    emoji: '🐹',
    name: '米粒',
    breedCn: '吃瓜小仓鼠',
    breedEn: 'Golden Hamster',
    photo: 'pets/grape-hamster.jpg',
    personality: '抱着青提帮孩子守住每个易错字母，再也不少写一个 s！',
    englishGreeting: 'Check every letter! You got this!',
    tagBg: '#FFF6E6',
    tagText: '#9C5E14'
  }
];

export function getCatBuddyById(id?: string): CatBuddy {
  return CAT_BUDDIES.find((c) => c.id === id) ?? CAT_BUDDIES[0];
}

export function getPetCategoryMeta(category: PetCategory): PetCategoryMeta {
  return PET_CATEGORIES.find((c) => c.id === category) ?? PET_CATEGORIES[0];
}

export function getNextCatBuddy(currentId?: string): CatBuddy {
  const cur = getCatBuddyById(currentId);
  const sameCat = CAT_BUDDIES.filter((c) => c.category === cur.category);
  if (sameCat.length > 1) {
    const idx = sameCat.findIndex((c) => c.id === cur.id);
    return sameCat[(idx + 1) % sameCat.length];
  }
  const idx = CAT_BUDDIES.findIndex((c) => c.id === cur.id);
  return CAT_BUDDIES[(idx + 1) % CAT_BUDDIES.length];
}

export function pickBuddyForCategory(category: PetCategory, currentId?: string): CatBuddy {
  const list = CAT_BUDDIES.filter((c) => c.category === category);
  if (list.length === 0) return CAT_BUDDIES[0];
  const curIdx = list.findIndex((c) => c.id === currentId);
  if (curIdx >= 0) return list[(curIdx + 1) % list.length];
  return list[0];
}

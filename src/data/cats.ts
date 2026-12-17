export interface CatBuddy {
  id: string;
  name: string;
  breedCn: string;
  breedEn: string;
  photo: string; // relative to public/
  personality: string;
  englishGreeting: string;
  tagBg: string;
  tagText: string;
}

export const CAT_BUDDIES: CatBuddy[] = [
  {
    id: 'orange-kitten',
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
    name: '招财双宝',
    breedCn: '三花与虎斑',
    breedEn: 'Calico & Tabby Friends',
    photo: 'cats/calico-duo.jpg',
    personality: '在暖洋洋的阳光下一起洗脸的好朋友，祝你每次听写都拿满分！',
    englishGreeting: 'We are good friends! We can share!',
    tagBg: '#FFF1E6',
    tagText: '#B34D1E'
  }
];

export function getCatBuddyById(id?: string): CatBuddy {
  return CAT_BUDDIES.find((c) => c.id === id) ?? CAT_BUDDIES[0];
}

export function getNextCatBuddy(currentId?: string): CatBuddy {
  const idx = CAT_BUDDIES.findIndex((c) => c.id === currentId);
  return CAT_BUDDIES[(idx + 1 + CAT_BUDDIES.length) % CAT_BUDDIES.length];
}

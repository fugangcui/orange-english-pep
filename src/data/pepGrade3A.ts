import type { StudyItem } from '../types';

/**
 * 2024 秋新课标改版 · 人教版 PEP 小学英语三年级上册 (3A 新教材)
 * 全量词库：逐单元完整覆盖 Unit 1 ~ Unit 6 必背单词、常考短语、必会句型与 Letters & Sounds (Aa–Zz)
 */
export const PEP_GRADE_3A: StudyItem[] = [
  // ==================== 3A Unit 1 Making friends (Aa–Dd) ====================
  // 必背单词 (15)
  {
    id: '3A-1-w01', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'name', chinese: '名字', ipa: '/neɪm/',
    chunks: ['n', 'a', 'me'], phonicsPattern: 'a_e /eɪ/',
    phonicsTip: '魔法静音 e 站在末尾，让前面的 a 读字母名 /eɪ/！',
    example: 'My name is Wu Binbin.', exampleCn: '我叫吴斌斌。'
  },
  {
    id: '3A-1-w02', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'nice', chinese: '令人愉快的；友好的', ipa: '/naɪs/',
    chunks: ['n', 'i', 'ce'], phonicsPattern: 'i_e /aɪ/',
    phonicsTip: '魔法静音 e 让 i 读 /aɪ/，ce 组合读 /s/！',
    example: 'Nice to meet you.', exampleCn: '见到你很高兴。'
  },
  {
    id: '3A-1-w03', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'ear', chinese: '耳朵', ipa: '/ɪə(r)/',
    chunks: ['ear'], phonicsPattern: 'ear /ɪə/',
    phonicsTip: 'ear 整体读 /ɪə/，加个 h 就是 hear（听见）！',
    example: 'Point to your ear.', exampleCn: '指向你的耳朵。'
  },
  {
    id: '3A-1-w04', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'hand', chinese: '手', ipa: '/hænd/',
    chunks: ['h', 'a', 'nd'], phonicsPattern: 'a /æ/',
    phonicsTip: '短元音 a 张大嘴读 /æ/（和 apple, bag 相同），结尾 nd 轻读！',
    example: 'Wave your hand.', exampleCn: '挥挥你的手。'
  },
  {
    id: '3A-1-w05', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'eye', chinese: '眼睛', ipa: '/aɪ/',
    chunks: ['e', 'y', 'e'], phonicsPattern: '象形词',
    phonicsTip: '两边两个 e 像两只眼睛，中间 y 像小鼻子！发音和 I 相同！',
    example: 'Look into my eyes.', exampleCn: '看向我的眼睛。'
  },
  {
    id: '3A-1-w06', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'mouth', chinese: '嘴', ipa: '/maʊθ/',
    chunks: ['m', 'ou', 'th'], phonicsPattern: 'ou /aʊ/ + th /θ/',
    phonicsTip: 'ou 读 /aʊ/，结尾 th 轻轻咬舌尖吹气！',
    example: 'Point to your mouth.', exampleCn: '指向你的嘴。'
  },
  {
    id: '3A-1-w07', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'arm', chinese: '胳膊', ipa: '/ɑːm/',
    chunks: ['ar', 'm'], phonicsPattern: 'ar /ɑː/',
    phonicsTip: 'R控元音 ar 张大嘴读长音 /ɑː/ + m！',
    example: 'Wave your arms.', exampleCn: '挥舞你的胳膊。'
  },
  {
    id: '3A-1-w08', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'can', chinese: '可以；能', ipa: '/kæn/',
    chunks: ['c', 'a', 'n'], phonicsPattern: 'Cc /k/ + a /æ/',
    phonicsTip: '本单元语音 C 发 /k/（cat, can），短元音 a 读 /æ/！',
    example: 'We can share.', exampleCn: '我们可以分享。'
  },
  {
    id: '3A-1-w09', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'share', chinese: '分享', ipa: '/ʃeə(r)/',
    chunks: ['sh', 'are'], phonicsPattern: 'sh /ʃ/ + are /eə/',
    phonicsTip: 'sh 发出“嘘”的音 /ʃ/ + are（和 care 同韵）！',
    example: 'I share my toys.', exampleCn: '我分享我的玩具。'
  },
  {
    id: '3A-1-w10', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'smile', chinese: '微笑；笑', ipa: '/smaɪl/',
    chunks: ['sm', 'i', 'le'], phonicsPattern: 'i_e /aɪ/',
    phonicsTip: '开头辅音连缀 sm，末尾静音 e 让 i 读 /aɪ/！',
    example: 'I smile and say hello.', exampleCn: '我微笑并打招呼。'
  },
  {
    id: '3A-1-w11', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'listen', chinese: '听；倾听', ipa: '/ˈlɪsn/',
    chunks: ['lis', 'ten'], phonicsPattern: '不发音 t',
    phonicsTip: '记成 lis + ten（数字10），注意中间的字母 t 不发音但一定要写出来！',
    example: 'I listen with care.', exampleCn: '我用心倾听。'
  },
  {
    id: '3A-1-w12', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'help', chinese: '帮助', ipa: '/help/',
    chunks: ['h', 'e', 'lp'], phonicsPattern: 'e /e/',
    phonicsTip: '按读音直接拼 h · e · l · p，每个字母都很规矩！',
    example: 'I help my friends.', exampleCn: '我帮助我的朋友们。'
  },
  {
    id: '3A-1-w13', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'say', chinese: '说；讲', ipa: '/seɪ/',
    chunks: ['s', 'ay'], phonicsPattern: 'ay /eɪ/',
    phonicsTip: 's + ay，字母组合 ay 在词尾读字母 A 本音 /eɪ/！',
    example: 'Say hello to friends.', exampleCn: '向朋友问好。'
  },
  {
    id: '3A-1-w14', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'friend', chinese: '朋友', ipa: '/frend/',
    chunks: ['fr', 'ie', 'nd'], phonicsPattern: '易错 ie',
    phonicsTip: '超高频易错词！记口诀：朋友（fri-end）一直陪到最后（end），千万别把 ie 写反！',
    example: 'Am I a good friend?', exampleCn: '我是一个好朋友吗？'
  },
  {
    id: '3A-1-w15', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'good', chinese: '好的', ipa: '/ɡʊd/',
    chunks: ['g', 'oo', 'd'], phonicsPattern: 'oo /ʊ/',
    phonicsTip: '双 o 在 d 前读短音 /ʊ/（好朋友：good, book, look）！',
    example: 'You are a good friend.', exampleCn: '你是一个好朋友。'
  },
  // 常考短语 (14)
  {
    id: '3A-1-p01', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'make friends', chinese: '交朋友',
    chunks: ['make', 'friends'],
    phonicsTip: '交朋友通常不止一个，friend 后面记得加复数 s！'
  },
  {
    id: '3A-1-p02', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'shake hands', chinese: '握手',
    chunks: ['shake', 'hands'],
    phonicsTip: '握手是两只手相握，hand 要用复数 hands！'
  },
  {
    id: '3A-1-p03', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'thank you', chinese: '谢谢你',
    chunks: ['thank', 'you'],
    phonicsTip: 'th 咬舌吹气 + ank，两个词中间有空格！'
  },
  {
    id: '3A-1-p04', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'a good friend', chinese: '一个好朋友',
    chunks: ['a', 'good', 'friend'],
    phonicsTip: '冠词 a + 形容词 good + 名词 friend，别漏掉 a！'
  },
  {
    id: '3A-1-p05', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'have fun', chinese: '玩得开心',
    chunks: ['have', 'fun'],
    phonicsTip: '固定搭配 have fun，fun 是不可数名词前面不加 a！'
  },
  {
    id: '3A-1-p06', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'help friends', chinese: '帮助朋友们',
    chunks: ['help', 'friends'],
    phonicsTip: '动词 help + 复数 friends！'
  },
  {
    id: '3A-1-p07', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'play together', chinese: '一起玩',
    chunks: ['play', 'together'],
    phonicsTip: 'together 拆成 to · ge · ther（和“去得到她”谐音记拼写）！'
  },
  {
    id: '3A-1-p08', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'share my toys', chinese: '分享我的玩具',
    chunks: ['share', 'my', 'toys'],
    phonicsTip: '分享玩具常用复数 toys，注意 share + my + toys！'
  },
  {
    id: '3A-1-p09', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'be nice to', chinese: '对……友好',
    chunks: ['be', 'nice', 'to'],
    phonicsTip: '固定搭配：be nice to sb.（对某人友好），别漏掉介词 to！'
  },
  {
    id: '3A-1-p10', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'wave your arms', chinese: '挥舞你的胳膊',
    chunks: ['wave', 'your', 'arms'],
    phonicsTip: '两只胳膊用复数 arms，wave 里 a_e 读 /eɪ/！'
  },
  {
    id: '3A-1-p11', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'wave your hand', chinese: '挥手',
    chunks: ['wave', 'your', 'hand'],
    phonicsTip: '挥手打招呼 wave your hand，注意 your 不要写成 you！'
  },
  {
    id: '3A-1-p12', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'point to your ear', chinese: '指向你的耳朵',
    chunks: ['point', 'to', 'your', 'ear'],
    phonicsTip: '指向固定用 point to，千万别漏掉介词 to！'
  },
  {
    id: '3A-1-p13', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'point to your mouth', chinese: '指向你的嘴',
    chunks: ['point', 'to', 'your', 'mouth'],
    phonicsTip: 'point（oi 读 /ɔɪ/）+ to + your + mouth！'
  },
  {
    id: '3A-1-p14', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'look into my eyes', chinese: '看向我的眼睛',
    chunks: ['look', 'into', 'my', 'eyes'],
    phonicsTip: '介词用 into（看进眼睛里），两只眼睛用复数 eyes！'
  },
  {
    id: '3A-1-p15', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'play fair', chinese: '公平行事',
    chunks: ['play', 'fair'],
    phonicsTip: 'fair 拆成 f + air（空气），公平玩耍 play fair！'
  },
  // 必会句型 (9)
  {
    id: '3A-1-s01', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: "Hello! I'm Mike Black.", chinese: '你好！我是迈克·布莱克。',
    chunks: ['Hello!', "I'm", 'Mike', 'Black.'],
    phonicsTip: "I'm 是 I am 的缩写（别漏撇号），人名 Mike Black 首字母都要大写！"
  },
  {
    id: '3A-1-s02', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: 'Hi! My name is Wu Binbin.', chinese: '嗨！我叫吴斌斌。',
    chunks: ['Hi!', 'My', 'name', 'is', 'Wu', 'Binbin.'],
    phonicsTip: '中文姓名英文写法：姓 Wu 和名 Binbin 分开写，首字母都大写！'
  },
  {
    id: '3A-1-s03', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: 'Nice to meet you.', chinese: '见到你很高兴。',
    chunks: ['Nice', 'to', 'meet', 'you.'],
    phonicsTip: 'meet 是双 e（见面要睁开两只眼睛 ee），别漏介词 to！'
  },
  {
    id: '3A-1-s04', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: 'Nice to meet you too.', chinese: '见到你（我）也很高兴。',
    chunks: ['Nice', 'to', 'meet', 'you', 'too.'],
    phonicsTip: '结尾“也”是双 o 的 too，不要写成介词 to！'
  },
  {
    id: '3A-1-s05', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: 'Oh no!', chinese: '噢，不！',
    chunks: ['Oh', 'no!'],
    phonicsTip: '感叹句首字母 O 大写，末尾用感叹号！'
  },
  {
    id: '3A-1-s06', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: "It's OK, Chen Jie.", chinese: '没关系，陈杰。',
    chunks: ["It's", 'OK,', 'Chen', 'Jie.'],
    phonicsTip: "It's = It is，OK 两个字母都大写，人名前加逗号！"
  },
  {
    id: '3A-1-s07', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: 'Hey, Sarah! We can share.', chinese: '嘿，萨拉！我们可以分享。',
    chunks: ['Hey,', 'Sarah!', 'We', 'can', 'share.'],
    phonicsTip: '情态动词 can 后面直接跟动词原形 share！'
  },
  {
    id: '3A-1-s08', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: 'Thank you, Chen Jie.', chinese: '谢谢你，陈杰。',
    chunks: ['Thank', 'you,', 'Chen', 'Jie.'],
    phonicsTip: '句首 Thank 大写，称呼 Chen Jie 前面加逗号！'
  },
  {
    id: '3A-1-s09', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: "I'm nice to my friends.", chinese: '我对我的朋友们很好。',
    chunks: ["I'm", 'nice', 'to', 'my', 'friends.'],
    phonicsTip: '固定搭配 be nice to my friends，别忘复数 s 和句号！'
  },

  // ==================== 3A Unit 2 Different families (Ee–Hh) ====================
  // 必背单词 (20)
  {
    id: '3A-2-w01', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'mum', chinese: '（口语）妈妈', ipa: '/mʌm/',
    chunks: ['m', 'u', 'm'], phonicsPattern: 'u /ʌ/',
    phonicsTip: '重读闭音节 u 读短音 /ʌ/，前后都是 m！'
  },
  {
    id: '3A-2-w02', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'dad', chinese: '（口语）爸爸；爹爹', ipa: '/dæd/',
    chunks: ['d', 'a', 'd'], phonicsPattern: 'Dd /d/ + a /æ/',
    phonicsTip: '前后都是 d，中间短元音 a 读 /æ/！'
  },
  {
    id: '3A-2-w03', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'grandma', chinese: '奶奶；姥姥', ipa: '/ˈɡrænmɑː/',
    chunks: ['grand', 'ma'], phonicsPattern: '合成词',
    phonicsTip: 'grand（大/祖辈）+ ma（妈妈）= 奶奶/姥姥！'
  },
  {
    id: '3A-2-w04', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'grandpa', chinese: '爷爷；姥爷', ipa: '/ˈɡrænpɑː/',
    chunks: ['grand', 'pa'], phonicsPattern: '合成词',
    phonicsTip: 'grand（大/祖辈）+ pa（爸爸）= 爷爷/姥爷！'
  },
  {
    id: '3A-2-w05', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'grandfather', chinese: '（外）祖父；爷爷；外公', ipa: '/ˈɡrænfɑːðə(r)/',
    chunks: ['grand', 'fa', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: 'grand + father 拼在一起，先背会 father 就能秒写！'
  },
  {
    id: '3A-2-w06', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'grandmother', chinese: '（外）祖母；奶奶；外婆', ipa: '/ˈɡrænmʌðə(r)/',
    chunks: ['grand', 'mo', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: 'grand + mother 拼在一起，注意末尾 er 轻读 /ə/！'
  },
  {
    id: '3A-2-w07', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'mother', chinese: '母亲；妈妈', ipa: '/ˈmʌðə(r)/',
    chunks: ['mo', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: 'mo + ther，和 brother 同尾 ther，o 在这里读 /ʌ/！'
  },
  {
    id: '3A-2-w08', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'father', chinese: '父亲；爸爸', ipa: '/ˈfɑːðə(r)/',
    chunks: ['fa', 'ther'], phonicsPattern: 'Ff /f/ + er /ə/',
    phonicsTip: '本单元语音 F 发 /f/，fa 读长音 /fɑː/ + ther！'
  },
  {
    id: '3A-2-w09', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'me', chinese: '我（宾格）', ipa: '/miː/',
    chunks: ['m', 'e'], phonicsPattern: '开音节 e /iː/',
    phonicsTip: '作主语用 I，作宾语用 me（如 Look at me）！'
  },
  {
    id: '3A-2-w10', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'sister', chinese: '姐；妹', ipa: '/ˈsɪstə(r)/',
    chunks: ['sis', 'ter'], phonicsPattern: 'er /ə/',
    phonicsTip: '两拍 sis · ter，结尾 er 读 /ə/！'
  },
  {
    id: '3A-2-w11', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'family', chinese: '家；家庭', ipa: '/ˈfæməli/',
    chunks: ['fa', 'mi', 'ly'], phonicsPattern: '词尾 y /i/',
    phonicsTip: '三拍 fa · mi · ly，复数变 y 为 i 加 es → families！'
  },
  {
    id: '3A-2-w12', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'have', chinese: '有', ipa: '/hæv/',
    chunks: ['h', 'a', 've'], phonicsPattern: 'Hh /h/',
    phonicsTip: '本单元语音 H 发 /h/（hot, hat, have），这里 a 读短音 /æ/！'
  },
  {
    id: '3A-2-w13', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'big', chinese: '大的', ipa: '/bɪɡ/',
    chunks: ['b', 'i', 'g'], phonicsPattern: 'Gg /ɡ/',
    phonicsTip: '本单元语音 G 发 /ɡ/（girl, pig, big），短元音 i 读 /ɪ/！'
  },
  {
    id: '3A-2-w14', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'brother', chinese: '哥；弟', ipa: '/ˈbrʌðə(r)/',
    chunks: ['bro', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: 'bro + ther，注意中间是 o 不是 u，发音和 mother 同韵！'
  },
  {
    id: '3A-2-w15', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'cousin', chinese: '堂（表）兄弟；堂（表）姐妹', ipa: '/ˈkʌzn/',
    chunks: ['cou', 'sin'], phonicsPattern: 'ou /ʌ/',
    phonicsTip: '易错词！拆成 cou + sin，这里 ou 读短音 /ʌ/，不要漏掉 u！'
  },
  {
    id: '3A-2-w16', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'baby', chinese: '婴儿', ipa: '/ˈbeɪbi/',
    chunks: ['ba', 'by'], phonicsPattern: '词尾 y /i/',
    phonicsTip: '两拍 ba · by，复数变 y 为 i 加 es → babies！'
  },
  {
    id: '3A-2-w17', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'small', chinese: '小的', ipa: '/smɔːl/',
    chunks: ['sm', 'all'], phonicsPattern: 'all /ɔːl/',
    phonicsTip: 'sm + all（全部），all 读长音 /ɔːl/（tall, ball, small）！'
  },
  {
    id: '3A-2-w18', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'uncle', chinese: '伯父；叔父；舅父；姑父；姨父', ipa: '/ˈʌŋkl/',
    chunks: ['un', 'cle'], phonicsPattern: 'cle /kl/',
    phonicsTip: '两拍 un · cle，前面加冠词要用 an uncle（元音开头）！'
  },
  {
    id: '3A-2-w19', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'aunt', chinese: '伯母；婶母；舅母；姑母；姨母', ipa: '/ɑːnt/',
    chunks: ['au', 'nt'], phonicsPattern: 'au /ɑː/',
    phonicsTip: '易错词！比蚂蚁 ant 多一个 u，前面要用 an aunt！'
  },
  {
    id: '3A-2-w20', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'some', chinese: '一些', ipa: '/sʌm/',
    chunks: ['s', 'o', 'me'], phonicsPattern: 'o /ʌ/',
    phonicsTip: 'some 后面常接复数名词或不可数名词，o 读 /ʌ/，e 不发音！'
  },
  // 常考短语 (10)
  {
    id: '3A-2-p01', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'my friend', chinese: '我的朋友',
    chunks: ['my', 'friend'],
    phonicsTip: '前面已经有 my 了，不要再加 a 哦（不能说 my a friend）！'
  },
  {
    id: '3A-2-p02', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'my family', chinese: '我的家庭',
    chunks: ['my', 'family'],
    phonicsTip: 'my + family（fa-mi-ly），注意 y 不要漏！'
  },
  {
    id: '3A-2-p03', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'have a big family', chinese: '有一个大家庭',
    chunks: ['have', 'a', 'big', 'family'],
    phonicsTip: '表达“拥有”用实义动词 have，不能用 am/is/are！'
  },
  {
    id: '3A-2-p04', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'small family', chinese: '小家庭',
    chunks: ['small', 'family'],
    phonicsTip: 'small（小的）和 big（大的）是一对反义词！'
  },
  {
    id: '3A-2-p05', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'baby sister', chinese: '小妹妹',
    chunks: ['baby', 'sister'],
    phonicsTip: 'baby + sister = 小妹妹，baby brother = 小弟弟！'
  },
  {
    id: '3A-2-p06', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'family tree', chinese: '家谱',
    chunks: ['family', 'tree'],
    phonicsTip: '家庭树就是家谱，tree 里双 e 读长音 /iː/！'
  },
  {
    id: '3A-2-p07', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'talk with', chinese: '和……交谈',
    chunks: ['talk', 'with'],
    phonicsTip: 'talk 里的 l 不发音，和某人交谈用介词 with（也可说 talk to）！'
  },
  {
    id: '3A-2-p08', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'family love', chinese: '家人之爱',
    chunks: ['family', 'love'],
    phonicsTip: 'love 里 o 读 /ʌ/，结尾 e 不发音！'
  },
  {
    id: '3A-2-p09', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'love each other', chinese: '彼此相爱',
    chunks: ['love', 'each', 'other'],
    phonicsTip: 'each（ea /iː/ + ch）+ other = 互相、彼此！'
  },
  {
    id: '3A-2-p10', bookId: '3A', unitNumber: 2, kind: 'phrase',
    english: 'different families', chinese: '不同的家庭',
    chunks: ['different', 'families'],
    phonicsTip: 'family 变复数：把 y 改成 i 再加 es → families！'
  },
  // 必会句型 (7)
  {
    id: '3A-2-s01', bookId: '3A', unitNumber: 2, kind: 'sentence',
    english: 'This is my grandma.', chinese: '这是我的奶奶。',
    chunks: ['This', 'is', 'my', 'grandma.'],
    phonicsTip: '介绍单个人用 This is...，且前面有 my 时 grandma 小写不加 a！'
  },
  {
    id: '3A-2-s02', bookId: '3A', unitNumber: 2, kind: 'sentence',
    english: 'Look! This is my family.', chinese: '看！这是我的家庭。',
    chunks: ['Look!', 'This', 'is', 'my', 'family.'],
    phonicsTip: 'Look! 后面新起一句 This 首字母大写！'
  },
  {
    id: '3A-2-s03', bookId: '3A', unitNumber: 2, kind: 'sentence',
    english: 'Is that your brother?', chinese: '那是你弟弟吗？',
    chunks: ['Is', 'that', 'your', 'brother?'],
    phonicsTip: '问远处的人用 that，一般疑问句把 Is 放句首，句末打问号！'
  },
  {
    id: '3A-2-s04', bookId: '3A', unitNumber: 2, kind: 'sentence',
    english: 'Yes, it is.', chinese: '对，是的。',
    chunks: ['Yes,', 'it', 'is.'],
    phonicsTip: '高频易错！回答 Is this/that...? 必须用 it，不能用 he/she！'
  },
  {
    id: '3A-2-s05', bookId: '3A', unitNumber: 2, kind: 'sentence',
    english: "No, it's my cousin.", chinese: '不，是我堂姐。',
    chunks: ['No,', "it's", 'my', 'cousin.'],
    phonicsTip: "回答 Is this/that...? 否定用 No, it's...（it is 的缩写）！"
  },
  {
    id: '3A-2-s06', bookId: '3A', unitNumber: 2, kind: 'sentence',
    english: 'I have an aunt.', chinese: '我有一个阿姨。',
    chunks: ['I', 'have', 'an', 'aunt.'],
    phonicsTip: 'aunt 以元音音素 /ɑː/ 开头，前面必须用 an 不能用 a！'
  },
  {
    id: '3A-2-s07', bookId: '3A', unitNumber: 2, kind: 'sentence',
    english: 'They love each other.', chinese: '他们相互关爱。',
    chunks: ['They', 'love', 'each', 'other.'],
    phonicsTip: '主语 They 是复数，后面动词 love 用原形不加 s！'
  },

  // ==================== 3A Unit 3 Our animal friends (Ii–Ll) ====================
  // 必背单词 (21 + 1 phrase red panda)
  {
    id: '3A-3-w01', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'like', chinese: '喜欢', ipa: '/laɪk/',
    chunks: ['l', 'i', 'ke'], phonicsPattern: 'Ll /l/ + i_e /aɪ/',
    phonicsTip: '本单元语音 L 发 /l/，末尾静音 e 让 i 读 /aɪ/！'
  },
  {
    id: '3A-3-w02', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'dog', chinese: '狗', ipa: '/dɒɡ/',
    chunks: ['d', 'o', 'g'], phonicsPattern: 'o /ɒ/',
    phonicsTip: '经典 CVC 短音词 d · o · g，按音拼写零难度！'
  },
  {
    id: '3A-3-w03', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'pet', chinese: '宠物', ipa: '/pet/',
    chunks: ['p', 'e', 't'], phonicsPattern: 'e /e/',
    phonicsTip: '短元音 e 读 /e/，复数直接加 s → pets！'
  },
  {
    id: '3A-3-w04', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'cat', chinese: '猫', ipa: '/kæt/',
    chunks: ['c', 'a', 't'], phonicsPattern: 'a /æ/',
    phonicsTip: '经典 CVC 短音词 c · a · t，a 读 /æ/！'
  },
  {
    id: '3A-3-w05', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'fish', chinese: '鱼；鱼肉', ipa: '/fɪʃ/',
    chunks: ['f', 'i', 'sh'], phonicsPattern: 'sh /ʃ/',
    phonicsTip: '短元音 i 读 /ɪ/ + sh 读“嘘” /ʃ/！'
  },
  {
    id: '3A-3-w06', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'bird', chinese: '鸟', ipa: '/bɜːd/',
    chunks: ['b', 'ir', 'd'], phonicsPattern: 'ir /ɜː/',
    phonicsTip: 'R控元音 ir 读 /ɜː/，像 girl, shirt 一样！'
  },
  {
    id: '3A-3-w07', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'rabbit', chinese: '兔', ipa: '/ˈræbɪt/',
    chunks: ['rab', 'bit'], phonicsPattern: '双写 bb',
    phonicsTip: '易错点：小兔子有两只长耳朵，所以中间有两个 b（rab-bit）！'
  },
  {
    id: '3A-3-w08', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'go', chinese: '去；走', ipa: '/ɡəʊ/',
    chunks: ['g', 'o'], phonicsPattern: '开音节 o /əʊ/',
    phonicsTip: '开音节字母 o 读字母名 /əʊ/！'
  },
  {
    id: '3A-3-w09', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'zoo', chinese: '动物园', ipa: '/zuː/',
    chunks: ['z', 'oo'], phonicsPattern: 'oo /uː/',
    phonicsTip: 'z + 双 o 读长音 /uː/，复数直接加 s → zoos！'
  },
  {
    id: '3A-3-w10', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'fox', chinese: '狐狸', ipa: '/fɒks/',
    chunks: ['f', 'o', 'x'], phonicsPattern: 'x /ks/',
    phonicsTip: '结尾 x 读 /ks/，以 x 结尾变复数要加 es → foxes！'
  },
  {
    id: '3A-3-w11', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'Miss', chinese: '（学生对女教师的称呼）老师；女士', ipa: '/mɪs/',
    chunks: ['M', 'i', 'ss'], phonicsPattern: '双写 ss + 大写',
    phonicsTip: '称呼老师时首字母 M 必须大写，结尾是双 s！'
  },
  {
    id: '3A-3-w12', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'panda', chinese: '大熊猫', ipa: '/ˈpændə/',
    chunks: ['pan', 'da'], phonicsPattern: '两音节',
    phonicsTip: '两拍 pan · da，小熊猫是 red panda！'
  },
  {
    id: '3A-3-w13', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'cute', chinese: '可爱的', ipa: '/kjuːt/',
    chunks: ['c', 'u', 'te'], phonicsPattern: 'u_e /juː/',
    phonicsTip: '末尾静音 e 让前面的 u 读字母名 /juː/！'
  },
  {
    id: '3A-3-w14', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'monkey', chinese: '猴子', ipa: '/ˈmʌŋki/',
    chunks: ['mon', 'key'], phonicsPattern: 'ey /i/',
    phonicsTip: 'mon + key（钥匙），以“元音+y”结尾复数直接加 s → monkeys！'
  },
  {
    id: '3A-3-w15', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'tiger', chinese: '老虎', ipa: '/ˈtaɪɡə(r)/',
    chunks: ['ti', 'ger'], phonicsPattern: 'er /ə/',
    phonicsTip: '两拍 ti · ger，开音节 i 读 /aɪ/，词尾 er 读 /ə/！'
  },
  {
    id: '3A-3-w16', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'elephant', chinese: '大象', ipa: '/ˈelɪfənt/',
    chunks: ['el', 'e', 'phant'], phonicsPattern: 'ph /f/',
    phonicsTip: '三拍 el · e · phant，ph 发 /f/！一头大象要说 an elephant！'
  },
  {
    id: '3A-3-w17', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'lion', chinese: '狮；狮子', ipa: '/ˈlaɪən/',
    chunks: ['li', 'on'], phonicsPattern: 'Ll /l/',
    phonicsTip: '本单元语音 L 发 /l/（leg, lion），两拍 li · on！'
  },
  {
    id: '3A-3-w18', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'animal', chinese: '动物', ipa: '/ˈænɪml/',
    chunks: ['a', 'ni', 'mal'], phonicsPattern: '三音节',
    phonicsTip: '三拍 a · ni · mal，一只动物要说 an animal！'
  },
  {
    id: '3A-3-w19', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'giraffe', chinese: '长颈鹿', ipa: '/dʒəˈrɑːf/',
    chunks: ['gi', 'ra', 'ffe'], phonicsPattern: '双写 ff + e',
    phonicsTip: '高频易错词！gi · ra · ffe，长颈鹿脖子长，结尾两个 f 再带个 e！'
  },
  {
    id: '3A-3-w20', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'tall', chinese: '高的', ipa: '/tɔːl/',
    chunks: ['t', 'all'], phonicsPattern: 'all /ɔːl/',
    phonicsTip: 't + all（读 /ɔːl/），和 small, ball 押韵！'
  },
  {
    id: '3A-3-w21', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'fast', chinese: '快的', ipa: '/fɑːst/',
    chunks: ['f', 'a', 'st'], phonicsPattern: 'st 尾音',
    phonicsTip: '按读音拼 f · a · s · t，The lion is fast!'
  },
  // 常考短语 (13)
  {
    id: '3A-3-p01', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'red panda', chinese: '小熊猫',
    chunks: ['red', 'panda'],
    phonicsTip: '小熊猫英文不是 small panda，而是 red panda（红毛小熊猫）！'
  },
  {
    id: '3A-3-p02', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'come in', chinese: '进来',
    chunks: ['come', 'in'],
    phonicsTip: 'come（来）+ in（里面）= 进来！'
  },
  {
    id: '3A-3-p03', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'have a pet', chinese: '有一只宠物',
    chunks: ['have', 'a', 'pet'],
    phonicsTip: 'pet 是可数名词单数，前面必须加 a！'
  },
  {
    id: '3A-3-p04', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'like birds', chinese: '喜欢鸟',
    chunks: ['like', 'birds'],
    phonicsTip: '泛指喜欢某一类动物，名词要用复数 birds！'
  },
  {
    id: '3A-3-p05', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'pet shop', chinese: '宠物店',
    chunks: ['pet', 'shop'],
    phonicsTip: 'pet（宠物）+ shop（商店，sh 读 /ʃ/）！'
  },
  {
    id: '3A-3-p06', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'go to the zoo', chinese: '去动物园',
    chunks: ['go', 'to', 'the', 'zoo'],
    phonicsTip: '防漏介词与冠词：go to + the + zoo，to 和 the 都不能丢！'
  },
  {
    id: '3A-3-p07', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'wild animals', chinese: '野生动物',
    chunks: ['wild', 'animals'],
    phonicsTip: 'wild（野生的，i 读 /aɪ/）+ animals（复数）！'
  },
  {
    id: '3A-3-p08', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'sing like a bird', chinese: '像鸟一样唱歌',
    chunks: ['sing', 'like', 'a', 'bird'],
    phonicsTip: '这里的 like 不是“喜欢”，是介词“像……一样”！'
  },
  {
    id: '3A-3-p09', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'swim like a fish', chinese: '像鱼一样游',
    chunks: ['swim', 'like', 'a', 'fish'],
    phonicsTip: 'swim（sw + im）+ like + a + fish！'
  },
  {
    id: '3A-3-p10', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'run like a dog', chinese: '像狗一样跑',
    chunks: ['run', 'like', 'a', 'dog'],
    phonicsTip: 'run（跑）+ like + a + dog！'
  },
  {
    id: '3A-3-p11', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'hop like a rabbit', chinese: '像兔子一样跳',
    chunks: ['hop', 'like', 'a', 'rabbit'],
    phonicsTip: 'hop 是单脚/小步蹦跳，兔子双 b（rabbit）别写错！'
  },
  {
    id: '3A-3-p12', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'amazing animals', chinese: '神奇的动物',
    chunks: ['amazing', 'animals'],
    phonicsTip: 'amazing 拆成 a · ma · zing（令人惊叹的）！'
  },
  {
    id: '3A-3-p13', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'sleep like a cat', chinese: '像猫一样睡觉',
    chunks: ['sleep', 'like', 'a', 'cat'],
    phonicsTip: 'sleep 里双 e 读长音 /iː/！'
  },
  // 必会句型 (10)
  {
    id: '3A-3-s01', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: 'Good morning, Mike!', chinese: '早上好，迈克！',
    chunks: ['Good', 'morning,', 'Mike!'],
    phonicsTip: 'morning 拆成 mor · ning，人名前加逗号！'
  },
  {
    id: '3A-3-s02', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: 'Good morning! Come in.', chinese: '早上好！进来吧。',
    chunks: ['Good', 'morning!', 'Come', 'in.'],
    phonicsTip: '感叹号后新句子 Come 首字母大写！'
  },
  {
    id: '3A-3-s03', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: 'Do you have a pet?', chinese: '你有宠物吗？',
    chunks: ['Do', 'you', 'have', 'a', 'pet?'],
    phonicsTip: '考点：实义动词 have 变疑问句必须借助助动词 Do，且别漏 a！'
  },
  {
    id: '3A-3-s04', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: "Yes, I do. I have a cat.", chinese: '是的，我有。我有一只猫。',
    chunks: ['Yes,', 'I', 'do.', 'I', 'have', 'a', 'cat.'],
    phonicsTip: '用 Do 提问就用 do/don\'t 回答！'
  },
  {
    id: '3A-3-s05', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: "No, I don't.", chinese: '不，我没有。',
    chunks: ['No,', 'I', "don't."],
    phonicsTip: "don't 是 do not 的缩写，撇号不能漏！"
  },
  {
    id: '3A-3-s06', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: "Let's go to the zoo!", chinese: '我们一起去动物园吧！',
    chunks: ["Let's", 'go', 'to', 'the', 'zoo!'],
    phonicsTip: "Let's = Let us，后接动词原形 go，记住 go to the zoo！"
  },
  {
    id: '3A-3-s07', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: 'I like rabbits.', chinese: '我喜欢兔子。',
    chunks: ['I', 'like', 'rabbits.'],
    phonicsTip: '表达喜欢某类动物，名词要加复数 s（rabbits）！'
  },
  {
    id: '3A-3-s08', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: "What's this? It's a fox.", chinese: '这是什么？是只狐狸。',
    chunks: ["What's", 'this?', "It's", 'a', 'fox.'],
    phonicsTip: "回答 What's this/that? 必须用 It's...，不能用 This is..."
  },
  {
    id: '3A-3-s09', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: "Miss White, what's that?", chinese: '怀特老师，那是什么？',
    chunks: ['Miss', 'White,', "what's", 'that?'],
    phonicsTip: "Miss White 首字母大写，逗号后面 what's 的 w 要小写！"
  },
  {
    id: '3A-3-s10', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: 'The lion is fast.', chinese: '狮子是快的。',
    chunks: ['The', 'lion', 'is', 'fast.'],
    phonicsTip: '单数主语 The lion 配 is，形容词 fast 放在 is 后面！'
  },

  // ==================== 3A Unit 4 Plants around us (Mm–Pp) ====================
  // 必背单词 (18)
  {
    id: '3A-4-w01', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'apple', chinese: '苹果', ipa: '/ˈæpl/',
    chunks: ['ap', 'ple'], phonicsPattern: '双写 pp',
    phonicsTip: '两拍 ap · ple，一个苹果用 an apple！'
  },
  {
    id: '3A-4-w02', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'banana', chinese: '香蕉', ipa: '/bəˈnɑːnə/',
    chunks: ['ba', 'na', 'na'], phonicsPattern: '三音节节奏',
    phonicsTip: '超好记的节奏词：ba · na · na（两个 na 排排队）！'
  },
  {
    id: '3A-4-w03', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'farm', chinese: '农场', ipa: '/fɑːm/',
    chunks: ['f', 'ar', 'm'], phonicsPattern: 'ar /ɑː/',
    phonicsTip: 'R控元音 ar 读长音 /ɑː/，词尾 m 闭嘴（Mm /m/）！'
  },
  {
    id: '3A-4-w04', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'air', chinese: '空气', ipa: '/eə(r)/',
    chunks: ['air'], phonicsPattern: 'air /eə/',
    phonicsTip: 'air 是不可数名词，不能说 an air，常说 fresh air！'
  },
  {
    id: '3A-4-w05', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'orange', chinese: '橙子；柑橘', ipa: '/ˈɒrɪndʒ/',
    chunks: ['or', 'ange'], phonicsPattern: 'Oo /ɒ/ + ge /dʒ/',
    phonicsTip: '本单元语音 O 发 /ɒ/（orange, fox），结尾 ge 读 /dʒ/！'
  },
  {
    id: '3A-4-w06', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'grape', chinese: '葡萄', ipa: '/ɡreɪp/',
    chunks: ['gr', 'a', 'pe'], phonicsPattern: 'a_e /eɪ/',
    phonicsTip: '辅音连缀 gr + 魔法静音 e 让 a 读字母名 /eɪ/！'
  },
  {
    id: '3A-4-w07', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'school', chinese: '学校', ipa: '/skuːl/',
    chunks: ['sch', 'oo', 'l'], phonicsPattern: 'oo /uː/',
    phonicsTip: '注意 s 后面的 ch 在这里读 /k/，双 o 读长音 /uː/！'
  },
  {
    id: '3A-4-w08', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'garden', chinese: '花园', ipa: '/ˈɡɑːdn/',
    chunks: ['gar', 'den'], phonicsPattern: 'ar /ɑː/',
    phonicsTip: '两拍 gar · den，ar 读长音 /ɑː/！'
  },
  {
    id: '3A-4-w09', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'need', chinese: '需要', ipa: '/niːd/',
    chunks: ['n', 'ee', 'd'], phonicsPattern: 'Nn /n/ + ee /iː/',
    phonicsTip: '本单元语音 N 发 /n/，双 e 微笑拉长读 /iː/！'
  },
  {
    id: '3A-4-w10', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'water', chinese: '给……浇水；水', ipa: '/ˈwɔːtə(r)/',
    chunks: ['wa', 'ter'], phonicsPattern: 'er /ə/',
    phonicsTip: '既可作名词“水”，也可作动词“浇水”（water the flowers）！'
  },
  {
    id: '3A-4-w11', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'flower', chinese: '花；花朵', ipa: '/ˈflaʊə(r)/',
    chunks: ['fl', 'ow', 'er'], phonicsPattern: 'ow /aʊ/ + er /ə/',
    phonicsTip: 'fl + ow（读 /aʊ/）+ er（轻读 /ə/）！'
  },
  {
    id: '3A-4-w12', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'grass', chinese: '草；草地', ipa: '/ɡrɑːs/',
    chunks: ['gr', 'a', 'ss'], phonicsPattern: '双写 ss',
    phonicsTip: '辅音连缀 gr + a + 双写 ss，grass 通常是不可数名词！'
  },
  {
    id: '3A-4-w13', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'plant', chinese: '种植；植物', ipa: '/plɑːnt/',
    chunks: ['pl', 'a', 'nt'], phonicsPattern: 'Pp /p/',
    phonicsTip: '本单元语音 P 发 /p/，pl + a + nt，既能当动词“种”也能当名词“植物”！'
  },
  {
    id: '3A-4-w14', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'new', chinese: '新的', ipa: '/njuː/',
    chunks: ['n', 'ew'], phonicsPattern: 'Nn /n/ + ew /juː/',
    phonicsTip: '本单元语音 N 例词（new, fan），ew 读 /juː/！'
  },
  {
    id: '3A-4-w15', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'tree', chinese: '树', ipa: '/triː/',
    chunks: ['tr', 'ee'], phonicsPattern: 'tr /tr/ + ee /iː/',
    phonicsTip: 'tr + 双 e 微笑拉长读 /iː/，别和数字 three 混淆！'
  },
  {
    id: '3A-4-w16', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'sun', chinese: '阳光；太阳', ipa: '/sʌn/',
    chunks: ['s', 'u', 'n'], phonicsPattern: 'u /ʌ/',
    phonicsTip: '短元音 u 读 /ʌ/，太阳独一无二，特指常说 the sun！'
  },
  {
    id: '3A-4-w17', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'give', chinese: '给', ipa: '/ɡɪv/',
    chunks: ['g', 'i', 've'], phonicsPattern: '短音特例',
    phonicsTip: '注意特例：虽然末尾有 e，但 i 仍读短音 /ɪ/（和 live 一样）！'
  },
  {
    id: '3A-4-w18', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'them', chinese: '它们；他们；她们（宾格）', ipa: '/ðem/',
    chunks: ['th', 'e', 'm'], phonicsPattern: 'th /ð/',
    phonicsTip: 'they 的宾格形式，用在动词或介词后面（如 help them）！'
  },
  // 常考短语 (10)
  {
    id: '3A-4-p01', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'fresh air', chinese: '新鲜的空气',
    chunks: ['fresh', 'air'],
    phonicsTip: 'fresh（fr + e + sh）+ air，air 不可数前面不加 a！'
  },
  {
    id: '3A-4-p02', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'in spring', chinese: '在春天',
    chunks: ['in', 'spring'],
    phonicsTip: '季节前面固定用介词 in（in spring / summer / autumn / winter）！'
  },
  {
    id: '3A-4-p03', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'school gardens', chinese: '学校花园',
    chunks: ['school', 'gardens'],
    phonicsTip: 'school + gardens，复数直接加 s！'
  },
  {
    id: '3A-4-p04', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'fruit tree', chinese: '果树',
    chunks: ['fruit', 'tree'],
    phonicsTip: 'fruit 里 ui 读 /uː/（记住字母 i 不能漏写）！'
  },
  {
    id: '3A-4-p05', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'water the flowers', chinese: '浇花',
    chunks: ['water', 'the', 'flowers'],
    phonicsTip: '这里的 water 是动词“浇水”，别漏定冠词 the！'
  },
  {
    id: '3A-4-p06', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'plant trees', chinese: '种树',
    chunks: ['plant', 'trees'],
    phonicsTip: '动词 plant + 复数 trees！'
  },
  {
    id: '3A-4-p07', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'make some cards', chinese: '做一些卡片',
    chunks: ['make', 'some', 'cards'],
    phonicsTip: 'some 后面可数名词 card 要加 s 变复数 cards！'
  },
  {
    id: '3A-4-p08', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'give us many things', chinese: '给我们很多东西',
    chunks: ['give', 'us', 'many', 'things'],
    phonicsTip: '动词 give 后面人称代词用宾格 us，many 后加复数 things！'
  },
  {
    id: '3A-4-p09', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'need help', chinese: '需要帮助',
    chunks: ['need', 'help'],
    phonicsTip: 'need（需要）+ help（帮助），不可数不加 a！'
  },
  {
    id: '3A-4-p10', bookId: '3A', unitNumber: 4, kind: 'phrase',
    english: 'paper garden', chinese: '纸花园',
    chunks: ['paper', 'garden'],
    phonicsTip: 'paper 拆成 pa · per，garden 拆成 gar · den！'
  },
  // 必会句型 (6)
  {
    id: '3A-4-s01', bookId: '3A', unitNumber: 4, kind: 'sentence',
    english: 'Mike, do you like apples?', chinese: '迈克，你喜欢苹果吗？',
    chunks: ['Mike,', 'do', 'you', 'like', 'apples?'],
    phonicsTip: '考点：泛指喜欢水果要用复数 apples，且疑问句用 Do 开头！'
  },
  {
    id: '3A-4-s02', bookId: '3A', unitNumber: 4, kind: 'sentence',
    english: 'Do you like the farm?', chinese: '你们喜欢农场吗？',
    chunks: ['Do', 'you', 'like', 'the', 'farm?'],
    phonicsTip: '特指这个农场用 the farm，别漏掉 the！'
  },
  {
    id: '3A-4-s03', bookId: '3A', unitNumber: 4, kind: 'sentence',
    english: 'I like the fresh air.', chinese: '我喜欢新鲜的空气。',
    chunks: ['I', 'like', 'the', 'fresh', 'air.'],
    phonicsTip: 'air 不可数不加 s，前面搭配 the fresh air！'
  },
  {
    id: '3A-4-s04', bookId: '3A', unitNumber: 4, kind: 'sentence',
    english: 'We can plant new trees.', chinese: '我们可以种些新树。',
    chunks: ['We', 'can', 'plant', 'new', 'trees.'],
    phonicsTip: '情态动词 can 后直接跟动词原形 plant（不能加 to）！'
  },
  {
    id: '3A-4-s05', bookId: '3A', unitNumber: 4, kind: 'sentence',
    english: 'Plants can give us many things.', chinese: '植物能提供很多东西。',
    chunks: ['Plants', 'can', 'give', 'us', 'many', 'things.'],
    phonicsTip: 'give 后用宾格 us，many 后用复数 things！'
  },
  {
    id: '3A-4-s06', bookId: '3A', unitNumber: 4, kind: 'sentence',
    english: 'Plants need air, water and sun.', chinese: '植物需要空气、水和阳光。',
    chunks: ['Plants', 'need', 'air,', 'water', 'and', 'sun.'],
    phonicsTip: '高频考点：三样并列最后两项用 and 连接，不可数名词前都不加 a！'
  },

  // ==================== 3A Unit 5 The colourful world (Qq–Uu) ====================
  // 必背单词 (16 — some 已在 U2 出现，这里全部覆盖 U5 必记单词，避免 ID 冲突且单册全量)
  {
    id: '3A-5-w01', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'colour', chinese: '颜色', ipa: '/ˈkʌlə(r)/',
    chunks: ['co', 'lour'], phonicsPattern: 'Uu /ʌ/ + our /ə/',
    phonicsTip: '人教版用英式拼写 colour（带字母 u），复数 colours！'
  },
  {
    id: '3A-5-w02', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'green', chinese: '绿色；绿色的', ipa: '/ɡriːn/',
    chunks: ['gr', 'ee', 'n'], phonicsPattern: 'Rr /r/ + ee /iː/',
    phonicsTip: 'gr + 双 e 微笑拉长读 /iː/ + n！'
  },
  {
    id: '3A-5-w03', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'red', chinese: '红色；红色的', ipa: '/red/',
    chunks: ['r', 'e', 'd'], phonicsPattern: 'Rr /r/ + e /e/',
    phonicsTip: '本单元语音 R 例词（red, ruler, run），简单好拼！'
  },
  {
    id: '3A-5-w04', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'blue', chinese: '蓝色；蓝色的', ipa: '/bluː/',
    chunks: ['bl', 'ue'], phonicsPattern: 'ue /uː/',
    phonicsTip: 'bl + ue 读长音 /uː/，别漏写最后的 e！'
  },
  {
    id: '3A-5-w05', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'make', chinese: '使出现；做', ipa: '/meɪk/',
    chunks: ['m', 'a', 'ke'], phonicsPattern: 'a_e /eɪ/',
    phonicsTip: '魔法静音 e 让 a 读字母名 /eɪ/（Red and blue make purple）！'
  },
  {
    id: '3A-5-w06', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'purple', chinese: '紫色；紫色的', ipa: '/ˈpɜːpl/',
    chunks: ['pur', 'ple'], phonicsPattern: 'ur /ɜː/',
    phonicsTip: 'R控元音 ur 读 /ɜː/，拆成 pur · ple 两拍记！'
  },
  {
    id: '3A-5-w07', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'brown', chinese: '棕色；棕色的', ipa: '/braʊn/',
    chunks: ['br', 'ow', 'n'], phonicsPattern: 'ow /aʊ/',
    phonicsTip: 'br + ow（读 /aʊ/）+ n！'
  },
  {
    id: '3A-5-w08', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'bear', chinese: '熊', ipa: '/beə(r)/',
    chunks: ['b', 'ear'], phonicsPattern: 'ear /eə/',
    phonicsTip: 'b + ear（耳朵），记成“大熊有一对圆耳朵 ear”！'
  },
  {
    id: '3A-5-w09', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'yellow', chinese: '黄色；黄色的', ipa: '/ˈjeləʊ/',
    chunks: ['yel', 'low'], phonicsPattern: '双写 ll + ow /əʊ/',
    phonicsTip: '两拍 yel · low，中间有两个 l，词尾 ow 读 /əʊ/！'
  },
  {
    id: '3A-5-w10', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'duck', chinese: '鸭', ipa: '/dʌk/',
    chunks: ['d', 'u', 'ck'], phonicsPattern: 'Uu /ʌ/ + ck /k/',
    phonicsTip: '本单元语音 U 例词（up, duck），短元音后 ck 合体读 /k/！'
  },
  {
    id: '3A-5-w11', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'sea', chinese: '海；海洋', ipa: '/siː/',
    chunks: ['s', 'ea'], phonicsPattern: 'Ss /s/ + ea /iː/',
    phonicsTip: '本单元语音 S 例词（see, sea），和“看见 see”同音不同形！'
  },
  {
    id: '3A-5-w12', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'pink', chinese: '粉色；粉色的', ipa: '/pɪŋk/',
    chunks: ['p', 'i', 'nk'], phonicsPattern: 'nk /ŋk/',
    phonicsTip: 'p + i + nk（鼻音 /ŋk/，和 ink, drink 同韵）！'
  },
  {
    id: '3A-5-w13', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'draw', chinese: '画', ipa: '/drɔː/',
    chunks: ['dr', 'aw'], phonicsPattern: 'aw /ɔː/',
    phonicsTip: '辅音连缀 dr + aw 读长音 /ɔː/！'
  },
  {
    id: '3A-5-w14', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'white', chinese: '白色；白色的', ipa: '/waɪt/',
    chunks: ['wh', 'i', 'te'], phonicsPattern: 'wh /w/ + i_e /aɪ/',
    phonicsTip: '开头 wh 读 /w/，魔法静音 e 让 i 读 /aɪ/！'
  },
  {
    id: '3A-5-w15', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'black', chinese: '黑色；黑色的', ipa: '/blæk/',
    chunks: ['bl', 'a', 'ck'], phonicsPattern: 'ck /k/',
    phonicsTip: 'bl + 短元音 a /æ/ + ck 合体读 /k/！'
  },
  {
    id: '3A-5-w16', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'quiet', chinese: '安静的（语音 Qq 例词）', ipa: '/ˈkwaɪət/',
    chunks: ['qu', 'i', 'et'], phonicsPattern: 'Qq /kw/',
    phonicsTip: '本单元语音 Qq：q 总是和 u 牵手读 /kw/（quiet, queen）！'
  },
  // 常考短语 (10)
  {
    id: '3A-5-p01', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'make purple', chinese: '调出紫色',
    chunks: ['make', 'purple'],
    phonicsTip: 'make 后直接接颜色词，不用加 a！'
  },
  {
    id: '3A-5-p02', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'red and blue', chinese: '红色和蓝色',
    chunks: ['red', 'and', 'blue'],
    phonicsTip: '两种颜色作主语是复数概念，后面动词用 make 不用 makes！'
  },
  {
    id: '3A-5-p03', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'brown bear', chinese: '棕熊',
    chunks: ['brown', 'bear'],
    phonicsTip: '颜色形容词 brown 放在名词 bear 前面！'
  },
  {
    id: '3A-5-p04', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'yellow duck', chinese: '黄色的鸭子',
    chunks: ['yellow', 'duck'],
    phonicsTip: 'yellow（双 l）+ duck（ck 结尾）！'
  },
  {
    id: '3A-5-p05', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'purple flower', chinese: '紫色的花',
    chunks: ['purple', 'flower'],
    phonicsTip: 'purple（ur /ɜː/）+ flower（ow /aʊ/）！'
  },
  {
    id: '3A-5-p06', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'blue sea', chinese: '蓝色的海',
    chunks: ['blue', 'sea'],
    phonicsTip: 'blue + sea（海洋用 ea，不要写成 see）！'
  },
  {
    id: '3A-5-p07', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'green grass', chinese: '绿色的草',
    chunks: ['green', 'grass'],
    phonicsTip: 'green（双 e）+ grass（双 s）！'
  },
  {
    id: '3A-5-p08', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'draw some flowers', chinese: '画一些花',
    chunks: ['draw', 'some', 'flowers'],
    phonicsTip: 'some 后面接复数名词 flowers！'
  },
  {
    id: '3A-5-p09', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'colour flip book', chinese: '颜色翻翻书',
    chunks: ['colour', 'flip', 'book'],
    phonicsTip: 'flip（翻动）+ book（书）= 翻翻书！'
  },
  {
    id: '3A-5-p10', bookId: '3A', unitNumber: 5, kind: 'phrase',
    english: 'here and there', chinese: '到处',
    chunks: ['here', 'and', 'there'],
    phonicsTip: '固定短语：这里 here 和那里 there = 到处！'
  },
  // 必会句型 (5)
  {
    id: '3A-5-s01', bookId: '3A', unitNumber: 5, kind: 'sentence',
    english: 'What colour is it?', chinese: '它是什么颜色？',
    chunks: ['What', 'colour', 'is', 'it?'],
    phonicsTip: '问某一个东西的颜色用单数 What colour is it?'
  },
  {
    id: '3A-5-s02', bookId: '3A', unitNumber: 5, kind: 'sentence',
    english: "It's orange.", chinese: '它是橙红色的。',
    chunks: ["It's", 'orange.'],
    phonicsTip: "考点：不能漏掉 's，且单独说颜色前面不加 a/an！"
  },
  {
    id: '3A-5-s03', bookId: '3A', unitNumber: 5, kind: 'sentence',
    english: 'Red and blue make purple.', chinese: '红色加蓝色是紫色。',
    chunks: ['Red', 'and', 'blue', 'make', 'purple.'],
    phonicsTip: '考点：Red and blue 是复数，动词用 make 不能用 makes！'
  },
  {
    id: '3A-5-s04', bookId: '3A', unitNumber: 5, kind: 'sentence',
    english: 'What colours do you like?', chinese: '你喜欢什么颜色？',
    chunks: ['What', 'colours', 'do', 'you', 'like?'],
    phonicsTip: '易错点：问喜欢什么颜色，课本固定用复数 colours！'
  },
  {
    id: '3A-5-s05', bookId: '3A', unitNumber: 5, kind: 'sentence',
    english: 'I like red and pink.', chinese: '我喜欢红色和粉色。',
    chunks: ['I', 'like', 'red', 'and', 'pink.'],
    phonicsTip: 'like 后接颜色词直接写，不加 a/an，多个颜色用 and 连接！'
  },
  {
    id: '3A-5-s06', bookId: '3A', unitNumber: 5, kind: 'sentence',
    english: "Let's draw some purple and brown birds.", chinese: '我们画一些紫色和棕色的鸟吧。',
    chunks: ["Let's", 'draw', 'some', 'purple', 'and', 'brown', 'birds.'],
    phonicsTip: 'some 修饰复数 birds，and 连接两种颜色！'
  },

  // ==================== 3A Unit 6 Useful numbers (Vv–Zz) ====================
  // 必背单词 (16)
  {
    id: '3A-6-w01', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'old', chinese: '（多少）岁；年纪；旧的', ipa: '/əʊld/',
    chunks: ['o', 'ld'], phonicsPattern: 'old /əʊld/',
    phonicsTip: 'o 在 ld 前读长音 /əʊ/（和 cold, gold 押韵）！'
  },
  {
    id: '3A-6-w02', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'year', chinese: '年；年纪；岁数', ipa: '/jɪə(r)/',
    chunks: ['y', 'ear'], phonicsPattern: 'Yy /j/ + ear /ɪə/',
    phonicsTip: '本单元语音 Yy 在词首读 /j/（yellow, yes, year），加上 ear 就是一年！'
  },
  {
    id: '3A-6-w03', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'one', chinese: '一', ipa: '/wʌn/',
    chunks: ['o', 'ne'], phonicsPattern: '高频特例词',
    phonicsTip: 'one 读 /wʌn/，虽然拼写是 o 开头但发音是 /w/ 开头！'
  },
  {
    id: '3A-6-w04', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'two', chinese: '二', ipa: '/tuː/',
    chunks: ['t', 'wo'], phonicsPattern: '不发音 w',
    phonicsTip: '注意中间藏着不发音的 w，不要和“也 too”写混！'
  },
  {
    id: '3A-6-w05', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'three', chinese: '三', ipa: '/θriː/',
    chunks: ['th', 'r', 'ee'], phonicsPattern: 'th /θ/ + ee /iː/',
    phonicsTip: 'th 咬舌吹气 + r + 双 e 读 /iː/，比“树 tree”多一个 h！'
  },
  {
    id: '3A-6-w06', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'four', chinese: '四', ipa: '/fɔː(r)/',
    chunks: ['f', 'our'], phonicsPattern: 'our /ɔː/',
    phonicsTip: '记忆巧门：单词 four 正好有 4 个字母！'
  },
  {
    id: '3A-6-w07', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'five', chinese: '五', ipa: '/faɪv/',
    chunks: ['f', 'i', 've'], phonicsPattern: 'Vv /v/ + i_e /aɪ/',
    phonicsTip: '本单元语音 Vv 发 /v/（上齿轻咬下唇振动），魔法 e 让 i 读 /aɪ/！'
  },
  {
    id: '3A-6-w08', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'six', chinese: '六', ipa: '/sɪks/',
    chunks: ['s', 'i', 'x'], phonicsPattern: 'Xx /ks/',
    phonicsTip: '本单元语音 Xx 读 /ks/（box, fox, six）！'
  },
  {
    id: '3A-6-w09', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'seven', chinese: '七', ipa: '/ˈsevn/',
    chunks: ['se', 'ven'], phonicsPattern: 'Vv /v/',
    phonicsTip: '两拍 se · ven，里面有本单元字母 v 发 /v/！'
  },
  {
    id: '3A-6-w10', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'eight', chinese: '八', ipa: '/eɪt/',
    chunks: ['ei', 'gh', 't'], phonicsPattern: '不发音 gh',
    phonicsTip: '高频易错词！中间 gh 不发音，ei 读 /eɪ/，记牢 e-i-g-h-t！'
  },
  {
    id: '3A-6-w11', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'nine', chinese: '九', ipa: '/naɪn/',
    chunks: ['n', 'i', 'ne'], phonicsPattern: 'i_e /aɪ/',
    phonicsTip: '魔法静音 e 让 i 读字母名 /aɪ/！'
  },
  {
    id: '3A-6-w12', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'ten', chinese: '十', ipa: '/ten/',
    chunks: ['t', 'e', 'n'], phonicsPattern: 'e /e/',
    phonicsTip: '短元音 e 读 /e/，和 pen, hen 押韵！'
  },
  {
    id: '3A-6-w13', bookId: '3A', unitNumber: 6, kind: 'word',
    english: "o'clock", chinese: '（表示整点）……点钟', ipa: '/əˈklɒk/',
    chunks: ["o'", 'cl', 'o', 'ck'], phonicsPattern: 'ck /k/',
    phonicsTip: "别漏掉 o 后面的撇号 '，后面紧跟时钟 clock！"
  },
  {
    id: '3A-6-w14', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'cut', chinese: '切块；切', ipa: '/kʌt/',
    chunks: ['c', 'u', 't'], phonicsPattern: 'u /ʌ/',
    phonicsTip: '短元音 u 读 /ʌ/，不要和可爱的 cute（多一个 e）写混！'
  },
  {
    id: '3A-6-w15', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'eat', chinese: '吃', ipa: '/iːt/',
    chunks: ['ea', 't'], phonicsPattern: 'ea /iː/',
    phonicsTip: '字母组合 ea 微笑拉长读 /iː/ + t！'
  },
  {
    id: '3A-6-w16', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'cake', chinese: '蛋糕', ipa: '/keɪk/',
    chunks: ['c', 'a', 'ke'], phonicsPattern: 'a_e /eɪ/',
    phonicsTip: '魔法静音 e 让 a 读 /eɪ/，和 make, lake 同韵！'
  },
  // 常考短语 (6)
  {
    id: '3A-6-p01', bookId: '3A', unitNumber: 6, kind: 'phrase',
    english: 'five years old', chinese: '五岁',
    chunks: ['five', 'years', 'old'],
    phonicsTip: '大于 1 岁时，year 必须加复数 s → years old！'
  },
  {
    id: '3A-6-p02', bookId: '3A', unitNumber: 6, kind: 'phrase',
    english: 'how many', chinese: '多少（询问数量）',
    chunks: ['how', 'many'],
    phonicsTip: 'How many 后面必须接可数名词复数（如 How many apples?）！'
  },
  {
    id: '3A-6-p03', bookId: '3A', unitNumber: 6, kind: 'phrase',
    english: "seven o'clock", chinese: '七点钟',
    chunks: ['seven', "o'clock"],
    phonicsTip: "整点表达：数字 + o'clock（撇号不能忘）！"
  },
  {
    id: '3A-6-p04', bookId: '3A', unitNumber: 6, kind: 'phrase',
    english: 'Happy birthday!', chinese: '生日快乐！',
    chunks: ['Happy', 'birthday!'],
    phonicsTip: 'birthday = birth（出生，ir /ɜː/）+ day（日子）！'
  },
  {
    id: '3A-6-p05', bookId: '3A', unitNumber: 6, kind: 'phrase',
    english: 'one more cut', chinese: '再切一刀',
    chunks: ['one', 'more', 'cut'],
    phonicsTip: 'one more = 再来一个/再多一次！'
  },
  {
    id: '3A-6-p06', bookId: '3A', unitNumber: 6, kind: 'phrase',
    english: 'Here you are.', chinese: '给你。',
    chunks: ['Here', 'you', 'are.'],
    phonicsTip: '把东西递给别人时的必背礼貌句：Here you are.'
  },
  // 必会句型 (6)
  {
    id: '3A-6-s01', bookId: '3A', unitNumber: 6, kind: 'sentence',
    english: 'How old are you?', chinese: '你几岁了？',
    chunks: ['How', 'old', 'are', 'you?'],
    phonicsTip: '问年龄用 How old，注意与 you 搭配的 be 动词是 are！'
  },
  {
    id: '3A-6-s02', bookId: '3A', unitNumber: 6, kind: 'sentence',
    english: "I'm five years old.", chinese: '我五岁了。',
    chunks: ["I'm", 'five', 'years', 'old.'],
    phonicsTip: 'five 是复数，year 后面千万别漏加 s！'
  },
  {
    id: '3A-6-s03', bookId: '3A', unitNumber: 6, kind: 'sentence',
    english: 'How many apples?', chinese: '多少个苹果？',
    chunks: ['How', 'many', 'apples?'],
    phonicsTip: 'How many 问数量，后面的 apples 必须用复数！'
  },
  {
    id: '3A-6-s04', bookId: '3A', unitNumber: 6, kind: 'sentence',
    english: "That's ten yuan, please.", chinese: '一共十元，谢谢。',
    chunks: ["That's", 'ten', 'yuan,', 'please.'],
    phonicsTip: '人民币单位 yuan 单复数同形（不加 s），please 前面加逗号！'
  },
  {
    id: '3A-6-s05', bookId: '3A', unitNumber: 6, kind: 'sentence',
    english: "It's seven o'clock. Hurry!", chinese: '七点了。快点！',
    chunks: ["It's", 'seven', "o'clock.", 'Hurry!'],
    phonicsTip: "表示时间用 It's...，Hurry 句首大写配感叹号！"
  },
  {
    id: '3A-6-s06', bookId: '3A', unitNumber: 6, kind: 'sentence',
    english: "Let's cut the cake!", chinese: '让我们切蛋糕吧！',
    chunks: ["Let's", 'cut', 'the', 'cake!'],
    phonicsTip: "Let's 后直接接动词原形 cut，别漏特指冠词 the！"
  }
];

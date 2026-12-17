import type { StudyItem } from '../types';

// 人教版 PEP 三年级上册 (3A) & 三年级下册 (3B) 核心单词、短语与重点句子
export const PEP_GRADE_3: StudyItem[] = [
  // ===== 3A Unit 1 =====
  {
    id: '3A-1-1', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'ruler', chinese: '尺子', ipa: '/ˈruːlə/',
    chunks: ['ru', 'ler'], phonicsPattern: 'er /ə/',
    phonicsTip: '分成 ru + ler，末尾 er 轻读 /ə/！',
    example: 'I have a ruler.', exampleCn: '我有一把尺子。'
  },
  {
    id: '3A-1-2', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'pencil', chinese: '铅笔', ipa: '/ˈpensl/',
    chunks: ['pen', 'cil'], phonicsPattern: 'c 在 i 前读 /s/',
    phonicsTip: '先写钢笔 pen，后面加上 cil（c 在 i 前读 /s/）！',
    example: 'Show me your pencil.', exampleCn: '给我看看你的铅笔。'
  },
  {
    id: '3A-1-3', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'eraser', chinese: '橡皮', ipa: '/ɪˈreɪzə/',
    chunks: ['e', 'ra', 'ser'], phonicsPattern: 'er /ə/',
    phonicsTip: '三拍拼读 e · ra · ser，中间 a 读字母名 /eɪ/！',
    example: 'I have an eraser.', exampleCn: '我有一块橡皮。'
  },
  {
    id: '3A-1-4', bookId: '3A', unitNumber: 1, kind: 'word',
    english: 'crayon', chinese: '蜡笔', ipa: '/ˈkreɪən/',
    chunks: ['cray', 'on'], phonicsPattern: 'ay /eɪ/',
    phonicsTip: '拆成 cray + on，ay 读字母 A 本音 /eɪ/！',
    example: 'Carry your crayon.', exampleCn: '带上你的蜡笔。'
  },
  {
    id: '3A-1-5', bookId: '3A', unitNumber: 1, kind: 'phrase',
    english: 'pencil box', chinese: '铅笔盒',
    chunks: ['pencil', 'box'],
    phonicsTip: '短语由两个词组成，中间有空格：pencil（铅笔）+ box（盒子）！'
  },
  {
    id: '3A-1-6', bookId: '3A', unitNumber: 1, kind: 'sentence',
    english: 'I have a pencil and an eraser.', chinese: '我有一支铅笔和一块橡皮。',
    chunks: ['I', 'have', 'a', 'pencil', 'and', 'an', 'eraser.'],
    phonicsTip: '注意 eraser 以元音音素开头，前面要用 an 而不是 a！'
  },

  // ===== 3A Unit 2 =====
  {
    id: '3A-2-1', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'green', chinese: '绿色的', ipa: '/ɡriːn/',
    chunks: ['gr', 'ee', 'n'], phonicsPattern: 'ee /iː/',
    phonicsTip: '辅音连缀 gr + 双 e 微笑长音 /iː/ + n！',
    example: 'I see green.', exampleCn: '我看见绿色。'
  },
  {
    id: '3A-2-2', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'yellow', chinese: '黄色的', ipa: '/ˈjeləʊ/',
    chunks: ['yel', 'low'], phonicsPattern: 'ow /əʊ/',
    phonicsTip: '两拍 yel · low，注意中间有两个 l，结尾 ow 读 /əʊ/！',
    example: 'Colour it yellow.', exampleCn: '把它涂成黄色。'
  },
  {
    id: '3A-2-3', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'brown', chinese: '棕色的', ipa: '/braʊn/',
    chunks: ['br', 'ow', 'n'], phonicsPattern: 'ow /aʊ/',
    phonicsTip: 'br + ow（嘴巴张大读 /aʊ/）+ n！',
    example: 'Touch the brown ground.', exampleCn: '摸一摸棕色的地面。'
  },
  {
    id: '3A-2-4', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'white', chinese: '白色的', ipa: '/waɪt/',
    chunks: ['wh', 'i', 'te'], phonicsPattern: 'wh /w/ + i_e /aɪ/',
    phonicsTip: '开头 wh 读 /w/，末尾魔法静音 e 让 i 读本音 /aɪ/！',
    example: 'White clouds are pretty.', exampleCn: '白云很漂亮。'
  },
  {
    id: '3A-2-5', bookId: '3A', unitNumber: 2, kind: 'word',
    english: 'orange', chinese: '橙色；橙子', ipa: '/ˈɒrɪndʒ/',
    chunks: ['or', 'ange'], phonicsPattern: 'ge /dʒ/',
    phonicsTip: 'or + ange，结尾 ge 发出软软的 /dʒ/ 音！',
    example: 'An orange is orange.', exampleCn: '一个橙子是橙色的。'
  },
  {
    id: '3A-2-6', bookId: '3A', unitNumber: 2, kind: 'sentence',
    english: 'Nice to meet you.', chinese: '很高兴见到你。',
    chunks: ['Nice', 'to', 'meet', 'you.'],
    phonicsTip: '注意介词 to 别漏掉，meet 是双 e（见人要睁开两只眼睛 ee）！'
  },

  // ===== 3A Unit 3 =====
  {
    id: '3A-3-1', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'face', chinese: '脸', ipa: '/feɪs/',
    chunks: ['f', 'a', 'ce'], phonicsPattern: 'a_e /eɪ/',
    phonicsTip: '魔法静音 e 让 a 读本音 /eɪ/，ce 读 /s/！',
    example: 'Touch your face.', exampleCn: '摸摸你的脸。'
  },
  {
    id: '3A-3-2', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'mouth', chinese: '嘴', ipa: '/maʊθ/',
    chunks: ['m', 'ou', 'th'], phonicsPattern: 'ou /aʊ/ + th /θ/',
    phonicsTip: 'ou 读 /aʊ/，结尾 th 轻轻咬舌尖吹气！',
    example: 'Open your mouth.', exampleCn: '张开你的嘴。'
  },
  {
    id: '3A-3-3', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'head', chinese: '头', ipa: '/hed/',
    chunks: ['h', 'ea', 'd'], phonicsPattern: 'ea /e/',
    phonicsTip: '这里 ea 读短音 /e/（和 bread 是一对好朋友）！',
    example: 'Shake your head.', exampleCn: '摇摇你的头。'
  },
  {
    id: '3A-3-4', bookId: '3A', unitNumber: 3, kind: 'word',
    english: 'foot', chinese: '脚', ipa: '/fʊt/',
    chunks: ['f', 'oo', 't'], phonicsPattern: 'oo /ʊ/',
    phonicsTip: '双 o 读短音 /ʊ/（复数是 feet，不是 foots 哦）！',
    example: 'Stamp your foot.', exampleCn: '跺跺你的脚。'
  },
  {
    id: '3A-3-5', bookId: '3A', unitNumber: 3, kind: 'phrase',
    english: 'go to school', chinese: '去上学',
    chunks: ['go', 'to', 'school'],
    phonicsTip: '高频防漏介词：go 和 school 中间一定要有 to！'
  },
  {
    id: '3A-3-6', bookId: '3A', unitNumber: 3, kind: 'sentence',
    english: 'Look at my nose.', chinese: '看我的鼻子。',
    chunks: ['Look', 'at', 'my', 'nose.'],
    phonicsTip: '“看某物”固定搭配 look at，千万别漏掉 at！'
  },

  // ===== 3A Unit 4 =====
  {
    id: '3A-4-1', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'duck', chinese: '鸭子', ipa: '/dʌk/',
    chunks: ['d', 'u', 'ck'], phonicsPattern: 'ck /k/',
    phonicsTip: '短元音 u 后面紧跟好朋友 ck 合体读 /k/！'
  },
  {
    id: '3A-4-2', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'elephant', chinese: '大象', ipa: '/ˈelɪfənt/',
    chunks: ['el', 'e', 'phant'], phonicsPattern: 'ph /f/',
    phonicsTip: '三拍拼读 el · e · phant，重点记住 ph 变身读 /f/！'
  },
  {
    id: '3A-4-3', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'monkey', chinese: '猴子', ipa: '/ˈmʌŋki/',
    chunks: ['mon', 'key'], phonicsPattern: 'ey /i/',
    phonicsTip: 'mon + key（钥匙），想象小猴子拿着一把钥匙 key！'
  },
  {
    id: '3A-4-4', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'tiger', chinese: '老虎', ipa: '/ˈtaɪɡə/',
    chunks: ['ti', 'ger'], phonicsPattern: 'er /ə/',
    phonicsTip: '两拍 ti · ger，开音节 i 读本音 /aɪ/，词尾 er 读 /ə/！'
  },
  {
    id: '3A-4-5', bookId: '3A', unitNumber: 4, kind: 'word',
    english: 'bird', chinese: '鸟', ipa: '/bɜːd/',
    chunks: ['b', 'ir', 'd'], phonicsPattern: 'ir /ɜː/',
    phonicsTip: 'R控元音 ir 读 /ɜː/，像 girl, shirt 一样！'
  },
  {
    id: '3A-4-6', bookId: '3A', unitNumber: 4, kind: 'sentence',
    english: 'It is a cute panda.', chinese: '它是一只可爱的熊猫。',
    chunks: ['It', 'is', 'a', 'cute', 'panda.'],
    phonicsTip: 'cute 里魔法 e 让 u 读 /juː/，句末别忘句号！'
  },

  // ===== 3A Unit 5 =====
  {
    id: '3A-5-1', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'bread', chinese: '面包', ipa: '/bred/',
    chunks: ['br', 'ea', 'd'], phonicsPattern: 'ea /e/',
    phonicsTip: 'br + ea（读短音 /e/）+ d，记成“头 head 吃面包 bread”！'
  },
  {
    id: '3A-5-2', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'juice', chinese: '果汁', ipa: '/dʒuːs/',
    chunks: ['j', 'ui', 'ce'], phonicsPattern: 'ui /uː/',
    phonicsTip: 'ui 组合读 /uː/（像 fruit），结尾 ce 读 /s/！'
  },
  {
    id: '3A-5-3', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'water', chinese: '水', ipa: '/ˈwɔːtə/',
    chunks: ['wa', 'ter'], phonicsPattern: 'er /ə/',
    phonicsTip: 'wa + ter 两拍，w 后面的 a 读圆唇 /ɔː/！'
  },
  {
    id: '3A-5-4', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'cake', chinese: '蛋糕', ipa: '/keɪk/',
    chunks: ['c', 'a', 'ke'], phonicsPattern: 'a_e /eɪ/',
    phonicsTip: '魔法静音 e 施法，a 读本音 /eɪ/！'
  },
  {
    id: '3A-5-5', bookId: '3A', unitNumber: 5, kind: 'word',
    english: 'fish', chinese: '鱼', ipa: '/fɪʃ/',
    chunks: ['f', 'i', 'sh'], phonicsPattern: 'sh /ʃ/',
    phonicsTip: '短元音 i + 辅音组合 sh 读“嘘”/ʃ/！'
  },
  {
    id: '3A-5-6', bookId: '3A', unitNumber: 5, kind: 'sentence',
    english: 'Can I have some water, please?', chinese: '请问我可以喝些水吗？',
    chunks: ['Can', 'I', 'have', 'some', 'water,', 'please?'],
    phonicsTip: '礼貌请求句型：Can I have some ...，别忘逗号和问号！'
  },

  // ===== 3A Unit 6 =====
  {
    id: '3A-6-1', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'three', chinese: '三', ipa: '/θriː/',
    chunks: ['th', 'r', 'ee'], phonicsPattern: 'th /θ/ + ee /iː/',
    phonicsTip: '咬舌音 th + r + 双 e 长音 /iː/！'
  },
  {
    id: '3A-6-2', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'five', chinese: '五', ipa: '/faɪv/',
    chunks: ['f', 'i', 've'], phonicsPattern: 'i_e /aɪ/',
    phonicsTip: '魔法静音 e 让 i 读本音 /aɪ/！'
  },
  {
    id: '3A-6-3', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'eight', chinese: '八', ipa: '/eɪt/',
    chunks: ['eigh', 't'], phonicsPattern: 'eigh /eɪ/',
    phonicsTip: '易错词！eigh 整体读 /eɪ/，gh 藏起来不发音！'
  },
  {
    id: '3A-6-4', bookId: '3A', unitNumber: 6, kind: 'word',
    english: 'brother', chinese: '兄；弟', ipa: '/ˈbrʌðə/',
    chunks: ['bro', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: '记住一家人结尾全是 ther：father, mother, brother！'
  },
  {
    id: '3A-6-5', bookId: '3A', unitNumber: 6, kind: 'sentence',
    english: 'How old are you?', chinese: '你几岁了？',
    chunks: ['How', 'old', 'are', 'you?'],
    phonicsTip: '问年龄用 How old，问数量才用 How many！'
  },

  // ===== 3B Unit 1 =====
  {
    id: '3B-1-1', bookId: '3B', unitNumber: 1, kind: 'word',
    english: 'China', chinese: '中国', ipa: '/ˈtʃaɪnə/',
    chunks: ['Chi', 'na'], phonicsPattern: 'ch /tʃ/',
    phonicsTip: '国家名首字母 C 必须大写！ch 读 /tʃ/！'
  },
  {
    id: '3B-1-2', bookId: '3B', unitNumber: 1, kind: 'word',
    english: 'student', chinese: '学生', ipa: '/ˈstjuːdnt/',
    chunks: ['stu', 'dent'], phonicsPattern: 'u /juː/',
    phonicsTip: '拆成两拍 stu · dent，容易拼准！'
  },
  {
    id: '3B-1-3', bookId: '3B', unitNumber: 1, kind: 'word',
    english: 'teacher', chinese: '教师', ipa: '/ˈtiːtʃə/',
    chunks: ['tea', 'cher'], phonicsPattern: 'ea /iː/ + ch /tʃ/',
    phonicsTip: '喝茶 tea + cher，教书的人就是 teacher！'
  },
  {
    id: '3B-1-4', bookId: '3B', unitNumber: 1, kind: 'phrase',
    english: 'be from', chinese: '来自',
    chunks: ['be', 'from'],
    phonicsTip: 'I am from China. 千万别漏掉介词 from！'
  },
  {
    id: '3B-1-5', bookId: '3B', unitNumber: 1, kind: 'sentence',
    english: 'Where are you from?', chinese: '你来自哪里？',
    chunks: ['Where', 'are', 'you', 'from?'],
    phonicsTip: 'where（哪里）开头是 wh，结尾介词 from 不能丢！'
  },

  // ===== 3B Unit 2 =====
  {
    id: '3B-2-1', bookId: '3B', unitNumber: 2, kind: 'word',
    english: 'father', chinese: '爸爸', ipa: '/ˈfɑːðə/',
    chunks: ['fa', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: 'fa + ther，a 读长音 /ɑː/！'
  },
  {
    id: '3B-2-2', bookId: '3B', unitNumber: 2, kind: 'word',
    english: 'mother', chinese: '妈妈', ipa: '/ˈmʌðə/',
    chunks: ['mo', 'ther'], phonicsPattern: 'th /ð/ + er /ə/',
    phonicsTip: 'mo + ther，o 在这里读短音 /ʌ/！'
  },
  {
    id: '3B-2-3', bookId: '3B', unitNumber: 2, kind: 'word',
    english: 'sister', chinese: '姐；妹', ipa: '/ˈsɪstə/',
    chunks: ['sis', 'ter'], phonicsPattern: 'er /ə/',
    phonicsTip: '两拍 sis · ter，清脆好记！'
  },
  {
    id: '3B-2-4', bookId: '3B', unitNumber: 2, kind: 'word',
    english: 'grandmother', chinese: '（外）祖母', ipa: '/ˈɡrænmʌðə/',
    chunks: ['grand', 'mo', 'ther'], phonicsPattern: '合成词',
    phonicsTip: 'grand（大）+ mother（妈妈）= 奶奶/外婆！'
  },
  {
    id: '3B-2-5', bookId: '3B', unitNumber: 2, kind: 'sentence',
    english: 'Who is that woman?', chinese: '那位女士是谁？',
    chunks: ['Who', 'is', 'that', 'woman?'],
    phonicsTip: 'woman 复数是 women（不是 womans 哦）！'
  },

  // ===== 3B Unit 3 =====
  {
    id: '3B-3-1', bookId: '3B', unitNumber: 3, kind: 'word',
    english: 'giraffe', chinese: '长颈鹿', ipa: '/dʒəˈrɑːf/',
    chunks: ['gi', 'raffe'], phonicsPattern: 'ff /f/',
    phonicsTip: '高难易错词：gi + raffe，想象双 f 像长颈鹿两根长脖子！'
  },
  {
    id: '3B-3-2', bookId: '3B', unitNumber: 3, kind: 'word',
    english: 'thin', chinese: '瘦的', ipa: '/θɪn/',
    chunks: ['th', 'i', 'n'], phonicsPattern: 'th /θ/',
    phonicsTip: '咬舌音 th + 短音 i + n！'
  },
  {
    id: '3B-3-3', bookId: '3B', unitNumber: 3, kind: 'word',
    english: 'short', chinese: '矮的；短的', ipa: '/ʃɔːt/',
    chunks: ['sh', 'or', 't'], phonicsPattern: 'sh /ʃ/ + or /ɔː/',
    phonicsTip: 'sh + R控元音 or（/ɔː/）+ t！'
  },
  {
    id: '3B-3-4', bookId: '3B', unitNumber: 3, kind: 'word',
    english: 'small', chinese: '小的', ipa: '/smɔːl/',
    chunks: ['sm', 'all'], phonicsPattern: 'all /ɔːl/',
    phonicsTip: '家族词 all：tall, ball, small, wall 全都以 all 结尾！'
  },
  {
    id: '3B-3-5', bookId: '3B', unitNumber: 3, kind: 'sentence',
    english: 'It has a long nose.', chinese: '它有一个长鼻子。',
    chunks: ['It', 'has', 'a', 'long', 'nose.'],
    phonicsTip: '主语是 It（第三人称单数），动词“有”要用 has 不用 have！'
  },

  // ===== 3B Unit 4 =====
  {
    id: '3B-4-1', bookId: '3B', unitNumber: 4, kind: 'word',
    english: 'chair', chinese: '椅子', ipa: '/tʃeə/',
    chunks: ['ch', 'air'], phonicsPattern: 'ch /tʃ/ + air /eə/',
    phonicsTip: 'ch + air（空气），像 hair, pair 都有 air！'
  },
  {
    id: '3B-4-2', bookId: '3B', unitNumber: 4, kind: 'word',
    english: 'under', chinese: '在……下面', ipa: '/ˈʌndə/',
    chunks: ['un', 'der'], phonicsPattern: 'er /ə/',
    phonicsTip: '拆成 un · der 两拍，u 读短音 /ʌ/！'
  },
  {
    id: '3B-4-3', bookId: '3B', unitNumber: 4, kind: 'word',
    english: 'boat', chinese: '小船', ipa: '/bəʊt/',
    chunks: ['b', 'oa', 't'], phonicsPattern: 'oa /əʊ/',
    phonicsTip: '双元音 oa 组合读字母 O 本音 /əʊ/（像 coat, goat）！'
  },
  {
    id: '3B-4-4', bookId: '3B', unitNumber: 4, kind: 'phrase',
    english: 'under the desk', chinese: '在课桌下面',
    chunks: ['under', 'the', 'desk'],
    phonicsTip: '方位介词短语记住加定冠词 the：under the desk！'
  },
  {
    id: '3B-4-5', bookId: '3B', unitNumber: 4, kind: 'sentence',
    english: 'Where is my toy car?', chinese: '我的玩具小汽车在哪里？',
    chunks: ['Where', 'is', 'my', 'toy', 'car?'],
    phonicsTip: 'car 里有 R 控元音 ar /ɑː/，问句末尾要打问号！'
  },

  // ===== 3B Unit 5 =====
  {
    id: '3B-5-1', bookId: '3B', unitNumber: 5, kind: 'word',
    english: 'pear', chinese: '梨', ipa: '/peə/',
    chunks: ['p', 'ear'], phonicsPattern: 'ear /eə/',
    phonicsTip: 'p + ear，和 bear（熊）读音押韵！'
  },
  {
    id: '3B-5-2', bookId: '3B', unitNumber: 5, kind: 'word',
    english: 'banana', chinese: '香蕉', ipa: '/bəˈnɑːnə/',
    chunks: ['ba', 'na', 'na'], phonicsPattern: '重复音节',
    phonicsTip: '节奏感超强三拍：ba · na · na，两个 na 别漏！'
  },
  {
    id: '3B-5-3', bookId: '3B', unitNumber: 5, kind: 'word',
    english: 'watermelon', chinese: '西瓜', ipa: '/ˈwɔːtəmelən/',
    chunks: ['wa', 'ter', 'me', 'lon'], phonicsPattern: '合成词',
    phonicsTip: '超长词秒记：water（水）+ melon（瓜）= 水多的西瓜！'
  },
  {
    id: '3B-5-4', bookId: '3B', unitNumber: 5, kind: 'word',
    english: 'strawberry', chinese: '草莓', ipa: '/ˈstrɔːbəri/',
    chunks: ['straw', 'ber', 'ry'], phonicsPattern: 'aw /ɔː/',
    phonicsTip: 'straw（吸管/稻草）+ berry（浆果）！注意双 r！'
  },
  {
    id: '3B-5-5', bookId: '3B', unitNumber: 5, kind: 'sentence',
    english: 'Do you like apples?', chinese: '你喜欢苹果吗？',
    chunks: ['Do', 'you', 'like', 'apples?'],
    phonicsTip: '表达喜欢某类可数水果时，水果要用复数 apples！'
  },

  // ===== 3B Unit 6 =====
  {
    id: '3B-6-1', bookId: '3B', unitNumber: 6, kind: 'word',
    english: 'eleven', chinese: '十一', ipa: '/ɪˈlevn/',
    chunks: ['e', 'le', 'ven'], phonicsPattern: '三音节',
    phonicsTip: '三拍 e · le · ven，记住里面有三个字母 e！'
  },
  {
    id: '3B-6-2', bookId: '3B', unitNumber: 6, kind: 'word',
    english: 'twelve', chinese: '十二', ipa: '/twelv/',
    chunks: ['tw', 'el', 've'], phonicsPattern: 'tw /tw/',
    phonicsTip: '易错词！tw 开头（和 two 一样），结尾是 lve 别写成 tweleve！'
  },
  {
    id: '3B-6-3', bookId: '3B', unitNumber: 6, kind: 'word',
    english: 'fifteen', chinese: '十五', ipa: '/ˌfɪfˈtiːn/',
    chunks: ['fif', 'teen'], phonicsPattern: 'ee /iː/',
    phonicsTip: '注意不是 fiveteen，ve 变成 f 再加 teen！'
  },
  {
    id: '3B-6-4', bookId: '3B', unitNumber: 6, kind: 'word',
    english: 'twenty', chinese: '二十', ipa: '/ˈtwenti/',
    chunks: ['twen', 'ty'], phonicsPattern: 'ty /ti/',
    phonicsTip: '整十尾巴加 ty：twen + ty！'
  },
  {
    id: '3B-6-5', bookId: '3B', unitNumber: 6, kind: 'sentence',
    english: 'How many kites do you see?', chinese: '你看见了多少只风筝？',
    chunks: ['How', 'many', 'kites', 'do', 'you', 'see?'],
    phonicsTip: 'How many 后面必须跟可数名词复数 kites！'
  }
];

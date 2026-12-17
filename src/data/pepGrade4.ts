import type { StudyItem } from '../types';

// 人教版 PEP 四年级上册 (4A) & 四年级下册 (4B) 核心单词、短语与重点句子
export const PEP_GRADE_4: StudyItem[] = [
  // ===== 4A Unit 1 =====
  {
    id: '4A-1-1', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'classroom', chinese: '教室', ipa: '/ˈklɑːsruːm/',
    chunks: ['class', 'room'], phonicsPattern: 'oo /uː/',
    phonicsTip: '合成词：class（班级）+ room（房间），双 s 和双 o 别漏！'
  },
  {
    id: '4A-1-2', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'window', chinese: '窗户', ipa: '/ˈwɪndəʊ/',
    chunks: ['win', 'dow'], phonicsPattern: 'ow /əʊ/',
    phonicsTip: '先写风 wind（或者 win），加上 ow 读 /əʊ/！'
  },
  {
    id: '4A-1-3', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'blackboard', chinese: '黑板', ipa: '/ˈblækbɔːd/',
    chunks: ['black', 'board'], phonicsPattern: 'ck /k/ + oar /ɔː/',
    phonicsTip: 'black（黑色）+ board（木板）= 黑板！'
  },
  {
    id: '4A-1-4', bookId: '4A', unitNumber: 1, kind: 'word',
    english: 'computer', chinese: '计算机', ipa: '/kəmˈpjuːtə/',
    chunks: ['com', 'pu', 'ter'], phonicsPattern: 'er /ə/',
    phonicsTip: '三拍节奏：com · pu · ter，拼读拆分超轻松！'
  },
  {
    id: '4A-1-5', bookId: '4A', unitNumber: 1, kind: 'phrase',
    english: 'clean the blackboard', chinese: '擦黑板',
    chunks: ['clean', 'the', 'blackboard'],
    phonicsTip: 'clean 里 ea 读长音 /iː/，别漏掉定冠词 the！'
  },
  {
    id: '4A-1-6', bookId: '4A', unitNumber: 1, kind: 'sentence',
    english: 'Let me clean the window.', chinese: '让我来擦窗户吧。',
    chunks: ['Let', 'me', 'clean', 'the', 'window.'],
    phonicsTip: 'Let 后面用宾格 me，不是 I；动词 clean 用原形！'
  },

  // ===== 4A Unit 2 =====
  {
    id: '4A-2-1', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'schoolbag', chinese: '书包', ipa: '/ˈskuːlbæɡ/',
    chunks: ['school', 'bag'], phonicsPattern: 'oo /uː/',
    phonicsTip: 'school（学校）+ bag（包）合成，注意 school 里的 ch 读 /k/！'
  },
  {
    id: '4A-2-2', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'storybook', chinese: '故事书', ipa: '/ˈstɔːribʊk/',
    chunks: ['sto', 'ry', 'book'], phonicsPattern: 'oo /ʊ/',
    phonicsTip: 'story（故事）+ book（书），直接拼在一起无空格！'
  },
  {
    id: '4A-2-3', bookId: '4A', unitNumber: 2, kind: 'word',
    english: 'notebook', chinese: '笔记本', ipa: '/ˈnəʊtbʊk/',
    chunks: ['note', 'book'], phonicsPattern: 'o_e /əʊ/ + oo /ʊ/',
    phonicsTip: 'note（笔记，魔法 e）+ book（书）！'
  },
  {
    id: '4A-2-4', bookId: '4A', unitNumber: 2, kind: 'phrase',
    english: 'English book', chinese: '英语书',
    chunks: ['English', 'book'],
    phonicsTip: '语言学科 English 首字母 E 永远大写！'
  },
  {
    id: '4A-2-5', bookId: '4A', unitNumber: 2, kind: 'sentence',
    english: 'What is in your schoolbag?', chinese: '你的书包里有什么？',
    chunks: ['What', 'is', 'in', 'your', 'schoolbag?'],
    phonicsTip: '在书包“里面”用介词 in，问句用问号！'
  },

  // ===== 4A Unit 3 =====
  {
    id: '4A-3-1', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'strong', chinese: '强壮的', ipa: '/strɒŋ/',
    chunks: ['str', 'o', 'ng'], phonicsPattern: 'ng /ŋ/',
    phonicsTip: '三辅音开头 str + o + 鼻音 ng！'
  },
  {
    id: '4A-3-2', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'friendly', chinese: '友好的', ipa: '/ˈfrendli/',
    chunks: ['friend', 'ly'], phonicsPattern: 'ie /e/',
    phonicsTip: '先记住朋友 friend（口诀：fri-end 朋友到最后），再加尾巴 ly！'
  },
  {
    id: '4A-3-3', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'quiet', chinese: '安静的', ipa: '/ˈkwaɪət/',
    chunks: ['qui', 'et'], phonicsPattern: 'qu /kw/',
    phonicsTip: '易错词！q 和 u 永远手拉手：qui + et，不要和 quite 混哦！'
  },
  {
    id: '4A-3-4', bookId: '4A', unitNumber: 3, kind: 'word',
    english: 'glasses', chinese: '眼镜', ipa: '/ˈɡlɑːsɪz/',
    chunks: ['glass', 'es'], phonicsPattern: '复数 es',
    phonicsTip: '眼镜有两片镜片，所以常以复数 glasses 出现！'
  },
  {
    id: '4A-3-5', bookId: '4A', unitNumber: 3, kind: 'sentence',
    english: 'He is tall and strong.', chinese: '他又高又壮。',
    chunks: ['He', 'is', 'tall', 'and', 'strong.'],
    phonicsTip: '连接两个形容词用 and！'
  },

  // ===== 4A Unit 4 =====
  {
    id: '4A-4-1', bookId: '4A', unitNumber: 4, kind: 'word',
    english: 'bedroom', chinese: '卧室', ipa: '/ˈbedruːm/',
    chunks: ['bed', 'room'], phonicsPattern: 'oo /uː/',
    phonicsTip: 'bed（床）+ room（房间）= 睡觉的卧室！'
  },
  {
    id: '4A-4-2', bookId: '4A', unitNumber: 4, kind: 'word',
    english: 'kitchen', chinese: '厨房', ipa: '/ˈkɪtʃɪn/',
    chunks: ['kit', 'chen'], phonicsPattern: 'ch /tʃ/',
    phonicsTip: '两拍 kit · chen，注意 t 藏在 ch 前面别漏！'
  },
  {
    id: '4A-4-3', bookId: '4A', unitNumber: 4, kind: 'word',
    english: 'bathroom', chinese: '浴室；洗手间', ipa: '/ˈbɑːθruːm/',
    chunks: ['bath', 'room'], phonicsPattern: 'th /θ/ + oo /uː/',
    phonicsTip: 'bath（洗澡）+ room（房间）！'
  },
  {
    id: '4A-4-4', bookId: '4A', unitNumber: 4, kind: 'phrase',
    english: 'living room', chinese: '客厅',
    chunks: ['living', 'room'],
    phonicsTip: '注意 living room 中间有空格，与 bedroom 不同！'
  },
  {
    id: '4A-4-5', bookId: '4A', unitNumber: 4, kind: 'sentence',
    english: 'Are they on the table?', chinese: '它们在桌子上吗？',
    chunks: ['Are', 'they', 'on', 'the', 'table?'],
    phonicsTip: '复数主语 they 搭配 Are，在表面上用介词 on！'
  },

  // ===== 4A Unit 5 =====
  {
    id: '4A-5-1', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'beef', chinese: '牛肉', ipa: '/biːf/',
    chunks: ['b', 'ee', 'f'], phonicsPattern: 'ee /iː/',
    phonicsTip: '双 e 读长音 /iː/，b + ee + f！'
  },
  {
    id: '4A-5-2', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'chicken', chinese: '鸡肉', ipa: '/ˈtʃɪkɪn/',
    chunks: ['chi', 'cken'], phonicsPattern: 'ch /tʃ/ + ck /k/',
    phonicsTip: 'ch 开头，中间 ck 合体读 /k/，结尾 en！'
  },
  {
    id: '4A-5-3', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'noodles', chinese: '面条', ipa: '/ˈnuːdlz/',
    chunks: ['noo', 'dles'], phonicsPattern: 'oo /uː/',
    phonicsTip: '面条很多根，通常用复数 noodles！'
  },
  {
    id: '4A-5-4', bookId: '4A', unitNumber: 5, kind: 'word',
    english: 'chopsticks', chinese: '筷子', ipa: '/ˈtʃɒpstɪks/',
    chunks: ['chop', 'sticks'], phonicsPattern: 'ch /tʃ/ + ck /k/',
    phonicsTip: 'chop + stick（小棒）+ s（一双两根用复数）！'
  },
  {
    id: '4A-5-5', bookId: '4A', unitNumber: 5, kind: 'sentence',
    english: 'What would you like for dinner?', chinese: '你晚餐想吃什么？',
    chunks: ['What', 'would', 'you', 'like', 'for', 'dinner?'],
    phonicsTip: '“晚餐吃什么”用介词 for dinner，would 里的 l 不发音！'
  },

  // ===== 4A Unit 6 =====
  {
    id: '4A-6-1', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'parents', chinese: '父母', ipa: '/ˈpeərənts/',
    chunks: ['pa', 'rents'], phonicsPattern: '复数 s',
    phonicsTip: '爸爸妈妈两个人，所以 parents 一定带复数 s！'
  },
  {
    id: '4A-6-2', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'doctor', chinese: '医生', ipa: '/ˈdɒktə/',
    chunks: ['doc', 'tor'], phonicsPattern: 'or /ə/',
    phonicsTip: '易错词！结尾是 or（不是 er），想成医生拿听诊器像圆圆的 o！'
  },
  {
    id: '4A-6-3', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'driver', chinese: '司机', ipa: '/ˈdraɪvə/',
    chunks: ['dri', 'ver'], phonicsPattern: 'er /ə/',
    phonicsTip: 'drive（开车）去掉 e 加 er 变成司机！'
  },
  {
    id: '4A-6-4', bookId: '4A', unitNumber: 6, kind: 'word',
    english: 'nurse', chinese: '护士', ipa: '/nɜːs/',
    chunks: ['n', 'ur', 'se'], phonicsPattern: 'ur /ɜː/',
    phonicsTip: 'R控元音 ur 读 /ɜː/，末尾静音 e 别忘！'
  },
  {
    id: '4A-6-5', bookId: '4A', unitNumber: 6, kind: 'sentence',
    english: 'What is your uncle’s job?', chinese: '你叔叔的工作是什么？',
    chunks: ['What', 'is', 'your', 'uncle’s', 'job?'],
    phonicsTip: '“叔叔的”用所有格 uncle’s！'
  },

  // ===== 4B Unit 1 (含截图示例词 library!) =====
  {
    id: '4B-1-1', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'library', chinese: '图书馆', ipa: '/ˈlaɪbrəri/',
    chunks: ['li', 'bra', 'ry'], phonicsPattern: '三音节拼读',
    phonicsTip: '超高频易错词！按三拍记：li · bra · ry，千万别漏中间的 r！',
    example: 'The library is on the first floor.', exampleCn: '图书馆在一楼。'
  },
  {
    id: '4B-1-2', bookId: '4B', unitNumber: 1, kind: 'word',
    english: 'playground', chinese: '操场', ipa: '/ˈpleɪɡraʊnd/',
    chunks: ['play', 'ground'], phonicsPattern: 'ay /eɪ/ + ou /aʊ/',
    phonicsTip: 'play（玩耍）+ ground（地面）= 操场！'
  },
  {
    id: '4B-1-3', bookId: '4B', unitNumber: 1, kind: 'phrase',
    english: 'teachers’ office', chinese: '教师办公室',
    chunks: ['teachers’', 'office'],
    phonicsTip: '很多老师共用的办公室，所有格撇号在 s 后面：teachers’！'
  },
  {
    id: '4B-1-4', bookId: '4B', unitNumber: 1, kind: 'phrase',
    english: 'first floor', chinese: '一楼',
    chunks: ['first', 'floor'],
    phonicsTip: 'first 里有 ir /ɜː/，floor 里有双 o！表达“在几楼”用介词 on！'
  },
  {
    id: '4B-1-5', bookId: '4B', unitNumber: 1, kind: 'phrase',
    english: 'next to', chinese: '紧邻；在……近旁',
    chunks: ['next', 'to'],
    phonicsTip: '固定搭配 next to，介词 to 千万不能丢！'
  },
  {
    id: '4B-1-6', bookId: '4B', unitNumber: 1, kind: 'sentence',
    english: 'The library is on the second floor.', chinese: '图书馆在二楼。',
    chunks: ['The', 'library', 'is', 'on', 'the', 'second', 'floor.'],
    phonicsTip: '“在几楼”一定用 on the + 序数词 + floor！'
  },

  // ===== 4B Unit 2 =====
  {
    id: '4B-2-1', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'breakfast', chinese: '早餐', ipa: '/ˈbrekfəst/',
    chunks: ['break', 'fast'], phonicsPattern: 'ea /e/',
    phonicsTip: 'break（打破）+ fast（禁食）= 早上第一顿饭！'
  },
  {
    id: '4B-2-2', bookId: '4B', unitNumber: 2, kind: 'word',
    english: 'lunch', chinese: '午餐', ipa: '/lʌntʃ/',
    chunks: ['l', 'un', 'ch'], phonicsPattern: 'ch /tʃ/',
    phonicsTip: '短元音 u + n + ch /tʃ/！'
  },
  {
    id: '4B-2-3', bookId: '4B', unitNumber: 2, kind: 'phrase',
    english: 'get up', chinese: '起床',
    chunks: ['get', 'up'],
    phonicsTip: '向上爬起来就是 get up，不要漏掉 up！'
  },
  {
    id: '4B-2-4', bookId: '4B', unitNumber: 2, kind: 'phrase',
    english: 'go to bed', chinese: '上床睡觉',
    chunks: ['go', 'to', 'bed'],
    phonicsTip: '对比记忆：go to school / go to bed 有 to，go home 没有 to！'
  },
  {
    id: '4B-2-5', bookId: '4B', unitNumber: 2, kind: 'phrase',
    english: 'go home', chinese: '回家',
    chunks: ['go', 'home'],
    phonicsTip: '易错点！home 是副词，go home 中间绝对不能加 to！'
  },
  {
    id: '4B-2-6', bookId: '4B', unitNumber: 2, kind: 'sentence',
    english: 'It is time to go to school.', chinese: '该去上学了。',
    chunks: ['It', 'is', 'time', 'to', 'go', 'to', 'school.'],
    phonicsTip: '黄金规律：It’s time to + 动词；It’s time for + 名词！'
  },

  // ===== 4B Unit 3 =====
  {
    id: '4B-3-1', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'weather', chinese: '天气', ipa: '/ˈweðə/',
    chunks: ['wea', 'ther'], phonicsPattern: 'ea /e/ + th /ð/',
    phonicsTip: 'wea（ea 读短音 /e/）+ ther，千万别漏字母 a！'
  },
  {
    id: '4B-3-2', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'sunny', chinese: '阳光充足的', ipa: '/ˈsʌni/',
    chunks: ['sun', 'ny'], phonicsPattern: '双写 n + y',
    phonicsTip: 'sun（太阳）双写 n 再加 y 变形容词 sunny！'
  },
  {
    id: '4B-3-3', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'rainy', chinese: '阴雨的；多雨的', ipa: '/ˈreɪni/',
    chunks: ['rain', 'y'], phonicsPattern: 'ai /eɪ/',
    phonicsTip: 'rain（雨，ai 读 /eɪ/）直接加 y！'
  },
  {
    id: '4B-3-4', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'cloudy', chinese: '多云的', ipa: '/ˈklaʊdi/',
    chunks: ['cloud', 'y'], phonicsPattern: 'ou /aʊ/',
    phonicsTip: 'cloud（云，ou 读 /aʊ/）直接加 y！'
  },
  {
    id: '4B-3-5', bookId: '4B', unitNumber: 3, kind: 'word',
    english: 'warm', chinese: '温暖的', ipa: '/wɔːm/',
    chunks: ['w', 'ar', 'm'], phonicsPattern: 'war /wɔː/',
    phonicsTip: 'w 后面的 ar 读圆唇音 /ɔː/（不是 /ɑː/ 哦）！'
  },
  {
    id: '4B-3-6', bookId: '4B', unitNumber: 3, kind: 'sentence',
    english: 'What is the weather like today?', chinese: '今天天气怎么样？',
    chunks: ['What', 'is', 'the', 'weather', 'like', 'today?'],
    phonicsTip: '问天气高频句型：What’s the weather like ...，别漏介词 like！'
  },

  // ===== 4B Unit 4 =====
  {
    id: '4B-4-1', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'tomato', chinese: '西红柿', ipa: '/təˈmɑːtəʊ/',
    chunks: ['to', 'ma', 'to'], phonicsPattern: '三音节',
    phonicsTip: '两头都是 to，中间是 ma！复数要加 es：tomatoes！'
  },
  {
    id: '4B-4-2', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'potato', chinese: '土豆', ipa: '/pəˈteɪtəʊ/',
    chunks: ['po', 'ta', 'to'], phonicsPattern: '三音节',
    phonicsTip: 'po · ta · to，和 tomato 一样复数加 es：potatoes！'
  },
  {
    id: '4B-4-3', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'carrot', chinese: '胡萝卜', ipa: '/ˈkærət/',
    chunks: ['car', 'rot'], phonicsPattern: '双 r',
    phonicsTip: '汽车 car + rot，记住中间有两个 r！'
  },
  {
    id: '4B-4-4', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'horse', chinese: '马', ipa: '/hɔːs/',
    chunks: ['h', 'or', 'se'], phonicsPattern: 'or /ɔː/',
    phonicsTip: 'h + or + se，注意和 house（房子，ou）区分！'
  },
  {
    id: '4B-4-5', bookId: '4B', unitNumber: 4, kind: 'word',
    english: 'sheep', chinese: '绵羊', ipa: '/ʃiːp/',
    chunks: ['sh', 'ee', 'p'], phonicsPattern: 'sh /ʃ/ + ee /iː/',
    phonicsTip: '单复数同形大明星！ten sheep 后面绝对不能加 s！'
  },
  {
    id: '4B-4-6', bookId: '4B', unitNumber: 4, kind: 'sentence',
    english: 'Those are green beans.', chinese: '那些是四季豆。',
    chunks: ['Those', 'are', 'green', 'beans.'],
    phonicsTip: 'Those（那些）表示复数，后面配 are 和复数 beans！'
  },

  // ===== 4B Unit 5 =====
  {
    id: '4B-5-1', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'clothes', chinese: '衣服；服装', ipa: '/kləʊðz/',
    chunks: ['clo', 'thes'], phonicsPattern: 'th /ð/',
    phonicsTip: '高频易错拼写！记住结尾是 thes，总是复数概念！'
  },
  {
    id: '4B-5-2', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'sweater', chinese: '毛衣', ipa: '/ˈswetə/',
    chunks: ['swea', 'ter'], phonicsPattern: 'ea /e/ + er /ə/',
    phonicsTip: 'swea（ea 读短音 /e/）+ ter，像 weather 一样记住 ea！'
  },
  {
    id: '4B-5-3', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'skirt', chinese: '女裙', ipa: '/skɜːt/',
    chunks: ['sk', 'ir', 't'], phonicsPattern: 'ir /ɜː/',
    phonicsTip: 'sk + ir（/ɜː/）+ t，对比 shirt（衬衫，sh）！'
  },
  {
    id: '4B-5-4', bookId: '4B', unitNumber: 5, kind: 'word',
    english: 'jacket', chinese: '夹克衫', ipa: '/ˈdʒækɪt/',
    chunks: ['ja', 'cket'], phonicsPattern: 'ck /k/',
    phonicsTip: 'ja + cket，中间 ck 读清脆的 /k/！'
  },
  {
    id: '4B-5-5', bookId: '4B', unitNumber: 5, kind: 'sentence',
    english: 'Whose coat is this?', chinese: '这是谁的外套？',
    chunks: ['Whose', 'coat', 'is', 'this?'],
    phonicsTip: '问“谁的”用 Whose（不要和 Who’s 写混），coat 里有 oa /əʊ/！'
  },

  // ===== 4B Unit 6 =====
  {
    id: '4B-6-1', bookId: '4B', unitNumber: 6, kind: 'word',
    english: 'umbrella', chinese: '雨伞', ipa: '/ʌmˈbrelə/',
    chunks: ['um', 'brel', 'la'], phonicsPattern: '双 l',
    phonicsTip: '三拍节奏 um · brel · la，记得双 l 像两根伞骨！'
  },
  {
    id: '4B-6-2', bookId: '4B', unitNumber: 6, kind: 'word',
    english: 'sunglasses', chinese: '太阳镜', ipa: '/ˈsʌnɡlɑːsɪz/',
    chunks: ['sun', 'glas', 'ses'], phonicsPattern: '合成复数词',
    phonicsTip: 'sun（太阳）+ glasses（眼镜），永远是复数！'
  },
  {
    id: '4B-6-3', bookId: '4B', unitNumber: 6, kind: 'word',
    english: 'expensive', chinese: '昂贵的', ipa: '/ɪkˈspensɪv/',
    chunks: ['ex', 'pen', 'sive'], phonicsPattern: '三音节',
    phonicsTip: '三拍拆分 ex · pen · sive，中间藏着一支钢笔 pen！'
  },
  {
    id: '4B-6-4', bookId: '4B', unitNumber: 6, kind: 'word',
    english: 'scarf', chinese: '围巾', ipa: '/skɑːf/',
    chunks: ['sc', 'ar', 'f'], phonicsPattern: 'ar /ɑː/',
    phonicsTip: 'sc + R控元音 ar（/ɑː/）+ f！'
  },
  {
    id: '4B-6-5', bookId: '4B', unitNumber: 6, kind: 'phrase',
    english: 'try on', chinese: '试穿',
    chunks: ['try', 'on'],
    phonicsTip: '试穿它：try them on（复数代词放中间）！'
  },
  {
    id: '4B-6-6', bookId: '4B', unitNumber: 6, kind: 'sentence',
    english: 'How much is this skirt?', chinese: '这条裙子多少钱？',
    chunks: ['How', 'much', 'is', 'this', 'skirt?'],
    phonicsTip: '问价钱用 How much（单数用 is，复数鞋袜用 are）！'
  }
];

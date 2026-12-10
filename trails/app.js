'use strict';
/* =========================================================
   巷陌 · 全国人文街区导览（Web · PRD 功能落地）
   覆盖对象：缺讲解、缺导游的人文街区与古镇
   - 地图导览 / 讲解点详情(音频) / 路线 / 我的 / 问答 / 识别 / 关于
   - 打卡功能 → 「过去三十条旅游出行」
   ========================================================= */

/* ---------- 数据：全国人文街区 ---------- */
const SITES = [
  {
    slug: 'kuanzhai', city: '成都', name: '宽窄巷子', area: '少城', tag: '少城', coords: [104.058, 30.669],
    route: ['成都', '少城', '宽窄'], no: '01',
    pois: [
      { id: 's1', name: '拴马石院落', cat: '建筑', dist: 120, dur: 168, color: '#a95735', px: [150, 96],
        hook: '门口这块石头，是古代版的「停车桩」。',
        why: '宽巷子的老院落曾在门前立拴马石，供骑马来客系缰下马；它标记着一户人家的体面与往来。',
        look: '青砖门楼、方形拴马孔、抱鼓石与门槛石。' },
      { id: 's2', name: '宽巷子门头群', cat: '建筑', dist: 80, dur: 142, color: '#8a5a3f', px: [92, 158],
        hook: '一条巷子，藏着十几种门头做法。',
        why: '门头是院落的脸面，砖雕门楣、垂花门、雀替各有讲究，串起来读就是一部民间建筑谱。',
        look: '砖雕门楣、垂花门、雀替、门簪。' },
      { id: 's3', name: '井巷子文化墙', cat: '市井', dist: 210, dur: 205, color: '#1b4a3b', px: [330, 128],
        hook: '这堵墙，把老成都的市井画成了长卷。',
        why: '文化墙以浮雕与老照片再现茶馆、挑担、评书等日常，是理解「市井成都」的入口。',
        look: '砖雕长卷、老照片、浮雕人物。' },
      { id: 's4', name: '恺庐', cat: '建筑', dist: 150, dur: 231, color: '#6f5140', px: [205, 96],
        hook: '「恺庐」二字，藏着一户人家的体面。',
        why: '恺庐是宽巷子保存较好的院落之一，门额题字与院内格局体现清末民初的居住理想。',
        look: '门额题字、影壁、天井与穿斗木构。' },
      { id: 's5', name: '小洋楼', cat: '名人', dist: 260, dur: 258, color: '#556b5a', px: [322, 160],
        hook: '青砖巷里，忽然冒出一座西式小楼。',
        why: '西式小楼与川西民居并置，是成都近代中西合璧的缩影，也与多位文化名人往来有关。',
        look: '拱券窗、砖砌线脚、露台栏杆。' },
      { id: 's6', name: '砖砌照壁', cat: '建筑', dist: 90, dur: 96, color: '#7a5b38', px: [150, 206],
        hook: '一堵照壁，是院子的「屏风」。',
        why: '照壁挡视线、聚气，也承载砖雕纹样，是院落空间序列的第一道礼。',
        look: '砖雕纹样、须弥座、瓦檐压顶。' }
    ],
    routes: [
      { id: 'r1', name: '少城建筑线', theme: '建筑', min: 68, desc: '从门头读到照壁，一条线看尽川西院落做法。', stops: ['s1', 's2', 's4'] },
      { id: 'r2', name: '市井食味线', theme: '食味', min: 45, desc: '边走边吃，从文化墙到小吃摊的市井半日。', stops: ['s3', 's6', 's2'] },
      { id: 'r3', name: '名人旧居线', theme: '名人', min: 90, desc: '小洋楼与恺庐之间，寻访旧时人事。', stops: ['s5', 's4', 's1'] }
    ]
  },
  {
    slug: 'jinli', city: '成都', name: '锦里', area: '武侯', tag: '武侯', coords: [104.049, 30.645],
    route: ['成都', '武侯', '锦里'], no: '02',
    pois: [
      { id: 'j1', name: '锦里牌坊', cat: '建筑', dist: 60, dur: 120, color: '#a95735', px: [150, 96],
        hook: '一道牌坊，把市井与街巷分开。',
        why: '牌坊是街区入口的仪式，题额与斗拱体现传统街市的门面，进出之间身份随之切换。',
        look: '斗拱、题额、石狮。' },
      { id: 'j2', name: '古戏台', cat: '名人', dist: 180, dur: 210, color: '#556b5a', px: [92, 158],
        hook: '戏台一响，整条街都停下来。',
        why: '戏台是旧时公共娱乐中心，川剧变脸与灯戏在此轮番上演，看戏也是看人看城。',
        look: '藻井、木雕栏板、后台。' },
      { id: 'j3', name: '小吃街', cat: '食味', dist: 240, dur: 150, color: '#8a5a3f', px: [330, 128],
        hook: '一条街，装下成都人的下饭菜。',
        why: '从三大炮到钵钵鸡，小吃街是味觉的地方志，摊位布局沿用旧时集市节奏。',
        look: '幌子、灶台、竹签。' }
    ],
    routes: [
      { id: 'jr1', name: '锦里市井线', theme: '食味', min: 50, desc: '牌坊进、戏台停、小吃收尾。', stops: ['j1', 'j2', 'j3'] }
    ]
  },
  {
    slug: 'pingjiang', city: '苏州', name: '平江路', area: '姑苏', tag: '姑苏', coords: [120.631, 31.311],
    route: ['苏州', '姑苏', '平江'], no: '03',
    pois: [
      { id: 'p1', name: '平江古桥', cat: '建筑', dist: 70, dur: 132, color: '#7a5b38', px: [150, 96],
        hook: '一座桥，量出了水巷的宽度。',
        why: '平江路的石桥与水巷互为尺度，桥名多与旧时坊巷相关，读桥即读地图。',
        look: '石拱、栏板、缆船石。' },
      { id: 'p2', name: '评弹馆', cat: '名人', dist: 160, dur: 220, color: '#556b5a', px: [92, 158],
        hook: '三弦一响，吴侬软语就来了。',
        why: '评弹是苏州的声音名片，下午场一段书、一曲词，听懂半句也算入门。',
        look: '书场、三弦、琵琶。' },
      { id: 'p3', name: '水巷民居', cat: '市井', dist: 220, dur: 175, color: '#1b4a3b', px: [330, 128],
        hook: '枕河人家，把日子过在水上。',
        why: '临河民居与河埠头构成苏州水巷的生活剖面，洗衣、泊船、乘凉都在同一级台阶。',
        look: '河埠头、挑檐、花窗。' }
    ],
    routes: [
      { id: 'pr1', name: '平江水巷线', theme: '综合', min: 60, desc: '过桥、听书、看枕河人家。', stops: ['p1', 'p2', 'p3'] }
    ]
  },
  {
    slug: 'ciqikou', city: '重庆', name: '磁器口古镇', area: '沙坪坝', tag: '水码头', coords: [106.449, 29.581],
    route: ['重庆', '沙坪坝', '磁器口'], no: '04',
    pois: [
      { id: 'c1', name: '磁器口牌坊', cat: '建筑', dist: 60, dur: 120, color: '#a95735', px: [150, 96],
        hook: '跨过这道门，就回到百年前的水码头。',
        why: '磁器口因瓷器贸易得名，明清时是嘉陵江下游重要的货物集散地，牌坊是老街的门面。',
        look: '题额、石狮、街市纵深。' },
      { id: 'c2', name: '宝轮寺', cat: '名人', dist: 200, dur: 180, color: '#556b5a', px: [92, 158],
        hook: '隐在闹市里的千年古寺。',
        why: '相传明代建文帝曾避难于此，磁器口旧名「龙隐镇」即由此而来，寺与镇互为因果。',
        look: '大雄宝殿、香炉、古树。' },
      { id: 'c3', name: '沙磁文化墙', cat: '市井', dist: 260, dur: 150, color: '#1b4a3b', px: [330, 128],
        hook: '一面墙，装着沙磁区的百年。',
        why: '近代沙磁文化区因学校内迁而兴，抗战陪都时期的工厂、学堂与市井在这里交汇。',
        look: '浮雕、老照片、大事记。' },
      { id: 'c4', name: '嘉陵江渡口', cat: '观景', dist: 400, dur: 130, color: '#2f5a72', px: [150, 206],
        hook: '江风一吹，码头的故事就来了。',
        why: '水码头起家，江边渡口与吊脚楼是老重庆的缩影，挑夫的路线就是今天的石梯。',
        look: '江岸、吊脚楼、石梯坎。' }
    ],
    routes: [
      { id: 'qr1', name: '码头岁月线', theme: '市井', min: 60, desc: '牌坊进、文化墙停、渡口收尾。', stops: ['c1', 'c3', 'c4'] },
      { id: 'qr2', name: '寺巷问古线', theme: '建筑', min: 50, desc: '从宝轮寺到老街的半日慢走。', stops: ['c2', 'c1'] }
    ]
  },
  {
    slug: 'sanfang', city: '福州', name: '三坊七巷', area: '鼓楼', tag: '坊巷', coords: [119.296, 26.083],
    route: ['福州', '鼓楼', '坊巷'], no: '05',
    pois: [
      { id: 'f1', name: '南后街', cat: '市井', dist: 80, dur: 150, color: '#8a5a3f', px: [150, 96],
        hook: '一条南后街，串起三坊与七巷。',
        why: '南后街是整个街区的中轴，西侧三坊、东侧七巷；旧时书肆、裱褙、花灯店云集于此。',
        look: '石板路、老字号、花灯。' },
      { id: 'f2', name: '水榭戏台', cat: '建筑', dist: 180, dur: 170, color: '#a95735', px: [92, 158],
        hook: '坊巷深处，藏着一座水上戏台。',
        why: '衣锦坊内的清代水榭戏台三面环水，是福州现存难得的水上戏台，当年唱的是闽剧。',
        look: '藻井、水院、雕花隔扇。' },
      { id: 'f3', name: '林觉民·冰心故居', cat: '名人', dist: 220, dur: 200, color: '#556b5a', px: [330, 128],
        hook: '《与妻书》就写在这里。',
        why: '林觉民故居后售与谢家，冰心（谢婉莹）童年在此居住；一宅两名人，见证两段人生。',
        look: '天井、紫藤、《与妻书》展陈。' },
      { id: 'f4', name: '马鞍墙', cat: '建筑', dist: 300, dur: 140, color: '#7a5b38', px: [150, 206],
        hook: '起伏如马鞍的墙，是福州的轮廓。',
        why: '马鞍墙防风防火、隔断坊巷，起伏的曲线轮廓是闽派建筑最显眼的标识。',
        look: '曲线墙脊、灰塑、窗花。' }
    ],
    routes: [
      { id: 'fr1', name: '坊巷人文线', theme: '名人', min: 70, desc: '南后街进，故居读，戏台收。', stops: ['f1', 'f3', 'f2'] },
      { id: 'fr2', name: '建筑细读线', theme: '建筑', min: 50, desc: '从马鞍墙看懂闽派民居的做法。', stops: ['f4', 'f2', 'f1'] }
    ]
  },
  {
    slug: 'zhongyang', city: '哈尔滨', name: '中央大街', area: '道里', tag: '百年老街', coords: [126.617, 45.774],
    route: ['哈尔滨', '道里', '中央大街'], no: '06',
    pois: [
      { id: 'h1', name: '面包石路面', cat: '历史', dist: 60, dur: 140, color: '#6f5140', px: [150, 96],
        hook: '脚下的石头，比很多城市都老。',
        why: '1924 年铺设的俄式方石路俗称「面包石」，一块一块立砌，百年行人磨得发亮仍不坏。',
        look: '立砌方石、路面弧度、包浆。' },
      { id: 'h2', name: '马迭尔宾馆', cat: '名人', dist: 150, dur: 170, color: '#556b5a', px: [92, 158],
        hook: '1906 年的旅馆，冰棍比楼更有名。',
        why: '俄籍商人开斯普修建，新艺术运动风格；百年间名流往来，是大街的名片。',
        look: '阳台、穹顶、老招牌。' },
      { id: 'h3', name: '防洪纪念塔', cat: '观景', dist: 400, dur: 130, color: '#2f5a72', px: [330, 128],
        hook: '大街的尽头，就是松花江。',
        why: '1958 年为纪念抗洪胜利而建，塔身与回廊面向江水，是哈尔滨的地理与情感地标。',
        look: '塔身、回廊、江畔步道。' },
      { id: 'h4', name: '圣索菲亚教堂广场', cat: '建筑', dist: 500, dur: 160, color: '#a95735', px: [322, 160],
        hook: '转个弯，就撞见一座洋葱顶。',
        why: '1907 年建成的东正教堂，拜占庭风格红砖绿顶，是哈尔滨近代史的切片。',
        look: '洋葱顶、拱窗、广场鸽。' }
    ],
    routes: [
      { id: 'hr1', name: '大街百年线', theme: '历史', min: 60, desc: '面包石起步，马迭尔与江畔收尾。', stops: ['h1', 'h2', 'h3'] },
      { id: 'hr2', name: '俄式风情线', theme: '建筑', min: 70, desc: '教堂、老楼与石路，读半部近代史。', stops: ['h4', 'h2', 'h1'] }
    ]
  },
  {
    slug: 'nanluoguxiang', city: '北京', name: '南锣鼓巷', area: '东城', tag: '东城', coords: [116.407, 39.937],
    route: ['北京', '东城', '南锣'], no: '07',
    pois: [
      { id: 'n1', name: '南锣鼓巷主街', cat: '市井', dist: 0, dur: 150, color: '#8a5a3f', px: [150, 96],
        hook: '一条南北向的巷子，串起八条胡同。',
        why: '南锣鼓巷是元大都「鱼骨状」胡同格局的遗存，主街两侧对称分布八条胡同，是研究老北京街巷肌理的活标本。',
        look: '南北主街、对称胡同口、门墩。' },
      { id: 'n2', name: '万庆当铺旧址', cat: '历史', dist: 180, dur: 140, color: '#6f5140', px: [92, 158],
        hook: '胡同里，藏着一家百年当铺。',
        why: '清末当铺旧址，高墙小窗与铁门体现旧时金融业对安全的极致要求，也是胡同商业的见证。',
        look: '高墙、铁栅窗、石库门。' },
      { id: 'n3', name: '中央戏剧学院', cat: '名人', dist: 240, dur: 160, color: '#556b5a', px: [330, 128],
        hook: '名校藏在胡同深处。',
        why: '中戏所在的东棉花胡同，让南锣鼓巷多了一层戏剧与艺术的气质，走出了众多戏剧人。',
        look: '校门、实验剧场、海报墙。' },
      { id: 'n4', name: '齐白石旧居纪念馆', cat: '名人', dist: 300, dur: 150, color: '#a95735', px: [205, 96],
        hook: '画虾的老人，曾在雨儿胡同住过。',
        why: '雨儿胡同的齐白石旧居，是理解这位国画大师晚年生活与创作的窗口。',
        look: '青砖小院、画室、展陈。' }
    ],
    routes: [
      { id: 'nr1', name: '胡同肌理线', theme: '建筑', min: 55, desc: '主街起步，读对称胡同，到当铺收尾。', stops: ['n1', 'n2'] },
      { id: 'nr2', name: '名人艺文线', theme: '名人', min: 70, desc: '从主街到中戏，再访白石旧居。', stops: ['n1', 'n3', 'n4'] }
    ]
  },
  {
    slug: 'xian', city: '西安', name: '回民街', area: '莲湖', tag: '莲湖', coords: [108.947, 34.262],
    route: ['西安', '莲湖', '回坊'], no: '08',
    pois: [
      { id: 'x1', name: '北院门牌楼', cat: '建筑', dist: 60, dur: 120, color: '#a95735', px: [150, 96],
        hook: '一道牌楼，走进回坊的烟火。',
        why: '北院门是回坊主街入口，牌楼题额与坊市格局延续了明清以来的商贸传统。',
        look: '牌楼题额、斗拱、青石街。' },
      { id: 'x2', name: '化觉巷清真大寺', cat: '建筑', dist: 220, dur: 180, color: '#1b4a3b', px: [92, 158],
        hook: '闹市里，藏着一座千年古寺。',
        why: '化觉巷清真大寺始建于唐，中式院落与伊斯兰装饰交融，是回坊信仰与生活的核心。',
        look: '牌楼、礼拜殿、砖雕花墙。' },
      { id: 'x3', name: '高家大院', cat: '名人', dist: 180, dur: 160, color: '#6f5140', px: [330, 128],
        hook: '一条街，藏着一座明清民居。',
        why: '高家大院是保存完整的明清官宦宅院，砖木雕饰与院落格局展现关中民居的讲究。',
        look: '门楼、影壁、木雕格窗。' },
      { id: 'x4', name: '西羊市小吃街', cat: '食味', dist: 260, dur: 150, color: '#8a5a3f', px: [322, 160],
        hook: '从早到晚，这条街都在冒热气。',
        why: '牛羊肉泡馍、肉夹馍、甑糕等西安味道在此汇聚，是味觉上的关中志。',
        look: '蒸汽、铜锅、招牌。' }
    ],
    routes: [
      { id: 'xr1', name: '回坊烟火线', theme: '食味', min: 50, desc: '牌楼进，小吃街收，边走边吃。', stops: ['x1', 'x4'] },
      { id: 'xr2', name: '寺巷问古线', theme: '建筑', min: 70, desc: '古寺与大院之间读回坊。', stops: ['x2', 'x3', 'x1'] }
    ]
  },
  {
    slug: 'hefang', city: '杭州', name: '河坊街', area: '上城', tag: '上城', coords: [120.170, 30.242],
    route: ['杭州', '上城', '河坊'], no: '09',
    pois: [
      { id: 'hd1', name: '河坊街主街', cat: '市井', dist: 0, dur: 140, color: '#8a5a3f', px: [150, 96],
        hook: '南宋御街旁，一条市井长街。',
        why: '河坊街紧邻南宋御街，青石板与老字号延续了杭城旧时的市井繁华。',
        look: '青石板、老字号招牌、骑楼。' },
      { id: 'hd2', name: '胡庆余堂', cat: '历史', dist: 180, dur: 180, color: '#a95735', px: [92, 158],
        hook: '一条街，藏着百年药号。',
        why: '胡庆余堂由红顶商人胡雪岩创办，前店后坊的格局与「戒欺」匾额是中医药文化的活教材。',
        look: '门楼、百子柜、戒欺匾。' },
      { id: 'hd3', name: '江南铜屋', cat: '名人', dist: 220, dur: 150, color: '#556b5a', px: [330, 128],
        hook: '铜，在这里被做成了一整座馆。',
        why: '朱炳仁以铜艺闻名，江南铜屋将传统铜雕与现代艺术结合，是河坊街的当代名片。',
        look: '铜屋、铜雕、熔铜作品。' }
    ],
    routes: [
      { id: 'hdr1', name: '老字号寻味线', theme: '食味', min: 50, desc: '主街起步，药号停，铜屋收。', stops: ['hd1', 'hd2'] },
      { id: 'hdr2', name: '匠艺人文线', theme: '名人', min: 60, desc: '从主街读铜雕与药号。', stops: ['hd1', 'hd3', 'hd2'] }
    ]
  },
  {
    slug: 'fuzimiao', city: '南京', name: '夫子庙', area: '秦淮', tag: '秦淮', coords: [118.788, 32.020],
    route: ['南京', '秦淮', '夫子庙'], no: '10',
    pois: [
      { id: 'fz1', name: '夫子庙大成殿', cat: '建筑', dist: 60, dur: 160, color: '#a95735', px: [150, 96],
        hook: '秦淮河边，一座文庙。',
        why: '夫子庙始建于宋，是供奉孔子的文庙，也是江南科举文化的中心。',
        look: '大成殿、棂星门、泮池。' },
      { id: 'fz2', name: '秦淮河画舫', cat: '观景', dist: 200, dur: 150, color: '#2f5a72', px: [92, 158],
        hook: '坐上画舫，才算读懂秦淮。',
        why: '秦淮河夜游画舫是金陵旧梦的载体，「桨声灯影里的秦淮河」由此而来。',
        look: '画舫、灯影、照壁双龙。' },
      { id: 'fz3', name: '乌衣巷', cat: '名人', dist: 260, dur: 140, color: '#556b5a', px: [330, 128],
        hook: '一条小巷，写尽六朝兴衰。',
        why: '乌衣巷是东晋王谢家族聚居地，刘禹锡「旧时王谢堂前燕」让它名扬千古。',
        look: '巷口、王导谢安纪念馆、青砖。' },
      { id: 'fz4', name: '江南贡院', cat: '历史', dist: 180, dur: 180, color: '#6f5140', px: [205, 96],
        hook: '古代最大的考场，就在这里。',
        why: '江南贡院是中国古代规模最大的科举考场，号舍林立，见证科举的兴衰。',
        look: '号舍、明远楼、科举博物馆。' }
    ],
    routes: [
      { id: 'fzr1', name: '秦淮人文线', theme: '名人', min: 70, desc: '文庙进，画舫与乌衣巷收。', stops: ['fz1', 'fz2', 'fz3'] },
      { id: 'fzr2', name: '科举问史线', theme: '历史', min: 60, desc: '从贡院读科举，再看大成殿。', stops: ['fz4', 'fz1'] }
    ]
  },
  {
    slug: 'tianzifang', city: '上海', name: '田子坊', area: '黄浦', tag: '黄浦', coords: [121.468, 31.210],
    route: ['上海', '黄浦', '田子坊'], no: '11',
    pois: [
      { id: 'tz1', name: '石库门里弄', cat: '建筑', dist: 60, dur: 150, color: '#6f5140', px: [150, 96],
        hook: '弄堂里，藏着上海的另一面。',
        why: '田子坊保留了石库门里弄的肌理，是理解上海近代居住形态的样本。',
        look: '石库门门楣、过街楼、青砖。' },
      { id: 'tz2', name: '创意工坊', cat: '市井', dist: 150, dur: 140, color: '#8a5a3f', px: [92, 158],
        hook: '老弄堂里，开满了小店。',
        why: '上世纪九十年代起，艺术家与设计师入驻，把弄堂变成创意与文创的聚集地。',
        look: '小店招牌、涂鸦、橱窗。' },
      { id: 'tz3', name: '泰康路艺术街', cat: '名人', dist: 220, dur: 150, color: '#556b5a', px: [330, 128],
        hook: '一条路，聚起一批艺术家。',
        why: '泰康路艺术街是田子坊的起点，画廊与工作室让老街区获得新生。',
        look: '画廊、工作室、红砖。' }
    ],
    routes: [
      { id: 'tzr1', name: '弄堂创意线', theme: '市井', min: 45, desc: '石库门进，小店与艺术街收。', stops: ['tz1', 'tz2', 'tz3'] }
    ]
  },
  {
    slug: 'yongqingfang', city: '广州', name: '永庆坊', area: '荔湾', tag: '荔湾', coords: [113.243, 23.118],
    route: ['广州', '荔湾', '永庆坊'], no: '12',
    pois: [
      { id: 'yq1', name: '西关骑楼', cat: '建筑', dist: 60, dur: 150, color: '#a95735', px: [150, 96],
        hook: '骑楼底下，是西关的市井。',
        why: '永庆坊所在的恩宁路，是广州保存最完整的骑楼街之一，骑楼既遮阳又避雨。',
        look: '骑楼廊柱、满洲窗、趟栊门。' },
      { id: 'yq2', name: '李小龙祖居', cat: '名人', dist: 180, dur: 150, color: '#556b5a', px: [92, 158],
        hook: '功夫之王的根，在一条老巷里。',
        why: '李小龙祖居位于永庆坊，是了解这位功夫巨星家族与岭南生活的窗口。',
        look: '青砖屋、木趟栊、展陈。' },
      { id: 'yq3', name: '粤剧艺术博物馆', cat: '建筑', dist: 260, dur: 170, color: '#1b4a3b', px: [330, 128],
        hook: '一园一馆，唱尽南国红豆。',
        why: '粤剧艺术博物馆以岭南园林承载粤剧文化，亭台水榭与戏台相映。',
        look: '园林、戏台、广绣广彩。' }
    ],
    routes: [
      { id: 'yqr1', name: '西关风物线', theme: '综合', min: 60, desc: '骑楼进城，祖居与粤剧馆收。', stops: ['yq1', 'yq2', 'yq3'] }
    ]
  },
  {
    slug: 'taiping', city: '长沙', name: '太平街', area: '天心', tag: '天心', coords: [112.975, 28.194],
    route: ['长沙', '天心', '太平'], no: '13',
    pois: [
      { id: 'tp1', name: '太平街牌坊', cat: '建筑', dist: 60, dur: 120, color: '#a95735', px: [150, 96],
        hook: '一条老街，装着半部长沙。',
        why: '太平街是长沙古城保留最完整的街巷之一，青石板与老字号延续了旧时繁华。',
        look: '牌坊、青石板、麻石街。' },
      { id: 'tp2', name: '贾谊故居', cat: '名人', dist: 200, dur: 160, color: '#556b5a', px: [92, 158],
        hook: '两千年前的文人，住在闹市深处。',
        why: '贾谊故居是西汉文学家贾谊的居所，被称为「湖湘文化源头」。',
        look: '故居门楼、太傅井、碑廊。' },
      { id: 'tp3', name: '火宫殿', cat: '食味', dist: 260, dur: 150, color: '#8a5a3f', px: [330, 128],
        hook: '一条街，藏着长沙的辣。',
        why: '火宫殿是长沙饮食文化的代表，臭豆腐、糖油粑粑与火神庙在此相融。',
        look: '火神庙、戏台、小吃摊。' }
    ],
    routes: [
      { id: 'tpr1', name: '湖湘烟火线', theme: '食味', min: 50, desc: '牌坊进，故居读，火宫殿收。', stops: ['tp1', 'tp2', 'tp3'] }
    ]
  },
  {
    slug: 'lijiang', city: '丽江', name: '古城四方街', area: '古城', tag: '古城', coords: [100.234, 26.872],
    route: ['丽江', '古城', '四方街'], no: '14',
    pois: [
      { id: 'lj1', name: '四方街', cat: '市井', dist: 60, dur: 150, color: '#8a5a3f', px: [150, 96],
        hook: '四条街，从这里散开。',
        why: '四方街是丽江古城的中心，向四方延伸出街巷，是茶马古道上的商贸枢纽。',
        look: '五花石、四方广场、水系。' },
      { id: 'lj2', name: '木府', cat: '历史', dist: 220, dur: 180, color: '#6f5140', px: [92, 158],
        hook: '一座府邸，半部纳西史。',
        why: '木府是丽江世袭土司木氏的府邸，融合汉、纳西建筑，被誉为「北有故宫，南有木府」。',
        look: '议事厅、万卷楼、玉沟。' },
      { id: 'lj3', name: '黑龙潭', cat: '观景', dist: 400, dur: 150, color: '#2f5a72', px: [330, 128],
        hook: '一眼清泉，映出玉龙雪山。',
        why: '黑龙潭得名于潭水清澈，晴日可倒映玉龙雪山，是古城水系源头之一。',
        look: '得月楼、雪山倒影、古树。' }
    ],
    routes: [
      { id: 'ljr1', name: '茶马古道线', theme: '市井', min: 60, desc: '四方街起步，木府与黑龙潭收。', stops: ['lj1', 'lj2', 'lj3'] }
    ]
  },
  {
    slug: 'pingyao', city: '平遥', name: '古城南大街', area: '晋中', tag: '晋中', coords: [112.175, 37.189],
    route: ['平遥', '晋中', '南大街'], no: '15',
    pois: [
      { id: 'py1', name: '南大街', cat: '市井', dist: 60, dur: 150, color: '#8a5a3f', px: [150, 96],
        hook: '一条街，走成「中国的华尔街」。',
        why: '平遥南大街是明清票号云集之地，被誉为「中国的华尔街」，是晋商金融的见证。',
        look: '票号招牌、青石街、木格窗。' },
      { id: 'py2', name: '日昇昌票号', cat: '历史', dist: 180, dur: 170, color: '#a95735', px: [92, 158],
        hook: '中国第一家票号，从这里汇通天下。',
        why: '日昇昌票号开创异地汇兑，是近代中国金融业的鼻祖。',
        look: '号房、密押、汇票。' },
      { id: 'py3', name: '平遥古城墙', cat: '建筑', dist: 400, dur: 150, color: '#6f5140', px: [330, 128],
        hook: '一圈城墙，围住一座明清县城。',
        why: '平遥城墙保存完整，城楼、角楼与垛口构成典型的明清县城防御体系。',
        look: '城楼、垛口、瓮城。' }
    ],
    routes: [
      { id: 'pyr1', name: '晋商寻踪线', theme: '历史', min: 60, desc: '南大街进，票号与城墙收。', stops: ['py1', 'py2', 'py3'] }
    ]
  },
  {
    slug: 'zengcuoan', city: '厦门', name: '曾厝垵', area: '思明', tag: '思明', coords: [118.116, 24.428],
    route: ['厦门', '思明', '曾厝垵'], no: '16',
    pois: [
      { id: 'zc1', name: '文创村主街', cat: '市井', dist: 60, dur: 140, color: '#8a5a3f', px: [150, 96],
        hook: '渔村变成了文创村。',
        why: '曾厝垵由海边渔村转型为民宿与文创聚落，是厦门滨海生活的缩影。',
        look: '红砖古厝、民宿招牌、涂鸦。' },
      { id: 'zc2', name: '海边礁石', cat: '观景', dist: 300, dur: 130, color: '#2f5a72', px: [330, 128],
        hook: '走到街尾，就是海。',
        why: '曾厝垵面对环岛路海滩，礁石与浪花是这里的自然底色。',
        look: '礁石、沙滩、海堤。' },
      { id: 'zc3', name: '福海宫', cat: '建筑', dist: 180, dur: 140, color: '#1b4a3b', px: [92, 158],
        hook: '渔村的信仰，还在香火里。',
        why: '福海宫是渔村旧时的守护庙，见证曾厝垵从渔村到文创村的变迁。',
        look: '庙宇、燕尾脊、香火。' }
    ],
    routes: [
      { id: 'zcr1', name: '滨海渔村线', theme: '观景', min: 50, desc: '主街进，福海宫与海边收。', stops: ['zc1', 'zc3', 'zc2'] }
    ]
  },
  {
    slug: 'hongyadong', city: '重庆', name: '洪崖洞', area: '渝中', tag: '渝中', coords: [106.583, 29.562],
    route: ['重庆', '渝中', '洪崖洞'], no: '17',
    pois: [
      { id: 'hc1', name: '洪崖洞吊脚楼', cat: '建筑', dist: 60, dur: 160, color: '#a95735', px: [150, 96],
        hook: '一面是江，一面是崖，楼就贴着崖长出来。',
        why: '洪崖洞依嘉陵江崖壁而建，层层叠叠的吊脚楼再现了巴渝传统民居「吊脚」的营建智慧。',
        look: '吊脚柱、飞檐、层叠木构。' },
      { id: 'hc2', name: '千厮门大桥', cat: '观景', dist: 200, dur: 140, color: '#2f5a72', px: [92, 158],
        hook: '从桥上回望，才是洪崖洞最上镜的角度。',
        why: '千厮门嘉陵江大桥横跨江面，与洪崖洞夜景构成重庆最经典的都市山水画面。',
        look: '桥塔、斜拉索、江面倒影。' },
      { id: 'hc3', name: '洪崖洞夜景', cat: '观景', dist: 260, dur: 150, color: '#556b5a', px: [330, 128],
        hook: '灯一亮，整座崖壁都燃起来。',
        why: '夜间灯光把吊脚楼群点亮，暖黄灯火倒映江中，是山城夜色的代表。',
        look: '灯笼、暖光、江中倒影。' }
    ],
    routes: [
      { id: 'hcr1', name: '崖壁夜色线', theme: '观景', min: 45, desc: '吊脚楼进，桥与夜景收。', stops: ['hc1', 'hc2', 'hc3'] }
    ]
  },
  {
    slug: 'jiefangbei', city: '重庆', name: '解放碑', area: '渝中', tag: '渝中', coords: [106.577, 29.560],
    route: ['重庆', '渝中', '解放碑'], no: '18',
    pois: [
      { id: 'jf1', name: '人民解放纪念碑', cat: '历史', dist: 60, dur: 160, color: '#a95735', px: [150, 96],
        hook: '一座碑，立在最热闹的街心。',
        why: '解放碑原名「抗战胜利纪功碑」，是重庆抗战与城市变迁的见证，也是如今商圈的地标。',
        look: '碑身、题字、钟楼。' },
      { id: 'jf2', name: '八一好吃街', cat: '食味', dist: 180, dur: 140, color: '#8a5a3f', px: [92, 158],
        hook: '碑脚下，一条街全是重庆的辣。',
        why: '八一好吃街汇聚酸辣粉、小面、串串等地道小吃，是感受重庆味觉的入口。',
        look: '红油、招牌、蒸汽。' },
      { id: 'jf3', name: '较场口', cat: '历史', dist: 220, dur: 130, color: '#6f5140', px: [330, 128],
        hook: '老重庆的市中心，从这里铺开。',
        why: '较场口是旧时重庆的繁华中心与交通节点，抗战时期的城市记忆在此沉淀。',
        look: '老街口、骑楼、人潮。' }
    ],
    routes: [
      { id: 'jfr1', name: '母城记忆线', theme: '历史', min: 50, desc: '碑前起步，好吃街与较场口收。', stops: ['jf1', 'jf2', 'jf3'] }
    ]
  },
  {
    slug: 'shibati', city: '重庆', name: '十八梯', area: '渝中', tag: '渝中', coords: [106.577, 29.556],
    route: ['重庆', '渝中', '十八梯'], no: '19',
    pois: [
      { id: 'sb1', name: '十八梯老街', cat: '市井', dist: 60, dur: 150, color: '#8a5a3f', px: [150, 96],
        hook: '一条石梯，串起上下半城。',
        why: '十八梯连接重庆的上半城与下半城，石阶两侧是老居民与市井生活，是山城垂直城市的缩影。',
        look: '青石阶、老屋、黄葛树。' },
      { id: 'sb2', name: '山城棒棒军', cat: '名人', dist: 180, dur: 140, color: '#556b5a', px: [92, 158],
        hook: '一根扁担，挑起了整座山城。',
        why: '「棒棒」是重庆特有的挑夫群体，靠一根竹棒在陡坡石阶间搬运货物，是城市记忆的一部分。',
        look: '竹棒、绳索、坡道。' },
      { id: 'sb3', name: '法国仁爱堂旧址', cat: '历史', dist: 240, dur: 140, color: '#6f5140', px: [330, 128],
        hook: '石梯尽头，藏着一段近代往事。',
        why: '仁爱堂旧址是近代重庆开埠与西方建筑传入的见证，记录了山城的开放历程。',
        look: '拱窗、砖墙、钟楼。' }
    ],
    routes: [
      { id: 'sbr1', name: '上下半城线', theme: '市井', min: 50, desc: '石梯进，棒棒与仁爱堂收。', stops: ['sb1', 'sb2', 'sb3'] }
    ]
  },
  {
    slug: 'shanchengxiang', city: '重庆', name: '山城巷', area: '渝中', tag: '渝中', coords: [106.573, 29.556],
    route: ['重庆', '渝中', '山城巷'], no: '20',
    pois: [
      { id: 'sc1', name: '山城第三步道', cat: '建筑', dist: 60, dur: 150, color: '#6f5140', px: [150, 96],
        hook: '一条悬在崖上的步道。',
        why: '山城第三步道沿崖壁修建，串联老民居与观景平台，是体验山城立体地形的最佳路线。',
        look: '栈道、护栏、崖壁。' },
      { id: 'sc2', name: '厚庐', cat: '名人', dist: 180, dur: 140, color: '#556b5a', px: [92, 158],
        hook: '步道旁，立着一座民国公馆。',
        why: '厚庐是民国时期的公馆建筑，中西合璧的立面记录了重庆作为战时首都的岁月。',
        look: '门楼、拱窗、石阶。' },
      { id: 'sc3', name: '山城巷观景台', cat: '观景', dist: 240, dur: 130, color: '#2f5a72', px: [330, 128],
        hook: '站在这里，长江就在脚下拐弯。',
        why: '观景台可俯瞰长江与对岸，是理解重庆「两江四岸」格局的窗口。',
        look: '江景、对岸天际线、索道。' }
    ],
    routes: [
      { id: 'scr1', name: '崖线步道', theme: '综合', min: 55, desc: '步道进，公馆与观景台收。', stops: ['sc1', 'sc2', 'sc3'] }
    ]
  },
  {
    slug: 'huguang', city: '重庆', name: '湖广会馆', area: '渝中', tag: '渝中', coords: [106.585, 29.561],
    route: ['重庆', '渝中', '湖广会馆'], no: '21',
    pois: [
      { id: 'hg1', name: '湖广会馆群', cat: '建筑', dist: 60, dur: 170, color: '#a95735', px: [150, 96],
        hook: '一片黄墙，记着「湖广填四川」。',
        why: '湖广会馆是清代移民会馆建筑群，见证「湖广填四川」的移民史与商帮文化。',
        look: '黄墙、戏楼、禹王宫。' },
      { id: 'hg2', name: '齐安公所戏楼', cat: '建筑', dist: 180, dur: 150, color: '#6f5140', px: [92, 158],
        hook: '会馆里，有一座精致的戏楼。',
        why: '齐安公所戏楼木雕精美，是会馆文化中「祭祀、议事、看戏」一体的体现。',
        look: '藻井、木雕、戏台。' },
      { id: 'hg3', name: '东水门城墙', cat: '历史', dist: 240, dur: 140, color: '#1b4a3b', px: [330, 128],
        hook: '会馆外，还留着一段老城墙。',
        why: '东水门是重庆老城门之一，城墙与城门遗址是母城历史的实物见证。',
        look: '城门、城垛、青砖。' }
    ],
    routes: [
      { id: 'hgr1', name: '移民会馆线', theme: '历史', min: 50, desc: '会馆进，戏楼与城墙收。', stops: ['hg1', 'hg2', 'hg3'] }
    ]
  },
  {
    slug: 'eling', city: '重庆', name: '鹅岭二厂', area: '渝中', tag: '渝中', coords: [106.559, 29.553],
    route: ['重庆', '渝中', '鹅岭'], no: '22',
    pois: [
      { id: 'et1', name: '二厂文创公园', cat: '市井', dist: 60, dur: 150, color: '#8a5a3f', px: [150, 96],
        hook: '旧印钞厂，变成了文艺地标。',
        why: '鹅岭二厂由民国印钞厂改造而来，工业厂房与文创店铺交织，是重庆城市更新的样本。',
        look: '红砖厂房、烟囱、涂鸦。' },
      { id: 'et2', name: '鹅岭公园', cat: '观景', dist: 180, dur: 140, color: '#2f5a72', px: [92, 158],
        hook: '登高一点，两江就在眼前。',
        why: '鹅岭公园地势高耸，瞰胜楼可远眺长江、嘉陵江，是俯瞰山城的经典位置。',
        look: '瞰胜楼、江景、绿荫。' },
      { id: 'et3', name: '印制二厂旧址墙', cat: '历史', dist: 240, dur: 130, color: '#6f5140', px: [330, 128],
        hook: '墙上，还留着当年的标语。',
        why: '厂区保留的旧墙与标语，记录了重庆近现代工业的一段历史。',
        look: '旧墙、标语、铁门。' }
    ],
    routes: [
      { id: 'etr1', name: '工业文创线', theme: '综合', min: 50, desc: '二厂进，公园与旧址墙收。', stops: ['et1', 'et2', 'et3'] }
    ]
  },
  {
    slug: 'longmenhao', city: '重庆', name: '龙门浩老街', area: '南岸', tag: '南岸', coords: [106.591, 29.556],
    route: ['重庆', '南岸', '龙门浩'], no: '23',
    pois: [
      { id: 'lm1', name: '龙门浩老街', cat: '市井', dist: 60, dur: 150, color: '#8a5a3f', px: [150, 96],
        hook: '江对岸，一条老街顺着山坡铺开。',
        why: '龙门浩老街依山临江，青石梯道与老建筑保存了南岸的码头与开埠记忆。',
        look: '青石梯、老屋、江景。' },
      { id: 'lm2', name: '米市街', cat: '历史', dist: 180, dur: 140, color: '#6f5140', px: [92, 158],
        hook: '一条街，曾是最热闹的米粮码头。',
        why: '米市街因旧时米粮交易得名，是南岸商业与码头文化的见证。',
        look: '老仓、石阶、招牌。' },
      { id: 'lm3', name: '东水门大桥观景', cat: '观景', dist: 240, dur: 130, color: '#2f5a72', px: [330, 128],
        hook: '从这里看渝中，像看一幅立体画。',
        why: '东水门大桥连接两岸，桥上看渝中半岛的层叠天际线，是重庆城市景观的代表角度。',
        look: '斜拉桥、半岛、江面。' }
    ],
    routes: [
      { id: 'lmr1', name: '南岸老街线', theme: '市井', min: 50, desc: '老街进，米市街与桥上观景收。', stops: ['lm1', 'lm2', 'lm3'] }
    ]
  },
  {
    slug: 'baigongguan', city: '重庆', name: '白公馆·渣滓洞', area: '沙坪坝', tag: '沙坪坝', coords: [106.436, 29.567],
    route: ['重庆', '沙坪坝', '歌乐山'], no: '24',
    pois: [
      { id: 'bg1', name: '白公馆', cat: '历史', dist: 60, dur: 170, color: '#6f5140', px: [150, 96],
        hook: '歌乐山下，一座不能忘记的旧宅。',
        why: '白公馆原为军阀别墅，后成为关押革命志士的监狱，是红岩历史的重要遗址。',
        look: '旧宅、牢房、松林坡。' },
      { id: 'bg2', name: '渣滓洞', cat: '历史', dist: 200, dur: 170, color: '#556b5a', px: [92, 158],
        hook: '山谷里，藏着一段沉重的记忆。',
        why: '渣滓洞是另一处关押革命者的监狱遗址，与白公馆共同构成红岩纪念地。',
        look: '碉堡、牢房、刑讯室。' },
      { id: 'bg3', name: '歌乐山烈士陵园', cat: '名人', dist: 300, dur: 150, color: '#a95735', px: [330, 128],
        hook: '松柏之间，是后人的缅怀。',
        why: '歌乐山烈士陵园纪念在红岩斗争中牺牲的志士，是进行爱国主义教育的场所。',
        look: '纪念碑、松柏、雕塑。' }
    ],
    routes: [
      { id: 'bgr1', name: '红岩寻访线', theme: '历史', min: 70, desc: '白公馆进，渣滓洞与陵园收。', stops: ['bg1', 'bg2', 'bg3'] }
    ]
  },
  {
    slug: 'dazu', city: '重庆', name: '大足石刻', area: '大足', tag: '大足', coords: [105.797, 29.706],
    route: ['重庆', '大足', '宝顶山'], no: '25',
    pois: [
      { id: 'dz1', name: '宝顶山千手观音', cat: '建筑', dist: 60, dur: 180, color: '#a95735', px: [150, 96],
        hook: '一尊观音，伸出一千只手。',
        why: '宝顶山千手观音造像保存完好，是宋代石窟艺术的巅峰，也是世界文化遗产大足石刻的核心。',
        look: '千手、金箔、莲台。' },
      { id: 'dz2', name: '释迦涅槃圣迹图', cat: '历史', dist: 200, dur: 160, color: '#6f5140', px: [92, 158],
        hook: '一尊卧佛，占了半面山。',
        why: '释迦涅槃圣迹图以巨幅卧佛呈现佛教故事，规模宏大，雕刻精细。',
        look: '卧佛、弟子像、崖壁。' },
      { id: 'dz3', name: '六道轮回图', cat: '历史', dist: 280, dur: 150, color: '#1b4a3b', px: [330, 128],
        hook: '一面石壁，讲清了因果轮回。',
        why: '六道轮回图以图像演绎佛教因果观，是大足石刻中极具教育性的造像。',
        look: '转轮、六道、铭文。' }
    ],
    routes: [
      { id: 'dzr1', name: '宝顶问佛线', theme: '历史', min: 70, desc: '千手观音进，卧佛与轮回图收。', stops: ['dz1', 'dz2', 'dz3'] }
    ]
  },
  {
    slug: 'gongtan', city: '重庆', name: '龚滩古镇', area: '酉阳', tag: '酉阳', coords: [108.607, 28.972],
    route: ['重庆', '酉阳', '龚滩'], no: '26',
    pois: [
      { id: 'gt1', name: '龚滩古镇老街', cat: '市井', dist: 60, dur: 150, color: '#8a5a3f', px: [150, 96],
        hook: '乌江边，一条挂在崖上的古镇。',
        why: '龚滩古镇依乌江崖壁而建，青石板街与吊脚楼保存了巴渝山地古镇的风貌。',
        look: '青石板、吊脚楼、乌江。' },
      { id: 'gt2', name: '乌江画廊', cat: '观景', dist: 220, dur: 150, color: '#2f5a72', px: [92, 158],
        hook: '一江碧水，两岸青山如画。',
        why: '乌江画廊以峡谷江景著称，乘船而行可见峭壁与碧水相映。',
        look: '峡谷、碧水、游船。' },
      { id: 'gt3', name: '冉家院子', cat: '名人', dist: 180, dur: 140, color: '#6f5140', px: [330, 128],
        hook: '古镇里，藏着一座大户人家的院子。',
        why: '冉家院子是龚滩保存较好的传统民居，木构与天井体现土家族建筑特色。',
        look: '木构、天井、雕花。' }
    ],
    routes: [
      { id: 'gtr1', name: '乌江古镇线', theme: '综合', min: 60, desc: '老街进，院子与画廊收。', stops: ['gt1', 'gt3', 'gt2'] }
    ]
  },
  {
    slug: 'diaoyucheng', city: '重庆', name: '钓鱼城', area: '合川', tag: '合川', coords: [106.298, 30.006],
    route: ['重庆', '合川', '钓鱼城'], no: '27',
    pois: [
      { id: 'dy1', name: '钓鱼城古城墙', cat: '建筑', dist: 60, dur: 160, color: '#6f5140', px: [150, 96],
        hook: '一座山城，挡住了蒙古铁骑。',
        why: '钓鱼城依山筑城，南宋军民在此坚守三十六年，是古代防御工程的典范。',
        look: '城墙、城门、炮台。' },
      { id: 'dy2', name: '护国门', cat: '历史', dist: 180, dur: 150, color: '#a95735', px: [92, 158],
        hook: '一道城门，写着一场持久战。',
        why: '护国门是钓鱼城的要害城门，见证了宋蒙战争中的著名守城战。',
        look: '城门、题额、石阶。' },
      { id: 'dy3', name: '钓鱼台', cat: '观景', dist: 240, dur: 140, color: '#2f5a72', px: [330, 128],
        hook: '传说仙人在这里垂钓。',
        why: '钓鱼台巨石临江，地名由此而来，也是俯瞰三江汇流的观景点。',
        look: '巨石、江流、摩崖。' }
    ],
    routes: [
      { id: 'dyr1', name: '宋元山城线', theme: '历史', min: 60, desc: '城墙进，护国门与钓鱼台收。', stops: ['dy1', 'dy2', 'dy3'] }
    ]
  },
  {
    slug: 'chaotianmen', city: '重庆', name: '朝天门', area: '渝中', tag: '渝中', coords: [106.588, 29.566],
    route: ['重庆', '渝中', '朝天门'], no: '28',
    pois: [
      { id: 'ct1', name: '朝天门广场', cat: '观景', dist: 60, dur: 140, color: '#2f5a72', px: [150, 96],
        hook: '两江在这里碰头。',
        why: '朝天门是长江与嘉陵江交汇处，也是重庆老城的重要城门与码头。',
        look: '两江交汇、广场、码头。' },
      { id: 'ct2', name: '来福士', cat: '建筑', dist: 180, dur: 140, color: '#556b5a', px: [92, 158],
        hook: '江边，立起一组「帆」。',
        why: '来福士以帆船造型立于朝天门，是现代重庆的城市新地标。',
        look: '塔楼、水晶连廊、江景。' },
      { id: 'ct3', name: '两江游码头', cat: '市井', dist: 240, dur: 130, color: '#8a5a3f', px: [330, 128],
        hook: '从这里上船，看山城江上的夜。',
        why: '两江游从朝天门码头出发，是体验重庆江景与夜景的经典方式。',
        look: '游船、码头、灯火。' }
    ],
    routes: [
      { id: 'ctr1', name: '两江交汇线', theme: '观景', min: 45, desc: '广场进，来福士与游船码头收。', stops: ['ct1', 'ct2', 'ct3'] }
    ]
  }
];

const QA_DB = [
  { k: ['为什么', '名字', '宽窄', '叫'], a: '宽窄巷子由宽巷子、窄巷子、井巷子三条平行的清代街巷组成，宽巷子较宽、窄巷子较窄，井巷子因旧时水井得名，合称「宽窄巷子」。', src: 's2' },
  { k: ['拴马石', '停车', '系马'], a: '拴马石是院门前供骑马来客系缰下马的石构件，方孔穿绳，是旧时门第与往来的标记。', src: 's1' },
  { k: ['磁器口', '码头', '怎么玩', '重庆'], a: '半天建议走「码头岁月线」：磁器口牌坊 → 沙磁文化墙 → 嘉陵江渡口，约 60 分钟，正好沿老街走向读完水码头的故事。', src: 'c1' },
  { k: ['三坊七巷', '马鞍墙', '福州'], a: '马鞍墙是闽派民居的防火墙，起伏如马鞍；三坊七巷里南后街是中轴，西侧三坊东侧七巷，走「坊巷人文线」最省脚力。', src: 'f4' },
  { k: ['中央大街', '面包石', '哈尔滨'], a: '面包石是 1924 年立砌铺设的俄式方石路；从石头读起，再看马迭尔宾馆的新艺术立面，最后到江畔防洪纪念塔收尾。', src: 'h1' },
  { k: ['路线', '推荐', '一天', '半天'], a: '每个街区都配了主题路线：宽窄巷子选「少城建筑线」，磁器口选「码头岁月线」，三坊七巷选「坊巷人文线」，中央大街选「大街百年线」。', src: null },
  { k: ['门票', '开放', '免费'], a: '这些街区大多全天免费开放，部分院落与展馆单独收费；听讲解不设门槛，点开就能听。', src: null }
];

const RECOG_POOL = [
  { name: '砖雕门头', conf: 0.92, poi: 's2' }, { name: '拴马石', conf: 0.88, poi: 's1' },
  { name: '马鞍墙', conf: 0.86, poi: 'f4' }, { name: '面包石路面', conf: 0.90, poi: 'h1' },
  { name: '吊脚楼', conf: 0.83, poi: 'c4' }, { name: '砖砌照壁', conf: 0.79, poi: 's6' }
];

/* ---------- 状态 ---------- */
const LS = {
  flows: 'xm3.flows', favs: 'xm3.favs', logged: 'xm3.logged', site: 'xm3.site', nick: 'xm3.nick', splash: 'xm3.splash', splashVer: 'xm3.splashVer', season: 'xm3.season', weather: 'xm3.weather'
};
const S = {
  site: 0, view: 'map', poiId: null, routeId: null, sharePoi: null, season: '', weather: '',
  search: '', cat: '全部', flowFilter: '全部',
  favs: [], flows: [], logged: false, nick: '游客',
  qaMsgs: [{ role: 'bot', text: '你好，我是巷陌导览。可以问我：宽窄巷子为什么叫宽窄？磁器口怎么玩？三坊七巷的马鞍墙是什么？', src: null }],
  recog: null,
  audio: { on: false, cur: 0, rate: 1, timer: null, poiId: null }
};

/* ---------- 工具 ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const site = () => SITES[S.site];
const poi = id => site().pois.find(p => p.id === id);
const route = id => site().routes.find(r => r.id === id);
const CATS = ['全部', '建筑', '市井', '名人', '食味', '历史', '观景'];
const SEASONS = [['spring', '春'], ['summer', '夏'], ['autumn', '秋'], ['winter', '冬']];
const WEATHERS = [['sunny', '晴'], ['rain', '雨'], ['snow', '雪'], ['fog', '雾']];
function seasonOfMonth() {
  const m = new Date().getMonth() + 1;
  if (m >= 3 && m <= 5) return 'spring';
  if (m >= 6 && m <= 8) return 'summer';
  if (m >= 9 && m <= 11) return 'autumn';
  return 'winter';
}
const seasonName = k => (SEASONS.find(s => s[0] === k) || ['', '春'])[1];
const weatherName = k => (WEATHERS.find(w => w[0] === k) || ['', '晴'])[1];
const FLOW_CATS = ['全部', '景点', '路线', '出行', '问答', '识别', '系统'];
const CAT_COLOR = { 建筑: '#a95735', 市井: '#1b4a3b', 名人: '#556b5a', 食味: '#8a5a3f', 历史: '#6f5140', 观景: '#2f5a72', 综合: '#6f5140' };

function save() {
  try {
    localStorage.setItem(LS.flows, JSON.stringify(S.flows.slice(0, 30)));
    localStorage.setItem(LS.favs, JSON.stringify(S.favs));
    localStorage.setItem(LS.logged, S.logged ? '1' : '0');
    localStorage.setItem(LS.nick, S.nick);
    localStorage.setItem(LS.site, String(S.site));
  } catch (e) {}
}
function load() {
  try {
    S.flows = JSON.parse(localStorage.getItem(LS.flows) || '[]').slice(0, 30);
    S.favs = JSON.parse(localStorage.getItem(LS.favs) || '[]');
    S.logged = localStorage.getItem(LS.logged) === '1';
    S.nick = localStorage.getItem(LS.nick) || '游客';
    const st = parseInt(localStorage.getItem(LS.site) || '0', 10);
    S.site = (st >= 0 && st < SITES.length) ? st : 0;
    S.season = localStorage.getItem(LS.season) || seasonOfMonth();
    S.weather = localStorage.getItem(LS.weather) || 'sunny';
  } catch (e) {
    S.season = S.season || seasonOfMonth();
    S.weather = S.weather || 'sunny';
  }
}

/* ---------- 出行记录（核心：过去三十条旅游出行） ---------- */
function record(cat, title, detail, ref) {
  S.flows.unshift({ t: Date.now(), cat, title, detail: detail || '', ref: ref || null });
  if (S.flows.length > 30) S.flows.length = 30;
  save();
  updateSide();
  if (S.view === 'mine') renderFlowsOnly();
}
function fmtWhen(t) {
  const now = Date.now(), d = new Date(t), diff = (now - t) / 1000;
  if (diff < 60) return '刚刚';
  if (diff < 3600) return Math.floor(diff / 60) + ' 分钟前';
  const same = new Date(now).toDateString() === d.toDateString();
  const hm = String(d.getHours()).padStart(2, '0') + ':' + String(d.getMinutes()).padStart(2, '0');
  if (same) return '今天 ' + hm;
  const y = new Date(now - 86400000).toDateString() === d.toDateString();
  if (y) return '昨天 ' + hm;
  return (d.getMonth() + 1) + '月' + d.getDate() + '日 ' + hm;
}

/* ---------- 音频（演示播放器） ---------- */
function audioPlay(id) {
  const p = poi(id);
  if (!p) return;
  if (S.audio.on && S.audio.poiId === id) { audioPause(); return; }
  if (S.audio.poiId !== id) { S.audio.cur = 0; S.audio.poiId = id; }
  S.audio.on = true;
  clearInterval(S.audio.timer);
  S.audio.timer = setInterval(() => {
    S.audio.cur += S.audio.rate;
    if (S.audio.cur >= p.dur) {
      S.audio.cur = p.dur; audioPause();
      record('景点', '听完「' + p.name + '」讲解', '音频完播（演示）', { type: 'poi', id: p.id });
    }
    const fill = $('#audFill'), ct = $('#audCur');
    if (fill) fill.style.width = (S.audio.cur / p.dur * 100).toFixed(1) + '%';
    if (ct) ct.textContent = mmss(S.audio.cur);
  }, 1000);
  syncAudioBtn();
  record('景点', '播放「' + p.name + '」讲解', '时长 ' + mmss(p.dur) + ' · ' + p.cat, { type: 'poi', id: p.id });
}
function audioPause() {
  S.audio.on = false;
  clearInterval(S.audio.timer); S.audio.timer = null;
  syncAudioBtn();
}
function audioSeek(delta) {
  const p = poi(S.audio.poiId || S.poiId);
  if (!p) return;
  S.audio.cur = Math.max(0, Math.min(p.dur, S.audio.cur + delta));
  const fill = $('#audFill'), ct = $('#audCur');
  if (fill) fill.style.width = (S.audio.cur / p.dur * 100).toFixed(1) + '%';
  if (ct) ct.textContent = mmss(S.audio.cur);
}
function audioRate() {
  const seq = [1, 1.25, 1.5, 2, 0.8];
  const i = seq.indexOf(S.audio.rate);
  S.audio.rate = seq[(i + 1) % seq.length];
  const b = $('#audRate'); if (b) b.textContent = S.audio.rate + 'x';
  syncAudioBtn();
}
function syncAudioBtn() {
  const b = $('#audBtn');
  if (b) b.innerHTML = S.audio.on
    ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg> 暂停'
    : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg> 播放';
}
const mmss = s => Math.floor(s / 60) + ':' + String(Math.floor(s % 60)).padStart(2, '0');

/* ---------- 路由 ---------- */
const NAV = [['map', '地图'], ['routes', '路线'], ['qa', '问答'], ['mine', '我的']];
function go(view, id) {
  location.hash = '#/' + view + (id ? '/' + id : '');
}
function parseHash() {
  const h = (location.hash || '#/map').replace(/^#\/?/, '');
  const parts = h.split('/');
  S.view = parts[0] || 'map';
  if (S.view === 'share') {
    const idx = SITES.findIndex(s => s.slug === parts[1]);
    if (idx >= 0) S.site = idx;
    S.sharePoi = parts[2] || null;
    S.poiId = S.sharePoi; S.routeId = null;
    return;
  }
  S.sharePoi = null;
  S.poiId = parts[1] || null;
  S.routeId = parts[1] || null;
  if (!['map', 'poi', 'routes', 'route', 'mine', 'qa', 'recognize', 'about'].includes(S.view)) S.view = 'map';
  if (S.view === 'poi' && !poi(S.poiId)) S.view = 'map';
  if (S.view === 'route' && !route(S.routeId)) S.view = 'routes';
}
function onRoute() { parseHash(); render(); }

/* ---------- 渲染 ---------- */
function render() {
  const sel = $('#siteSel');
  if (sel) sel.innerHTML = SITES.map((s, i) => `<option value="${i}" ${i === S.site ? 'selected' : ''}>${esc(s.name)}</option>`).join('');
  const nav = $('#nav');
  if (nav) nav.innerHTML = NAV.map(([v, n]) => `<button data-act="go" data-view="${v}" class="${S.view === v || (v === 'routes' && S.view === 'route') || (v === 'map' && (S.view === 'poi' || S.view === 'share')) ? 'on' : ''}">${n}</button>`).join('');
  document.querySelectorAll('.tab').forEach(t => {
    const v = t.dataset.view;
    const on = v === S.view || (v === 'routes' && S.view === 'route') || (v === 'map' && (S.view === 'poi' || S.view === 'share'));
    t.classList.toggle('on', on);
  });
  updateSide();
  const main = $('#main');
  main.innerHTML = ({
    map: vMap, poi: vPoi, routes: vRoutes, route: vRoute, share: vShare,
    mine: vMine, qa: vQa, recognize: vRecognize, about: vAbout
  }[S.view] || vMap)();
  fitMaps();
}

function fitMaps() {
  applyMapZoom();
}
window.addEventListener('resize', fitMaps);

function updateSide() {
  const st = site();
  const set = (id, v) => { const e = $('#' + id); if (e) e.textContent = v; };
  set('baSite', st.name); set('baNo', 'NO. ' + st.no);
  set('baC1', st.route[0] || ''); set('baC2', st.route[1] || ''); set('baC3', st.route[2] || '');
  set('baMeta', st.pois.length + ' 处讲解 · ' + st.routes.length + ' 条路线');
  set('baStops', String(st.pois.length).padStart(2, '0'));
  set('baPoiNum', st.pois.length); set('baRouteNum', st.routes.length); set('baFlowNum', S.flows.length);
}

function applySeason() {
  if (!S.season) S.season = seasonOfMonth();
  if (!S.weather) S.weather = 'sunny';
  document.body.dataset.site = site().slug;
  document.body.dataset.season = S.season;
  document.body.dataset.weather = S.weather;
  wxStart(S.weather);
  document.querySelectorAll('.seasonBtn').forEach(b => { b.textContent = seasonName(S.season) + ' · ' + weatherName(S.weather); });
  try { localStorage.setItem(LS.season, S.season); localStorage.setItem(LS.weather, S.weather); } catch (e) {}
}
function haversine(la1, lo1, la2, lo2) {
  const R = 6371, rad = Math.PI / 180;
  const dLa = (la2 - la1) * rad, dLo = (lo2 - lo1) * rad;
  const a = Math.sin(dLa / 2) ** 2 + Math.cos(la1 * rad) * Math.cos(la2 * rad) * Math.sin(dLo / 2) ** 2;
  return 2 * R * Math.asin(Math.min(1, Math.sqrt(a)));
}
function geoLocate() {
  if (!navigator.geolocation) { toast('这台设备没有定位，可在顶部手动选街区'); return; }
  toast('正在定位，找最近的街区…');
  navigator.geolocation.getCurrentPosition(pos => {
    const la = pos.coords.latitude, lo = pos.coords.longitude;
    let best = { i: S.site, km: Infinity };
    SITES.forEach((s, i) => {
      const d = haversine(la, lo, s.coords[1], s.coords[0]);
      if (d < best.km) best = { i, km: d };
    });
    S.site = best.i; save(); applySeason();
    if (S.view !== 'map' && S.view !== 'poi') S.view = 'map';
    parseHash(); render();
    const km = best.km < 10 ? best.km.toFixed(1) : Math.round(best.km);
    record('出行', '定位到 ' + site().name, '约 ' + km + ' 公里', null);
    toast((best.km < 2 ? '你就在 ' + site().name + '，' : '最近的街区是 ' + site().name + '（约 ' + km + ' 公里），') + '背景与讲解已切换');
  }, () => {
    toast('没有拿到定位（可能未开启权限），可在顶部手动选街区');
  }, { enableHighAccuracy: false, timeout: 8000, maximumAge: 60000 });
}
function seasonLead() {
  const m = {
    'spring|sunny': '春光正好，先看街区图，点圆点听讲解。',
    'spring|rain': '春雨落瓦，先在檐下听一段，再慢慢走。',
    'spring|fog': '雾还没散，先听一段定位讲解，等街亮起来。',
    'summer|sunny': '日头正盛，挑有树荫的那条线走。',
    'summer|rain': '阵雨来得急，先找一处门楼躲一躲，听讲解。',
    'autumn|sunny': '秋光斜下来，砖色最暖，适合慢走。',
    'autumn|fog': '秋雾起，先听一段，再沿主巷走。',
    'winter|snow': '雪后路滑，先听室内院落，再出门。',
    'winter|sunny': '冬日晴，光落在墙上，正好读砖雕。',
    'winter|fog': '冬日雾重，认准主巷再走。'
  };
  return m[S.season + '|' + S.weather] || '没有导游牌也看得懂——先看街区图，点圆点听讲解。';
}
function seasonCopy() {
  const m = {
    spring: '春光落在砖缝里。点开即用，边走边听。',
    summer: '树荫与穿堂风里，把讲解收进手账。',
    autumn: '秋色最暖的时节，慢慢走，慢慢听。',
    winter: '冷天里也有话可听，先在檐下听一段。'
  };
  return m[S.season] || '点开即用，边走边听。把讲解、路线与出行记录，收进同一本手账。';
}
function seasonSheet() {
  const mask = document.createElement('div');
  mask.className = 'mask';
  mask.dataset.act = 'closeSeason';
  mask.innerHTML = `<div class="modal season-sheet" data-stop="1">
    <div class="helpHead"><b>天气与季节</b><em>SEASON</em><button style="margin-left:auto" data-act="closeSeason">✕</button></div>
    <p class="season-note">按当下时令选一个，背景与提示会跟着换。默认按当前月份。</p>
    <p class="label" style="margin:12px 0 0">季节</p>
    <div class="season-row">${SEASONS.map(([k, n]) => `<button class="season-pick ${S.season === k ? 'on' : ''}" data-act="setSeason" data-k="${k}">${n}</button>`).join('')}</div>
    <p class="label" style="margin:10px 0 0">天气</p>
    <div class="season-row">${WEATHERS.map(([k, n]) => `<button class="season-pick ${S.weather === k ? 'on' : ''}" data-act="setWeather" data-k="${k}">${n}</button>`).join('')}</div>
    <p class="season-note" style="margin-top:12px">天气只影响光感与一句提示，不影响讲解与路线。</p>
    <button class="btn wide" data-act="closeSeason" style="margin-top:12px">知道了</button>
  </div>`;
  mask.addEventListener('click', e => { if (e.target === mask) mask.remove(); });
  document.body.appendChild(mask);
}

/* ===== 首页：地图 ===== */
function vMap() {
  const st = site();
  const q = S.search.trim();
  let list = st.pois.filter(p => (S.cat === '全部' || p.cat === S.cat) && (!q || (p.name + p.hook + p.cat).includes(q)));
  const mapPois = st.pois.slice(0, 6);
  return `<div class="wrap">
    <p class="kicker">MAP · 街区导览</p>
    <h1>今天逛哪条街</h1>
    <p class="lead">${esc(seasonLead())}</p>

    <div class="card" style="padding:10px">
      <label class="field" style="margin:0 0 8px;display:flex;align-items:center;gap:8px">
        <span style="font-size:14px">🔍</span>
        <input id="mapSearch" data-act="search" value="${esc(S.search)}" placeholder="搜索讲解点 / 路线 / 关键词" style="flex:1;height:38px">
      </label>
      <div class="qmap">
        <div class="badge">${st.pois.length} 处讲解 · ${esc(st.tag)}</div>
        <div class="map-zoom">
          <button data-act="zoomIn" aria-label="放大">＋</button>
          <button data-act="zoomOut" aria-label="缩小">－</button>
          <button data-act="zoomReset" aria-label="复位">⟳</button>
        </div>
        ${mapSVG(st)}
      </div>
      <div class="map-legend">
        <span><i class="lg-route"></i>主巷</span>
        <span><i class="lg-lane"></i>支巷</span>
        <span><i class="lg-building"></i>建筑</span>
        <span><i class="lg-poi"></i>讲解点</span>
        <span><i class="lg-me"></i>你</span>
        <em class="lg-hint">滚轮 / 双指缩放 · 拖动平移</em>
      </div>
      <div class="chips" style="margin-top:10px">${CATS.map(c => `<button class="chip ${S.cat === c ? 'on' : ''}" data-act="cat" data-c="${c}">${c}</button>`).join('')}</div>
    </div>

    <div class="card">
      <div style="display:flex;align-items:baseline;justify-content:space-between">
        <p class="label" style="margin:0">附近讲解点 · ${list.length}</p>
        <button class="btn sm ghost" data-act="locate">📍 定位并切换街区</button>
      </div>
      ${list.length ? list.map(p => `
        <div class="row">
          <span class="no" style="border-color:${p.color};color:${p.color}">${esc(p.cat)}</span>
          <div class="t"><b>${esc(p.name)}</b><small>${esc(p.hook)}</small></div>
          <span class="muted mono">${p.dist}m</span>
          <button class="btn sm" data-act="poi" data-id="${p.id}">进 ›</button>
        </div>`).join('') : `<div class="empty">没有匹配的讲解点，换个关键词试试。</div>`}
    </div>

    <div class="grid g3" style="margin-top:6px">
      <button class="card quick" data-act="go" data-view="routes"><b>主题路线</b><small>按建筑 / 市井 / 名人成线</small></button>
      <button class="card quick" data-act="go" data-view="qa"><b>问一问</b><small>街区知识问答</small></button>
      <button class="card quick" data-act="go" data-view="recognize"><b>拍照识别</b><small>认出建筑构件</small></button>
    </div>
    <div class="foot"><span>纯在线 · 移动优先 · 点链接即用</span><nav><button data-act="about">关于 / 隐私</button></nav></div>
  </div>`;
}

function mapSVG(st) {
  const pois = st.pois.slice(0, 6);
  const positions = [[92,158],[150,206],[330,128],[205,96],[322,160],[118,54]];
  return `<svg viewBox="0 0 400 240" role="img" aria-label="${esc(st.name)} 街区图">
    <rect width="400" height="240" fill="var(--qb)"/>
    <g id="mapZoom" transform="translate(200 120) scale(1) translate(-200 -120)">
    <path d="M-10 86 C 90 72 200 100 410 80" fill="none" stroke="var(--qr)" stroke-width="18" stroke-linecap="round"/>
    <path d="M-10 172 C 110 160 240 190 410 166" fill="none" stroke="var(--qr)" stroke-width="15" stroke-linecap="round"/>
    <path d="M150 -10 C 146 80 166 160 150 250" fill="none" stroke="var(--qr)" stroke-width="14"/>
    <g stroke="rgba(58,46,37,.20)" stroke-width="1.4" fill="none" stroke-linecap="round">
      <path d="M64 -10 L64 250"/><path d="M258 -10 C 254 60 266 140 258 250"/>
      <path d="M-10 128 C 60 122 130 132 170 128 L400 132"/><path d="M-10 34 C 70 30 140 40 400 32"/>
    </g>
    <g stroke="rgba(58,46,37,.10)" stroke-width="1" stroke-dasharray="2 5" fill="none">
      <path d="M110 -10 L104 250"/><path d="M330 -10 C 336 70 322 150 330 250"/><path d="M-10 58 C 90 54 200 62 400 56"/>
    </g>
    <g stroke="rgba(58,46,37,.28)" stroke-width="1.1">
      <rect x="26" y="20" width="70" height="46" rx="5" fill="var(--q1)" opacity=".8"/>
      <rect x="186" y="16" width="58" height="50" rx="5" fill="var(--q2)" opacity=".8"/>
      <rect x="286" y="20" width="72" height="44" rx="5" fill="var(--q3)" opacity=".8"/>
      <rect x="24" y="104" width="66" height="48" rx="5" fill="var(--q2)" opacity=".8"/>
      <rect x="196" y="108" width="56" height="44" rx="5" fill="var(--q4)" opacity=".8"/>
      <rect x="290" y="104" width="76" height="46" rx="5" fill="var(--q1)" opacity=".8"/>
      <rect x="30" y="188" width="70" height="38" rx="5" fill="var(--q3)" opacity=".8"/>
    </g>
    <g>
      <circle cx="366" cy="210" r="7" fill="#2f6fb0"/><circle cx="366" cy="210" r="14" fill="none" stroke="#2f6fb0" stroke-width="1" opacity=".35"/>
    </g>
    ${pois.map((p, i) => {
      const [x, y] = positions[i] || [80 + i * 40, 120];
      return `<g data-act="poi" data-id="${p.id}" style="cursor:pointer" role="button" aria-label="打开 ${esc(p.name)}">
        <circle cx="${x}" cy="${y}" r="9" fill="none" stroke="${p.color}" stroke-width="1" stroke-dasharray="2 3" opacity=".55"/>
        <circle cx="${x}" cy="${y}" r="4.6" fill="${p.color}" stroke="var(--qb)" stroke-width="1.8"/>
        <text x="${x}" y="${y + 17}" text-anchor="middle" style="font-family:var(--sans);font-size:9.5px;fill:var(--ink);paint-order:stroke;stroke:var(--qb);stroke-width:3px">${esc(p.name)}</text>
      </g>`;
    }).join('')}
    </g>
  </svg>`;
}

/* ===== 讲解点详情 ===== */
function vPoi() {
  const st = site();
  const p = poi(S.poiId);
  if (!p) return vMap();
  const idx = st.pois.findIndex(x => x.id === p.id);
  const prev = st.pois[(idx - 1 + st.pois.length) % st.pois.length];
  const next = st.pois[(idx + 1) % st.pois.length];
  const fav = S.favs.includes(p.id);
  const playing = S.audio.on && S.audio.poiId === p.id;
  const cur = (S.audio.poiId === p.id) ? S.audio.cur : 0;
  return `<div class="wrap">
    ${crumb(p.cat, 'map')}
    <div class="poi-hero" style="background:linear-gradient(135deg,${p.color},${shade(p.color)})">
      <div class="ph-in">
        <span class="pill" style="border:1px solid rgba(255,255,255,.5);color:#fff">${esc(p.cat)}</span>
        <h1 style="color:#fff;margin:8px 0 4px;text-shadow:0 2px 18px rgba(0,0,0,.35)">${esc(p.name)}</h1>
        <p style="color:rgba(255,255,255,.86);margin:0;font-size:13px;max-width:32ch">${esc(p.hook)}</p>
      </div>
      <button class="fav ${fav ? 'on' : ''}" data-act="fav" data-id="${p.id}" aria-label="收藏">${fav ? '♥' : '♡'}</button>
    </div>

    <div class="card">
      <div class="aud">
        <button class="aud-btn" id="audBtn" data-act="audplay" data-id="${p.id}">${playing
            ? '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><rect x="6" y="5" width="4" height="14"/><rect x="14" y="5" width="4" height="14"/></svg> 暂停'
            : '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M7 5v14l12-7z"/></svg> 播放'}</button>
        <div class="aud-track">
          <div class="aud-fill" id="audFill" style="width:${(cur / p.dur * 100).toFixed(1)}%"></div>
        </div>
        <span class="mono muted" id="audCur">${mmss(cur)}</span>
        <span class="mono muted">/ ${mmss(p.dur)}</span>
      </div>
      <div class="aud-subs">
        <button class="btn sm ghost" data-act="audseek" data-d="-15">−15s</button>
        <button class="btn sm ghost" id="audRate" data-act="audrate">${S.audio.rate}x</button>
        <button class="btn sm ghost" data-act="audseek" data-d="15">+15s</button>
        <span class="muted">保持页面在前台收听</span>
      </div>
      <p class="subtitle" id="subtitle">${playing ? '正在播放：' + esc(p.hook) : '点「播放」开始听讲解（演示音频）。'}</p>
    </div>

    <div class="card"><p class="label">为什么重要</p><p class="prose">${esc(p.why)}</p></div>
    <div class="card"><p class="label">值得看</p><p class="prose">${esc(p.look)}</p></div>

    <div class="grid g2" style="gap:10px;margin:10px 0">
      <button class="btn ghost" data-act="go" data-view="recognize">📷 拍照识别</button>
      <button class="btn ghost" data-act="askPoi" data-id="${p.id}">❓ 问一问</button>
    </div>
    <button class="btn wide" data-act="checkin" data-id="${p.id}">到达了，记一笔</button>
    <button class="btn ghost wide" data-act="shareThis" data-id="${p.id}" style="margin-top:8px">↗ 把这讲解分享给朋友</button>

    <div class="card" style="margin-top:12px"><div class="pnav">
      <button data-act="poi" data-id="${prev.id}">‹ 上一站 · ${esc(prev.name)}</button>
      <button data-act="poi" data-id="${next.id}">下一站 · ${esc(next.name)} ›</button>
    </div></div>
    <div class="foot"><span>音频为演示播放器，接入后端后可替换真实音源</span></div>
  </div>`;
}
function shade(hex) {
  const n = parseInt(hex.slice(1), 16);
  const r = Math.max(0, (n >> 16) - 40), g = Math.max(0, ((n >> 8) & 255) - 30), b = Math.max(0, (n & 255) - 24);
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6, '0');
}
function crumb(label, backView) {
  return `<div class="crumb"><button data-act="go" data-view="${backView}">‹ 返回</button><span>·</span><span>${esc(label)}</span></div>`;
}

/* ===== 路线列表 ===== */
function vRoutes() {
  const st = site();
  return `<div class="wrap">
    <p class="kicker">ROUTES · 主题路线</p>
    <h1>按主题走一条线</h1>
    <p class="lead">每条线按脚程排好顺序，点开就能逐站听讲解。</p>
    ${st.routes.map(r => `
      <div class="card route-card">
        <div class="rc-top">
          <span class="rc-theme" style="background:${CAT_COLOR[r.theme] || '#6f5140'}">${esc(r.theme)}</span>
          <b>${esc(r.name)}</b>
          <span class="muted mono">${r.min} 分钟 · ${r.stops.length} 站</span>
        </div>
        <p class="prose">${esc(r.desc)}</p>
        <div class="rc-stops">${r.stops.map((id, i) => { const p = poi(id); return p ? `<span>${i + 1}. ${esc(p.name)}</span>` : ''; }).join('')}</div>
        <button class="btn sm" data-act="route" data-id="${r.id}">查看并开始 ›</button>
      </div>`).join('')}
    <div class="foot"><span>路线顺序可按脚程与客流自动重排（接入后端后）</span></div>
  </div>`;
}

/* ===== 路线详情 ===== */
function vRoute() {
  const r = route(S.routeId);
  if (!r) return vRoutes();
  const stops = r.stops.map(id => poi(id)).filter(Boolean);
  return `<div class="wrap">
    ${crumb('路线 · ' + r.theme, 'routes')}
    <p class="kicker">ROUTE · ${esc(r.theme)}</p>
    <h1>${esc(r.name)}</h1>
    <p class="lead">${esc(r.desc)} · 约 ${r.min} 分钟 · ${stops.length} 站</p>
    ${stops.map((p, i) => `
      <div class="row">
        <span class="no">${i + 1}</span>
        <div class="t"><b>${esc(p.name)}</b><small>${esc(p.hook)}</small></div>
        <span class="muted mono">${p.dist}m</span>
        <button class="btn sm ghost" data-act="poi" data-id="${p.id}">听 ›</button>
      </div>`).join('')}
    <div class="grid g2" style="gap:10px;margin-top:12px">
      <button class="btn" data-act="poi" data-id="${stops[0] ? stops[0].id : ''}">从第一站开始</button>
      <button class="btn ghost" data-act="sharecard">生成出行卡</button>
    </div>
    <div class="foot"><span>走完可在「我的」查看你的旅游出行记录</span></div>
  </div>`;
}

/* ===== 我的：登录 + 过去三十条旅游出行 + 收藏 + 出行卡 ===== */
function vMine() {
  const covPois = new Set(S.flows.filter(f => f.ref && f.ref.type === 'poi').map(f => f.ref.id)).size;
  const today = S.flows.filter(f => new Date(f.t).toDateString() === new Date().toDateString()).length;
  const favList = S.favs.map(id => poi(id)).filter(Boolean);
  const shown = S.flows.filter(f => S.flowFilter === '全部' || f.cat === S.flowFilter);
  return `<div class="wrap">
    <p class="kicker">MINE · 我的</p>
    <h1>我的出行手账</h1>
    <p class="lead">登录后可云同步；未登录只存在这台设备。</p>

    <div class="card user">
      <div class="who">
        <span class="ava" style="background:var(--jade)">${esc((S.nick || '游')[0])}</span>
        <div class="t"><b>${S.logged ? esc(S.nick) : '未登录 · 本地记录'}</b><small>${S.logged ? '演示账号（不发起真实鉴权）' : '出行记录仅存本机'}</small></div>
        ${S.logged ? `<button class="btn sm ghost" data-act="logout">退出</button>` : `<button class="btn sm" data-act="login">登录</button>`}
      </div>
    </div>

    <div class="stat4">
      <div class="k"><b>${S.flows.length}</b><span>出行记录</span></div>
      <div class="k"><b>${covPois}</b><span>覆盖景点</span></div>
      <div class="k"><b>${favList.length}</b><span>收藏</span></div>
      <div class="k"><b>${today}</b><span>今日</span></div>
    </div>

    <div class="card flows">
      <div class="fl-head">
        <div><p class="label" style="margin:0">过去三十条旅游出行</p><small class="muted">你的每一次抵达、讲解收听、路线与提问，按时间倒序记在这里，最多保留 30 条。</small></div>
        <button class="btn sm ghost" data-act="clearflows">清空</button>
      </div>
      <div class="chips" style="margin-top:10px">${FLOW_CATS.map(c => `<button class="chip ${S.flowFilter === c ? 'on' : ''}" data-act="flowfilter" data-c="${c}">${c}</button>`).join('')}</div>
      <div id="flowList" class="flow-list">${flowItems(shown)}</div>
    </div>

    <div class="card">
      <p class="label">我的收藏 · ${favList.length}</p>
      ${favList.length ? favList.map(p => `
        <div class="row"><span class="no" style="border-color:${p.color};color:${p.color}">${esc(p.cat)}</span>
        <div class="t"><b>${esc(p.name)}</b><small>${esc(p.hook)}</small></div>
        <button class="btn sm ghost" data-act="poi" data-id="${p.id}">进 ›</button></div>`).join('')
      : `<div class="empty">还没有收藏，去讲解点右上角点 ♡。</div>`}
    </div>

    <button class="btn wide" data-act="sharecard" style="margin-top:8px">生成并下载出行卡</button>
    <div class="foot"><span>出行记录与收藏均存于本机 localStorage</span><nav><button data-act="about">隐私说明</button></nav></div>
  </div>`;
}

function flowItems(list) {
  if (!list.length) return `<div class="empty">开始走吧，你的每一次出行都会记在这里（最多 30 条）。</div>`;
  return list.map((f, i) => {
    const clickable = f.ref && (f.ref.type === 'poi' || f.ref.type === 'route');
    const tag = `<span class="flow-cat c-${f.cat}">${esc(f.cat)}</span>`;
    const content = `<div class="fl-idx mono">${String(i + 1).padStart(2, '0')}</div>
      <div class="fl-body"><div class="fl-line">${tag}<b>${esc(f.title)}</b><time class="mono">${fmtWhen(f.t)}</time></div>
      ${f.detail ? `<small>${esc(f.detail)}</small>` : ''}</div>`;
    return clickable
      ? `<button class="flow-item" data-act="${f.ref.type === 'poi' ? 'poi' : 'route'}" data-id="${f.ref.id}">${content}<span class="fl-arrow">›</span></button>`
      : `<div class="flow-item">${content}</div>`;
  }).join('');
}
function renderFlowsOnly() {
  const box = $('#flowList');
  if (!box) return;
  const shown = S.flows.filter(f => S.flowFilter === '全部' || f.cat === S.flowFilter);
  box.innerHTML = flowItems(shown);
  const cov = new Set(S.flows.filter(f => f.ref && f.ref.type === 'poi').map(f => f.ref.id)).size;
  document.querySelectorAll('.stat4 .k b').forEach((b, i) => {
    if (i === 0) b.textContent = S.flows.length;
    if (i === 1) b.textContent = cov;
  });
  const fnum = $('#baFlowNum'); if (fnum) fnum.textContent = S.flows.length;
}

/* ===== 问答 ===== */
function vQa() {
  return `<div class="wrap">
    <p class="kicker">ASK · 街区问答</p>
    <h1>问一问这条街</h1>
    <p class="lead">回答附来源词条；未命中会提示「暂未收录」。</p>
    <div class="card qa-box">
      <div class="qa-list">
        ${S.qaMsgs.map(m => m.role === 'bot'
          ? `<div class="qa bot"><div class="qa-avatar">巷</div><div class="qa-bubble">${esc(m.text)}${m.src ? `<button class="src" data-act="poi" data-id="${m.src}">来源 · ${esc((poi(m.src) || {}).name || '')} ›</button>` : ''}</div></div>`
          : `<div class="qa user"><div class="qa-bubble">${esc(m.text)}</div></div>`).join('')}
      </div>
      <div class="qa-input">
        <input id="qaInput" data-act="qaInput" placeholder="问点什么，例如：宽窄巷子为什么叫宽窄？">
        <button class="btn" data-act="ask">发送</button>
      </div>
      <div class="chips" style="margin-top:8px">${['宽窄巷子为什么叫宽窄？', '磁器口怎么玩？', '马鞍墙是什么？'].map(q => `<button class="chip" data-act="askQuick" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
    </div>
  </div>`;
}

/* ===== 拍照识别 ===== */
function vRecognize() {
  const r = S.recog;
  return `<div class="wrap">
    <p class="kicker">LENS · 拍照识别</p>
    <h1>认一认建筑构件</h1>
    <p class="lead">移动端调摄像头，桌面端上传图片；识别为演示结果。</p>
    <div class="card recog">
      <label class="drop">
        <input type="file" accept="image/*" capture="environment" data-act="pickimg" style="display:none">
        <span>📷 拍照 / 选择图片</span>
        <small>点击后选择一张街区照片</small>
      </label>
      ${r ? `<div class="recog-result">
        <span class="rr-name">${esc(r.name)}</span>
        <span class="pill ${r.conf >= 0.85 ? 'ok' : 'mute'}">置信度 ${Math.round(r.conf * 100)}%</span>
        <p class="prose">可能是「${esc(r.name)}」。${r.conf >= 0.85 ? '可以点开对应讲解点细听。' : '把握不大，建议手动从讲解点列表选择。'}</p>
        <button class="btn sm" data-act="poi" data-id="${r.poi}">打开讲解 ›</button>
      </div>` : `<div class="empty">还没有识别结果。</div>`}
    </div>
    <div class="foot"><span>接入后端后替换为真实识别接口</span></div>
  </div>`;
}

/* ===== 分享落地页 /share/:slug/:id ===== */
function vShare() {
  const st = site();
  const p = S.sharePoi ? poi(S.sharePoi) : null;
  if (!p) {
    return `<div class="wrap">
      <p class="kicker">SHARE · 朋友分享</p>
      <h1>这条链接找不到讲解点</h1>
      <p class="lead">可能来自另一个街区，或链接不完整。</p>
      <div class="card"><p class="prose">去地图上手动选一条街吧，六大街区都能听。</p>
        <button class="btn" data-act="go" data-view="map" style="margin-top:10px">打开街区地图</button></div>
    </div>`;
  }
  return `<div class="wrap">
    <p class="kicker">SHARE · 朋友分享给你</p>
    <h1>有人把这条街递给了你</h1>
    <p class="lead">点开就是这一段讲解，不必再找导游牌。</p>
    <div class="card share-card">
      <div class="sc-hero" style="background:linear-gradient(135deg,${p.color},${shade(p.color)})">
        <span class="sc-cat">${esc(p.cat)}</span>
        <b>${esc(p.name)}</b>
        <small>${esc(st.city)} · ${esc(st.name)} · NO. ${st.no}</small>
      </div>
      <p class="prose">${esc(p.hook)}</p>
      <div class="grid g2" style="gap:10px;margin-top:12px">
        <button class="btn" data-act="shareOpen" data-id="${p.id}">打开并播放这段</button>
        <button class="btn ghost" data-act="poi" data-id="${p.id}">先看看详情</button>
      </div>
    </div>
    <div class="card" style="margin-top:10px">
      <p class="label">这个街区还有</p>
      ${st.pois.filter(x => x.id !== p.id).slice(0, 3).map(x => `<div class="row"><span class="no" style="border-color:${x.color};color:${x.color}">${esc(x.cat)}</span><div class="t"><b>${esc(x.name)}</b><small>${esc(x.hook)}</small></div><button class="btn sm ghost" data-act="poi" data-id="${x.id}">进 ›</button></div>`).join('')}
    </div>
    <div class="foot"><span>分享来自「巷陌 · 全国人文街区导览」</span><nav><button data-act="go" data-view="map">去地图逛整个街区</button></nav></div>
  </div>`;
}

/* ===== 关于 ===== */
function vAbout() {
  return `<div class="wrap doc">
    <p class="kicker">ABOUT · 关于</p>
    <h1>关于巷陌</h1>
    <p class="lead">「没有讲解、没有导游的街，我们来讲。」</p>
    <div class="card"><h3>这是什么</h3><p class="prose">巷陌面向全国「缺讲解、缺导游」的人文街区与古镇：宽窄巷子、锦里、平江路、磁器口、三坊七巷、中央大街……打开链接即用，走到哪讲到哪，替你把建筑、人物与市井读出声来。</p></div>
    <div class="card"><h3>怎么用</h3><ol class="prose"><li>顶部切换街区；在「地图」选讲解点，或点圆点。</li><li>进入讲解点听音频、看「为什么重要」「值得看」。</li><li>按「路线」成线走，走完在「我的」看过去三十条旅游出行。</li></ol></div>
    <div class="card"><h3>隐私与数据</h3><p class="prose">演示环境不需要注册即可浏览；出行记录、收藏仅保存在你这台设备的浏览器本地（localStorage），清理缓存会清空。定位与摄像头只在用到时申请，拒绝也可正常浏览与听讲解。</p></div>
    <div class="card"><h3>说明</h3><p class="prose">本页为前端演示：音频为模拟播放器，登录为演示账号，识别为示例结果；接入后端后可替换为真实接口（见 api.js 的 ENDPOINTS）。</p></div>
    <button class="btn ghost wide" data-act="splashAgain" style="margin-top:10px">重新显示欢迎页</button>
    <div class="foot"><span>巷陌 · 全国人文街区导览 · 演示版</span><nav><button data-act="go" data-view="map">回到地图</button></nav></div>
  </div>`;
}

/* ===== 分享：链接 + 二维码弹层 ===== */
function shareLink(p) {
  const base = (location.origin && location.origin !== 'null')
    ? location.origin + location.pathname
    : 'file://' + location.pathname;
  return base + '#/share/' + site().slug + '/' + p.id;
}
function qrDataURL(text) {
  try {
    const qr = qrcode(0, 'M');
    qr.addData(text);
    qr.make();
    return qr.createDataURL(6, 2);
  } catch (e) { return ''; }
}
function shareSheet(p) {
  const link = shareLink(p);
  const qrUrl = qrDataURL(link);
  const mask = document.createElement('div');
  mask.className = 'mask';
  mask.dataset.act = 'closeShare';
  mask.innerHTML = `<div class="modal share-sheet" data-stop="1">
    <div class="helpHead"><b>把这段讲解分享出去</b><em>SHARE</em><button style="margin-left:auto" data-act="closeShare">✕</button></div>
    <p class="muted" style="margin:6px 0 10px">朋友扫码或点链接，会直达成品里的「${esc(p.name)}」，点一下就能听。离线打开时链接是本地路径；部署到线上后即为公网链接。</p>
    ${qrUrl ? `<div class="share-qr"><img alt="分享二维码" src="${qrUrl}"></div>` : ''}
    <label class="field"><span>分享链接</span><input id="shareLink" readonly value="${esc(link)}"></label>
    <div class="grid g2" style="gap:8px;margin-top:10px">
      <button class="btn" data-act="copyShare" data-id="${p.id}">复制链接</button>
      <button class="btn ghost" data-act="sysShare" data-id="${p.id}">用系统分享</button>
    </div>
  </div>`;
  mask.addEventListener('click', e => { if (e.target === mask) mask.remove(); });
  document.body.appendChild(mask);
  record('出行', '分享「' + p.name + '」讲解', '生成分享链接与二维码', { type: 'poi', id: p.id });
}
function copyShare() {
  const input = document.getElementById('shareLink');
  const text = input ? input.value : location.href;
  const done = () => toast('链接已复制，发给朋友即可直达这段讲解');
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(text).then(done).catch(() => { if (input) { input.select(); document.execCommand('copy'); done(); } });
  } else if (input) {
    input.select(); document.execCommand('copy'); done();
  }
}

/* ===== 登录弹层（演示） ===== */
function openLogin() {
  const mask = document.createElement('div');
  mask.className = 'mask';
  mask.dataset.act = 'closeLogin';
  mask.innerHTML = `<div class="modal" data-stop="1">
    <div class="helpHead"><b>登录巷陌</b><em>DEMO</em><button style="margin-left:auto" data-act="closeLogin">✕</button></div>
    <p class="muted" style="margin:6px 0 0">演示用：用户名 + 密码，本地校验，不发起真实鉴权。</p>
    <label class="field">用户名<input id="loginUser" value="${esc(S.logged ? S.nick : '')}" placeholder="如 traveler"></label>
    <label class="field">密码<input id="loginPass" type="password" placeholder="演示密码随意"></label>
    <button class="btn wide" data-act="loginSubmit" style="margin-top:14px">登录</button>
    <button class="btn ghost wide" data-act="closeLogin" style="margin-top:8px">先逛逛，稍后登录</button>
  </div>`;
  mask.addEventListener('click', e => { if (e.target === mask) mask.remove(); });
  document.body.appendChild(mask);
  setTimeout(() => { const u = $('#loginUser'); if (u) u.focus(); }, 30);
}

/* ===== 出行卡（Canvas） ===== */
function makeCard() {
  const st = site();
  const W = 720, H = 960;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const x = c.getContext('2d');
  x.fillStyle = '#f3ede1'; x.fillRect(0, 0, W, H);
  x.fillStyle = '#132e25'; x.fillRect(0, 0, W, 210);
  x.fillStyle = '#a95735'; x.fillRect(48, 60, 64, 64);
  x.fillStyle = '#fff'; x.font = 'bold 40px "Noto Serif SC",serif'; x.textAlign = 'center'; x.fillText('巷', 80, 106);
  x.textAlign = 'left'; x.fillStyle = '#f3ede1';
  x.font = 'bold 44px "Noto Serif SC",serif'; x.fillText('巷陌 · 出行卡', 132, 108);
  x.font = '20px sans-serif'; x.fillStyle = 'rgba(243,237,225,.7)'; x.fillText(st.city + ' · ' + st.name, 132, 140);
  x.fillStyle = '#1b2e27'; x.font = 'bold 32px "Noto Serif SC",serif';
  x.fillText('走过的，都会留下。', 48, 280);
  x.font = '20px sans-serif'; x.fillStyle = '#4a5a52';
  const cov = new Set(S.flows.filter(f => f.ref && f.ref.type === 'poi').map(f => f.ref.id)).size;
  x.fillText('出行 ' + S.flows.length + ' 条 · 覆盖讲解点 ' + cov + ' 处 · 收藏 ' + S.favs.length, 48, 318);
  const recent = S.flows.slice(0, 8);
  let y = 380;
  recent.forEach((f, i) => {
    x.fillStyle = '#1b2e27'; x.font = 'bold 20px sans-serif';
    x.fillText('0' + (i + 1) + '  ' + f.title, 48, y);
    x.fillStyle = '#7c8478'; x.font = '15px sans-serif';
    x.fillText(fmtWhen(f.t) + ' · ' + f.cat, 48, y + 24);
    x.strokeStyle = '#d8cfbc'; x.beginPath(); x.moveTo(48, y + 40); x.lineTo(W - 48, y + 40); x.stroke();
    y += 70;
  });
  x.fillStyle = '#132e25'; x.fillRect(48, H - 120, W - 96, 72);
  x.fillStyle = '#f3ede1'; x.font = '18px sans-serif'; x.textAlign = 'center';
  x.fillText('XIANGMO · CHINA STREET GUIDE · ' + new Date().toLocaleDateString('zh-CN'), W / 2, H - 76);
  return c;
}
function shareCard() {
  try {
    const c = makeCard();
    c.toBlob(blob => {
      if (!blob) { toast('生成失败'); return; }
      const file = new File([blob], '巷陌-出行卡.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: '我的巷陌出行' }).catch(() => {});
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = '巷陌-出行卡.png'; a.click();
      setTimeout(() => URL.revokeObjectURL(a.href), 4000);
      toast('出行卡已生成');
      record('出行', '生成出行卡', '含 ' + S.flows.length + ' 条出行记录', null);
    }, 'image/png');
  } catch (e) { toast('生成失败：' + e.message); }
}

/* ===== toast ===== */
let toastTimer = null;
function toast(msg) {
  const t = $('#toast'); if (!t) return;
  t.textContent = msg; t.classList.add('on');
  clearTimeout(toastTimer); toastTimer = setTimeout(() => t.classList.remove('on'), 1800);
}

/* ===== 问答回答 ===== */
function qaAnswer(q) {
  const lo = q.toLowerCase();
  for (const item of QA_DB) {
    if (item.k.some(k => q.includes(k) || lo.includes(k))) return item;
  }
  return { a: '这个我还没收录，可以换个问法，或点开地图上的讲解点听听。', src: null };
}
function ask(q) {
  q = (q || '').trim(); if (!q) return;
  S.qaMsgs.push({ role: 'user', text: q });
  const hit = qaAnswer(q);
  S.qaMsgs.push({ role: 'bot', text: hit.a, src: hit.src });
  record('问答', '提问：' + q.slice(0, 22), hit.src ? '命中词条' : '暂未收录', hit.src ? { type: 'poi', id: hit.src } : null);
  render(); setTimeout(() => { const i = $('#qaInput'); if (i) i.focus(); }, 20);
}

/* ===== 事件委托 ===== */
document.addEventListener('click', e => {
  if (MZ.moved && Date.now() - MZ.moved < 250) { MZ.moved = 0; return; }
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act, id = el.dataset.id, view = el.dataset.view;
  switch (act) {
    case 'go': go(view); break;
    case 'poi': {
      const p = poi(id);
      if (p) record('景点', '查看「' + p.name + '」', p.cat, { type: 'poi', id });
      go('poi', id); break;
    }
    case 'route': record('路线', '查看路线：' + (route(id) || {}).name, '', { type: 'route', id }); go('route', id); break;
    case 'cat': S.cat = el.dataset.c; render(); break;
    case 'flowfilter': S.flowFilter = el.dataset.c; render(); break;
    case 'clearflows':
      if (S.flows.length && confirm('清空全部出行记录？此操作不可撤销。')) {
        S.flows = []; save(); updateSide(); render(); toast('已清空出行记录');
      } break;
    case 'fav': {
      const p = poi(id); if (!p) break;
      const i = S.favs.indexOf(id);
      if (i >= 0) { S.favs.splice(i, 1); toast('已取消收藏'); }
      else { S.favs.push(id); toast('已收藏'); record('出行', '收藏「' + p.name + '」', p.cat, { type: 'poi', id }); }
      save(); render(); break;
    }
    case 'audplay': audioPlay(id); syncAudioBtn(); const sub = $('#subtitle'); if (sub) sub.textContent = S.audio.on ? '正在播放：' + (poi(id) || {}).hook : '已暂停。'; break;
    case 'audseek': audioSeek(parseInt(el.dataset.d, 10)); break;
    case 'audrate': audioRate(); break;
    case 'checkin': {
      const p = poi(id); if (!p) break;
      record('景点', '到过「' + p.name + '」', '已记入出行', { type: 'poi', id });
      toast('已记一笔 · ' + p.name); break;
    }
    case 'askPoi': {
      const p = poi(id); if (!p) break;
      S.qaMsgs.push({ role: 'user', text: '讲讲「' + p.name + '」' });
      S.qaMsgs.push({ role: 'bot', text: p.why, src: p.id });
      record('问答', '问「' + p.name + '」', '命中讲解点', { type: 'poi', id });
      go('qa'); break;
    }
    case 'askQuick': ask(el.dataset.q); break;
    case 'ask': { const i = $('#qaInput'); ask(i ? i.value : ''); if (i) i.value = ''; break; }
    case 'login': openLogin(); break;
    case 'closeLogin': { const m = $('.mask'); if (m) m.remove(); break; }
    case 'loginSubmit': {
      const u = ($('#loginUser') || {}).value || '巷陌访客';
      S.logged = true; S.nick = u.trim() || '巷陌访客'; save();
      const m = $('.mask'); if (m) m.remove();
      record('系统', '登录（演示）', '账号 ' + S.nick, null);
      render(); toast('已登录（演示）'); break;
    }
    case 'logout': S.logged = false; S.nick = '游客'; save(); record('系统', '退出登录', '', null); render(); toast('已退出'); break;
    case 'sharecard': shareCard(); break;
    case 'locate': geoLocate(); break;
    case 'about': go('about'); break;
    case 'season': seasonSheet(); break;
    case 'closeSeason': { const ms = $('.mask'); if (ms) ms.remove(); break; }
    case 'setSeason': {
      S.season = el.dataset.k; applySeason();
      const ms = $('.mask'); if (ms) ms.remove();
      record('系统', '切换季节：' + seasonName(S.season), '', null); render(); break;
    }
    case 'setWeather': {
      S.weather = el.dataset.k; applySeason();
      const ms = $('.mask'); if (ms) ms.remove();
      record('系统', '切换天气：' + weatherName(S.weather), '', null); render(); break;
    }
    case 'splashGo': dismissSplash(); break;
    case 'shareThis': { const p = poi(id); if (p) shareSheet(p); break; }
    case 'closeShare': { const m = $('.mask'); if (m) m.remove(); break; }
    case 'copyShare': copyShare(); break;
    case 'sysShare': {
      const el = document.getElementById('shareLink');
      const url = el ? el.value : location.href;
      if (navigator.share) navigator.share({ title: '巷陌 · 一段街区讲解', url }).catch(() => {});
      else copyShare();
      break;
    }
    case 'zoomIn': MZ.s = Math.min(2.6, MZ.s * 1.25); applyMapZoom(); break;
    case 'zoomOut': MZ.s = Math.max(1, MZ.s / 1.25); applyMapZoom(); break;
    case 'zoomReset': MZ.s = 1; MZ.panX = 0; MZ.panY = 0; applyMapZoom(); break;
    case 'shareOpen': {
      location.hash = '#/poi/' + id;
      setTimeout(() => {
        audioPlay(id); syncAudioBtn();
        const s = $('#subtitle'); if (s) s.textContent = '正在播放：' + ((poi(id) || {}).hook || '');
        toast('已切到这段讲解并开始播放');
      }, 160);
      break;
    }
    case 'splashAgain':
      try { localStorage.setItem(LS.splash, '1'); } catch (e) {}
      showSplash(true); break;
    case 'theme': document.documentElement.dataset.theme = document.documentElement.dataset.theme === 'night' ? 'paper' : 'night'; break;
  }
});

document.addEventListener('input', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  if (el.dataset.act === 'search') { S.search = el.value; renderSearchList(); }
});

function renderSearchList() {
  const st = site();
  const q = S.search.trim();
  const list = st.pois.filter(p => (S.cat === '全部' || p.cat === S.cat) && (!q || (p.name + p.hook + p.cat).includes(q)));
  const card = $('#main .card:nth-of-type(2)');
  if (!card) return;
  const label = card.querySelector('.label');
  if (label) label.textContent = '附近讲解点 · ' + list.length;
  const rows = list.length ? list.map(p => `
    <div class="row"><span class="no" style="border-color:${p.color};color:${p.color}">${esc(p.cat)}</span>
    <div class="t"><b>${esc(p.name)}</b><small>${esc(p.hook)}</small></div>
    <span class="muted mono">${p.dist}m</span>
    <button class="btn sm" data-act="poi" data-id="${p.id}">进 ›</button></div>`).join('')
    : `<div class="empty">没有匹配的讲解点，换个关键词试试。</div>`;
  const old = card.querySelectorAll('.row,.empty');
  old.forEach(n => n.remove());
  card.insertAdjacentHTML('beforeend', rows);
}

document.addEventListener('change', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  if (el.dataset.act === 'site') {
    S.site = parseInt(el.value, 10) || 0; save();
    applySeason();
    record('出行', '抵达 ' + site().name, site().city + ' · ' + site().area, null);
    if (S.view === 'poi' || S.view === 'route') S.view = 'map';
    parseHash(); render();
  }
  if (el.dataset.act === 'pickimg' && el.files && el.files[0]) {
    const r = RECOG_POOL[Math.floor(Math.random() * RECOG_POOL.length)];
    S.recog = r;
    record('识别', '拍照识别：' + r.name, '置信度 ' + Math.round(r.conf * 100) + '%', { type: 'poi', id: r.poi });
    render(); toast('识别完成');
  }
  if (el.dataset.act === 'splashPref') {
    try { localStorage.setItem(LS.splash, el.checked ? '1' : '0'); } catch (e) {}
    toast(el.checked ? '以后打开会先显示欢迎页' : '已关闭欢迎页，下次直接进入');
  }
});

/* ===== 天气粒子：随机雨雪（Canvas，各落各的，不排网格） ===== */
const WX = { cv: null, cx: null, raf: 0, w: 0, h: 0, dpr: 1, type: '', items: [], last: 0 };
const wrnd = (a, b) => a + Math.random() * (b - a);
function wxSetup() {
  if (!WX.cv) {
    WX.cv = document.getElementById('wx');
    if (!WX.cv) return false;
    WX.cx = WX.cv.getContext('2d');
    window.addEventListener('resize', wxResize);
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) stopWx();
      else if (WX.type === 'rain' || WX.type === 'snow') startWx();
    });
  }
  wxResize();
  return true;
}
function wxResize() {
  if (!WX.cv) return;
  WX.dpr = Math.min(window.devicePixelRatio || 1, 2);
  WX.w = window.innerWidth; WX.h = window.innerHeight;
  WX.cv.width = Math.round(WX.w * WX.dpr);
  WX.cv.height = Math.round(WX.h * WX.dpr);
  WX.cx.setTransform(WX.dpr, 0, 0, WX.dpr, 0, 0);
  if (WX.type === 'rain' || WX.type === 'snow') wxSeed(WX.type);
}
function wxSeed(type) {
  WX.items = [];
  const area = Math.max(1, WX.w * WX.h);
  if (type === 'snow') {
    const n = Math.min(320, Math.max(80, Math.round(area / 8600)));
    for (let i = 0; i < n; i++) {
      const far = Math.random() < 0.55;
      WX.items.push({
        x: Math.random() * WX.w, y: Math.random() * WX.h,
        r: far ? wrnd(0.8, 1.8) : wrnd(1.8, 3.4),
        v: far ? wrnd(7, 15) : wrnd(22, 48),
        drift: wrnd(-16, 16), sway: wrnd(5, 20),
        phase: Math.random() * Math.PI * 2,
        a: far ? wrnd(0.16, 0.40) : wrnd(0.50, 0.92)
      });
    }
  } else if (type === 'rain') {
    const n = Math.min(460, Math.max(120, Math.round(area / 4200)));
    for (let i = 0; i < n; i++) {
      const far = Math.random() < 0.42;
      WX.items.push({
        x: Math.random() * (WX.w + 160) - 80, y: Math.random() * WX.h,
        len: far ? wrnd(6, 12) : wrnd(12, 26),
        v: far ? wrnd(230, 420) : wrnd(520, 920),
        slant: wrnd(-0.24, -0.08),
        a: far ? wrnd(0.05, 0.13) : wrnd(0.13, 0.30),
        wdt: far ? 0.7 : wrnd(0.9, 1.6)
      });
    }
  }
}
function startWx() {
  if (!WX.cv && !wxSetup()) return;
  if (WX.raf) cancelAnimationFrame(WX.raf);
  WX.last = 0;
  const loop = (t) => {
    const dt = WX.last ? Math.min(0.05, (t - WX.last) / 1000) : 0.016;
    WX.last = t;
    wxDraw(t, dt);
    WX.raf = requestAnimationFrame(loop);
  };
  WX.raf = requestAnimationFrame(loop);
}
function stopWx() { if (WX.raf) cancelAnimationFrame(WX.raf); WX.raf = 0; }
function wxStart(type) {
  if (!WX.cv && !wxSetup()) return;
  if (type !== 'rain' && type !== 'snow') {
    stopWx(); WX.type = type;
    WX.cx.clearRect(0, 0, WX.w, WX.h);
    return;
  }
  WX.type = type; wxSeed(type); startWx();
}
function wxDraw(t, dt) {
  const cx = WX.cx; if (!cx || !WX.items.length) { if (cx) cx.clearRect(0, 0, WX.w, WX.h); return; }
  cx.clearRect(0, 0, WX.w, WX.h);
  if (WX.type === 'snow') {
    for (const f of WX.items) {
      f.y += f.v * dt;
      f.x += (f.drift + Math.sin(t / 1400 + f.phase) * f.sway) * dt;
      if (f.y > WX.h + 6) { f.y = -6; f.x = Math.random() * WX.w; }
      if (f.x < -12) f.x = WX.w + 12; else if (f.x > WX.w + 12) f.x = -12;
      cx.beginPath();
      cx.fillStyle = 'rgba(255,255,255,' + f.a + ')';
      cx.arc(f.x, f.y, f.r, 0, 6.2832);
      cx.fill();
    }
  } else if (WX.type === 'rain') {
    cx.lineCap = 'round';
    for (const d of WX.items) {
      d.y += d.v * dt;
      d.x += d.v * d.slant * dt;
      if (d.y > WX.h + 30) { d.y = wrnd(-50, -6); d.x = Math.random() * (WX.w + 160) - 80; }
      cx.beginPath();
      cx.strokeStyle = 'rgba(150,172,184,' + d.a + ')';
      cx.lineWidth = d.wdt;
      cx.moveTo(d.x, d.y);
      cx.lineTo(d.x + d.slant * d.len, d.y + d.len);
      cx.stroke();
    }
  }
}

/* ===== 地图缩放 / 平移（离线 SVG，无需在线地图 API） ===== */
const MZ = { s: 1, panX: 0, panY: 0, moved: 0 };
function applyMapZoom() {
  const g = document.getElementById('mapZoom');
  if (!g) return;
  const s = MZ.s;
  const cx = 200 + MZ.panX / 2.6;
  const cy = 120 + MZ.panY / 2.6;
  g.setAttribute('transform', `translate(${cx} ${cy}) scale(${s}) translate(-200 -120)`);
}
const touchDist = (t) => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
let mapDrag = null, mapPinch = null;
document.addEventListener('mousedown', e => {
  const q = e.target.closest('.qmap'); if (!q) return;
  mapDrag = { x: e.clientX, y: e.clientY, panX: MZ.panX, panY: MZ.panY, moved: false };
});
document.addEventListener('mousemove', e => {
  if (!mapDrag) return;
  const dx = e.clientX - mapDrag.x, dy = e.clientY - mapDrag.y;
  if (Math.abs(dx) + Math.abs(dy) > 5) mapDrag.moved = true;
  if (!mapDrag.moved) return;
  MZ.panX = mapDrag.panX + dx; MZ.panY = mapDrag.panY + dy; applyMapZoom();
});
document.addEventListener('mouseup', () => {
  if (mapDrag && mapDrag.moved) MZ.moved = Date.now();
  mapDrag = null;
});
document.addEventListener('wheel', e => {
  const q = e.target.closest('.qmap'); if (!q) return;
  e.preventDefault();
  MZ.s = Math.min(2.6, Math.max(1, MZ.s + (e.deltaY < 0 ? 0.2 : -0.2)));
  applyMapZoom();
}, { passive: false });
document.addEventListener('touchstart', e => {
  if (e.touches.length === 2 && e.target.closest('.qmap')) mapPinch = { d: touchDist(e.touches), s: MZ.s };
}, { passive: true });
document.addEventListener('touchmove', e => {
  if (mapPinch && e.touches.length === 2) {
    const d = touchDist(e.touches);
    MZ.s = Math.min(2.6, Math.max(1, mapPinch.s * (d / mapPinch.d)));
    applyMapZoom();
  }
}, { passive: true });
document.addEventListener('touchend', () => { mapPinch = null; });

/* ===== 欢迎界面：3 秒自动进入 / 任意处点击跳过 / 用户可关闭 ===== */
let splashCdTimer = null;
function showSplash(force) {
  const seenVer = localStorage.getItem(LS.splashVer);
  if (!force && localStorage.getItem(LS.splash) === '0' && seenVer === '2') return false;
  try { localStorage.setItem(LS.splashVer, '2'); } catch (e) {}
  const old = document.getElementById('splash');
  if (old) old.remove();
  const first = SITES[0];
  const showPref = localStorage.getItem(LS.splash) !== '0';
  const el = document.createElement('div');
  el.className = 'splash';
  el.id = 'splash';
  el.innerHTML = `
    <div class="sp-inner">
      <div class="sp-head"><span class="sp-seal">巷</span><b>巷陌</b><em>FIELD NOTES</em></div>
      <p class="sp-kicker">全国人文街区 · GUIDE</p>
      <h1 class="sp-title">没有讲解<br>没有导游的<br><em>街，我们来讲。</em></h1>
      <p class="sp-copy">${esc(seasonCopy())}</p>
      <figure class="sp-ticket">
        <div class="spt-main">
          <div class="spt-head"><span>NOW / 当前</span><span>NO. ${first.no}</span></div>
          <b>${esc(first.name)}</b>
          <div class="spt-route"><span>${esc(first.route[0])}</span><i></i><span>${esc(first.route[1])}</span><i></i><span>${esc(first.route[2])}</span></div>
          <small>${first.pois.length} 处讲解 · ${first.routes.length} 条路线</small>
        </div>
        <div class="spt-stub"><span>POI</span><b>${String(first.pois.length).padStart(2, '0')}</b><span>STOPS</span></div>
      </figure>
      <div class="sp-stats">
        <div><b>${first.pois.length}</b><span>讲解</span></div>
        <div><b>${first.routes.length}</b><span>路线</span></div>
        <div><b>${S.flows.length}</b><span>出行</span></div>
      </div>
      <div class="sp-actions">
        <button class="sp-go" data-act="splashGo">进入巷陌 ›</button>
        <label class="sp-pref"><input type="checkbox" id="splashPref" data-act="splashPref" ${showPref ? 'checked' : ''}> 每次打开先显示欢迎页</label>
      </div>
      <p class="sp-cd"><span id="splashCd">3</span> 秒后自动进入 · 点击任意处跳过</p>
    </div>`;
  document.body.appendChild(el);
  document.body.classList.add('splash-lock');
  requestAnimationFrame(() => el.classList.add('in'));
  el.addEventListener('click', ev => {
    if (ev.target.closest('.sp-pref')) return;
    dismissSplash();
  });
  let n = 3;
  clearInterval(splashCdTimer);
  splashCdTimer = setInterval(() => {
    n -= 1;
    const cd = document.getElementById('splashCd');
    if (cd) cd.textContent = String(Math.max(n, 1));
    if (n <= 0) dismissSplash();
  }, 1000);
  return true;
}
function dismissSplash() {
  clearInterval(splashCdTimer); splashCdTimer = null;
  const el = document.getElementById('splash');
  document.body.classList.remove('splash-lock');
  if (!el) return;
  el.classList.add('out');
  setTimeout(() => el.remove(), 420);
}

/* ===== 启动 ===== */
load();
applySeason();
window.addEventListener('hashchange', onRoute);
if (!location.hash) location.replace('#/map');
parseHash();
render();
if (!S.flows.length) {
  record('出行', '抵达 ' + site().name, site().city + ' · ' + site().area + ' · 行程开始', null);
} else {
  updateSide();
}
showSplash();
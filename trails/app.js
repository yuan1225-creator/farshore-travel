'use strict';
/* =========================================================
   旅迹 · 全美景区导览（Web · 以宽窄巷子 PRD 范例为模板）
   - 地图导览 / 景点详情(音频) / 路线 / 我的 / 问答 / 识别 / 关于
   - 打卡功能 → 「过去三十条旅游出行」
   ========================================================= */

/* ---------- 数据：全美景区 ---------- */
const SITES = [
  {
    slug: 'yellowstone', city: '怀俄明州', name: '黄石国家公园', area: '地热区', tag: '地热',
    route: ['怀俄明', '黄石', '地热'], no: '01',
    pois: [
      { id: 'y1', name: '老忠实间歇泉', cat: '自然', dist: 80, dur: 240, color: '#a95735', px: [150, 96],
        hook: '名字就叫「老忠实」，它真的守时。',
        why: '每约 90 分钟喷发一次，水柱可达 30 余米；它是黄石地热活动的名片，也是世界上研究最多的间歇泉。',
        look: '喷发塔、硅质台地、热泉边缘的矿物色带。' },
      { id: 'y2', name: '大棱镜温泉', cat: '自然', dist: 300, dur: 210, color: '#1b4a3b', px: [92, 158],
        hook: '彩虹色的泉，是耐热藻类画出来的。',
        why: '温泉中心的蓝与边缘的橙红，来自不同温度带生活的嗜热微生物，是理解极端生命环境的窗口。',
        look: '泉心深蓝、橙红环带、木栈道俯瞰点。' },
      { id: 'y3', name: '黄石大峡谷 · 下瀑布', cat: '观景', dist: 600, dur: 195, color: '#8a5a3f', px: [330, 128],
        hook: '黄色的峡谷，就是黄石名字的来源。',
        why: '峡谷壁的流纹岩被热液蚀变成金黄，下瀑布落差 94 米，Artist Point 是最经典的取景位。',
        look: '金黄色峡谷壁、下瀑布、Artist Point。' },
      { id: 'y4', name: '猛犸温泉', cat: '历史', dist: 900, dur: 180, color: '#556b5a', px: [150, 206],
        hook: '温泉退去，留下一座白色台阶山。',
        why: '碳酸盐沉积形成层层台阶，曾是园区最初的总部所在地，见证了美国国家公园制度的起点。',
        look: '钙华台阶、历史木屋、Fort Yellowstone。' }
    ],
    routes: [
      { id: 'r1', name: '地热奇观线', theme: '自然', min: 90, desc: '老忠实、大棱镜、猛犸温泉一线看尽地热。', stops: ['y1', 'y2', 'y4'] },
      { id: 'r2', name: '峡谷瀑布线', theme: '经典', min: 75, desc: '从下瀑布到峡谷南缘的半日经典。', stops: ['y3', 'y2'] }
    ]
  },
  {
    slug: 'grandcanyon', city: '亚利桑那州', name: '大峡谷国家公园', area: '南缘', tag: '峡谷',
    route: ['亚利桑那', '大峡谷', '南缘'], no: '02',
    pois: [
      { id: 'g1', name: '马瑟观景点', cat: '观景', dist: 100, dur: 150, color: '#a95735', px: [150, 96],
        hook: '大多数明信片，都拍自这个角度。',
        why: '南缘最易抵达的观景点，正对峡谷核心与科罗拉多河拐弯，日出时岩层最红。',
        look: '观景平台、地质柱状图、峡谷层理。' },
      { id: 'g2', name: '光明天使步道', cat: '自然', dist: 200, dur: 210, color: '#1b4a3b', px: [92, 158],
        hook: '往下走一步，就深入了两百万年。',
        why: '步道穿越三个地质层组，下探至印第安花园即可感受峡谷的垂直时间轴。',
        look: '之字形弯道、隧道、岩层分界。' },
      { id: 'g3', name: '沙漠景观大道', cat: '观景', dist: 500, dur: 165, color: '#8a5a3f', px: [330, 128],
        hook: '一路向东，每个弯都是一个观景点。',
        why: '约 37 公里的观景大道串起十余处突出部，日落时分是全线最动人的时段。',
        look: '突出部观景台、沙漠植物、日落点。' },
      { id: 'g4', name: '亚瓦派地质博物馆', cat: '历史', dist: 300, dur: 190, color: '#556b5a', px: [322, 160],
        hook: '博物馆的窗户，就是峡谷的画框。',
        why: '以峡谷岩层为「展品」，解释两亿年的沉积与抬升；建筑本身也是现代主义地标。',
        look: '地质剖面模型、观景大窗、岩层样本。' }
    ],
    routes: [
      { id: 'gr1', name: '南缘经典线', theme: '经典', min: 80, desc: '观景点、步道与地质馆的南缘主线。', stops: ['g1', 'g2', 'g4'] },
      { id: 'gr2', name: '日落观景线', theme: '经典', min: 60, desc: '傍晚沿沙漠景观大道追一场日落。', stops: ['g3', 'g1'] }
    ]
  },
  {
    slug: 'liberty', city: '纽约州', name: '自由女神像 · 海港岛', area: '上湾', tag: '地标',
    route: ['纽约', '自由女神', '海港'], no: '03',
    pois: [
      { id: 'l1', name: '自由女神像', cat: '地标', dist: 150, dur: 220, color: '#a95735', px: [150, 96],
        hook: '她手里的书，写的是《独立宣言》。',
        why: '法国 1886 年赠予美国的礼物，铜皮氧化成绿色；火炬与法典各有一段隐喻。',
        look: '七道尖冠、铜绿表面、基座博物馆。' },
      { id: 'l2', name: '埃利斯岛移民博物馆', cat: '历史', dist: 200, dur: 240, color: '#556b5a', px: [92, 158],
        hook: '半个美国，都从这里的大门走进来。',
        why: '1892–1954 年间逾千万移民在此入境，登记大厅的木椅与名单墙记录了他们的名字。',
        look: '登记大厅、名单墙、行李舱。' },
      { id: 'l3', name: '炮台公园观景堤', cat: '观景', dist: 400, dur: 130, color: '#1b4a3b', px: [330, 128],
        hook: '隔着一湾海水看自由女神。',
        why: '曼哈顿最南端的滨水绿地，是从城市一侧远眺女神与海港的最近点。',
        look: '海堤、雕塑群、天际线视角。' }
    ],
    routes: [
      { id: 'lr1', name: '海港历史线', theme: '历史', min: 100, desc: '女神像、埃利斯岛与炮台公园的半日线。', stops: ['l1', 'l2', 'l3'] }
    ]
  },
  {
    slug: 'goldengate', city: '加利福尼亚州', name: '金门大桥 · 马林岬角', area: '湾区', tag: '地标',
    route: ['加州', '金门桥', '湾区'], no: '04',
    pois: [
      { id: 'o1', name: '大桥南端展望点', cat: '地标', dist: 120, dur: 180, color: '#a95735', px: [150, 96],
        hook: '「国际橙」，是为了海雾里也看得见。',
        why: '227 米的塔、1288 米的主跨，「国际橙」涂装既防锈也在雾中醒目，是 1937 年的工程奇迹。',
        look: '桥塔、主缆、雾中桥面。' },
      { id: 'o2', name: '贝克海滩', cat: '自然', dist: 400, dur: 150, color: '#1b4a3b', px: [92, 158],
        hook: '从沙丘上抬头，桥就悬在头顶。',
        why: '位于大桥南端正下方，是仰拍桥体与海湾的最佳位置，也是冲浪者的老巢。',
        look: '沙丘植被、桥底视角、海浪。' },
      { id: 'o3', name: '马林岬角观景台', cat: '观景', dist: 800, dur: 170, color: '#8a5a3f', px: [330, 128],
        hook: '全明信片级的角度，在桥的北边。',
        why: '北岸高地正对大桥与旧金山天际线，傍晚金光铺在桥面时最值得停留。',
        look: '观景平台、灯塔遗址、湾区全景。' }
    ],
    routes: [
      { id: 'or1', name: '大桥经典线', theme: '经典', min: 90, desc: '南端展望、贝克海滩与马林岬角。', stops: ['o1', 'o3', 'o2'] }
    ]
  }
];

const QA_DB = [
  { k: ['老忠实', '喷发', '间歇泉'], a: '「老忠实」每约 90 分钟喷发一次，持续 1.5–5 分钟，水柱高 30 余米；可在游客中心的预测牌看下一次时间。', src: 'y1' },
  { k: ['大峡谷', '南缘', '怎么玩'], a: '一天建议走「南缘经典线」：马瑟观景点 → 光明天使步道 → 亚瓦派地质博物馆，约 80 分钟讲解加步行。', src: 'gr1' },
  { k: ['自由女神', '皇冠', '登顶'], a: '登皇冠需提前数月预约且限流；基座与博物馆一般可凭渡轮票参观，女神像本体不能攀爬。', src: 'l1' },
  { k: ['金门大桥', '拍照', '机位'], a: '马林岬角观景台拍全景、贝克海滩仰拍桥底、南端展望点看雾中桥面，傍晚顺光最佳。', src: 'o3' },
  { k: ['门票', '开放', '价格'], a: '黄石与大峡谷均约 35 美元/车（7 日有效）；自由女神需购买渡轮票；金门大桥步行免费。', src: null },
  { k: ['路线', '推荐', '一天'], a: '每个景区都配了主题路线：黄石选「地热奇观线」，大峡谷选「南缘经典线」，纽约选「海港历史线」。', src: null }
];

const RECOG_POOL = [
  { name: '间歇泉喷发口', conf: 0.91, poi: 'y1' }, { name: '钙华台阶', conf: 0.84, poi: 'y4' },
  { name: '峡谷岩层剖面', conf: 0.88, poi: 'g4' }, { name: '铜绿地标雕塑', conf: 0.93, poi: 'l1' },
  { name: '悬索桥桥塔', conf: 0.90, poi: 'o1' }
];

/* ---------- 状态 ---------- */
const LS = {
  flows: 'tr.flows', favs: 'tr.favs', logged: 'tr.logged', site: 'tr.site', nick: 'tr.nick'
};
const S = {
  site: 0, view: 'map', poiId: null, routeId: null,
  search: '', cat: '全部', flowFilter: '全部',
  favs: [], flows: [], logged: false, nick: '游客',
  qaMsgs: [{ role: 'bot', text: '你好，我是旅迹导览。可以问我：老忠实多久喷发一次？大峡谷南缘怎么玩？', src: null }],
  recog: null,
  audio: { on: false, cur: 0, rate: 1, timer: null, poiId: null }
};

/* ---------- 工具 ---------- */
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const site = () => SITES[S.site];
const poi = id => site().pois.find(p => p.id === id);
const route = id => site().routes.find(r => r.id === id);
const CATS = ['全部', '自然', '地标', '历史', '观景'];
const FLOW_CATS = ['全部', '景点', '路线', '出行', '问答', '识别', '系统'];
const CAT_COLOR = { 自然: '#1b4a3b', 地标: '#a95735', 历史: '#556b5a', 观景: '#8a5a3f', 经典: '#6f5140' };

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
  } catch (e) {}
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
  if (nav) nav.innerHTML = NAV.map(([v, n]) => `<button data-act="go" data-view="${v}" class="${S.view === v || (v === 'routes' && S.view === 'route') || (v === 'map' && S.view === 'poi') ? 'on' : ''}">${n}</button>`).join('');
  document.querySelectorAll('.tab').forEach(t => {
    const v = t.dataset.view;
    const on = v === S.view || (v === 'routes' && S.view === 'route') || (v === 'map' && S.view === 'poi');
    t.classList.toggle('on', on);
  });
  updateSide();
  const main = $('#main');
  main.innerHTML = ({
    map: vMap, poi: vPoi, routes: vRoutes, route: vRoute,
    mine: vMine, qa: vQa, recognize: vRecognize, about: vAbout
  }[S.view] || vMap)();
}

function updateSide() {
  const st = site();
  const set = (id, v) => { const e = $('#' + id); if (e) e.textContent = v; };
  set('baSite', st.name); set('baNo', 'NO. ' + st.no);
  set('baC1', st.route[0] || ''); set('baC2', st.route[1] || ''); set('baC3', st.route[2] || '');
  set('baMeta', st.pois.length + ' 处景点 · ' + st.routes.length + ' 条路线');
  set('baStops', String(st.pois.length).padStart(2, '0'));
  set('baPoiNum', st.pois.length); set('baRouteNum', st.routes.length); set('baFlowNum', S.flows.length);
}

/* ===== 首页：地图 ===== */
function vMap() {
  const st = site();
  const q = S.search.trim();
  let list = st.pois.filter(p => (S.cat === '全部' || p.cat === S.cat) && (!q || (p.name + p.hook + p.cat).includes(q)));
  const mapPois = st.pois.slice(0, 6);
  return `<div class="wrap">
    <p class="kicker">MAP · 景区导览</p>
    <h1>这次去哪个景点</h1>
    <p class="lead">先看景区图，点圆点听讲解；也可从下方列表手动选择。</p>

    <div class="card" style="padding:10px">
      <label class="field" style="margin:0 0 8px;display:flex;align-items:center;gap:8px">
        <span style="font-size:14px">🔍</span>
        <input id="mapSearch" data-act="search" value="${esc(S.search)}" placeholder="搜索景点 / 路线 / 关键词" style="flex:1;height:38px">
      </label>
      <div class="qmap">
        <div class="badge">${st.pois.length} 处景点 · ${esc(st.tag)}</div>
        ${mapSVG(st)}
      </div>
      <div class="chips" style="margin-top:10px">${CATS.map(c => `<button class="chip ${S.cat === c ? 'on' : ''}" data-act="cat" data-c="${c}">${c}</button>`).join('')}</div>
    </div>

    <div class="card">
      <div style="display:flex;align-items:baseline;justify-content:space-between">
        <p class="label" style="margin:0">园内景点 · ${list.length}</p>
        <button class="btn sm ghost" data-act="locate">📍 模拟定位</button>
      </div>
      ${list.length ? list.map(p => `
        <div class="row">
          <span class="no" style="border-color:${p.color};color:${p.color}">${esc(p.cat)}</span>
          <div class="t"><b>${esc(p.name)}</b><small>${esc(p.hook)}</small></div>
          <span class="muted mono">${p.dist}m</span>
          <button class="btn sm" data-act="poi" data-id="${p.id}">进 ›</button>
        </div>`).join('') : `<div class="empty">没有匹配的景点，换个关键词试试。</div>`}
    </div>

    <div class="grid g3" style="margin-top:6px">
      <button class="card quick" data-act="go" data-view="routes"><b>主题路线</b><small>按自然 / 经典 / 历史成线</small></button>
      <button class="card quick" data-act="go" data-view="qa"><b>问一问</b><small>景区知识问答</small></button>
      <button class="card quick" data-act="go" data-view="recognize"><b>拍照识别</b><small>认出地标与地貌</small></button>
    </div>
    <div class="foot"><span>纯在线 · 移动优先 · 点链接即用</span><nav><button data-act="about">关于 / 隐私</button></nav></div>
  </div>`;
}

function mapSVG(st) {
  const pois = st.pois.slice(0, 6);
  const positions = [[92,158],[150,206],[330,128],[205,96],[322,160],[118,54]];
  return `<svg viewBox="0 0 400 240" role="img" aria-label="${esc(st.name)} 景区图">
    <rect width="400" height="240" fill="var(--qb)"/>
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
  </svg>`;
}

/* ===== 景点详情 ===== */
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
        <button class="aud-btn" id="audBtn" data-act="audplay" data-id="${p.id}"></button>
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
    <button class="btn wide" data-act="checkin" data-id="${p.id}">到过这里，记一笔</button>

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
        <div><p class="label" style="margin:0">过去三十条旅游出行</p><small class="muted">你的每一次抵达、景点访问、路线与提问，按时间倒序记在这里，最多保留 30 条。</small></div>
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
      : `<div class="empty">还没有收藏，去景点点右上角的 ♡。</div>`}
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
    <p class="kicker">ASK · 景区问答</p>
    <h1>问一问这条线</h1>
    <p class="lead">回答附来源词条；未命中会提示「暂未收录」。</p>
    <div class="card qa-box">
      <div class="qa-list">
        ${S.qaMsgs.map(m => m.role === 'bot'
          ? `<div class="qa bot"><div class="qa-avatar">迹</div><div class="qa-bubble">${esc(m.text)}${m.src ? `<button class="src" data-act="poi" data-id="${m.src}">来源 · ${esc((poi(m.src) || {}).name || '')} ›</button>` : ''}</div></div>`
          : `<div class="qa user"><div class="qa-bubble">${esc(m.text)}</div></div>`).join('')}
      </div>
      <div class="qa-input">
        <input id="qaInput" data-act="qaInput" placeholder="问点什么，例如：老忠实多久喷发一次？">
        <button class="btn" data-act="ask">发送</button>
      </div>
      <div class="chips" style="margin-top:8px">${['老忠实多久喷发一次？', '大峡谷南缘怎么玩？', '金门大桥拍照机位'].map(q => `<button class="chip" data-act="askQuick" data-q="${esc(q)}">${esc(q)}</button>`).join('')}</div>
    </div>
  </div>`;
}

/* ===== 拍照识别 ===== */
function vRecognize() {
  const r = S.recog;
  return `<div class="wrap">
    <p class="kicker">LENS · 拍照识别</p>
    <h1>认一认地标与地貌</h1>
    <p class="lead">移动端调摄像头，桌面端上传图片；识别为演示结果。</p>
    <div class="card recog">
      <label class="drop">
        <input type="file" accept="image/*" capture="environment" data-act="pickimg" style="display:none">
        <span>📷 拍照 / 选择图片</span>
        <small>点击后选择一张景区照片</small>
      </label>
      ${r ? `<div class="recog-result">
        <span class="rr-name">${esc(r.name)}</span>
        <span class="pill ${r.conf >= 0.85 ? 'ok' : 'mute'}">置信度 ${Math.round(r.conf * 100)}%</span>
        <p class="prose">可能是「${esc(r.name)}」。${r.conf >= 0.85 ? '可以点开对应景点细听。' : '把握不大，建议手动从景点列表选择。'}</p>
        <button class="btn sm" data-act="poi" data-id="${r.poi}">打开景点 ›</button>
      </div>` : `<div class="empty">还没有识别结果。</div>`}
    </div>
    <div class="foot"><span>接入后端后替换为真实识别接口</span></div>
  </div>`;
}

/* ===== 关于 ===== */
function vAbout() {
  return `<div class="wrap doc">
    <p class="kicker">ABOUT · 关于</p>
    <h1>关于旅迹</h1>
    <p class="lead">「一路走，一路讲」——全美景区的网页导览。</p>
    <div class="card"><h3>这是什么</h3><p class="prose">旅迹覆盖全美多处以自然与地标著称的景区：黄石、大峡谷、自由女神像、金门大桥……打开链接即用，点开景点听讲解，按主题走路线。</p></div>
    <div class="card"><h3>怎么用</h3><ol class="prose"><li>在顶部切换景区；在「地图」选景点，或点圆点。</li><li>进入景点听音频、看「为什么重要」「值得看」。</li><li>按「路线」成线走，走完在「我的」看过去三十条旅游出行。</li></ol></div>
    <div class="card"><h3>隐私与数据</h3><p class="prose">演示环境不需要注册即可浏览；出行记录、收藏仅保存在你这台设备的浏览器本地（localStorage），清理缓存会清空。定位与摄像头只在用到时申请，拒绝也可正常浏览与听讲解。</p></div>
    <div class="card"><h3>说明</h3><p class="prose">本页为前端演示：音频为模拟播放器，登录为演示账号，识别为示例结果；接入后端后可替换为真实接口（见 api.js 的 ENDPOINTS）。</p></div>
    <div class="foot"><span>旅迹 · 全美景区导览 · 演示版</span><nav><button data-act="go" data-view="map">回到地图</button></nav></div>
  </div>`;
}

/* ===== 登录弹层（演示） ===== */
function openLogin() {
  const mask = document.createElement('div');
  mask.className = 'mask';
  mask.dataset.act = 'closeLogin';
  mask.innerHTML = `<div class="modal" data-stop="1">
    <div class="helpHead"><b>登录旅迹</b><em>DEMO</em><button style="margin-left:auto" data-act="closeLogin">✕</button></div>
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
  x.fillStyle = '#fff'; x.font = 'bold 40px "Noto Serif SC",serif'; x.textAlign = 'center'; x.fillText('迹', 80, 106);
  x.textAlign = 'left'; x.fillStyle = '#f3ede1';
  x.font = 'bold 44px "Noto Serif SC",serif'; x.fillText('旅迹 · 出行卡', 132, 108);
  x.font = '20px sans-serif'; x.fillStyle = 'rgba(243,237,225,.7)'; x.fillText(st.city + ' · ' + st.name, 132, 140);
  x.fillStyle = '#1b2e27'; x.font = 'bold 32px "Noto Serif SC",serif';
  x.fillText('走过的，都会留下。', 48, 280);
  x.font = '20px sans-serif'; x.fillStyle = '#4a5a52';
  const cov = new Set(S.flows.filter(f => f.ref && f.ref.type === 'poi').map(f => f.ref.id)).size;
  x.fillText('出行 ' + S.flows.length + ' 条 · 覆盖景点 ' + cov + ' 处 · 收藏 ' + S.favs.length, 48, 318);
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
  x.fillText('TRAILS · AMERICAN GUIDE · ' + new Date().toLocaleDateString('zh-CN'), W / 2, H - 76);
  return c;
}
function shareCard() {
  try {
    const c = makeCard();
    c.toBlob(blob => {
      if (!blob) { toast('生成失败'); return; }
      const file = new File([blob], '旅迹-出行卡.png', { type: 'image/png' });
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        navigator.share({ files: [file], title: '我的旅迹出行' }).catch(() => {});
      }
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = '旅迹-出行卡.png'; a.click();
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
  return { a: '这个我还没收录，可以换个问法，或点开地图上的景点听听。', src: null };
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
  const el = e.target.closest('[data-act]');
  if (!el) return;
  const act = el.dataset.act, id = el.dataset.id, view = el.dataset.view;
  switch (act) {
    case 'go': go(view); break;
    case 'poi': {
      const p = poi(id);
      if (p) record('景点', '查看「' + p.name + '」', p.city || p.cat, { type: 'poi', id });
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
      record('问答', '问「' + p.name + '」', '命中景点', { type: 'poi', id });
      go('qa'); break;
    }
    case 'askQuick': ask(el.dataset.q); break;
    case 'ask': { const i = $('#qaInput'); ask(i ? i.value : ''); if (i) i.value = ''; break; }
    case 'login': openLogin(); break;
    case 'closeLogin': { const m = $('.mask'); if (m) m.remove(); break; }
    case 'loginSubmit': {
      const u = ($('#loginUser') || {}).value || '旅迹访客';
      S.logged = true; S.nick = u.trim() || '旅迹访客'; save();
      const m = $('.mask'); if (m) m.remove();
      record('系统', '登录（演示）', '账号 ' + S.nick, null);
      render(); toast('已登录（演示）'); break;
    }
    case 'logout': S.logged = false; S.nick = '游客'; save(); record('系统', '退出登录', '', null); render(); toast('已退出'); break;
    case 'sharecard': shareCard(); break;
    case 'locate': record('出行', '模拟定位', '已高亮最近景点（示例）', null); toast('已定位到老忠实附近（示例）'); break;
    case 'about': go('about'); break;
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
  if (label) label.textContent = '园内景点 · ' + list.length;
  const rows = list.length ? list.map(p => `
    <div class="row"><span class="no" style="border-color:${p.color};color:${p.color}">${esc(p.cat)}</span>
    <div class="t"><b>${esc(p.name)}</b><small>${esc(p.hook)}</small></div>
    <span class="muted mono">${p.dist}m</span>
    <button class="btn sm" data-act="poi" data-id="${p.id}">进 ›</button></div>`).join('')
    : `<div class="empty">没有匹配的景点，换个关键词试试。</div>`;
  const old = card.querySelectorAll('.row,.empty');
  old.forEach(n => n.remove());
  card.insertAdjacentHTML('beforeend', rows);
}

document.addEventListener('change', e => {
  const el = e.target.closest('[data-act]'); if (!el) return;
  if (el.dataset.act === 'site') {
    S.site = parseInt(el.value, 10) || 0; save();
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
});

/* ===== 启动 ===== */
load();
window.addEventListener('hashchange', onRoute);
if (!location.hash) location.replace('#/map');
parseHash();
render();
if (!S.flows.length) {
  record('出行', '抵达 ' + site().name, site().city + ' · ' + site().area + ' · 行程开始', null);
} else {
  updateSide();
}
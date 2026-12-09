
/* ================= 数据 ================= */
let SITES=[
 {slug:'kuanzhai',name:'宽窄巷子',city:'成都',tag:'清代少城 · 三条老巷',char:'宽',pois:[
  {id:'kz1',name:'拴马石院落',cat:'建筑',dur:168,dist:120,hook:'门口这块石头，是古代版的“停车桩”。'},
  {id:'kz2',name:'宽巷子门头群',cat:'建筑',dur:142,dist:80,hook:'一条巷子里，门头就是各家的名片。'},
  {id:'kz3',name:'井巷子砖文化墙',cat:'市井',dur:196,dist:210,hook:'这面墙，用旧砖拼出了成都三百年。'},
  {id:'kz4',name:'恺庐门楼',cat:'名人',dur:154,dist:260,hook:'中西合璧的门楼，是民国成都的时髦。'}],
  routes:[{id:'kzr1',name:'半日建筑线',theme:'建筑',min:90,stops:['kz1','kz2','kz4']},{id:'kzr2',name:'市井慢行线',theme:'市井',min:70,stops:['kz2','kz3']}]},
 {slug:'pingjiang',name:'平江路',city:'苏州',tag:'宋《平江图》水巷',char:'平',pois:[
  {id:'pj1',name:'全晋会馆',cat:'建筑',dur:176,dist:140,hook:'山西商人的会客厅，藏着一座藻井。'},
  {id:'pj2',name:'胡厢使桥',cat:'建筑',dur:132,dist:70,hook:'宋代石桥，桥栏上还刻着捐建人的名字。'},
  {id:'pj3',name:'昆曲博物馆',cat:'市井',dur:188,dist:220,hook:'一桌二椅，就是整座戏台。'}],
  routes:[{id:'pjr1',name:'水巷桥影线',theme:'建筑',min:75,stops:['pj2','pj1']},{id:'pjr2',name:'昆曲市井线',theme:'市井',min:60,stops:['pj3','pj2']}]},
 {slug:'xijie',name:'西街',city:'泉州',tag:'宋元海丝 · 开元寺前',char:'泉',pois:[
  {id:'qz1',name:'开元寺东西塔',cat:'建筑',dur:238,dist:110,hook:'两座石塔，站了八百年。'},
  {id:'qz2',name:'西街骑楼',cat:'市井',dur:148,dist:60,hook:'南洋回来的廊柱，遮阳也遮雨。'},
  {id:'qz3',name:'润饼与面线糊摊',cat:'食味',dur:142,dist:260,hook:'一张薄饼，卷进整个春天。'}],
  routes:[{id:'qzr1',name:'海丝石构线',theme:'建筑',min:100,stops:['qz1','qz2']},{id:'qzr2',name:'古城食味线',theme:'食味',min:65,stops:['qz3','qz2']}]}
];
const POSE=['门框取景','背影行走','侧身回眸','低角度仰拍','手持特产','坐台阶'];
const POSE_TIP={'门框取景':'站在门洞或窗框里，留白框住脸，人显小、景显大。','背影行走':'背对镜头走两三步，抓拍动态，别回头。','侧身回眸':'身体侧 45°，头转向镜头，手自然下垂或扶墙。','低角度仰拍':'蹲低一点往上拍，屋檐和牌坊会更挺拔。','手持特产':'把刚买的小吃或手作举到胸前，笑着看镜头。','坐台阶':'坐在石阶边缘，双脚并拢，双手扶膝，松弛自然。'};
const USERS=['我','阿岚','陈先生','Luna'];
const PLACES=[{name:'宽窄巷子',city:'成都',country:'中国',lng:104.06,lat:30.66},{name:'平江路',city:'苏州',country:'中国',lng:120.62,lat:31.31},{name:'西街',city:'泉州',country:'中国',lng:118.58,lat:24.92},{name:'浅草寺',city:'东京',country:'日本',lng:139.69,lat:35.68},{name:'塞纳河畔',city:'巴黎',country:'法国',lng:2.35,lat:48.85},{name:'中央公园',city:'纽约',country:'美国',lng:-74,lat:40.71}];
const PRODUCTS=[{id:'p1',name:'手工面线 500g',price:26,type:'特产',origin:'泉州·陈记'},{id:'p2',name:'古法豆干礼盒',price:28,type:'特产',origin:'成都·合作社'},{id:'p3',name:'潮绣书签',price:38,type:'特产',origin:'潮州·绣坊'},{id:'p4',name:'半亩菜地认养（一季）',price:680,type:'认养',origin:'成都·村合作社'}];
const SEED_FP=[
 {id:'f1',user:'我',place:'宽窄巷子',city:'成都',country:'中国',lng:104.06,lat:30.66,pose:'门框取景',at:Date.now()-864e5*12,photos:[{id:'p1',caption:'青砖门洞里的下午',pose:'门框取景',at:Date.now()-864e5*12}]},
 {id:'f2',user:'我',place:'南锣鼓巷',city:'北京',country:'中国',lng:116.4,lat:39.9,pose:'背影行走',at:Date.now()-864e5*40,photos:[{id:'p2',caption:'胡同里的光',pose:'背影行走',at:Date.now()-864e5*40}]},
 {id:'f3',user:'阿岚',place:'平江路',city:'苏州',country:'中国',lng:120.62,lat:31.31,pose:'侧身回眸',at:Date.now()-864e5*8,photos:[{id:'p3',caption:'水巷桥边',pose:'侧身回眸',at:Date.now()-864e5*8}]},
 {id:'f4',user:'阿岚',place:'浅草寺',city:'东京',country:'日本',lng:139.69,lat:35.68,pose:'低角度仰拍',at:Date.now()-864e5*90,photos:[{id:'p4',caption:'雷门大灯笼',pose:'低角度仰拍',at:Date.now()-864e5*90}]},
 {id:'f5',user:'陈先生',place:'西街',city:'泉州',country:'中国',lng:118.58,lat:24.92,pose:'手持特产',at:Date.now()-864e5*5,photos:[{id:'p5',caption:'面线糊的早晨',pose:'手持特产',at:Date.now()-864e5*5}]},
 {id:'f6',user:'Luna',place:'中央公园',city:'纽约',country:'美国',lng:-74,lat:40.71,pose:'坐台阶',at:Date.now()-864e5*110,photos:[{id:'p6',caption:'长椅与落叶',pose:'坐台阶',at:Date.now()-864e5*110}]}
];
const SEED_POSTS=[
 {id:'s1',author:'阿岚',role:'游客',badge:'第一次来',site:'宽窄巷子',time:'2 小时前',text:'按 AI 排的半日线走完，中途说“有点晒”，它把后面两站换到有屋檐的一段。巷尾那家豆干，老板讲了半小时怎么做。',tags:['AI 改道','半日线'],likes:42,comments:8},
 {id:'s2',author:'陈伯',role:'农户',badge:'合作社农户',site:'泉州西街',time:'5 小时前',text:'我家做了三十年面线糊。对着手机说几句方言，AI 帮我整理成一段看得懂的话。今天来了七桌客人，都是看了说说找过来的。',tags:['面线糊','口述生成'],likes:96,comments:21,product:{productId:'p1',name:'手工面线 500g',price:26,origin:'西街·陈记',copy:'细如发丝的手工面线，晒足三个日头。下锅三十秒即熟。'}},
 {id:'s3',author:'市文旅局',role:'政府',badge:'官方',site:'平江路',time:'昨天',text:'本周六起，平江路沿线 6 个院落开放“非遗小课堂”，凭当日讲解订单免费预约。',tags:['非遗小课堂','政策'],likes:128,comments:14}
];
const SEED_ADOPT=[
 {id:'a1',user:'周女士',phone:'138****2210',plot:'东头半亩菜地',due:'2026-12-08',days:3,progress:82,status:'临期',last:null,note:'周末自提，需确认是否带小孩。'},
 {id:'a2',user:'陈先生',phone:'139****6633',plot:'后山一垄茶',due:'2026-12-11',days:6,progress:64,status:'临期',last:null,note:'连续两年认养，偏好顺丰寄送。'},
 {id:'a3',user:'林同学',phone:'137****8891',plot:'西坡两畦豆',due:'2026-12-20',days:15,progress:58,status:'进行中',last:null,note:'想带孩子来体验收豆。'}
];
const store={get(k,d){try{const v=localStorage.getItem(k);return v?JSON.parse(v):d}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const S={view:'ai',site:store.get('xm.site','kuanzhai'),prefs:store.get('xm.prefs2',{party:'2人',budget:'100-300',theme:'建筑',stamina:'适中',diet:'无忌口',kids:false}),plan:null,fpUser:'我',fpKw:'',fpSel:null,fpTmp:null,orderTab:'my',rating:5,review:'',modal:null,dash:'7d'};
let FPS=store.get('xm.fps',SEED_FP);let POSTS=store.get('xm.posts',SEED_POSTS);let ORDERS=store.get('xm.orders2',[]);let ADOPTS=store.get('xm.adopts',SEED_ADOPT);
const saveAll=()=>{store.set('xm.fps',FPS);store.set('xm.posts',POSTS);store.set('xm.orders2',ORDERS);store.set('xm.adopts',ADOPTS);store.set('xm.site',S.site);store.set('xm.prefs2',S.prefs)};
const site=()=>SITES.find(s=>s.slug===S.site)||SITES[0];
const $=s=>document.querySelector(s);
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const money=n=>'¥'+Number(n).toLocaleString('zh-CN');
const fmt=s=>{s=Math.max(0,Math.round(s));return Math.floor(s/60)+':'+String(s%60).padStart(2,'0')};
const grad=id=>{const p=[['#8a9c6b','#5f7a4e'],['#8fb0c0','#5a7f93'],['#c98a5e','#8f5a3f'],['#b9a9c4','#6c5f7d'],['#e0c070','#a98b3f']];const i=[...id].reduce((a,c)=>a+c.charCodeAt(0),0)%p.length;return `linear-gradient(135deg,${p[i][0]},${p[i][1]})`};
const toast=m=>{const t=$('#toast');t.textContent=m;t.classList.add('on');clearTimeout(t._t);t._t=setTimeout(()=>t.classList.remove('on'),1900)};

/* ================= 规划 ================= */
function planTrip(){
 const st=site(),p=S.prefs;const count=(p.stamina==='轻松'||p.kids)?2:p.stamina==='能走'?3:2;
 let pois=[...st.pois].sort((a,b)=>(b.cat===p.theme?1:0)-(a.cat===p.theme?1:0)).slice(0,count);
 let cur=9*60;const stops=pois.map((po,i)=>{if(i)cur+=12;const s=cur;cur+=Math.round(po.dur/60);return{poi:po,start:t2c(s),end:t2c(cur)}});
 const min=cur-9*60;const people={'1人':1,'2人':2,'3-4人':3,'5人以上':5}[p.party]||2;
 const rate=p.budget==='100以内'?0:p.budget==='100-300'?20:p.budget==='300-600'?35:50;
 const exp=p.theme==='食味'?25:15;const total=rate*people+exp*people+(p.budget==='600以上'?40:0);
 const rain=(st.slug==='xijie');const risks=[];
 if(rain)risks.push({l:'warn',t:'雨天改道提示',b:'石板路湿滑，户外点位压到 2 段，预留 15 分钟室内避雨。'});
 if(p.kids||p.stamina==='轻松')risks.push({l:'warn',t:'台阶与体力',b:'本方案避开 2 段连续台阶；中途说“累了”可一键切换半程。'});
 risks.push({l:'info',t:'履约与退改',b:'预约制，出行前 24 小时可免费改期；认养类商品单独提示履约周期。'});
 S.plan={title:st.name+' · '+(p.stamina==='轻松'||p.kids?'轻量半日':'半日慢行'),weather:rain?{t:'15–20°C',x:'小雨，石板路湿滑'}:{t:'21–27°C',x:'晴，紫外线中等'},crowd:rain?'偏低':'中等',min,stops,price:{total,per:Math.round(total/people),items:[{l:`讲解 ${rate}/人`,a:rate*people},{l:`体验与试吃 ${exp}/人`,a:exp*people},{l:'村内接驳（可选）',a:p.budget==='600以上'?40:0}]},risks,diet:p.diet==='素食'?'沿线 3 家店有素食选项，讲解里会跳过含荤油的招牌菜。':p.diet==='嗜辣'?'本街区辣度偏温和，点单按“微辣”起步；食味点会推荐蘸水。':'无需忌口，食味点按本地招牌推荐。',buy:{productId:p.diet==='素食'?'p2':p.theme==='食味'?'p1':'p3',name:p.diet==='素食'?'古法豆干礼盒':p.theme==='食味'?'手工面线 500g':'潮绣书签',price:p.budget==='100以内'?28:46,line:'离村前 200 米自提，扫码可看制作过程。'},reason:`按 ${p.party}、预算 ${p.budget}、偏好「${p.theme}」排的方案：先看 ${pois[0].name}，再走 ${pois[1]?pois[1].name:'主街'}，避开正午人流。`};
 saveAll();render();
}
const t2c=m=>String(Math.floor(m/60)).padStart(2,'0')+':'+String(m%60).padStart(2,'0');
function reroute(kind){if(!S.plan)return;if(kind==='tired'){S.plan.stops=S.plan.stops.slice(0,-1);S.plan.reason='已把后半程缩成半程，减少约 25 分钟，并把休息点挪到有座椅的一段。';}else{S.plan.risks=[{l:'warn',t:'雨天改道',b:'已切到檐下版本：户外点位压到 2 段，预留 15 分钟避雨。'},...S.plan.risks];S.plan.reason='已按雨天重排：先逛有檐的一段，石板路湿滑处绕行。';}toast(kind==='tired'?'已重新安排：缩短半程':'已重新安排：雨天版本');render();}

/* ================= 渲染 ================= */
function shell(inner){
 const st=site();
 const nav=[['ai','AI'],['social','Social']];
 return `<nav class="nav" id="nav" style="display:none"></nav>`+
  `<div class="wrap">${inner}</div>`;
}
function render(){
 const st=site();
 const bs=document.getElementById('baSite');if(bs)bs.textContent=st.name;
 const bm=document.getElementById('baMeta');if(bm)bm.textContent=S.prefs.party+' · '+S.prefs.theme+' · '+S.prefs.stamina;
 $('#siteSel').innerHTML=SITES.map(s=>`<option value="${s.slug}" ${s.slug===S.site?'selected':''}>${s.city} · ${s.name}</option>`).join('');
 const nav=$('#nav');
 nav.innerHTML=[['ai','AI'],['social','Social']].map(([v,l])=>`<button data-act="go" data-view="${v}" class="${S.view===v||(S.view==='footprints'&&v==='social')?'on':''}">${l}</button>`).join('');
 document.querySelectorAll('.tab').forEach(t=>{const v=t.dataset.view;t.classList.toggle('on',S.view===v||(S.view==='footprints'&&v==='social')||(S.view==='orders'&&v==='social'))});
 const main=$('#main');
 let html='';
 if(S.view==='ai')html=vAI(st);
 else if(S.view==='social')html=vSocial(st);
 else if(S.view==='footprints')html=vFootprints();
 else if(S.view==='orders')html=vOrders();
 else if(S.view==='adoptions')html=vAdoptions();
 else if(S.view==='dashboard')html=vDash();
 else if(S.view==='order')html=vOrder();
 main.innerHTML=`<div class="wrap">${html}<footer class="foot"><span>© 2026 巷陌 · FIELD NOTES</span><nav><button data-act="help">帮助</button><span>·</span><button data-act="help">使用说明</button><span>·</span><button data-act="help">隐私与数据</button></nav></footer></div>`;
 if(S.modal==='checkin')main.insertAdjacentHTML('beforeend',modalCheckin());
 else if(S.modal==='poi')main.insertAdjacentHTML('beforeend',modalPoi());
 else if(S.modal==='site')main.insertAdjacentHTML('beforeend',modalSite());
 else if(S.modal==='help')main.insertAdjacentHTML('beforeend',modalHelp());
 bind();
}
function crumb(title,back){return `<div class="crumb"><button data-act="go" data-view="${back}">‹ 返回</button><span>·</span><span>${title}</span></div>`}

function vAI(st){
 const p=S.prefs;
 return `${S.plan?vPlan(st):''}
 <p class="kicker">AI ITINERARY · 街区导览</p>
 <h1>今天怎么逛</h1>
 <p class="lead">先看街区图，标出的都能听讲解；右侧告诉 AI 人数与预算。</p>
 <div class="grid g12">
  <div>
   <div class="card" style="padding:8px">
    <div class="qmap">
      <div class="badge">${st.pois.length} 处讲解 · ${st.tag}</div>
      <svg viewBox="0 0 400 240" role="img" aria-label="${st.name} Q 版街区图">
        <rect width="400" height="240" fill="var(--qb)"/>
        <path d="M-10 86 C 90 72 200 100 410 80" fill="none" stroke="var(--qr)" stroke-width="18" stroke-linecap="round"/>
        <path d="M-10 172 C 110 160 240 190 410 166" fill="none" stroke="var(--qr)" stroke-width="15" stroke-linecap="round"/>
        <path d="M150 -10 C 146 80 166 160 150 250" fill="none" stroke="var(--qr)" stroke-width="14"/>
        <g stroke="rgba(58,46,37,.1)" stroke-width="1.5">
          <rect x="26" y="20" width="70" height="46" rx="8" fill="var(--q1,#e8b4a0)"/>
          <rect x="186" y="16" width="58" height="50" rx="8" fill="var(--q2,#a9c6b8)"/>
          <rect x="286" y="20" width="72" height="44" rx="8" fill="var(--q3,#f0d9a8)"/>
          <rect x="24" y="104" width="66" height="48" rx="8" fill="var(--q2,#a9c6b8)"/>
          <rect x="196" y="108" width="56" height="44" rx="8" fill="var(--q4,#c9b6d4)"/>
          <rect x="290" y="104" width="76" height="46" rx="8" fill="var(--q1,#e8b4a0)"/>
          <rect x="30" y="188" width="70" height="38" rx="8" fill="var(--q3,#f0d9a8)"/>
          <rect x="196" y="190" width="60" height="36" rx="8" fill="var(--q1,#e8b4a0)"/>
          <rect x="292" y="186" width="72" height="40" rx="8" fill="var(--q2,#a9c6b8)"/>
        </g>
        <circle cx="118" cy="54" r="10" fill="#7fa98c"/><rect x="116" y="62" width="3" height="8" fill="#b08b63"/>
        <circle cx="322" cy="160" r="9" fill="#7fa98c"/><rect x="320" y="167" width="3" height="7" fill="#b08b63"/>
        <g data-act="siteInfo" data-slug="${st.slug}" style="cursor:pointer" role="button" aria-label="打开 ${st.name} 街区介绍">
        <circle cx="205" cy="96" r="24" fill="none" stroke="var(--brick)" stroke-width="1.5" opacity=".45"/>
        <path d="M205 128c-14 0-25-11-25-25a25 25 0 1 1 50 0c0 14-11 25-25 25z" fill="var(--brick)" stroke="var(--qb)" stroke-width="2.5"/>
        <circle cx="205" cy="103" r="7" fill="var(--qb)"/>
        <rect x="150" y="50" width="110" height="21" rx="10" fill="var(--brick)"/>
        <text x="205" y="61" text-anchor="middle" dominant-baseline="central" style="font-family:var(--serif);font-size:11.5px;font-weight:700;fill:#fff">${st.name}</text>
        </g>
        ${st.pois.slice(0,3).map((po,i)=>{const pos=[[92,158],[330,128],[150,206]][i];return `<g data-act="poi" data-id="${po.id}" style="cursor:pointer"><circle cx="${pos[0]}" cy="${pos[1]}" r="7" fill="${['var(--brick)','#8a5a3f','var(--jade)'][i]}" stroke="var(--qb)" stroke-width="2"/><text x="${pos[0]}" y="${pos[1]+16}" text-anchor="middle" style="font-family:var(--sans);font-size:10px;fill:var(--ink);paint-order:stroke;stroke:var(--qb);stroke-width:3px">${po.name}</text></g>`}).join('')}
      </svg>
    </div>
   </div>
   <div class="card">
    <p class="label">AI 帮你排今天</p>
    <div class="chips">${[['party','2人'],['budget','100-300'],['theme','建筑'],['stamina','适中'],['diet','无忌口']].map(([k,v])=>chipK(k,v,p[k])).join('')}</div>
    <div class="chips" style="margin-top:6px">${['1人','2人','3-4人','5人以上'].map(v=>`<button class="chip ${p.party===v?'on':''}" data-act="pref" data-k="party" data-v="${v}">${v}</button>`).join('')}</div>
    <div class="chips">${['100以内','100-300','300-600','600以上'].map(v=>`<button class="chip ${p.budget===v?'on':''}" data-act="pref" data-k="budget" data-v="${v}">${v}</button>`).join('')}</div>
    <div class="chips">${['综合','建筑','市井','名人','食味'].map(v=>`<button class="chip ${p.theme===v?'on':''}" data-act="pref" data-k="theme" data-v="${v}">${v}</button>`).join('')}</div>
    <div class="chips">${['轻松','适中','能走'].map(v=>`<button class="chip ${p.stamina===v?'on':''}" data-act="pref" data-k="stamina" data-v="${v}">${v}</button>`).join('')}${['清淡','嗜辣','素食','无忌口'].map(v=>`<button class="chip ${p.diet===v?'on':''}" data-act="pref" data-k="diet" data-v="${v}">${v}</button>`).join('')}</div>
    <label class="muted" style="display:flex;gap:6px;align-items:center;margin-top:8px"><input type="checkbox" ${p.kids?'checked':''} data-act="kids"> 带小孩，避开爬坡</label>
    <button class="btn wide" style="margin-top:10px" data-act="plan">生成行程与报价</button>
   </div>
  </div>
  <div>
   <div class="card">
    <p class="label">路线选择</p>
    ${st.routes.map(r=>`<div class="row"><div class="t"><b>${r.name}</b><small>${r.theme} · ${r.min} 分钟 · ${r.stops.length} 站</small></div><button class="btn sm ghost" data-act="route" data-id="${r.id}">选择 ›</button></div>`).join('')}
   </div>
   <button class="card" style="width:100%;text-align:left" data-act="go" data-view="footprints">
    <div style="display:flex;align-items:center;gap:10px"><span style="font-family:var(--serif);font-size:16px">世界足迹</span><span class="muted">已点亮 ${new Set(FPS.filter(f=>f.user==='我').map(f=>f.city)).size} 城</span><span style="margin-left:auto;color:var(--brick);font-size:12px">进入 ›</span></div>
   </button>
   <div class="grid g2">
    <button class="card" style="text-align:left" data-act="go" data-view="orders"><b style="font-family:var(--serif);font-size:14px">我的订单</b><div class="muted">${ORDERS.length} 单 · 收货/评价</div></button>
    <button class="card" style="text-align:left" data-act="go" data-view="dashboard"><b style="font-family:var(--serif);font-size:14px">农户看板</b><div class="muted">客流 · 热销 · 预警</div></button>
   </div>
  </div>
 </div>`;
}
const chipK=(k,v,cur)=>`<span class="chip ${cur===v?'on':''}">${v}</span>`;

function vPlan(st){
 const pl=S.plan;
 return `<div class="card" style="border-left:3px solid var(--brick)">
  <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:center"><b style="font-family:var(--serif);font-size:17px">${pl.title}</b><span class="pill ok">${pl.weather.t}</span><span class="pill mute">客流 ${pl.crowd}</span><span class="pill warn">${fmt(pl.min)} · ${pl.stops.length} 站</span><span class="pill mute">人均 ${money(pl.price.per)}</span></div>
  <p class="muted" style="margin:6px 0 0">${pl.reason}</p>
  <div style="margin-top:8px;display:flex;gap:6px;flex-wrap:wrap"><button class="btn sm" data-act="reroute" data-kind="tired">走不动了</button><button class="btn sm ghost" data-act="reroute" data-kind="rain">下雨了</button><button class="btn sm ghost" data-act="go" data-view="order" data-pid="${pl.buy.productId}">去预订 ${pl.buy.name}</button></div>
 </div>
 <div class="grid g12">
  <div class="card">
   <p class="label">分时行程</p>
   ${pl.stops.map((s,i)=>`<div class="row"><span class="no">${String(i+1).padStart(2,'0')}</span><div class="t"><b>${s.poi.name} <span class="tag">${s.poi.cat}</span></b><small>${s.start}–${s.end} · ${s.poi.hook}</small></div><span class="mono muted">${fmt(s.poi.dur)}</span></div>`).join('')}
  </div>
  <div>
   <div class="card"><p class="label">报价明细</p>${pl.price.items.map(it=>`<div class="row"><span class="muted">${it.l}</span><span style="margin-left:auto" class="mono">${it.a?money(it.a):'已含'}</span></div>`).join('')}<div class="row" style="border:0"><b>合计</b><b class="mono" style="margin-left:auto;color:var(--brick)">${money(pl.price.total)}</b></div><p class="muted" style="margin:4px 0 0">示例价格，下单前以预约为准。</p></div>
   <div class="card"><p class="label">风险与履约</p>${pl.risks.map(r=>`<div class="row"><span class="pill ${r.l==='warn'?'warn':'ok'}">${r.l==='warn'?'注意':'提示'}</span><div class="t"><b>${r.t}</b><small style="white-space:normal">${r.b}</small></div></div>`).join('')}</div>
   <div class="card"><p class="label">饮食</p><p class="muted" style="margin:0">${pl.diet}</p></div>
  </div>
 </div>`;
}

function vSocial(st){
 return `<h1>说说</h1><p class="lead">游客写游记，农户写收成，政府写政策。村口的长凳。</p>
 <div class="grid g12">
  <div>
   <div class="card"><textarea id="postText" class="field" style="height:70px" placeholder="说点什么：一段路、一碗面、一个想推荐给别人的下午…"></textarea>
    <div style="display:flex;gap:6px;margin-top:8px"><button class="btn sm ghost" data-act="go" data-view="footprints">世界足迹</button><button class="btn sm ghost" data-act="go" data-view="orders">我的订单</button><button class="btn sm" style="margin-left:auto" data-act="publish">发布</button></div>
   </div>
   ${POSTS.map(p=>postCard(p)).join('')}
  </div>
  <div>
   <div class="card"><p class="label">农户：口述几句，AI 帮你写成介绍</p>
    <label class="field">产品名<input id="copyName" value="手工豆干"></label>
    <label class="field">口述关键词<input id="copyKey" value="豆子自家种，晒三天，煮汤香"></label>
    <button class="btn sm wide" style="margin-top:8px" data-act="gencopy">生成文案</button>
    <div id="copyOut"></div>
   </div>
   <div class="card"><p class="label">本周村情（示例）</p>
    ${[['客流','1,240 人','+18%'],['热销','面线 73 单','豆干 41'],['预警','认养临期 2 户','需今天联系']].map(([a,b,c])=>`<div class="row"><span class="muted" style="width:34px">${a}</span><b style="font-size:12.5px">${b}</b><span class="muted" style="margin-left:auto">${c}</span></div>`).join('')}
    <button class="btn sm wide ghost" style="margin-top:8px" data-act="go" data-view="dashboard">看完整看板 ›</button>
   </div>
  </div>
 </div>`;
}
function postCard(p){
 return `<article class="post"><div class="who"><span class="ava" style="background:${p.role==='农户'?'var(--jade)':p.role==='政府'?'#6a5c86':'var(--brick)'}">${p.author[0]}</span><b>${p.author}</b><span class="tag">${p.badge}</span><time>${p.time}</time></div><p>${esc(p.text)}</p><div class="tags">${p.tags.map(t=>`<span>#${t}</span>`).join('')}</div>
 ${p.product?`<div class="product"><div style="display:flex;align-items:baseline;gap:8px"><b style="font-size:12.5px">${p.product.name}</b><span class="mono" style="margin-left:auto;color:var(--brick)">${money(p.product.price)}</span></div><p class="muted" style="margin:4px 0 0;font-size:11px">${p.product.copy}</p><button class="btn sm" style="margin-top:6px" data-act="go" data-view="order" data-pid="${p.product.productId}">预订 / 认养</button></div>`:''}
 <div class="acts"><span>♡ ${p.likes}</span><span>评论 ${p.comments}</span><span style="margin-left:auto"><button data-act="sharepost" data-id="${p.id}">分享</button></span></div></article>`;
}

/* 足迹 */
function vFootprints(){
 const kw=S.fpKw.trim().toLowerCase();
 const list=S.user==='全部'?FPS:FPS.filter(f=>f.user===S.fpUser);
 const grouped=groupFp(list);
 const points=grouped.map((g,i)=>({...g,key:g.city+'-'+g.place,mine:g.users.includes('我'),hl:kw?`${g.place}${g.city}${g.country}`.toLowerCase().includes(kw):false}));
 const matched=kw?grouped.filter(g=>`${g.place}${g.city}${g.country}`.toLowerCase().includes(kw)):grouped;
 const sel=grouped.find(g=>g.key===S.fpSel)||null;
 const album=FPS.filter(f=>f.user===S.fpUser).flatMap(f=>f.photos.map(ph=>({...ph,place:f.place,city:f.city})));
 return `${crumb('世界足迹','social')}
 <div style="display:flex;flex-wrap:wrap;gap:8px;align-items:end;justify-content:space-between">
  <div><h1>我的足迹 · 世界地图</h1><p class="lead">亮点是去过的地方，点一下看照片；已点亮 ${new Set(list.map(f=>f.city)).size} 座城市。</p></div>
  <div style="display:flex;gap:6px;align-items:center">
   <select id="fpUser" data-act="fpuser" style="height:36px;border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:0 8px;font-size:12.5px">${USERS.map(u=>`<option ${u===S.fpUser?'selected':''}>${u}</option>`).join('')}</select>
   <button class="btn sm" data-act="checkin">打卡</button>
  </div>
 </div>
 <label class="field" style="display:flex;align-items:center;gap:6px;margin-top:8px"><span>🔍</span><input id="fpKw" value="${esc(S.fpKw)}" placeholder="搜索地点：城市 / 国家 / 街区" style="flex:1;height:36px;border:1px solid var(--line);border-radius:8px;background:var(--surface);padding:0 10px" data-act="fpkw"></label>
 <div class="grid g12" style="margin-top:10px">
  <div class="card globeWrap">
   <svg viewBox="0 0 440 440" role="img" aria-label="Q 版世界地图">
    <defs><clipPath id="gc"><circle cx="220" cy="220" r="190"/></clipPath></defs>
    <circle cx="220" cy="220" r="190" fill="#bcd8e1" stroke="rgba(58,46,37,.12)" stroke-width="2"/>
    <g clip-path="url(#gc)">
     ${[-120,-60,0,60,120].map(d=>`<line x1="${220+d}" y1="30" x2="${220+d}" y2="410" stroke="rgba(255,255,255,.35)"/>`).join('')}
     ${[-120,-60,0,60,120].map(d=>`<line x1="30" y1="${220+d}" x2="410" y2="${220+d}" stroke="rgba(255,255,255,.35)"/>`).join('')}
     <ellipse cx="292" cy="158" rx="66" ry="46" fill="#a9c6b8"/><ellipse cx="228" cy="128" rx="34" ry="26" fill="#a9c6b8"/>
     <ellipse cx="246" cy="238" rx="34" ry="56" fill="#a9c6b8"/><ellipse cx="132" cy="176" rx="46" ry="40" fill="#a9c6b8"/>
     <ellipse cx="160" cy="276" rx="24" ry="44" fill="#a9c6b8"/><ellipse cx="330" cy="304" rx="30" ry="22" fill="#a9c6b8"/>
    </g>
    ${points.map(p=>{const x=220+(p.lng/180)*190*Math.cos(p.lat*Math.PI/180);const y=220-(p.lat/90)*190*.92;const c=p.mine?'var(--brick)':'var(--jade)';return `<g data-act="fpsel" data-key="${p.key}" style="cursor:pointer"><circle cx="${x}" cy="${y}" r="${(S.fpSel===p.key||p.hl)?9:7}" fill="${c}" stroke="#fff" stroke-width="2.5"/><text x="${x}" y="${y-12}" text-anchor="middle" style="font-family:var(--sans);font-size:10px;font-weight:600;fill:var(--ink);paint-order:stroke;stroke:var(--qb);stroke-width:3.5">${S.fpSel===p.key||p.hl?p.city:''}</text></g>`}).join('')}
   </svg>
   <div style="display:flex;gap:12px;justify-content:center;font-size:11px;color:var(--ink3)"><span>● 我的</span><span style="color:var(--jade)">● 同路人</span></div>
  </div>
  <div>
   ${sel?`<div class="card"><div style="display:flex;align-items:baseline;gap:6px"><b style="font-family:var(--serif);font-size:16px">${sel.place}</b><span class="muted">${sel.country} · ${sel.city}</span></div><div class="grid g3" style="margin-top:8px">${sel.photos.slice(0,3).map(ph=>`<span style="height:64px;border-radius:8px;background:${grad(ph.id)};display:grid;place-items:center;color:#fff;font-size:10px">${ph.pose}</span>`).join('')}</div><p class="muted" style="margin:6px 0 0">${sel.photos.length} 张 · ${sel.users.join('、')} 到过</p></div>`:`<div class="card empty">点地球上的亮点，看看那里的照片。</div>`}
   <div class="card"><p class="label">${kw?`搜索「${S.fpKw}」`:'全部地点'}</p>${matched.map(g=>`<div class="row" data-act="fpsel" data-key="${g.key}" style="cursor:pointer"><span class="muted">${g.users.includes('我')?'●':'○'}</span><div class="t"><b>${g.place}</b><small>${g.city} · ${g.country}</small></div><span class="mono muted">${g.photos.length} 张</span></div>`).join('')}${matched.length?'':'<div class="empty">没有匹配的地点</div>'}</div>
  </div>
 </div>
 <h2 class="h2" style="margin-top:16px">${S.fpUser==='我'?'我的旅游图册':S.fpUser+' 的旅游图册'} <span class="muted" style="font-size:11px">${album.length} 张</span></h2>
 <div class="grid g4">${album.map(a=>`<figure style="margin:0"><div style="height:96px;border-radius:10px;background:${a.url?`url(${a.url}) center/cover`:grad(a.id)};display:grid;place-items:center;color:#fff;font-family:var(--serif);font-size:12px">${a.place}</div><figcaption class="muted" style="font-size:10px">${a.place} · ${a.city}<br>${a.caption}</figcaption></figure>`).join('')||'<div class="empty">还没有照片，点「打卡」记录第一张。</div>'}</div>`;
}
function groupFp(list){const m=new Map();for(const f of list){const k=f.city+'-'+f.place;const cur=m.get(k);if(cur){cur.photos.push(...f.photos);if(!cur.users.includes(f.user))cur.users.push(f.user)}else m.set(k,{key:k,place:f.place,city:f.city,country:f.country,lng:f.lng,lat:f.lat,photos:[...f.photos],users:[f.user]})}return [...m.values()]}

function modalHelp(){
 const groups=[
  {t:'这是什么',items:[['一条会说话的街','走到哪，它就讲到哪。地图上每个圆点，是一处可听可看的讲解。'],['替你排一条线','告诉它人数、预算、偏好与体力，它按天气、客流和脚程，排一条不赶时间的行程。'],['把旅程收进手账','逛完能打卡、看图册，也能把当地特产带回去。']]},
  {t:'怎么用',items:[['一 · 选街区','顶部切换城市；点地图上的圆点，打开讲解。'],['二 · 排行程','在 AI 里选人数 / 预算 / 偏好 / 体力，生成行程与报价；中途说“累了 / 下雨了”会重排。'],['三 · 边走边用','到点听讲解、拍照打卡；在 Social 看游记与特产，在订单里收货、评价。']]},
  {t:'常见问题',items:[['要注册吗？','不用，全站无账号、无登录。'],['收费吗？','示例环境免费；下单与认养是演示流程，不发起真实支付。'],['数据存在哪？','存在你这台设备的浏览器本地；清理缓存会清空。'],['定位、相机？','只在用到时申请；拒绝也能正常浏览与听讲解。'],['怎么带走特产？','讲解页与复购卡里有「预订 / 认养」，填联系人与手机号即可。']]}
 ];
 return `<div class="mask" data-act="closeModal"></div><div class="modal">
  <div class="helpHead"><b>使用帮助</b><em>HELP</em><button style="margin-left:auto" data-act="closeModal">✕</button></div>
  <p class="muted" style="margin:4px 0 0">巷陌 · 街区导览</p>
  <div class="hr"></div>
  ${groups.map(g=>`<section class="helpSec"><h3>${g.t}</h3><dl>${g.items.map(it=>`<dt>${it[0]}</dt><dd>${it[1]}</dd>`).join('')}</dl></section><div class="hr"></div>`).join('')}
  <nav class="foot" style="margin-top:0;border-top:0;padding-top:0"><span>© 2026 巷陌</span><nav><button data-act="go" data-view="ai">开始使用</button><span>·</span><button data-act="closeModal">关闭</button></nav></nav>
 </div>`;
}
function modalSite(){
 const st=site();
 return `<div class="mask" data-act="closeModal"></div><div class="modal">
  <div style="display:flex;align-items:center"><b style="font-family:var(--serif);font-size:19px">${st.name}</b><button style="margin-left:auto" data-act="closeModal">✕</button></div>
  <p class="muted" style="margin:4px 0 10px">${st.city} · ${st.tag}</p>
  <div style="display:flex;gap:6px;flex-wrap:wrap"><span class="pill ok">${st.pois.length} 处讲解</span><span class="pill mute">${st.routes.length} 条路线</span></div>
  <p class="label" style="margin-top:12px">讲解点（点击查看）</p>
  ${st.pois.map((po,i)=>`<div class="row"><span class="no">${String(i+1).padStart(2,'0')}</span><div class="t" style="cursor:pointer" data-act="poi" data-id="${po.id}"><b>${po.name} <span class="tag">${po.cat}</span></b><small>${po.hook}</small></div><button class="btn sm ghost" data-act="poi" data-id="${po.id}">查看</button></div>`).join('')}
  <p class="label" style="margin-top:12px">主题路线</p>
  ${st.routes.map(r=>`<div class="row"><div class="t"><b>${r.name}</b><small>${r.theme} · ${r.min} 分钟 · ${r.stops.length} 站</small></div><button class="btn sm" data-act="route" data-id="${r.id}">生成方案</button></div>`).join('')}
  <a class="btn wide ghost" href="#" style="margin-top:12px" data-act="checkin">在这里打卡</a>
 </div>`;
}
function modalPoi(){
 const po=site().pois.find(x=>x.id===S.poiId)||site().pois[0];
 return `<div class="mask" data-act="closeModal"></div><div class="modal">
  <div style="display:flex;align-items:center"><b style="font-family:var(--serif);font-size:18px">${po.name}</b><button style="margin-left:auto" data-act="closeModal">✕</button></div>
  <p class="muted" style="margin:4px 0 10px">${po.cat} · ${fmt(po.dur)} · 步行 ${po.dist} m</p>
  <p style="font-size:13.5px;line-height:1.85;color:var(--ink2);border-left:2px solid var(--brick);padding-left:10px;margin:0">${po.hook}</p>
  <div style="display:flex;gap:6px;margin-top:14px;flex-wrap:wrap">
   <button class="btn sm" data-act="playpoi" data-id="${po.id}">听讲解</button>
   <button class="btn sm ghost" data-act="checkinPoi" data-id="${po.id}">打卡</button>
   <button class="btn sm ghost" data-act="go" data-view="order" data-pid="${po.cat==='食味'?'p1':'p2'}">带一份回去</button>
  </div>
  <p class="muted" style="margin-top:10px;font-size:10.5px">示例讲解；正式版接入音频与字幕。</p>
 </div>`;
}
function modalCheckin(){
 const p=PLACES.find(x=>x.city+'-'+x.name===S.fpTmp?.placeKey)||PLACES[0];
 return `<div class="mask" data-act="closeModal"></div><div class="modal">
  <div style="display:flex;align-items:center"><b style="font-family:var(--serif);font-size:17px">打卡 · 记录一张</b><button style="margin-left:auto" data-act="closeModal">✕</button></div>
  <label class="field">地点<select id="ckPlace">${PLACES.map(x=>`<option value="${x.city}-${x.name}" ${x.name===p.name?'selected':''}>${x.city} · ${x.name}</option>`).join('')}</select></label>
  <p class="label" style="margin-top:10px">推荐拍照姿势</p>
  <div class="chips">${POSE.map(v=>`<button class="chip ${S.fpTmp?.pose===v?'on':''}" data-act="ckpose" data-v="${v}">${v}</button>`).join('')}</div>
  <p class="muted" style="margin:6px 0 0">${POSE_TIP[S.fpTmp?.pose||POSE[0]]}</p>
  <label class="field">配文<input id="ckCap" value="${esc(S.fpTmp?.cap||'')}" placeholder="比如：青砖门洞里的下午"></label>
  <div style="display:flex;gap:6px;margin-top:10px"><button class="btn sm ghost" data-act="cksample">用示例照片</button><button class="btn sm" style="margin-left:auto" data-act="ckdone">完成打卡</button></div>
  <p class="muted" style="margin-top:8px">照片存本机；正式上线进入足迹与图册，可选是否公开。</p>
 </div>`;
}

function vOrders(){
 const rows=S.orderTab==='my'?ORDERS:ORDERS;
 return `${crumb('订单','ai')}
 <div style="display:flex;align-items:end;justify-content:space-between;flex-wrap:wrap;gap:8px"><div><h1>${S.orderTab==='my'?'我的订单':'订单管理'}</h1><p class="lead">${S.orderTab==='my'?'确认收货、评价、再来一单。':'接单、发货、完成；认养同步履约。'}</p></div>
 <div class="chips"><button class="chip ${S.orderTab==='my'?'on':''}" data-act="otab" data-tab="my">我的</button><button class="chip ${S.orderTab==='admin'?'on':''}" data-act="otab" data-tab="admin">农户管理</button></div></div>
 <div class="grid g3" style="margin-top:10px">${ORDERS.length?ORDERS.map(o=>orderCard(o)).join(''):`<div class="card empty" style="grid-column:1/-1">还没有订单，去挑一份特产或认养一块地。<br><button class="btn sm" style="margin-top:10px" data-act="go" data-view="order" data-pid="p4">去下单</button></div>`}</div>`;
}
function orderCard(o){
 const rev=store.get('xm.rev.'+o.id,null);
 return `<article class="card"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:13px">${o.name}</b><span class="tag">${o.type}</span><span class="pill ${o.status==='已履约'?'mute':o.status==='已发货'?'warn':'ok'}" style="margin-left:auto">${o.status}</span></div>
 <p class="muted" style="margin:4px 0 0">${o.id} · ${o.contact} ${o.phone} · ${o.mode} · ${o.qty} 件</p>
 <p class="mono" style="margin:4px 0 0;font-size:15px;color:var(--brick)">${money(o.amount)}</p>
 ${o.tracking?`<p class="muted" style="margin:2px 0 0">物流 ${o.tracking}</p>`:''}
 ${rev?`<p class="muted" style="margin:4px 0 0">★ ${rev.rating} · ${esc(rev.text||'')}</p>`:''}
 <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">
  ${S.orderTab==='my'?(o.status==='已发货'?`<button class="btn sm" data-act="receive" data-id="${o.id}">确认收货</button>`:o.status==='已履约'&&!rev?`<button class="btn sm" data-act="reviewOpen" data-id="${o.id}">去评价</button>`:''):''}
  ${S.orderTab==='admin'&&o.status!=='已履约'?`<button class="btn sm" data-act="advance" data-id="${o.id}">${o.status==='待确认'?'确认接单':o.status==='已确认'?'标记发货':'确认完成'}</button>`:''}
  <button class="btn sm ghost" style="margin-left:auto" data-act="go" data-view="order" data-pid="${o.pid}">再来一单</button>
 </div></article>`;
}
function vAdoptions(){
 return `${crumb('认养履约','dashboard')}<h1>认养履约</h1><p class="lead">提醒、顺延、完成；临期自动升到最前。手机号已脱敏。</p>
 <div class="grid g2">${ADOPTS.map(a=>`<article class="card"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:13px">${a.user}</b><span class="muted">${a.phone}</span><span class="pill ${a.status==='临期'?'warn':a.status==='已完成'?'mute':'ok'}" style="margin-left:auto">${a.status}</span></div>
  <p style="margin:4px 0 0;font-size:12.5px">${a.plot}</p><p class="muted" style="margin:2px 0 0">${a.due} 到期${a.status==='临期'?` · 剩 ${a.days} 天`:''}</p>
  <div class="bar"><i style="width:${a.progress}%"></i></div>
  <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap">${a.status!=='已完成'?`<button class="btn sm ghost" data-act="aremind" data-id="${a.id}">提醒</button><button class="btn sm ghost" data-act="apostpone" data-id="${a.id}">顺延 7 天</button><button class="btn sm" data-act="acomplete" data-id="${a.id}">完成</button>`:'<span class="muted">已履约，可邀请复购</span>'}</div></article>`).join('')}</div>`;
}
function vDash(){
 const d=S.dash==='7d'?{k:[['到访客流','3,870','+18%'],['特产订单','750','+12%'],['认养履约','92%','-2%'],['复购率','31%','+4%']],t:[420,380,510,470,620,780,690],l:['一','二','三','四','五','六','日'],br:'近 7 天到访 3,870 人、订单 750 单。周六峰值，面线与豆干贡献近半营收；茶点库存只够 3 天。两户临期需今天跟进。',r:[['warn','2 户认养临期','3 天内到期，建议今天电话确认。'],['warn','周六午后有雨','檐下试吃台加 2 张桌。'],['info','茶点库存偏紧','按当前销量约 3 天售罄。']]}:{k:[['到访客流','14,260','+22%'],['特产订单','2,680','+16%'],['认养履约','89%','-5%'],['复购率','27%','+3%']],t:[2680,3120,3450,3870,1140],l:['1周','2周','3周','4周','本周'],br:'近 30 天到访 14,260 人、订单 2,680 单。面线与豆干是支柱，茶点两次断货；履约率降到 89%，建议发货前 3 天短信提醒。',r:[['warn','履约率降至 89%','6 户改期未回填，发货前统一提醒。'],['warn','茶点周转偏快','安全库存从 3 天提到 5 天。'],['info','复购仍有空间','复购 27%，低于品类均值 31%。']]};
 const max=Math.max(...d.t);
 return `${crumb('农户看板','social')}
 <div style="display:flex;align-items:end;justify-content:space-between;flex-wrap:wrap;gap:8px"><div><h1>本周该做什么</h1><p class="lead">客流、热销与履约；AI 已把要点写成一段。</p></div>
 <div class="chips"><button class="chip ${S.dash==='7d'?'on':''}" data-act="dash" data-v="7d">近 7 天</button><button class="chip ${S.dash==='30d'?'on':''}" data-act="dash" data-v="30d">近 30 天</button><button class="chip" data-act="go" data-view="orders">订单管理</button></div></div>
 <div class="kpi" style="margin-top:10px">${d.k.map(([a,b,c])=>`<div class="k"><span>${a}</span><b>${b}</b><span style="color:${c.startsWith('+')?'var(--jade)':'var(--brick)'}">${c}</span></div>`).join('')}</div>
 <div class="grid g12" style="margin-top:10px">
  <div><div class="card"><p class="label">客流与订单趋势</p>
   <div style="display:flex;align-items:flex-end;gap:6px;height:120px">${d.t.map((v,i)=>`<div style="flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:3px"><div style="height:${Math.round(v/max*100)}%;min-height:6px;background:var(--brick);opacity:.55;border-radius:3px"></div><span class="muted" style="text-align:center;font-size:9px">${d.l[i]}</span></div>`).join('')}</div>
   <p class="muted" style="margin:6px 0 0">示例数据</p></div>
   <div class="card"><p class="label">热销产品</p>${[['手工面线 500g',186,4836,1],['古法豆干礼盒',142,3976,.76],['潮绣书签',64,2432,.34]].map(([n,o,rev,r],i)=>`<div class="row"><span class="no">${i+1}</span><div class="t"><b>${n}</b><div class="bar"><i style="width:${r*100}%"></i></div></div><span class="mono muted">${o} 单</span></div>`).join('')}</div>
  </div>
  <div><div class="card"><p class="label">AI 运营简报</p><p style="margin:0;font-size:12.5px;line-height:1.85;color:var(--ink2)">${d.br}</p></div>
   <div class="card"><p class="label">风险与履约预警</p>${d.r.map(([l,t,b])=>`<div class="row"><span class="pill ${l==='warn'?'warn':'ok'}">${l==='warn'?'注意':'提示'}</span><div class="t"><b>${t}</b><small style="white-space:normal">${b}</small></div></div>`).join('')}<button class="btn sm wide ghost" style="margin-top:8px" data-act="go" data-view="adoptions">处理认养与履约 ›</button></div>
  </div>
 </div>`;
}
function vOrder(){
 const pid=S.orderPid||'p4';const p=PRODUCTS.find(x=>x.id===pid)||PRODUCTS[0];
 return `${crumb('预订 / 认养','ai')}<h1>把喜欢的带回去</h1><p class="lead">认养类套餐会同时进入认养履约。</p>
 <div class="grid g12"><div>
  ${PRODUCTS.map(x=>`<button class="card" style="width:100%;text-align:left;border-color:${x.id===p.id?'var(--brick)':'var(--line)'};background:${x.id===p.id?'rgba(168,72,58,.08)':'var(--surface)'}" data-act="pickprod" data-id="${x.id}"><div style="display:flex;align-items:center;gap:8px"><b style="font-size:13px">${x.name}</b><span class="tag">${x.type}</span><span class="mono" style="margin-left:auto;color:var(--brick)">${money(x.price)}</span></div><p class="muted" style="margin:4px 0 0">${x.origin}</p></button>`).join('')}
 </div>
 <div class="card"><p class="label">确认预订</p><p style="margin:0;font-size:13px">${p.name}</p>
  <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px"><span class="muted">数量</span><div style="display:flex;align-items:center;gap:8px"><button class="btn sm ghost" data-act="qty" data-d="-1">－</button><b class="mono" id="qtyVal">1</b><button class="btn sm ghost" data-act="qty" data-d="1">＋</button></div></div>
  <label class="field">联系人<input id="oName" value="周女士"></label>
  <label class="field">手机号<input id="oPhone" value="13800002210"></label>
  <label class="field">方式<select id="oMode"><option>自提</option><option>寄送</option></select></label>
  <div style="display:flex;align-items:center;justify-content:space-between;margin-top:10px;border-top:1px solid var(--line2);padding-top:8px"><span class="muted">合计</span><b class="mono" id="oAmount" style="color:var(--brick);font-size:18px">${money(p.price)}</b></div>
  <button class="btn wide" style="margin-top:10px" data-act="submitOrder" data-pid="${p.id}">${p.type==='认养'?'登记认养':'提交预订'}</button>
  <p class="muted" style="margin-top:6px">示例环境不发起真实支付；手机号展示脱敏。</p>
 </div></div>`;
}

/* ================= 交互 ================= */
function bind(){
 const siteSel=$('#siteSel');if(siteSel)siteSel.onchange=e=>{S.site=e.target.value;S.plan=null;saveAll();render()};
 const fpUser=$('#fpUser');if(fpUser)fpUser.onchange=e=>{S.fpUser=e.target.value;S.fpSel=null;render()};
 const fpKw=$('#fpKw');if(fpKw)fpKw.oninput=e=>{S.fpKw=e.target.value};
}
document.addEventListener('input',e=>{
 if(e.target.id==='fpKw'){S.fpKw=e.target.value;clearTimeout(window._kt);window._kt=setTimeout(()=>{render();const el=$('#fpKw');if(el){el.focus();el.setSelectionRange(el.value.length,el.value.length)}},260)}
});
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act]');if(!el)return;
 const a=el.dataset.act;
 if(a==='go'){S.view=el.dataset.view;if(el.dataset.pid)S.orderPid=el.dataset.pid;if(S.view==='social')S.orderTab='my';render();window.scrollTo(0,0)}
 else if(a==='theme'){document.documentElement.dataset.theme=document.documentElement.dataset.theme==='night'?'paper':'night'}
 else if(a==='pref'){S.prefs[el.dataset.k]=el.dataset.v;saveAll();render()}
 else if(a==='kids'){S.prefs.kids=!S.prefs.kids;saveAll();render()}
 else if(a==='plan'){planTrip()}
 else if(a==='reroute'){reroute(el.dataset.kind)}
 else if(a==='route'){const r=site().routes.find(x=>x.id===el.dataset.id);S.prefs.theme=r.theme;S.prefs.stamina=r.min<=70?'轻松':'适中';planTrip();toast('已按路线生成方案')}
 else if(a==='publish'){const t=$('#postText').value.trim();if(!t)return toast('先写点什么');POSTS.unshift({id:'p'+Date.now(),author:'我',role:'游客',badge:'游客',site:site().name,time:'刚刚',text:t,tags:['新发布'],likes:0,comments:0});saveAll();render();toast('已发布到说说')}
 else if(a==='gencopy'){const n=$('#copyName').value.trim();const k=$('#copyKey').value.trim();if(!n)return toast('填产品名');const craft=['手工制作','当日现做','古法晾晒'][n.length%3];const taste=['入口清甜','咸香耐嚼','微辣回甘'][k.length%3];const scene=['配茶刚好','煮面时放一勺','当零嘴最合适'][(n.length+k.length)%3];$('#copyOut').innerHTML=`<p class="muted" style="margin-top:8px;background:var(--surface2);padding:8px;border-radius:8px">${n}｜${craft}。${k?`农户说：${k}。`:''}${taste}，${scene}。产自本地合作社，无添加。</p>`}
 else if(a==='sharepost'){toast('链接已复制（示例）')}
 else if(a==='fpuser'){}
 else if(a==='fpkw'){}
 else if(a==='fpsel'){S.fpSel=el.dataset.key;render()}
 else if(a==='checkin'){S.fpTmp={placeKey:'成都-宽窄巷子',pose:POSE[0],cap:'',photo:null};S.modal='checkin';render()}
 else if(a==='poi'){S.poiId=el.dataset.id;S.modal='poi';render()}
 else if(a==='siteInfo'){S.modal='site';render()}
 else if(a==='help'){S.modal='help';render()}
 else if(a==='playpoi'){const po=site().pois.find(x=>x.id===el.dataset.id);toast('正在讲解：'+(po?po.name:''));}
 else if(a==='checkinPoi'){const po=site().pois.find(x=>x.id===el.dataset.id);const pl=PLACES.find(x=>x.name===site().name)||PLACES[0];S.fpTmp={placeKey:pl.city+'-'+pl.name,pose:POSE[0],cap:po?po.name:'',photo:null};S.modal='checkin';render()}
 else if(a==='ckpose'){S.fpTmp.pose=el.dataset.v;render()}
 else if(a==='cksample'){const pl=PLACES.find(x=>x.city+'-'+x.name===($('#ckPlace')?.value||'成都-宽窄巷子'))||PLACES[0];S.fpTmp.photo=samplePhoto(pl);toast('已生成示例照片')}
 else if(a==='ckdone'){const key=$('#ckPlace')?.value||'成都-宽窄巷子';const cap=$('#ckCap')?.value||'';const [city,name]=key.split('-');const pl=PLACES.find(x=>x.city===city&&x.name===name)||PLACES[0];const id='f'+Date.now();FPS.unshift({id,user:'我',place:pl.name,city:pl.city,country:pl.country,lng:pl.lng,lat:pl.lat,pose:S.fpTmp.pose,at:Date.now(),photos:[{id:'ph'+Date.now(),caption:cap||pl.name,pose:S.fpTmp.pose,at:Date.now(),url:S.fpTmp.photo||null}]});saveAll();S.modal=null;S.fpSel=pl.city+'-'+pl.name;S.fpUser='我';render();toast('打卡完成，已加入足迹')}
 else if(a==='closeModal'){S.modal=null;render()}
 else if(a==='otab'){S.orderTab=el.dataset.tab;render()}
 else if(a==='receive'){const o=ORDERS.find(x=>x.id===el.dataset.id);o.status='已履约';o.done=Date.now();saveAll();render();toast('已确认收货')}
 else if(a==='advance'){const o=ORDERS.find(x=>x.id===el.dataset.id);o.status=o.status==='待确认'?'已确认':o.status==='已确认'?'已发货':'已履约';if(o.status==='已发货'){o.tracking='SF'+String(Date.now()).slice(-10);o.shipped=Date.now()}if(o.status==='已履约')o.done=Date.now();saveAll();render();toast('订单 → '+o.status)}
 else if(a==='reviewOpen'){S.reviewFor=el.dataset.id;S.modal='review';render()}
 else if(a==='aremind'){const x=ADOPTS.find(y=>y.id===el.dataset.id);x.last=Date.now();saveAll();render();toast('已发送短信提醒（模拟）')}
 else if(a==='apostpone'){const x=ADOPTS.find(y=>y.id===el.dataset.id);x.days+=7;x.status=x.days<=7?'临期':'进行中';saveAll();render();toast('已顺延 7 天并回填审计')}
 else if(a==='acomplete'){const x=ADOPTS.find(y=>y.id===el.dataset.id);x.status='已完成';x.progress=100;saveAll();render();toast('已标记完成')}
 else if(a==='dash'){S.dash=el.dataset.v;render()}
 else if(a==='pickprod'){S.orderPid=el.dataset.id;S.qty=1;render()}
 else if(a==='qty'){S.qty=Math.max(1,Math.min(99,(S.qty||1)+Number(el.dataset.d)));const p=PRODUCTS.find(x=>x.id===S.orderPid)||PRODUCTS[0];$('#qtyVal').textContent=S.qty;$('#oAmount').textContent=money(p.price*S.qty)}
 else if(a==='submitOrder'){const p=PRODUCTS.find(x=>x.id===el.dataset.pid);const name=$('#oName').value.trim();const phone=$('#oPhone').value.replace(/\s/g,'');if(!name)return toast('请填联系人');if(!/^1\d{10}$/.test(phone))return toast('请填 11 位手机号');const qty=S.qty||1;const o={id:'ord'+Date.now(),pid:p.id,name:p.name,type:p.type,qty,amount:p.price*qty,mode:$('#oMode').value,contact:name,phone:phone.slice(0,3)+'****'+phone.slice(-4),status:'待确认',created:Date.now()};ORDERS.unshift(o);if(p.type==='认养'){ADOPTS.unshift({id:'ad'+Date.now(),user:name,phone:o.phone,plot:p.name,due:new Date(Date.now()+90*864e5).toISOString().slice(0,10),days:90,progress:2,status:'进行中',last:null,note:'新认养订单 '+o.id})}saveAll();S.orderTab='my';S.view='orders';render();toast(p.type==='认养'?'认养已登记，同步到履约':'预订成功')}
});
document.addEventListener('change',e=>{if(e.target.id==='ckPlace'){S.fpTmp.placeKey=e.target.value}});
// 评价 modal 简化：用 prompt
document.addEventListener('click',e=>{const el=e.target.closest('[data-act="reviewOpen"]');});
function samplePhoto(pl){const c=document.createElement('canvas');c.width=480;c.height=320;const x=c.getContext('2d');const g=x.createLinearGradient(0,0,480,320);g.addColorStop(0,'#8fb0c0');g.addColorStop(1,'#5a7f93');x.fillStyle=g;x.fillRect(0,0,480,320);x.fillStyle='rgba(255,255,255,.16)';x.beginPath();x.arc(380,70,90,0,7);x.fill();x.fillStyle='#fff';x.font='bold 40px serif';x.fillText(pl.city,34,140);x.font='20px sans-serif';x.fillText(pl.name,36,172);return c.toDataURL('image/jpeg',.8)}

/* 评价：用简单的 prompt 流程 */
document.addEventListener('click',e=>{
 const el=e.target.closest('[data-act="reviewOpen"]');if(!el)return;
 const id=el.dataset.id;const rating=Number(prompt('给这次体验打几分（1-5）','5')||5);const text=prompt('写一句评价（会同步到说说）','')||'';
 if(!rating||rating<1||rating>5)return;
 store.set('xm.rev.'+id,{rating,text,at:Date.now()});
 const o=ORDERS.find(x=>x.id===id);
 if(o){POSTS.unshift({id:'rv'+id,author:'我',role:'游客',badge:'游客',site:site().name,time:'刚刚',text:`给「${o.name}」打了 ${rating} 星。${text}`,tags:['评价','复购'],likes:0,comments:0});saveAll()}
 render();toast('评价已提交，并同步到说说')
});


/* ===== 接入 NestJS 后端（未配置或失败时回退本地示例数据） ===== */
(async function () {
  try {
    var api = window.XiangmoAPI;
    if (!api || !api.base) return;
    var list = await api.sites();
    if (!Array.isArray(list) || !list.length) return;
    var mapped = list.map(function (s) {
      return {
        slug: s.slug, name: s.name, city: s.city || '', tag: s.tagline || s.tag || '',
        char: s.char || (s.name || '巷').slice(0, 1),
        pois: (s.pois || []).map(function (p, i) {
          return { id: p.id || ('p' + i), name: p.name, cat: p.category || p.cat || '建筑',
            dur: p.duration || p.dur || 120, dist: p.distance || p.dist || 100, hook: p.hook || '' };
        }),
        routes: (s.routes || []).map(function (r, i) {
          return { id: r.id || ('r' + i), name: r.name, theme: r.theme || '综合',
            min: r.minutes || r.min || 60, stops: r.stops || [] };
        })
      };
    }).filter(function (s) { return s.pois.length });
    if (!mapped.length) return;
    SITES.length = 0; Array.prototype.push.apply(SITES, mapped);
    S.site = SITES[0].slug; render();
    console.log('[xiangmo] 已接入后端站点数据');
  } catch (e) {
    console.warn('[xiangmo] 后端未就绪，使用本地示例数据：', e && e.message);
  }
})();

render();

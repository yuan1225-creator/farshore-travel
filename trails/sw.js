/* 巷陌 · 离线街区包 Service Worker
   版本号须与 guide.html 中 styles.css / app.js 的 ?v= 保持一致（每次发布递增：mist8 → mist10 …） */
const VER = 'mist10';
const CORE_CACHE = 'xm-shell-' + VER;      // 页面壳：每次发版换新、自动清旧
const OFFLINE_CACHE = 'xm-offline-v1';     // 用户手动下载的离线街区包：跨版本保留
const CORE = [
  './guide.html',
  './styles.css?v=' + VER,
  './app.js?v=' + VER,
  './api.js',
  './sites-extra.js',
  './qrcode.min.js',
  './vendor/three.min.js',
  './manifest.webmanifest',
  './icon-192.png',
  './icon-512.png'
];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(CORE_CACHE)
      .then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' }))))
      .catch(() => {})
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k.startsWith('xm-shell-') && k !== CORE_CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;   // 跨源（高德地图等）直接放行

  /* 1. 页面导航：网络优先，成功就顺手更新壳缓存；断网回退缓存 */
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req).then(res => {
        if (res && res.ok) {
          const copy = res.clone();
          caches.open(CORE_CACHE).then(c => c.put('./guide.html', copy)).catch(() => {});
        }
        return res;
      }).catch(() => caches.match('./guide.html', { ignoreSearch: true })
        .then(r => r || caches.match(req, { ignoreSearch: true }))
        .then(r => r || new Response('<h1>当前离线</h1><p>请联网打开一次页面后再使用离线模式。</p>', { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8' } })))
    );
    return;
  }

  /* 2. 静态资源：壳缓存 → 离线包缓存 → 网络并写回 */
  e.respondWith(
    caches.match(req).then(hit => {
      if (hit) return hit;
      return caches.open(OFFLINE_CACHE).then(oc => (/\/audio\//.test(url.pathname) ? oc.match(req, { ignoreSearch: true }) : null)).then(hit2 => {
        if (hit2) return hit2;
        return fetch(req).then(res => {
          if (res && res.ok && res.type === 'basic' && /\.(?:js|css|jpg|jpeg|png|svg|webp|json|webmanifest|mp3|woff2?)$/i.test(url.pathname)) {
            const copy = res.clone();
            caches.open(CORE_CACHE).then(c => c.put(req, copy)).catch(() => {});
          }
          return res;
        }).catch(() => new Response('', { status: 504, statusText: 'offline' }));
      });
    })
  );
});
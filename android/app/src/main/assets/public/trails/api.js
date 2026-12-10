/* ============================================================
   巷陌 · 前端 API 层（对接 NestJS 后端 xiangmo-guide-api）
   - 在页面里设置接口地址即可启用：
       window.XIANGMO_API_BASE = 'http://localhost:3000'
   - 统一兼容两种响应：{ code, data } 或裸 JSON
   - 未配置地址或后端不可用时，app.js 自动回退本地示例数据
   - 后端路由若与下方 ENDPOINTS 不同，只改这一处即可
   ============================================================ */
(function () {
  var BASE = String(window.XIANGMO_API_BASE || '').replace(/\/+$/, '')
  var ENDPOINTS = {
    health: '/health',
    sites: '/api/sites',
    site: '/api/sites/{slug}',
    pois: '/api/pois',
    poi: '/api/pois/{id}',
    routes: '/api/routes',
    route: '/api/routes/{id}',
    recognize: '/api/recognize',
    orders: '/api/orders',
    orderStatus: '/api/orders/{id}/status',
    adoptions: '/api/adoptions',
    adoptionAction: '/api/adoptions/{id}/{action}',
    posts: '/api/social/posts',
    footprints: '/api/me/footprints'
  }
  var token = ''
  try { token = localStorage.getItem('xm.token') || '' } catch (e) { token = '' }

  function fill(tpl, params) {
    return tpl.replace(/\{(\w+)\}/g, function (_, k) { return encodeURIComponent(params[k] == null ? '' : params[k]) })
  }
  function qs(obj) {
    if (!obj) return ''
    var parts = []
    Object.keys(obj).forEach(function (k) {
      var v = obj[k]
      if (v !== undefined && v !== null && v !== '') parts.push(encodeURIComponent(k) + '=' + encodeURIComponent(v))
    })
    return parts.length ? '?' + parts.join('&') : ''
  }

  async function request(path, opt) {
    opt = opt || {}
    if (!BASE) throw new Error('未配置 XIANGMO_API_BASE')
    var url = BASE + path + qs(opt.query)
    var headers = { 'Accept': 'application/json', 'X-Device-Id': getDeviceId() }
    if (token) headers['Authorization'] = 'Bearer ' + token
    var body
    if (opt.body instanceof FormData) body = opt.body
    else if (opt.body !== undefined) { headers['Content-Type'] = 'application/json'; body = JSON.stringify(opt.body) }

    var res = await fetch(url, { method: opt.method || 'GET', headers: headers, body: body })
    var data = {}
    try { data = await res.json() } catch (e) { data = {} }
    if (!res.ok) throw new Error(data.message || ('请求失败 ' + res.status))
    return data && data.data !== undefined ? data.data : data
  }

  function getDeviceId() {
    var id = ''
    try { id = localStorage.getItem('xm.device') || '' } catch (e) { id = '' }
    if (!id) {
      id = 'dev-' + Math.random().toString(36).slice(2, 10)
      try { localStorage.setItem('xm.device', id) } catch (e) {}
    }
    return id
  }

  window.XiangmoAPI = {
    base: BASE,
    endpoints: ENDPOINTS,
    setToken: function (t) { token = t || ''; try { localStorage.setItem('xm.token', token) } catch (e) {} },
    health: function () { return request(ENDPOINTS.health) },
    sites: function (q) { return request(ENDPOINTS.sites, { query: q }) },
    site: function (slug) { return request(fill(ENDPOINTS.site, { slug: slug })) },
    pois: function (q) { return request(ENDPOINTS.pois, { query: q }) },
    poi: function (id) { return request(fill(ENDPOINTS.poi, { id: id })) },
    routes: function (q) { return request(ENDPOINTS.routes, { query: q }) },
    route: function (id) { return request(fill(ENDPOINTS.route, { id: id })) },
    recognize: function (formData) { return request(ENDPOINTS.recognize, { method: 'POST', body: formData }) },
    orders: function () { return request(ENDPOINTS.orders) },
    createOrder: function (payload) { return request(ENDPOINTS.orders, { method: 'POST', body: payload }) },
    updateOrder: function (id, status) { return request(fill(ENDPOINTS.orderStatus, { id: id }), { method: 'PATCH', body: { status: status } }) },
    adoptions: function () { return request(ENDPOINTS.adoptions) },
    adoptionAction: function (id, action, payload) { return request(fill(ENDPOINTS.adoptionAction, { id: id, action: action }), { method: 'POST', body: payload }) },
    posts: function () { return request(ENDPOINTS.posts) },
    createPost: function (payload) { return request(ENDPOINTS.posts, { method: 'POST', body: payload }) },
    footprints: function () { return request(ENDPOINTS.footprints) }
  }
})();
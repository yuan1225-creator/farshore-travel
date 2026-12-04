(function () {
  const config = window.FARSHORE_WECHAT || {};
  const STATE_KEY = 'farshore_wechat_state';

  function randomState() {
    const bytes = new Uint8Array(16);
    if (window.crypto && window.crypto.getRandomValues) {
      window.crypto.getRandomValues(bytes);
    } else {
      for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256);
    }
    return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('');
  }

  function notify(message) {
    if (window.FARSHORE_TOAST) window.FARSHORE_TOAST(message);
  }

  function isConfigured() {
    return Boolean(config.appId);
  }

  function start() {
    if (!config.appId) {
      notify('微信登录尚未配置：请先在 wechat-config.js 中填写微信开放平台 AppID。');
      return;
    }

    if (window.location.protocol === 'file:') {
      notify('微信授权需要 http(s) 域名，请通过本地服务器或已备案域名打开页面。');
      return;
    }

    const redirectUri = new URL(config.redirectUri || './wechat-callback.html', window.location.href).href;
    const state = randomState();
    sessionStorage.setItem(STATE_KEY, state);

    const query = new URLSearchParams({
      appid: config.appId,
      redirect_uri: redirectUri,
      response_type: 'code',
      scope: config.scope || 'snsapi_login',
      state
    });

    window.location.href = 'https://open.weixin.qq.com/connect/qrconnect?' + query.toString() + '#wechat_redirect';
  }

  window.WeChatAuth = { start, isConfigured };
})();
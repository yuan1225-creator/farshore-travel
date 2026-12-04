const $ = (selector, root = document) => root.querySelector(selector);

const config = window.FARSHORE_WECHAT || {};
const params = new URLSearchParams(window.location.search);
const code = params.get('code');
const state = params.get('state');
const savedState = sessionStorage.getItem('farshore_wechat_state');
const statusNode = $('#callback-status');
const progress = $('#callback-progress');
const progressText = $('#callback-progress-text');

function setState(kind, message) {
  progress.dataset.state = kind;
  progressText.textContent = message;
  if (kind === 'error') statusNode.textContent = message;
}

function fail(message) {
  setState('error', message);
}

function ready() {
  if (!code) {
    fail('未收到微信授权码，请返回登录页重新点击「微信登录」。');
    return false;
  }
  if (!savedState || !state || savedState !== state) {
    fail('授权状态校验失败，请返回登录页重新发起微信授权。');
    return false;
  }
  sessionStorage.removeItem('farshore_wechat_state');
  return true;
}

async function connect() {
  if (!ready()) return;

  setState('loading', '微信已授权，正在连接你的远岸账户…');

  try {
    const response = await fetch(config.exchangeEndpoint || '/api/auth/wechat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ code, state })
    });

    const data = await response.json().catch(() => ({}));

    if (response.ok && (data.ok || data.success || data.redirect)) {
      setState('success', '微信账号已连接，正在进入旅行手账…');
      window.setTimeout(() => {
        window.location.href = data.redirect || './index.html';
      }, 700);
      return;
    }

    if (response.status === 404 || response.status === 501) {
      fail('账号连接服务尚未接入，请配置后端接口 ' + (config.exchangeEndpoint || '/api/auth/wechat') + '。');
      return;
    }

    fail(data.message || '账号连接未完成，请稍后重试或返回使用用户名登录。');
  } catch (error) {
    fail('无法访问账号连接服务，请检查后端接口 ' + (config.exchangeEndpoint || '/api/auth/wechat') + '。');
  }
}

document.querySelectorAll('[data-back]').forEach((button) => {
  button.addEventListener('click', () => {
    if (history.length > 1) {
      history.back();
    } else {
      window.location.href = './index.html';
    }
  });
});

window.requestAnimationFrame(() => {
  document.getElementById('callback-title').focus({ preventScroll: true });
});

connect();
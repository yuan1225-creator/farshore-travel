const USERNAME_RE = /^[A-Za-z0-9_\u4e00-\u9fa5]+$/;

const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const BG_IMAGES = 38;
const BG_KEY = 'farshore_bg_index';
const bgLayer = $('#bg-layer');

function bgUrl(index) {
  const num = String(index).padStart(2, '0');
  return `./images/bg${num}.jpg`;
}

function pickBackground() {
  if (!bgLayer) return;
  let index = parseInt(localStorage.getItem(BG_KEY) || '0', 10);
  index = (index % BG_IMAGES) + 1;
  localStorage.setItem(BG_KEY, String(index));
  const img = new Image();
  img.onload = function () {
    bgLayer.style.backgroundImage = `url(${bgUrl(index)})`;
    bgLayer.classList.add('is-loaded');
  };
  img.onerror = function () {
    bgLayer.classList.add('is-loaded');
  };
  img.src = bgUrl(index);
  const next = new Image();
  next.src = bgUrl((index % BG_IMAGES) + 1);
}

const views = {
  login: $('#view-login'),
  register: $('#view-register'),
};

function setView(name, options = {}) {
  if (!views[name]) return;

  Object.entries(views).forEach(([key, node]) => {
    const active = key === name;
    node.classList.toggle('is-active', active);
    node.hidden = !active;
  });

  document.body.dataset.view = name;
  document.title = name === 'login' ? '登录 · FARSHORE 远岸' : '创建账户 · FARSHORE 远岸';

  if (name === 'register') {
    randomCaptcha();
  }

  pickBackground();

  if (options.syncHash !== false) {
    const hash = name === 'register' ? '#register' : '#login';
    if (location.hash !== hash) {
      try {
        if (options.replace) history.replaceState(null, '', hash);
        else history.pushState(null, '', hash);
      } catch (error) {
        location.hash = hash;
      }
    }
  }

  $$('.flow-nav a[data-flow]').forEach((link) => {
    const active = link.dataset.flow === name;
    if (active) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  if (options.focus !== false) {
    const title = document.getElementById(name === 'login' ? 'login-title' : 'register-title');
    window.requestAnimationFrame(() => title.focus({ preventScroll: true }));
  }
}

function fieldFor(inputId) {
  const input = document.getElementById(inputId);
  return input ? input.closest('.field') : null;
}

function markField(inputId, message) {
  const field = fieldFor(inputId);
  const input = document.getElementById(inputId);
  if (!field || !input) return !message;

  field.classList.toggle('has-error', Boolean(message));
  const slot = field.querySelector('.field-error');
  if (slot) slot.textContent = message || '';
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  return !message;
}

const rules = {
  username(value) {
    if (!value) return '请输入用户名。';
    const clean = value.trim();
    if (!clean) return '请输入用户名。';
    if (/\s/.test(clean)) return '用户名中不能包含空格。';
    if (clean.length < 3 || clean.length > 20) return '用户名需要 3–20 个字符。';
    if (!USERNAME_RE.test(clean)) return '仅支持中文、字母、数字与下划线。';
    return '';
  },
  loginUsername(value) {
    return value.trim() ? '' : '请输入用户名。';
  },
  favorite(value) {
    const clean = value.trim();
    if (!clean) return '请填写「最爱的人」。';
    if (clean.length < 2) return '至少输入 2 个字符。';
    if (clean.length > 30) return '最多输入 30 个字符。';
    return '';
  },
  password(value) {
    if (!value) return '请输入密码。';
    return value.length >= 8 ? '' : '密码至少需要 8 个字符。';
  },
  loginPassword(value) {
    return value ? '' : '请输入密码。';
  },
};

function confirmPasswordError() {
  const password = $('#reg-password').value;
  const confirm = $('#reg-confirm').value;
  if (!confirm) return '请再次输入密码。';
  return confirm === password ? '' : '两次输入的密码不一致。';
}

const CAPTCHA_CHARS = 'ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789';
const captchaNode = $('#captcha-code');
let captchaCode = '';

function randomCaptcha() {
  if (!captchaNode) return '';
  const chars = Array.from({ length: 4 }, () => CAPTCHA_CHARS[Math.floor(Math.random() * CAPTCHA_CHARS.length)]);
  captchaCode = chars.join('');
  captchaNode.replaceChildren(...chars.map((char) => {
    const span = document.createElement('span');
    span.textContent = char;
    return span;
  }));
  captchaNode.setAttribute('aria-label', '验证码 ' + chars.join(' ') + '，点击刷新');
  return captchaCode;
}

function captchaError() {
  const input = $('#reg-captcha');
  if (!input) return '';
  const value = input.value.trim();
  if (!value) return '请输入右侧显示的验证码。';
  return value === captchaCode ? '' : '验证码不正确，请刷新后重新输入。';
}

function bindLive(inputId, validate) {
  const input = document.getElementById(inputId);
  if (!input) return;
  const form = input.closest('form');
  const run = () => markField(inputId, validate());

  input.addEventListener('blur', () => {
    if (input.value.trim() || form.dataset.attempted === 'true') run();
  });

  input.addEventListener('input', () => {
    if (fieldFor(inputId)?.classList.contains('has-error')) run();
  });
}

const strength = $('#reg-strength');
const strengthText = $('#reg-strength-text');
const strengthCopy = {
  0: '至少 8 个字符，建议混合字母、数字与符号。',
  1: '强度偏弱，继续增加长度。',
  2: '强度中等，可再加入符号。',
  3: '强度良好，适合用于生产账户。',
};

function scorePassword(value) {
  if (!value) return 0;
  let score = 0;
  if (value.length >= 8) score += 1;
  if (/[A-Za-z]/.test(value) && /\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;
  if (value.length < 8) score = Math.min(score, 1);
  return Math.max(1, Math.min(3, score));
}

function renderStrength(value) {
  if (!strength || !strengthText) return;
  const level = scorePassword(value);
  strength.dataset.level = String(level);
  strengthText.textContent = strengthCopy[level];
}

function runSubmit(button, done) {
  if (button.classList.contains('is-loading')) return;
  button.classList.add('is-loading');
  button.disabled = true;
  button.setAttribute('aria-busy', 'true');

  window.setTimeout(() => {
    button.classList.remove('is-loading');
    button.disabled = false;
    button.removeAttribute('aria-busy');
    done();
  }, 1150);
}

const toast = $('#toast');
const toastText = $('.toast-text', toast);
let toastTimer = 0;

function showToast(message, type = 'success') {
  toastText.textContent = message;
  toast.classList.toggle('is-error', type === 'error');
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3800);
}

window.FARSHORE_TOAST = showToast;

$$('[data-goto]').forEach((button) => {
  button.addEventListener('click', () => setView(button.dataset.goto));
});

$$('[data-back]').forEach((button) => {
  button.addEventListener('click', () => {
    if (document.body.dataset.view === 'register') {
      setView('login', { replace: true });
      return;
    }
    if (history.length > 1) {
      history.back();
    } else {
      showToast('这里已经是入口页。');
    }
  });
});

$$('[data-toggle-password]').forEach((button) => {
  button.addEventListener('click', () => {
    const input = document.getElementById(button.dataset.togglePassword);
    if (!input) return;
    const revealing = input.type === 'password';
    input.type = revealing ? 'text' : 'password';
    button.classList.toggle('is-revealed', revealing);
    button.setAttribute('aria-pressed', String(revealing));
    button.setAttribute('aria-label', revealing ? '隐藏密码' : '显示密码');
    input.focus({ preventScroll: true });
  });
});

const actionMessages = {};

const actionUrls = {
  privacy: './privacy.html',
  terms: './terms.html',
};

$$('[data-action]').forEach((button) => {
  if (button.dataset.action === 'wechat') return;
  if (button.dataset.action === 'help') {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      const isRegister = window.location.hash === '#register';
      const url = isRegister ? button.dataset.helpRegister : button.dataset.helpLogin;
      if (url) window.location.href = url;
    });
    return;
  }
  if (actionUrls[button.dataset.action]) {
    button.addEventListener('click', (event) => {
      event.preventDefault();
      event.stopPropagation();
      window.location.href = actionUrls[button.dataset.action];
    });
    return;
  }
  button.addEventListener('click', (event) => {
    event.preventDefault();
    event.stopPropagation();
    showToast(actionMessages[button.dataset.action] || '该功能尚未接入。');
  });
});

const wechatButton = $('[data-action="wechat"]');
const wechatModal = $('#wechat-modal');
const wechatDemo = $('[data-wechat-demo]');

function openWechatModal() {
  if (!wechatModal) return;
  wechatModal.hidden = false;
  document.body.classList.add('is-modal-open');
  window.requestAnimationFrame(() => wechatDemo?.focus({ preventScroll: true }));
}

function closeWechatModal() {
  if (!wechatModal || wechatModal.hidden) return;
  wechatModal.hidden = true;
  document.body.classList.remove('is-modal-open');
  wechatButton?.focus({ preventScroll: true });
}

if (wechatButton) {
  wechatButton.addEventListener('click', (event) => {
    event.preventDefault();
    if (window.WeChatAuth && window.WeChatAuth.isConfigured()) {
      window.WeChatAuth.start();
      return;
    }
    openWechatModal();
  });
}

$$('[data-wechat-close]').forEach((button) => {
  button.addEventListener('click', closeWechatModal);
});

if (wechatModal) {
  wechatModal.addEventListener('click', (event) => {
    if (event.target === wechatModal) closeWechatModal();
  });
}

document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && wechatModal && !wechatModal.hidden) closeWechatModal();
});

if (wechatDemo) {
  wechatDemo.addEventListener('click', () => {
    if (wechatDemo.disabled) return;
    const label = $('.btn-label', wechatDemo);
    wechatDemo.disabled = true;
    wechatDemo.classList.add('is-loading');
    if (label) label.textContent = '正在连接微信…';

    window.setTimeout(() => {
      wechatDemo.disabled = false;
      wechatDemo.classList.remove('is-loading');
      if (label) label.textContent = '模拟扫码并登录';
      closeWechatModal();
      showToast('微信账号已连接（演示），正在进入「远岸」旅行手账。');
    }, 1200);
  });
}

bindLive('login-username', () => rules.loginUsername($('#login-username').value));
bindLive('login-password', () => rules.loginPassword($('#login-password').value));
bindLive('reg-username', () => rules.username($('#reg-username').value));
bindLive('reg-favorite', () => rules.favorite($('#reg-favorite').value));
bindLive('reg-password', () => rules.password($('#reg-password').value));
bindLive('reg-confirm', confirmPasswordError);
bindLive('reg-captcha', captchaError);

$('#reg-password').addEventListener('input', () => {
  renderStrength($('#reg-password').value);
  if (fieldFor('reg-confirm')?.classList.contains('has-error')) {
    markField('reg-confirm', confirmPasswordError());
  }
});

$('#reg-terms').addEventListener('change', () => {
  if (fieldFor('reg-terms')?.classList.contains('has-error')) {
    markField('reg-terms', $('#reg-terms').checked ? '' : '需要同意服务条款后才能创建账户。');
  }
});

captchaNode?.addEventListener('click', () => {
  randomCaptcha();
  const input = $('#reg-captcha');
  input.value = '';
  markField('reg-captcha', '');
  input.focus({ preventScroll: true });
});

randomCaptcha();

const loginForm = $('#login-form');
const registerForm = $('#register-form');

const IS_GITHUB_PAGES = window.location.hostname === 'yuan1225-creator.github.io';
const API_BASE = '';

const LS_KEY = 'farshore_users';
let localMode = IS_GITHUB_PAGES;

function lsRead() {
  try {
    return JSON.parse(localStorage.getItem(LS_KEY) || '[]');
  } catch {
    return [];
  }
}

function lsWrite(users) {
  localStorage.setItem(LS_KEY, JSON.stringify(users));
}

async function apiPost(endpoint, body) {
  if (window.FARSHORE_DB && window.FARSHORE_DB.ready) {
    if (endpoint === '/api/register') return window.FARSHORE_DB.register(body);
    if (endpoint === '/api/login') return window.FARSHORE_DB.login(body);
    if (endpoint === '/api/verify-identity') return window.FARSHORE_DB.verifyIdentity(body);
    if (endpoint === '/api/reset-password') return window.FARSHORE_DB.resetPassword(body);
  }
  if (localMode) {
    const users = lsRead();
    const { username, password, favorite } = body;

    if (endpoint === '/api/register') {
      if (users.find((u) => u.user === username)) {
        return { success: false, code: 'USER_EXISTS', message: '该用户名已存在，请更换。' };
      }
      users.push({ id: Date.now(), user: username, password, favorite, created_at: new Date().toISOString() });
      lsWrite(users);
      return { success: true, message: '账户创建成功。' };
    }

    if (endpoint === '/api/login') {
      const row = users.find((u) => u.user === username);
      if (!row) return { success: false, code: 'USER_NOT_FOUND', message: '账号不存在，请先注册。' };
      if (row.password !== password) return { success: false, code: 'PASSWORD_ERROR', message: '密码错误，请重试。' };
      return { success: true, message: '登录成功。' };
    }

    if (endpoint === '/api/verify-identity') {
      const row = users.find((u) => u.user === username);
      if (!row) return { success: false, code: 'USER_NOT_FOUND', message: '账号不存在。' };
      if (row.favorite !== favorite) return { success: false, code: 'FAVORIT_ERROR', message: '最爱的人验证失败。' };
      return { success: true, message: '身份验证通过。' };
    }

    if (endpoint === '/api/reset-password') {
      const row = users.find((u) => u.user === username);
      if (!row) return { success: false, code: 'USER_NOT_FOUND', message: '账号不存在。' };
      row.password = password;
      lsWrite(users);
      return { success: true, message: '密码已更新。' };
    }

    return { success: false, message: '接口不存在' };
  }

  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    if (!res.ok) throw new Error('HTTP ' + res.status);
    return await res.json();
  } catch (err) {
    localMode = true;
    return apiPost(endpoint, body);
  }
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  loginForm.dataset.attempted = 'true';

  const usernameOk = markField('login-username', rules.loginUsername($('#login-username').value));
  const passwordOk = markField('login-password', rules.loginPassword($('#login-password').value));

  if (!usernameOk || !passwordOk) {
    loginForm.querySelector('.field.has-error input')?.focus();
    return;
  }

  runSubmit($('#login-submit'), async () => {
    const result = await apiPost('/api/login', {
      username: $('#login-username').value.trim(),
      password: $('#login-password').value,
    });
    if (result.success) {
      pickBackground();
      const fsName = $('#login-username').value.trim();
      try {
        sessionStorage.setItem('farshore_user', fsName);
        localStorage.setItem('farshore_user', fsName);
        localStorage.setItem('xm3.logged', '1');
        localStorage.setItem('xm3.nick', fsName);
      } catch (e) {}
      showToast('登录成功，正在进入「巷陌」导览。');
      window.setTimeout(() => {
        window.location.href = './trails/guide.html';
      }, 1200);
    } else {
      switch (result.code) {
        case 'USER_NOT_FOUND':
          markField('login-username', '该用户名未注册，请先创建账户。');
          showToast('该用户名未注册，请先创建账户。', 'error');
          break;
        case 'PASSWORD_ERROR':
          markField('login-password', '密码错误，请重新输入。');
          showToast('密码错误，请重新输入。', 'error');
          break;
        case 'NETWORK_ERROR':
          showToast('网络连接失败，请检查网络后重试。', 'error');
          break;
        default:
          showToast(result.message || '登录失败，请稍后重试。', 'error');
      }
    }
  });
});

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  registerForm.dataset.attempted = 'true';

  const captchaMessage = captchaError();
  const checks = [
    ['reg-username', rules.username($('#reg-username').value)],
    ['reg-favorite', rules.favorite($('#reg-favorite').value)],
    ['reg-password', rules.password($('#reg-password').value)],
    ['reg-confirm', confirmPasswordError()],
    ['reg-captcha', captchaMessage],
    ['reg-terms', $('#reg-terms').checked ? '' : '需要同意服务条款后才能创建账户。'],
  ];

  let valid = true;
  checks.forEach(([id, message]) => {
    if (!markField(id, message)) valid = false;
  });

  if (!valid) {
    if (captchaMessage) {
      $('#reg-captcha').value = '';
      randomCaptcha();
    }
    registerForm.querySelector('.field.has-error input')?.focus();
    return;
  }

  const username = $('#reg-username').value.trim();
  const password = $('#reg-password').value;
  const favorite = $('#reg-favorite').value.trim();

  runSubmit($('#reg-submit'), async () => {
    const result = await apiPost('/api/register', { username, password, favorite });
    if (result.success) {
      ['reg-username', 'reg-favorite', 'reg-password', 'reg-confirm', 'reg-captcha', 'reg-terms'].forEach((id) => markField(id, ''));
      registerForm.reset();
      registerForm.dataset.attempted = 'false';
      renderStrength('');
      randomCaptcha();
      $('#login-username').value = username;
      $('#login-password').value = '';
      markField('login-username', '');
      markField('login-password', '');
      loginForm.dataset.attempted = 'false';
      setView('login', { replace: true });
      showToast('账户已创建，请使用用户名登录。');
    } else {
      switch (result.code) {
        case 'USER_EXISTS':
          markField('reg-username', '该用户名已被使用，请更换。');
          showToast('该用户名已被使用，请更换其他用户名。', 'error');
          break;
        case 'NETWORK_ERROR':
          showToast('网络连接失败，请检查网络后重试。', 'error');
          break;
        default:
          showToast(result.message || '注册失败，请稍后重试。', 'error');
      }
      randomCaptcha();
      $('#reg-captcha').value = '';
      markField('reg-captcha', '');
    }
  });
});

window.addEventListener('hashchange', () => {
  setView(location.hash === '#register' ? 'register' : 'login', { syncHash: false });
});

setView(location.hash === '#register' ? 'register' : 'login', { focus: false, syncHash: false });
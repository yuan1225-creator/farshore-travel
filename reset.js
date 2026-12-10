const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));

const form = $('#reset-form');
const guard = $('#reset-guard');
const successPanel = $('#reset-success');
const switchLine = $('#reset-switch');
const lede = $('#reset-lede');
const userLabel = $('#reset-user');
const submit = $('#reset-submit');
const passwordInput = $('#reset-password');
const confirmInput = $('#reset-confirm');
const toast = $('#toast');
const toastText = $('.toast-text', toast);
let toastTimer = 0;

const verified = sessionStorage.getItem('farshore_reset_verified') === '1';
const resetUser = sessionStorage.getItem('farshore_reset_user') || '旅行者';

if (!verified) {
  form.hidden = true;
  guard.hidden = false;
  lede.hidden = true;
  switchLine.hidden = true;
} else {
  userLabel.textContent = resetUser;
}

function showToast(message) {
  toastText.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3800);
}

function mark(input, message) {
  const field = input.closest('.field');
  field.classList.toggle('has-error', Boolean(message));
  const slot = field.querySelector('.field-error');
  if (slot) slot.textContent = message || '';
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  return !message;
}

function passwordError(value) {
  if (!value) return '请输入新密码。';
  return value.length >= 8 ? '' : '密码至少需要 8 个字符。';
}

function confirmError() {
  if (!confirmInput.value) return '请再次输入新密码。';
  return confirmInput.value === passwordInput.value ? '' : '两次输入的密码不一致。';
}

const strength = $('#reset-strength');
const strengthText = $('#reset-strength-text');
const strengthCopy = {
  0: '至少 8 个字符，建议混合字母、数字与符号。',
  1: '强度偏弱，继续增加长度。',
  2: '强度中等，可再加入符号。',
  3: '强度良好，适合用于生产账户。',
};

function renderStrength(value) {
  if (!strength || !strengthText) return;
  let score = 0;
  if (!value) score = 0;
  else {
    if (value.length >= 8) score += 1;
    if (/[A-Za-z]/.test(value) && /\d/.test(value)) score += 1;
    if (/[^A-Za-z0-9]/.test(value)) score += 1;
    if (value.length < 8) score = Math.min(score, 1);
    score = Math.max(1, Math.min(3, score));
  }
  strength.dataset.level = String(score);
  strengthText.textContent = strengthCopy[score];
}

function bindLive(input, validate) {
  input.addEventListener('blur', () => {
    if (input.value) mark(input, validate());
  });
  input.addEventListener('input', () => {
    if (input.closest('.field').classList.contains('has-error')) mark(input, validate());
  });
}

bindLive(passwordInput, () => passwordError(passwordInput.value));
bindLive(confirmInput, confirmError);

passwordInput.addEventListener('input', () => {
  renderStrength(passwordInput.value);
  if (confirmInput.closest('.field').classList.contains('has-error')) {
    mark(confirmInput, confirmError());
  }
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

const API_BASE = '';

async function apiPost(endpoint, body) {
  if (window.FARSHORE_DB && window.FARSHORE_DB.ready) {
    if (endpoint === '/api/reset-password') return window.FARSHORE_DB.resetPassword(body);
  }
  try {
    const res = await fetch(`${API_BASE}${endpoint}`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body),
    });
    return await res.json();
  } catch (err) {
    return { success: false, code: 'NETWORK_ERROR', message: '网络连接失败，请检查网络后重试。' };
  }
}

form.addEventListener('submit', async (event) => {
  event.preventDefault();
  if (!verified) return;

  const passwordOk = mark(passwordInput, passwordError(passwordInput.value));
  const confirmOk = mark(confirmInput, confirmError());

  if (!passwordOk || !confirmOk) {
    const firstInvalid = form.querySelector('.field.has-error input');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  if (submit.classList.contains('is-loading')) return;

  submit.classList.add('is-loading');
  submit.disabled = true;
  submit.setAttribute('aria-busy', 'true');

  const result = await apiPost('/api/reset-password', {
    username: resetUser,
    password: passwordInput.value,
  });

  submit.classList.remove('is-loading');
  submit.disabled = false;
  submit.removeAttribute('aria-busy');

  if (result.success) {
    sessionStorage.removeItem('farshore_reset_verified');
    sessionStorage.removeItem('farshore_reset_user');
    form.hidden = true;
    lede.hidden = true;
    switchLine.hidden = true;
    successPanel.hidden = false;
    document.getElementById('reset-title').textContent = '密码已更新';
    showToast('新密码已保存，请返回登录。');
  } else {
    showToast(result.message || '密码重置失败。');
  }
});

document.querySelectorAll('[data-back]').forEach((button) => {
  button.addEventListener('click', () => {
    if (history.length > 1) {
      history.back();
    } else {
      window.location.href = './forgot.html';
    }
  });
});

window.requestAnimationFrame(() => {
  document.getElementById('reset-title').focus({ preventScroll: true });
});
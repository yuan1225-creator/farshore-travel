const USERNAME_RE = /^[A-Za-z0-9_\u4e00-\u9fa5]+$/;

const $ = (selector, root = document) => root.querySelector(selector);

const form = $('#recovery-form');
const usernameInput = $('#recovery-username');
const favoriteInput = $('#recovery-favorite');
const submit = $('#recovery-submit');
const toast = $('#toast');
const toastText = $('.toast-text', toast);
let toastTimer = 0;

sessionStorage.removeItem('farshore_reset_verified');
sessionStorage.removeItem('farshore_reset_user');

function showToast(message) {
  toastText.textContent = message;
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3800);
}

function usernameError(value) {
  if (!value) return '请输入用户名。';
  const clean = value.trim();
  if (!clean) return '请输入用户名。';
  if (/\s/.test(clean)) return '用户名中不能包含空格。';
  if (clean.length < 3 || clean.length > 20) return '用户名需要 3–20 个字符。';
  if (!USERNAME_RE.test(clean)) return '仅支持中文、字母、数字与下划线。';
  return '';
}

function favoriteError(value) {
  const clean = value.trim();
  if (!clean) return '请填写「最爱的人」。';
  if (clean.length < 2) return '至少输入 2 个字符。';
  if (clean.length > 30) return '最多输入 30 个字符。';
  return '';
}

function mark(input, message) {
  const field = input.closest('.field');
  field.classList.toggle('has-error', Boolean(message));
  const slot = field.querySelector('.field-error');
  if (slot) slot.textContent = message || '';
  input.setAttribute('aria-invalid', message ? 'true' : 'false');
  return !message;
}

function bindLive(input, validate) {
  input.addEventListener('blur', () => {
    if (input.value.trim() || form.dataset.attempted === 'true') mark(input, validate(input.value));
  });
  input.addEventListener('input', () => {
    if (input.closest('.field').classList.contains('has-error')) mark(input, validate(input.value));
  });
}

bindLive(usernameInput, usernameError);
bindLive(favoriteInput, favoriteError);

const API_BASE = '';

async function apiPost(endpoint, body) {
  if (window.FARSHORE_DB && window.FARSHORE_DB.ready) {
    if (endpoint === '/api/verify-identity') return window.FARSHORE_DB.verifyIdentity(body);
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
  form.dataset.attempted = 'true';

  const usernameOk = mark(usernameInput, usernameError(usernameInput.value));
  const favoriteOk = mark(favoriteInput, favoriteError(favoriteInput.value));

  if (!usernameOk || !favoriteOk) {
    const firstInvalid = form.querySelector('.field.has-error input');
    if (firstInvalid) firstInvalid.focus();
    return;
  }

  if (submit.classList.contains('is-loading')) return;

  const username = usernameInput.value.trim();
  const favorite = favoriteInput.value.trim();
  submit.classList.add('is-loading');
  submit.disabled = true;
  submit.setAttribute('aria-busy', 'true');

  const result = await apiPost('/api/verify-identity', { username, favorite });

  submit.classList.remove('is-loading');
  submit.disabled = false;
  submit.removeAttribute('aria-busy');

  if (result.success) {
    sessionStorage.setItem('farshore_reset_verified', '1');
    sessionStorage.setItem('farshore_reset_user', username);
    showToast('身份验证通过，正在进入下一步。');
    window.setTimeout(() => {
      window.location.href = './reset.html';
    }, 350);
  } else {
    showToast(result.message || '身份验证失败。');
  }
});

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
  document.getElementById('recovery-title').focus({ preventScroll: true });
});
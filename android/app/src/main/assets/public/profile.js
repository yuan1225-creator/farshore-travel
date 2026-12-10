const $ = (selector) => document.querySelector(selector);
const DB = window.FARSHORE_DB;

const toast = $('#toast');
const toastText = $('.toast-text');
let toastTimer = 0;

function showToast(message, type = 'success') {
  if (!toast || !toastText) return;
  toastText.textContent = message;
  toast.classList.toggle('is-error', type === 'error');
  toast.classList.add('is-visible');
  window.clearTimeout(toastTimer);
  toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 3600);
}

function currentUser() {
  try {
    return sessionStorage.getItem('farshore_user') || localStorage.getItem('farshore_user') || '';
  } catch (e) {
    return '';
  }
}

const user = currentUser();
if (!user) {
  window.location.href = './index.html';
}

const avatarImg = $('#avatar-img');
const avatarInput = $('#avatar-input');
const checkinInput = $('#checkin-input');
const checkinGrid = $('#checkin-grid');
const narrInput = $('#narr-input');
const narrList = $('#narr-list');

function ext(file) {
  const name = (file && file.name) || '';
  const dot = name.lastIndexOf('.');
  if (dot < 0) return 'bin';
  return name.slice(dot + 1).toLowerCase();
}

function uniquePath(folder, file) {
  const rand = Math.random().toString(36).slice(2, 8);
  return folder + '/' + Date.now() + '-' + rand + '.' + ext(file);
}

function escapeHtml(text) {
  return String(text || '').replace(/[&<>"']/g, (ch) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;',
  }[ch]));
}

async function loadProfile() {
  if (!DB || !DB.ready) return;
  $('#profile-user').textContent = user;
  const res = await DB.getProfile(user);
  if (res.success && res.data && res.data.avatar_url) {
    avatarImg.src = res.data.avatar_url;
    avatarImg.classList.add('has-image');
  }
}

avatarInput.addEventListener('change', async () => {
  const file = avatarInput.files && avatarInput.files[0];
  if (!file) return;
  showToast('正在上传头像…');
  const up = await DB.uploadFile('media', uniquePath('avatars/' + user, file), file);
  if (!up.success) {
    showToast(up.message || '头像上传失败。', 'error');
    return;
  }
  const saved = await DB.updateAvatar(user, up.url);
  if (!saved.success) {
    showToast('头像已上传，但保存失败。', 'error');
    return;
  }
  avatarImg.src = up.url;
  avatarImg.classList.add('has-image');
  showToast('头像已更新。');
  avatarInput.value = '';
});

async function loadCheckins() {
  if (!DB || !DB.ready) return;
  const res = await DB.listCheckins(user);
  const items = res.data || [];
  if (!items.length) {
    checkinGrid.innerHTML = '<p class="media-empty">还没有照片，上传第一张旅拍吧。</p>';
    return;
  }
  checkinGrid.innerHTML = items.map((item) => (
    '<figure class="media-item">' +
      '<img loading="lazy" src="' + escapeHtml(item.photo_url) + '" alt="' + escapeHtml(item.caption || '旅拍') + '">' +
      '<figcaption>' +
        '<strong>' + escapeHtml(item.city || '旅行') + '</strong>' +
        '<span>' + escapeHtml(item.caption || '') + '</span>' +
      '</figcaption>' +
    '</figure>'
  )).join('');
}

checkinInput.addEventListener('change', async () => {
  const file = checkinInput.files && checkinInput.files[0];
  if (!file) return;
  showToast('正在上传照片…');
  const up = await DB.uploadFile('media', uniquePath('checkins/' + user, file), file);
  if (!up.success) {
    showToast(up.message || '照片上传失败。', 'error');
    return;
  }
  const saved = await DB.addCheckin({
    username: user,
    caption: $('#checkin-caption').value.trim(),
    city: $('#checkin-city').value.trim(),
    photo_url: up.url,
  });
  if (!saved.success) {
    showToast('照片已上传，但记录失败。', 'error');
    return;
  }
  $('#checkin-caption').value = '';
  checkinInput.value = '';
  showToast('打卡成功，已加入足迹。');
  loadCheckins();
});

async function loadNarrations() {
  if (!DB || !DB.ready) return;
  const res = await DB.listNarrations();
  const items = res.data || [];
  if (!items.length) {
    narrList.innerHTML = '<p class="media-empty">还没有讲解音频，上传一段试试。</p>';
    return;
  }
  narrList.innerHTML = items.map((item) => (
    '<div class="media-row">' +
      '<div class="media-row-info"><strong>' + escapeHtml(item.title || '讲解') + '</strong>' +
      '<span>' + escapeHtml(item.site || '') + '</span></div>' +
      '<audio controls preload="none" src="' + escapeHtml(item.audio_url) + '"></audio>' +
    '</div>'
  )).join('');
}

narrInput.addEventListener('change', async () => {
  const file = narrInput.files && narrInput.files[0];
  if (!file) return;
  const site = $('#narr-site').value.trim();
  if (!site) {
    showToast('请先填写街区名称。', 'error');
    narrInput.value = '';
    return;
  }
  showToast('正在上传音频…');
  const up = await DB.uploadFile('media', uniquePath('audio/' + site, file), file);
  if (!up.success) {
    showToast(up.message || '音频上传失败。', 'error');
    return;
  }
  const saved = await DB.addNarration({
    site,
    title: $('#narr-title').value.trim(),
    audio_url: up.url,
  });
  if (!saved.success) {
    showToast('音频已上传，但记录失败。', 'error');
    return;
  }
  $('#narr-title').value = '';
  narrInput.value = '';
  showToast('讲解音频已发布。');
  loadNarrations();
});

if (DB && DB.ready) {
  loadProfile();
  loadCheckins();
  loadNarrations();
} else {
  showToast('存储服务未配置。', 'error');
}

window.requestAnimationFrame(() => {
  const title = $('#profile-title');
  if (title) title.focus({ preventScroll: true });
});
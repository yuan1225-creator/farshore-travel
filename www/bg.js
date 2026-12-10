const BG_IMAGES = 38;
const BG_KEY = 'farshore_bg_index';

function getNextBgIndex() {
  let index = parseInt(localStorage.getItem(BG_KEY) || '0', 10);
  index = (index % BG_IMAGES) + 1;
  localStorage.setItem(BG_KEY, String(index));
  return index;
}

function bgUrl(index) {
  const num = String(index).padStart(2, '0');
  return './images/bg' + num + '.jpg';
}

function applyBackground() {
  const bgLayer = document.getElementById('bg-layer');
  if (!bgLayer) return;
  const index = getNextBgIndex();
  const img = new Image();
  img.onload = function () {
    bgLayer.style.backgroundImage = 'url(' + bgUrl(index) + ')';
    bgLayer.classList.add('is-loaded');
  };
  img.onerror = function () {
    bgLayer.classList.add('is-loaded');
  };
  img.src = bgUrl(index);
  const next = new Image();
  next.src = bgUrl((index % BG_IMAGES) + 1);
}

applyBackground();
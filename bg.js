const BG_IMAGES = 38;
const BG_KEY = 'farshore_bg_index';

function getNextBgIndex() {
  let index = parseInt(localStorage.getItem(BG_KEY) || '0', 10);
  index = (index % BG_IMAGES) + 1;
  localStorage.setItem(BG_KEY, String(index));
  return index;
}

function applyBackground() {
  const bgLayer = document.getElementById('bg-layer');
  if (!bgLayer) return;
  const index = getNextBgIndex();
  const num = String(index).padStart(2, '0');
  bgLayer.style.backgroundImage = `url('./images/bg${num}.jpg')`;
}

applyBackground();

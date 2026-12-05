const BG_IMAGES = 38;

function pickRandomBackground() {
  const bgLayer = document.getElementById('bg-layer');
  if (!bgLayer) return;
  const index = Math.floor(Math.random() * BG_IMAGES) + 1;
  const num = String(index).padStart(2, '0');
  bgLayer.style.backgroundImage = `url('./images/bg${num}.jpg')`;
}

pickRandomBackground();

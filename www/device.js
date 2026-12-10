(function () {
  const root = document.documentElement;

  if (window.self !== window.top) {
    root.classList.add('is-embedded');
    return;
  }

  const overlay = document.querySelector('[data-device-overlay]');
  const frame = overlay ? overlay.querySelector('[data-device-frame]') : null;
  const buttons = Array.from(document.querySelectorAll('.device-switch [data-device]'));
  const switchContainers = Array.from(document.querySelectorAll('.device-switch'));

  const isMobile = window.innerWidth <= 900 ||
    /Android|iPhone|iPad|iPod|Mobile|Windows Phone/i.test(navigator.userAgent);

  if (isMobile) {
    root.classList.add('is-mobile-device');
    switchContainers.forEach((el) => { el.style.display = 'none'; });
    buttons.forEach((button) => {
      if (button.dataset.device === 'mobile') {
        button.classList.add('is-active');
        button.setAttribute('aria-pressed', 'true');
      } else {
        button.classList.remove('is-active');
        button.setAttribute('aria-pressed', 'false');
      }
    });
  } else {
    root.classList.add('is-desktop-device');
    buttons.forEach((button) => {
      if (button.dataset.device === 'desktop') {
        button.classList.add('is-active');
        button.setAttribute('aria-pressed', 'true');
      } else {
        button.classList.remove('is-active');
        button.setAttribute('aria-pressed', 'false');
      }
    });
  }

  function setPressed(device) {
    buttons.forEach((button) => {
      const active = button.dataset.device === device;
      button.classList.toggle('is-active', active);
      button.setAttribute('aria-pressed', String(active));
    });
  }

  function openMobile() {
    if (!overlay || !frame) return;
    if (overlay.hidden) {
      frame.src = window.location.href;
      overlay.hidden = false;
      document.body.classList.add('is-previewing');
    }
    setPressed('mobile');
    window.requestAnimationFrame(() => {
      overlay.querySelector('[data-device-close]')?.focus({ preventScroll: true });
    });
  }

  function closeMobile() {
    if (!overlay) return;
    if (!overlay.hidden) {
      overlay.hidden = true;
      if (frame) frame.src = 'about:blank';
      document.body.classList.remove('is-previewing');
    }
    setPressed('desktop');
  }

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      if (button.dataset.device === 'mobile') openMobile();
      else closeMobile();
    });
  });

  if (overlay) {
    overlay.querySelectorAll('[data-device-close]').forEach((button) => {
      button.addEventListener('click', closeMobile);
    });

    overlay.addEventListener('click', (event) => {
      if (event.target === overlay) closeMobile();
    });
  }

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && overlay && !overlay.hidden) closeMobile();
  });
})();

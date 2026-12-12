const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const siteNav = document.querySelector('.site-nav');

function updateNavigation() {
  siteNav.classList.toggle('is-scrolled', window.scrollY > 8);
}

updateNavigation();
addEventListener('scroll', updateNavigation, { passive: true });
addEventListener('pageshow', updateNavigation);

for (const area of document.querySelectorAll('.magnetic-button-area')) {
  const setup = area.querySelector('.magnetic-button');

  area.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;

    const anchor = area.getBoundingClientRect();
    const scale = anchor.width / area.offsetWidth;
    const dx = (event.clientX - anchor.left - anchor.width / 2) / scale;
    const dy = (event.clientY - anchor.top - anchor.height / 2) / scale;
    const pull = Math.min(.24, 8 / Math.max(Math.hypot(dx, dy), 1));
    setup.style.setProperty('--setup-x', dx * pull + 'px');
    setup.style.setProperty('--setup-y', dy * pull + 'px');

  }, { passive: true });

  function resetPosition() {
    setup.style.removeProperty('--setup-x');
    setup.style.removeProperty('--setup-y');
  }


  area.addEventListener('pointerleave', resetPosition);
  area.addEventListener('pointercancel', resetPosition);
  setup.addEventListener('focus', () => {
    if (setup.matches(':focus-visible')) resetPosition();
  });
  reducedMotion.addEventListener('change', resetPosition);
}

for (const button of document.querySelectorAll('.pointer-glow')) {
  button.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;

    const bounds = button.getBoundingClientRect();
    button.style.setProperty('--setup-glow-x', (event.clientX - bounds.left) / bounds.width * 100 + '%');
    button.style.setProperty('--setup-glow-y', (event.clientY - bounds.top) / bounds.height * 100 + '%');
  }, { passive: true });

  function centerGlow() {
    button.style.removeProperty('--setup-glow-x');
    button.style.removeProperty('--setup-glow-y');
  }

  button.addEventListener('focus', () => {
    if (button.matches(':focus-visible')) centerGlow();
  });
  reducedMotion.addEventListener('change', centerGlow);
}

for (const brand of document.querySelectorAll('.hero-brand')) {
  const label = brand.textContent.trim();
  const letters = Array.from(label, (letter) => {
    const glyph = document.createElement('span');
    glyph.className = 'hero-brand-letter';
    glyph.dataset.letter = letter;
    glyph.textContent = letter;
    glyph.setAttribute('aria-hidden', 'true');
    return glyph;
  });

  brand.setAttribute('role', 'img');
  brand.setAttribute('aria-label', label);
  brand.replaceChildren(...letters);

  let frame = 0;
  let pointer;
  function updateLetters() {
    frame = 0;
    const bounds = brand.getBoundingClientRect();
    const scale = bounds.height / brand.offsetHeight;
    const fontSize = parseFloat(getComputedStyle(brand).fontSize);
    const radius = fontSize * scale * 1.4;
    const positions = letters.map((letter) => letter.getBoundingClientRect());
    for (const [index, letter] of letters.entries()) {
      const box = positions[index];
      const dx = pointer.clientX - (box.left + box.width / 2);
      const dy = pointer.clientY - (box.top + box.height / 2);
      const distance = Math.hypot(dx, dy);
      const strength = Math.max(0, 1 - (distance / radius) ** 2) ** 2;
      const shift = Math.min(.85 / scale, fontSize * .17 / Math.max(distance, box.width * .25)) * strength;
      letter.style.setProperty('--letter-x', dx * shift + 'px');
      letter.style.setProperty('--letter-y', dy * shift + 'px');
      letter.style.setProperty('--letter-weight', 500 + 190 * strength);
      letter.style.setProperty('--letter-opacity', .8 + .2 * strength);
    }
  }

  function resetLetters() {
    cancelAnimationFrame(frame);
    frame = 0;
    for (const letter of letters) {
      letter.style.removeProperty('--letter-x');
      letter.style.removeProperty('--letter-y');
      letter.style.removeProperty('--letter-weight');
      letter.style.removeProperty('--letter-opacity');
    }
  }

  brand.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;
    pointer = event;
    if (!frame) frame = requestAnimationFrame(updateLetters);
  }, { passive: true });
  brand.addEventListener('pointerleave', resetLetters);
  brand.addEventListener('pointercancel', resetLetters);
  reducedMotion.addEventListener('change', resetLetters);
}

for (const card of document.querySelectorAll('.feature')) {
  const stack = card.querySelector('.visual-stack');
  const image = card.querySelector('.data-preview');
  if (!stack && !image) continue;

  if (stack) {
    const depths = [-.48, -.22, .05, .34, .57, .82];
    for (const [index, pane] of [...stack.children].entries()) {
      pane.style.setProperty('--pane-depth', depths[index]);
    }
  }

  function reset() {
    card.classList.remove('is-tracking-depth');
    for (const property of ['--pointer-x', '--pointer-y', '--image-tilt-x', '--image-tilt-y']) {
      card.style.removeProperty(property);
    }
  }

  card.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || reducedMotion.matches) return;
    card.classList.add('is-tracking-depth');
    const bounds = card.getBoundingClientRect();
    const x = (event.clientX - bounds.left) / bounds.width * 2 - 1;
    const y = (event.clientY - bounds.top) / bounds.height * 2 - 1;

    card.style.setProperty('--pointer-x', x * 18 + 'px');
    card.style.setProperty('--pointer-y', y * (stack ? 13 : 14) + 'px');
    if (image) {
      card.style.setProperty('--image-tilt-x', y * -4 + 'deg');
      card.style.setProperty('--image-tilt-y', x * 6 + 'deg');
    }
  });
  card.addEventListener('pointerleave', reset);
  card.addEventListener('pointercancel', reset);
  reducedMotion.addEventListener('change', reset);
}

for (const track of document.querySelectorAll('.ai-logo-track')) {
  const card = track.closest('.feature');

  function setLogoRate(rate) {
    const loop = track.getAnimations().find((animation) => animation.animationName === 'ai-logo-loop');
    loop?.updatePlaybackRate(rate);
  }

  card.addEventListener('pointerenter', (event) => {
    if (event.pointerType !== 'touch' && !reducedMotion.matches) setLogoRate(.75);
  });
  card.addEventListener('pointerleave', () => setLogoRate(1));
  card.addEventListener('pointercancel', () => setLogoRate(1));
  reducedMotion.addEventListener('change', () => {
    if (!reducedMotion.matches && card.matches(':hover') && matchMedia('(hover: hover)').matches) {
      setLogoRate(.75);
    }
  });
}

for (const panel of document.querySelectorAll('.control-demo')) {
  const tiles = [...panel.querySelectorAll('.control-demo-tile')];
  let hovered = null;

  function showHover(target, positions = []) {
    if (hovered === target) return;
    hovered = target;
    const focus = positions.find((position) => position.tile === target);
    for (const tile of tiles) {
      tile.classList.toggle('is-hovered', tile === target);
      tile.style.removeProperty('--push-x');
      tile.style.removeProperty('--push-y');
    }
    if (!focus || reducedMotion.matches) return;
    for (const other of positions) {
      if (other === focus) continue;
      const gapX = Math.max(focus.left - other.right, other.left - focus.right, 0);
      const gapY = Math.max(focus.top - other.bottom, other.top - focus.bottom, 0);
      const push = Math.max(0, 1 - Math.hypot(gapX, gapY) / 100) * 7;
      const dx = (other.left + other.right - focus.left - focus.right) / 2;
      const dy = (other.top + other.bottom - focus.top - focus.bottom) / 2;
      const distance = Math.hypot(dx, dy);
      other.tile.style.setProperty('--push-x', push * dx / distance + 'px');
      other.tile.style.setProperty('--push-y', push * dy / distance + 'px');
    }
  }

  panel.addEventListener('pointermove', (event) => {
    if (event.pointerType === 'touch' || event.buttons) return;
    const bounds = panel.getBoundingClientRect();
    const x = (event.clientX - bounds.left) * panel.offsetWidth / bounds.width;
    const y = (event.clientY - bounds.top) * panel.offsetHeight / bounds.height;
    // Use the layout boxes so translated tiles cannot feed back into hit testing.
    const positions = tiles.map((tile) => {
      const left = tile.offsetLeft;
      const top = tile.parentElement.offsetTop + tile.offsetTop;
      return { tile, left, top, right: left + tile.offsetWidth, bottom: top + tile.offsetHeight };
    });
    const hit = positions.find((p) => x >= p.left && x <= p.right && y >= p.top && y <= p.bottom);
    showHover(hit?.tile ?? null, positions);
  });
  panel.addEventListener('pointerleave', () => showHover(null));
  panel.addEventListener('pointercancel', () => showHover(null));
  reducedMotion.addEventListener('change', () => showHover(null));
}

for (const button of document.querySelectorAll('button.control-demo-tile')) {
  let releaseTimer;
  function press() {
    clearTimeout(releaseTimer);
    button.classList.add('is-pressed');
  }
  function release() {
    clearTimeout(releaseTimer);
    releaseTimer = setTimeout(() => button.classList.remove('is-pressed'), 120);
  }
  button.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return;
    press();
    button.setPointerCapture(event.pointerId);
  });
  button.addEventListener('pointerup', release);
  button.addEventListener('pointercancel', release);
  button.addEventListener('lostpointercapture', release);
  button.addEventListener('click', (event) => {
    if (event.detail === 0) {
      press();
      release();
    }
    if (!button.hasAttribute('aria-pressed')) return;
    const enabled = button.getAttribute('aria-pressed') !== 'true';
    button.setAttribute('aria-pressed', String(enabled));
    button.querySelector('.control-demo-icon').classList.toggle('on', enabled);
    button.querySelector('small').textContent = enabled ? '开启' : '关闭';
  });
}

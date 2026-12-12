(() => {
  // Fade the ends back to the same hero frame. A mask on the carousel itself
  // establishes a backdrop root and prevents its glass from sampling the hero.
  const row = document.querySelector('#n5130-31853 > .carousel');
  const source = window.ehomeweiHeroSurface;
  const overlay = document.createElement('canvas');
  overlay.className = 'carousel-edge-fade';
  overlay.setAttribute('aria-hidden', 'true');
  const context = overlay.getContext('2d');
  if (!context) return;
  row.prepend(overlay);
  let sample;
  let edgeMask;

  function measure() {
    const bounds = row.getBoundingClientRect();
    const hero = source.getBoundingClientRect();
    if (!bounds.width || !hero.width || !hero.height) {
      sample = null;
      return;
    }
    const scaleX = source.width / hero.width;
    const scaleY = source.height / hero.height;
    sample = [
      (bounds.left - hero.left) * scaleX,
      (bounds.top - hero.top) * scaleY,
      bounds.width * scaleX,
      bounds.height * scaleY
    ];
    overlay.width = Math.max(1, Math.round(sample[2]));
    overlay.height = Math.max(1, Math.round(sample[3]));
    edgeMask = context.createLinearGradient(0, 0, overlay.width, 0);
    // Keep the track's clipping edge underneath the fully opaque background.
    const cover = Math.max(8 / row.offsetWidth, 3 / overlay.width);
    edgeMask.addColorStop(0, '#000');
    edgeMask.addColorStop(cover, '#000');
    edgeMask.addColorStop(.12, 'transparent');
    edgeMask.addColorStop(.88, 'transparent');
    edgeMask.addColorStop(1 - cover, '#000');
    edgeMask.addColorStop(1, '#000');
  }

  function paint() {
    if (!sample) return;
    const { width, height } = overlay;
    context.globalCompositeOperation = 'copy';
    context.drawImage(source, ...sample, 0, 0, width, height);
    const heroOpacity = Number(getComputedStyle(source).opacity);
    if (heroOpacity < 1) {
      context.globalCompositeOperation = 'source-over';
      context.fillStyle = "rgba(0, 0, 0, " + (1 - heroOpacity) + ")";
      context.fillRect(0, 0, width, height);
    }
    context.globalCompositeOperation = 'destination-in';
    context.fillStyle = edgeMask;
    context.fillRect(0, 0, width, height);
  }

  const observer = new ResizeObserver(() => {
    measure();
    paint();
  });
  observer.observe(row);
  observer.observe(source);
  addEventListener('resize', measure);
  addEventListener('hero-light-frame', paint);
  source.addEventListener('animationend', paint);
})();

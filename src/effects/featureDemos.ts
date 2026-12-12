export function navigation(signal: AbortSignal) {
  const siteNav = document.querySelector<HTMLElement>('.site-nav')!

  function updateNavigation() {
    siteNav.classList.toggle('is-scrolled', window.scrollY > 8)
  }

  updateNavigation()
  addEventListener('scroll', updateNavigation, { passive: true, signal })
  addEventListener('pageshow', updateNavigation, { signal })
}
export function buttons(signal: AbortSignal) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  for (const area of document.querySelectorAll<HTMLElement>('.magnetic-button-area')) {
    const setup = area.querySelector<HTMLElement>('.magnetic-button')!

    area.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch' || reducedMotion.matches) return

        const anchor = area.getBoundingClientRect()
        const scale = anchor.width / area.offsetWidth
        const dx = (event.clientX - anchor.left - anchor.width / 2) / scale
        const dy = (event.clientY - anchor.top - anchor.height / 2) / scale
        const pull = Math.min(0.24, 8 / Math.max(Math.hypot(dx, dy), 1))
        setup.style.setProperty('--setup-x', dx * pull + 'px')
        setup.style.setProperty('--setup-y', dy * pull + 'px')
      },
      { passive: true, signal },
    )

    function resetPosition() {
      setup.style.removeProperty('--setup-x')
      setup.style.removeProperty('--setup-y')
    }

    area.addEventListener('pointerleave', resetPosition, { signal })
    area.addEventListener('pointercancel', resetPosition, { signal })
    setup.addEventListener(
      'focus',
      () => {
        if (setup.matches(':focus-visible')) resetPosition()
      },
      { signal },
    )
    reducedMotion.addEventListener('change', resetPosition, { signal })
  }

  for (const button of document.querySelectorAll<HTMLElement>('.pointer-glow')) {
    button.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch' || reducedMotion.matches) return

        const bounds = button.getBoundingClientRect()
        button.style.setProperty(
          '--setup-glow-x',
          ((event.clientX - bounds.left) / bounds.width) * 100 + '%',
        )
        button.style.setProperty(
          '--setup-glow-y',
          ((event.clientY - bounds.top) / bounds.height) * 100 + '%',
        )
      },
      { passive: true, signal },
    )

    function centerGlow() {
      button.style.removeProperty('--setup-glow-x')
      button.style.removeProperty('--setup-glow-y')
    }

    button.addEventListener(
      'focus',
      () => {
        if (button.matches(':focus-visible')) centerGlow()
      },
      { signal },
    )
    reducedMotion.addEventListener('change', centerGlow, { signal })
  }
}
export function brandLetters(signal: AbortSignal) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  for (const brand of document.querySelectorAll<HTMLElement>('.hero-brand')) {
    const label = (brand.textContent ?? '').trim()
    const letters = Array.from(label, (letter) => {
      const glyph = document.createElement('span')
      glyph.className = 'hero-brand-letter'
      glyph.dataset.letter = letter
      glyph.textContent = letter
      glyph.setAttribute('aria-hidden', 'true')
      return glyph
    })

    brand.setAttribute('role', 'img')
    brand.setAttribute('aria-label', label)
    brand.replaceChildren(...letters)

    let frame = 0
    signal.addEventListener(
      'abort',
      () => {
        cancelAnimationFrame(frame)
        brand.textContent = label
      },
      { once: true },
    )
    let pointer: PointerEvent
    function updateLetters() {
      frame = 0
      const bounds = brand.getBoundingClientRect()
      const scale = bounds.height / brand.offsetHeight
      const fontSize = parseFloat(getComputedStyle(brand).fontSize)
      const radius = fontSize * scale * 1.4
      const positions = letters.map((letter) => letter.getBoundingClientRect())
      for (const [index, letter] of letters.entries()) {
        const box = positions[index]
        const dx = pointer.clientX - (box.left + box.width / 2)
        const dy = pointer.clientY - (box.top + box.height / 2)
        const distance = Math.hypot(dx, dy)
        const strength = Math.max(0, 1 - (distance / radius) ** 2) ** 2
        const shift =
          Math.min(0.85 / scale, (fontSize * 0.17) / Math.max(distance, box.width * 0.25)) *
          strength
        letter.style.setProperty('--letter-x', dx * shift + 'px')
        letter.style.setProperty('--letter-y', dy * shift + 'px')
        letter.style.setProperty('--letter-weight', String(500 + 190 * strength))
        letter.style.setProperty('--letter-opacity', String(0.8 + 0.2 * strength))
      }
    }

    function resetLetters() {
      cancelAnimationFrame(frame)
      frame = 0
      for (const letter of letters) {
        letter.style.removeProperty('--letter-x')
        letter.style.removeProperty('--letter-y')
        letter.style.removeProperty('--letter-weight')
        letter.style.removeProperty('--letter-opacity')
      }
    }

    brand.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch' || reducedMotion.matches) return
        pointer = event
        if (!frame) frame = requestAnimationFrame(updateLetters)
      },
      { passive: true, signal },
    )
    brand.addEventListener('pointerleave', resetLetters, { signal })
    brand.addEventListener('pointercancel', resetLetters, { signal })
    reducedMotion.addEventListener('change', resetLetters, { signal })
  }
}
export function cardDepth(signal: AbortSignal) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  for (const card of document.querySelectorAll<HTMLElement>('.feature')) {
    const stack = card.querySelector<HTMLElement>('.visual-stack')
    const image = card.querySelector<HTMLElement>('.data-preview')
    if (!stack && !image) continue

    if (stack) {
      const depths = [-0.48, -0.22, 0.05, 0.34, 0.57, 0.82]
      for (const [index, pane] of [...stack.children].entries()) {
        ;(pane as HTMLElement).style.setProperty('--pane-depth', String(depths[index]))
      }
    }

    function reset() {
      card.classList.remove('is-tracking-depth')
      for (const property of ['--pointer-x', '--pointer-y', '--image-tilt-x', '--image-tilt-y']) {
        card.style.removeProperty(property)
      }
    }

    card.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch' || reducedMotion.matches) return
        card.classList.add('is-tracking-depth')
        const bounds = card.getBoundingClientRect()
        const x = ((event.clientX - bounds.left) / bounds.width) * 2 - 1
        const y = ((event.clientY - bounds.top) / bounds.height) * 2 - 1

        card.style.setProperty('--pointer-x', x * 18 + 'px')
        card.style.setProperty('--pointer-y', y * (stack ? 13 : 14) + 'px')
        if (image) {
          card.style.setProperty('--image-tilt-x', y * -4 + 'deg')
          card.style.setProperty('--image-tilt-y', x * 6 + 'deg')
        }
      },
      { signal },
    )
    card.addEventListener('pointerleave', reset, { signal })
    card.addEventListener('pointercancel', reset, { signal })
    reducedMotion.addEventListener('change', reset, { signal })
  }
}
export function logoRate(signal: AbortSignal) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  for (const track of document.querySelectorAll<HTMLElement>('.ai-logo-track')) {
    const card = track.closest<HTMLElement>('.feature')!

    function setLogoRate(rate: number) {
      const loop = track
        .getAnimations()
        .find(
          (animation) =>
            animation instanceof CSSAnimation && animation.animationName === 'ai-logo-loop',
        )
      loop?.updatePlaybackRate(rate)
    }

    card.addEventListener(
      'pointerenter',
      (event) => {
        if (event.pointerType !== 'touch' && !reducedMotion.matches) setLogoRate(0.75)
      },
      { signal },
    )
    card.addEventListener('pointerleave', () => setLogoRate(1), { signal })
    card.addEventListener('pointercancel', () => setLogoRate(1), { signal })
    reducedMotion.addEventListener(
      'change',
      () => {
        if (
          !reducedMotion.matches &&
          card.matches(':hover') &&
          matchMedia('(hover: hover)').matches
        ) {
          setLogoRate(0.75)
        }
      },
      { signal },
    )
  }
}
export function controlTiles(signal: AbortSignal) {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)')
  for (const panel of document.querySelectorAll<HTMLElement>('.control-demo')) {
    const tiles = [...panel.querySelectorAll<HTMLElement>('.control-demo-tile')]
    let hovered: HTMLElement | null = null

    function showHover(
      target: HTMLElement | null,
      positions: {
        tile: HTMLElement
        left: number
        right: number
        top: number
        bottom: number
      }[] = [],
    ) {
      if (hovered === target) return
      hovered = target
      const focus = positions.find((position) => position.tile === target)
      for (const tile of tiles) {
        tile.classList.toggle('is-hovered', tile === target)
        tile.style.removeProperty('--push-x')
        tile.style.removeProperty('--push-y')
      }
      if (!focus || reducedMotion.matches) return
      for (const other of positions) {
        if (other === focus) continue
        const gapX = Math.max(focus.left - other.right, other.left - focus.right, 0)
        const gapY = Math.max(focus.top - other.bottom, other.top - focus.bottom, 0)
        const push = Math.max(0, 1 - Math.hypot(gapX, gapY) / 100) * 7
        const dx = (other.left + other.right - focus.left - focus.right) / 2
        const dy = (other.top + other.bottom - focus.top - focus.bottom) / 2
        const distance = Math.hypot(dx, dy)
        other.tile.style.setProperty('--push-x', (push * dx) / distance + 'px')
        other.tile.style.setProperty('--push-y', (push * dy) / distance + 'px')
      }
    }

    panel.addEventListener(
      'pointermove',
      (event) => {
        if (event.pointerType === 'touch' || event.buttons) return
        const bounds = panel.getBoundingClientRect()
        const x = ((event.clientX - bounds.left) * panel.offsetWidth) / bounds.width
        const y = ((event.clientY - bounds.top) * panel.offsetHeight) / bounds.height
        // Use the layout boxes so translated tiles cannot feed back into hit testing.
        const positions = tiles.map((tile) => {
          const left = tile.offsetLeft
          const top = tile.parentElement!.offsetTop + tile.offsetTop
          return {
            tile,
            left,
            top,
            right: left + tile.offsetWidth,
            bottom: top + tile.offsetHeight,
          }
        })
        const hit = positions.find(
          (p) => x >= p.left && x <= p.right && y >= p.top && y <= p.bottom,
        )
        showHover(hit?.tile ?? null, positions)
      },
      { signal },
    )
    panel.addEventListener('pointerleave', () => showHover(null), { signal })
    panel.addEventListener('pointercancel', () => showHover(null), { signal })
    reducedMotion.addEventListener('change', () => showHover(null), { signal })
  }

  for (const button of document.querySelectorAll<HTMLElement>('button.control-demo-tile')) {
    let releaseTimer: number | undefined
    signal.addEventListener('abort', () => clearTimeout(releaseTimer), { once: true })
    function press() {
      clearTimeout(releaseTimer)
      button.classList.add('is-pressed')
    }
    function release() {
      clearTimeout(releaseTimer)
      releaseTimer = window.setTimeout(() => button.classList.remove('is-pressed'), 120)
    }
    button.addEventListener(
      'pointerdown',
      (event) => {
        if (event.button !== 0) return
        press()
        button.setPointerCapture(event.pointerId)
      },
      { signal },
    )
    button.addEventListener('pointerup', release, { signal })
    button.addEventListener('pointercancel', release, { signal })
    button.addEventListener('lostpointercapture', release, { signal })
    button.addEventListener(
      'click',
      (event: MouseEvent) => {
        if (event.detail === 0) {
          press()
          release()
        }
        if (!button.hasAttribute('aria-pressed')) return
        const enabled = button.getAttribute('aria-pressed') !== 'true'
        button.setAttribute('aria-pressed', String(enabled))
        button.querySelector<HTMLElement>('.control-demo-icon')!.classList.toggle('on', enabled)
        button.querySelector<HTMLElement>('small')!.textContent = enabled ? '开启' : '关闭'
      },
      { signal },
    )
  }
}

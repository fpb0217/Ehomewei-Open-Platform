import { onMounted, onBeforeUnmount } from 'vue'
export function scaleFor(width: number) {
  return Math.min(width * 0.94, 1680) / 1920
}
export function useLayout() {
  function resize() {
    const scale = scaleFor(document.documentElement.clientWidth)
    const stage = document.querySelector<HTMLElement>('.stage')!
    stage.style.zoom = String(scale)
    document.documentElement.style.setProperty('--website-scale', String(scale))
    document
      .getElementById('n5130-31853')!
      .style.setProperty('--hero-width', document.documentElement.clientWidth / scale + 'px')
    for (const shell of document.querySelectorAll<HTMLElement>('.feature-shell')) {
      const child = shell.firstElementChild
      if (child instanceof HTMLElement)
        child.style.transform = 'scale(' + shell.clientWidth / 600 + ')'
    }
  }
  onMounted(() => {
    resize()
    window.addEventListener('resize', resize)
  })
  onBeforeUnmount(() => {
    window.removeEventListener('resize', resize)
    document.documentElement.style.removeProperty('--website-scale')
  })
}

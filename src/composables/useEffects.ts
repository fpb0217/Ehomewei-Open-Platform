import { onBeforeUnmount, onMounted } from 'vue'
import { initializeHero } from '../effects/hero'
import { initializeEdges } from '../effects/carouselEdgeFade'
import {
  navigation,
  buttons,
  brandLetters,
  cardDepth,
  logoRate,
  controlTiles,
} from '../effects/featureDemos'
export function useEffects() {
  const controller = new AbortController()
  onBeforeUnmount(() => controller.abort())
  onMounted(() => {
    const { signal } = controller
    const canvas = initializeHero(signal)
    initializeEdges(canvas, signal)
    for (const start of [navigation, buttons, brandLetters, cardDepth, logoRate, controlTiles])
      start(signal)
  })
}

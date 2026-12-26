<script setup lang="ts">
import { ref } from 'vue'
import { useLocale } from '../composables/useLocale'
defineProps<{ mobile?: boolean }>()
const paused = ref(matchMedia('(prefers-reduced-motion: reduce)').matches)
const manual = ref(false)
function toggle() {
  manual.value = true
  paused.value = !paused.value
}
const { labels } = useLocale()
</script>
<template>
  <template v-if="mobile"
    ><div
      class="node carousel"
      :class="{ paused: manual && paused, 'manual-play': manual && !paused }"
      style="width: 1920px"
      role="region"
      :aria-label="labels.carousel"
      ><div class="track"><div class="set"></div><div class="set" aria-hidden="true"></div></div
      ><button
        class="pause"
        @click="toggle"
        :aria-label="paused ? labels.playCarousel : labels.pauseCarousel"
        >{{ paused ? labels.play : labels.pause }}</button
      ></div
    ></template
  >
  <template v-else
    ><div
      class="node carousel"
      :class="{ paused: manual && paused, 'manual-play': manual && !paused }"
      role="region"
      :aria-label="labels.carousel"
      ><div class="carousel-track-clip"
        ><div class="track"
          ><div class="set"></div><div class="set" aria-hidden="true"></div></div></div
      ><button
        class="pause"
        @click="toggle"
        :aria-label="paused ? labels.playCarousel : labels.pauseCarousel"
        >{{ paused ? labels.play : labels.pause }}</button
      ></div
    ></template
  >
</template>

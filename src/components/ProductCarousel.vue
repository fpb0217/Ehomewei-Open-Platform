<script setup lang="ts">
defineProps<{ mobile?: boolean }>()
import { ref } from 'vue'
const paused = ref(matchMedia('(prefers-reduced-motion: reduce)').matches)
const manual = ref(false)
function toggle() {
  manual.value = true
  paused.value = !paused.value
}
</script>
<template>
  <template v-if="mobile"
    ><div
      class="node carousel"
      :class="{ paused: manual && paused, 'manual-play': manual && !paused }"
      style="width: 1920px"
      role="region"
      aria-label="副屏组件轮播"
      ><div class="track"><div class="set"></div><div class="set" aria-hidden="true"></div></div
      ><button class="pause" @click="toggle" :aria-label="paused ? '播放轮播' : '暂停轮播'">{{
        paused ? '播放' : '暂停'
      }}</button></div
    ></template
  >
  <template v-else
    ><div
      class="node carousel"
      :class="{ paused: manual && paused, 'manual-play': manual && !paused }"
      role="region"
      aria-label="副屏组件轮播"
      ><div class="carousel-track-clip"
        ><div class="track"
          ><div class="set"></div><div class="set" aria-hidden="true"></div></div></div
      ><button class="pause" @click="toggle" :aria-label="paused ? '播放轮播' : '暂停轮播'">{{
        paused ? '播放' : '暂停'
      }}</button></div
    ></template
  >
</template>

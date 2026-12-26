<script setup lang="ts">
import ProductCarousel from '../components/ProductCarousel.vue'
import { useLocale } from '../composables/useLocale'
defineProps<{ mobile?: boolean }>()
function setupGuide() {
  document.getElementById(innerWidth <= 700 ? 'mobile-setup' : 'n5130-34164')?.scrollIntoView()
}
const { labels } = useLocale()
</script>
<template>
  <template v-if="mobile"
    ><section class="intro"
      ><span class="hero-brand">EHOMEWEI</span><h1 class="hero-title">{{ labels.title }}</h1
      ><p class="hero-description">{{ labels.intro }}<br />{{ labels.detail }}</p
      ><span class="magnetic-button-area hero-setup-area"
        ><button
          class="magnetic-button pointer-glow hero-setup"
          type="button"
          data-action="setup"
          @click="setupGuide"
          ><span>{{ labels.setup }}</span
          ><span class="magnetic-button-icon hero-setup-icon"
            ><img
              src="/assets/figma-update/hero-arrow-down-white.svg"
              width="24"
              height="24"
              alt="" /></span></button></span
      ><ProductCarousel mobile /></section
  ></template>
  <template v-else
    ><section class="node" id="n5130-31853" style="top: 0px; height: 1622px; overflow: hidden"
      ><div class="node hero-copy" id="n5125-22276">
        <div class="hero-intro">
          <span class="hero-brand">EHOMEWEI</span>
          <div class="hero-heading">
            <h1 class="hero-title" id="n5125-21110">{{ labels.title }}</h1>
            <p class="hero-description">{{ labels.intro }}<br />{{ labels.detail }}</p>
          </div>
        </div>
        <span class="magnetic-button-area hero-setup-area"
          ><button
            class="magnetic-button pointer-glow hero-setup"
            type="button"
            data-action="setup"
            @click="setupGuide"
            ><span>{{ labels.setup }}</span
            ><span class="magnetic-button-icon hero-setup-icon"
              ><img
                src="/assets/figma-update/hero-arrow-down-white.svg"
                width="24"
                height="24"
                alt="" /></span></button
        ></span> </div
      ><ProductCarousel /></section
  ></template>
</template>

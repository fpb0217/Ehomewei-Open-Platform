<script setup lang="ts">
import ProductCarousel from '../components/ProductCarousel.vue'
defineProps<{ mobile?: boolean }>()
function setupGuide() {
  document.getElementById(innerWidth <= 700 ? 'mobile-setup' : 'n5130-34164')?.scrollIntoView()
}
</script>
<template>
  <template v-if="mobile"
    ><section class="intro"
      ><span class="hero-brand">EHOMEWEI</span><h1 class="hero-title">自定义组件开放平台</h1
      ><p class="hero-description"
        >从日常所需到自定义组件，一切从这里开始。<br />通过提供 skill
        与工具包，让你自由创建和定制组件，拓展副屏的更多可能。</p
      ><span class="magnetic-button-area hero-setup-area"
        ><button
          class="magnetic-button pointer-glow hero-setup"
          type="button"
          data-action="setup"
          @click="setupGuide"
          ><span>快速配置</span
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
            <h1 class="hero-title" id="n5125-21110">自定义组件开放平台</h1>
            <p class="hero-description"
              >从日常所需到自定义组件，一切从这里开始。<br />通过提供 skill
              与工具包，让你自由创建和定制组件，拓展副屏的更多可能。</p
            >
          </div>
        </div>
        <span class="magnetic-button-area hero-setup-area"
          ><button
            class="magnetic-button pointer-glow hero-setup"
            type="button"
            data-action="setup"
            @click="setupGuide"
            ><span>快速配置</span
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

<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
const { labels } = useLocale()
</script>
<template>
  <div class="ai-logo-track"
    ><div class="ai-logo-set">
      <span class="ai-logo ai-logo-web"
        ><img
          src="/assets/feature/ai-web.webp"
          :alt="labels.glm"
          width="72"
          height="72"
          draggable="false"
      /></span>
      <span class="ai-logo ai-logo-gemini"
        ><img
          src="/assets/feature/ai-gemini.webp"
          alt="Gemini"
          width="72"
          height="72"
          draggable="false"
      /></span>
      <span class="ai-logo ai-logo-doubao"
        ><img
          src="/assets/feature/ai-doubao.webp"
          :alt="labels.doubao"
          width="72"
          height="72"
          draggable="false"
      /></span>
      <span class="ai-logo ai-logo-chatgpt"
        ><img
          src="/assets/feature/ai-chatgpt.webp"
          alt="ChatGPT"
          width="72"
          height="72"
          draggable="false"
      /></span>
      <span class="ai-logo ai-logo-deepseek"
        ><img
          src="/assets/feature/ai-deepseek.svg"
          alt="DeepSeek"
          width="71.28"
          height="71.28"
          draggable="false"
      /></span>
      <span class="ai-logo ai-logo-claude"
        ><img
          src="/assets/feature/ai-claude.webp"
          alt="Claude"
          width="72"
          height="72"
          draggable="false"
      /></span>
      <span class="ai-logo ai-logo-qianwen"
        ><img
          src="/assets/feature/ai-qianwen.webp"
          :alt="labels.qwen"
          width="72"
          height="72"
          draggable="false"
      /></span> </div
    ><div class="ai-logo-set" aria-hidden="true">
      <span class="ai-logo ai-logo-web"
        ><img src="/assets/feature/ai-web.webp" alt="" width="72" height="72" draggable="false"
      /></span>
      <span class="ai-logo ai-logo-gemini"
        ><img src="/assets/feature/ai-gemini.webp" alt="" width="72" height="72" draggable="false"
      /></span>
      <span class="ai-logo ai-logo-doubao"
        ><img src="/assets/feature/ai-doubao.webp" alt="" width="72" height="72" draggable="false"
      /></span>
      <span class="ai-logo ai-logo-chatgpt"
        ><img src="/assets/feature/ai-chatgpt.webp" alt="" width="72" height="72" draggable="false"
      /></span>
      <span class="ai-logo ai-logo-deepseek"
        ><img
          src="/assets/feature/ai-deepseek.svg"
          alt=""
          width="71.28"
          height="71.28"
          draggable="false"
      /></span>
      <span class="ai-logo ai-logo-claude"
        ><img src="/assets/feature/ai-claude.webp" alt="" width="72" height="72" draggable="false"
      /></span>
      <span class="ai-logo ai-logo-qianwen"
        ><img src="/assets/feature/ai-qianwen.webp" alt="" width="72" height="72" draggable="false"
      /></span> </div
  ></div>
</template>

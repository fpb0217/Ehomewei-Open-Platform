<script setup lang="ts">
import type { Example } from '../content/examples'
defineProps<{ example: Example }>()
import { useActions } from '../composables/useActions'
const { copy, requestDownload } = useActions()
</script>
<template>
  <article class="example" :class="{ 'example--stacked': example.layout === 'stacked' }">
    <div class="example-preview"><img :src="example.preview" :alt="example.alt" /></div>
    <div class="example-detail">
      <h3>{{ example.title }}</h3>
      <p class="example-prompt" data-prompt>{{ example.prompt }}</p>
      <div class="example-actions">
        <button
          class="pill pointer-glow pill-dim"
          type="button"
          data-action="copy"
          @click="copy(example.prompt)"
          ><span>复制示例提示词</span></button
        >
        <button
          class="pill pointer-glow pill-white"
          type="button"
          data-action="download"
          @click="requestDownload(example.id)"
          :data-resource="example.id"
          ><span>下载组件 ZIP</span></button
        >
      </div>
    </div>
  </article>
</template>

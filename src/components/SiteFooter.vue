<script setup lang="ts">
import { useLocale } from '../composables/useLocale'
defineProps<{ mobile?: boolean }>()
const { labels } = useLocale()
</script>
<template>
  <footer :class="{ node: !mobile }" class="site-footer" :id="mobile ? undefined : 'n5133-73'"
    ><div class="footer-row">
      <strong>EHOMEWEI</strong><span class="footer-title">{{ labels.title }}</span>
      <div class="footer-legal"
        ><span>{{ labels.privacy }}</span
        ><span class="footer-dot" aria-hidden="true"></span><span>{{ labels.terms }}</span></div
      >
    </div></footer
  >
</template>

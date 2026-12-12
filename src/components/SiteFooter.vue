<script setup lang="ts">
defineProps<{ mobile?: boolean }>()
</script>
<template>
  <footer :class="{ node: !mobile }" class="site-footer" :id="mobile ? undefined : 'n5133-73'"
    ><div class="footer-row">
      <strong>EHOMEWEI</strong><span class="footer-title">自定义组件开放平台</span>
      <div class="footer-legal"
        ><span>隐私政策</span><span class="footer-dot" aria-hidden="true"></span
        ><span>用户协议</span></div
      >
    </div></footer
  >
</template>

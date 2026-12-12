<script setup lang="ts">
import ExampleCard from '../components/ExampleCard.vue'
import { examples } from '../content/examples'
defineProps<{ mobile?: boolean }>()
</script>
<template>
  <section :class="mobile ? undefined : 'node'" :id="mobile ? undefined : 'n5133-37'"
    ><div class="examples">
      <h2>从示例开始</h2>
      <ExampleCard v-for="example in examples" :key="example.id" :example="example" />
      <p class="examples-note">下载 ZIP 后，在 EHOMEWEI 桌面端导入组件包，再把组件添加到副屏。</p>
    </div></section
  >
</template>

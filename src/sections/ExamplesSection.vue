<script setup lang="ts">
import ExampleCard from '../components/ExampleCard.vue'
import { examples } from '../content/examples'
defineProps<{ mobile?: boolean }>()
</script>
<template>
  <section :class="mobile ? undefined : 'node'" :id="mobile ? undefined : 'n5133-37'"
    ><div class="examples">
      <h2>从示例开始</h2>
      <ExampleCard v-for="example in examples" :key="example.id" :example="example" /> </div
  ></section>
</template>

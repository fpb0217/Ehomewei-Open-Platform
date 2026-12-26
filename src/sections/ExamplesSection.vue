<script setup lang="ts">
import ExampleCard from '../components/ExampleCard.vue'
import { useLocale } from '../composables/useLocale'
defineProps<{ mobile?: boolean }>()
const { labels } = useLocale()
</script>
<template>
  <section :class="mobile ? undefined : 'node'" :id="mobile ? undefined : 'n5133-37'"
    ><div class="examples">
      <h2>{{ labels.examplesTitle }}</h2>
      <ExampleCard v-for="example in labels.examples" :key="example.id" :example="example" /> </div
  ></section>
</template>

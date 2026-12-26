<script setup lang="ts">
import { ref } from 'vue'
import { useLocale } from '../composables/useLocale'
const props = defineProps<{ icon: string; label: string; initial?: boolean }>()
const enabled = ref(!!props.initial)
const { labels } = useLocale()
</script>
<template>
  <button
    type="button"
    class="control-demo-tile control-demo-toggle"
    :aria-pressed="enabled"
    @click="enabled = !enabled"
  >
    <span class="control-demo-icon" :class="{ on: enabled }"><img :src="icon" alt="" /></span>
    <span
      >{{ label }}<small>{{ enabled ? labels.on : labels.off }}</small></span
    >
  </button>
</template>

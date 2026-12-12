<script setup lang="ts">
import { toolkit } from '../content/toolkit'
import { useActions } from '../composables/useActions'
const { requestDownload } = useActions()
</script>
<template>
  <header class="site-nav">
    <a class="site-brand" href="/">EHOMEWEI</a>
    <button
      class="site-nav-download"
      type="button"
      data-action="download"
      :data-resource="toolkit.id"
      @click="requestDownload(toolkit.id)"
      ><span class="site-nav-icon"
        ><img src="/assets/figma-update/nav-download-light.svg" alt="" /><img
          src="/assets/figma-update/nav-download.svg"
          alt="" /></span
      >下载工具包</button
    >
  </header>
</template>

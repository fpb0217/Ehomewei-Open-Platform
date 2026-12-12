<script setup lang="ts">
import VisualFilters from './components/VisualFilters.vue'
import SiteHeader from './components/SiteHeader.vue'
import HeroSection from './sections/HeroSection.vue'
import FeatureSection from './sections/FeatureSection.vue'
import ToolkitSection from './sections/ToolkitSection.vue'
import PromptSection from './sections/PromptSection.vue'
import ExamplesSection from './sections/ExamplesSection.vue'
import SiteFooter from './components/SiteFooter.vue'
import { useLayout } from './composables/useLayout'
import { useEffects } from './composables/useEffects'
import { provideActions } from './composables/useActions'
useLayout()
useEffects()
const message = provideActions()
</script>
<template>
  <VisualFilters /><SiteHeader />
  <main class="stage">
    <HeroSection />
    <FeatureSection />
    <ToolkitSection />
    <PromptSection />
    <ExamplesSection />
    <SiteFooter />
  </main>
  <main class="mobile">
    <HeroSection mobile />
    <FeatureSection mobile />
    <ToolkitSection mobile />
    <PromptSection mobile />
    <ExamplesSection mobile />
    <SiteFooter mobile />
  </main>
  <div class="toast" role="status" :hidden="!message">{{ message }}</div>
</template>

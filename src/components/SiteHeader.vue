<script setup lang="ts">
import { ref } from 'vue'
import { useLocale } from '../composables/useLocale'
import type { Locale } from '../content/messages'

const languages = { 'zh-CN': '中文', 'en-US': 'English' } as const
const choices = Object.keys(languages) as Locale[]
const { locale, labels } = useLocale()
const trigger = ref<HTMLButtonElement>()
const open = ref(false)
const active = ref(locale.value)

function show() {
  trigger.value?.focus({ preventScroll: true })
  active.value = locale.value
  open.value = true
}

function select(choice: Locale) {
  locale.value = choice
  open.value = false
}

function navigate(event: KeyboardEvent) {
  if (event.key === 'Escape' && open.value) {
    event.preventDefault()
    open.value = false
    return
  }
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault()
    if (!event.repeat) {
      if (open.value) select(active.value)
      else show()
    }
    return
  }
  if (!['ArrowDown', 'ArrowUp', 'Home', 'End'].includes(event.key)) return
  event.preventDefault()
  const wasOpen = open.value
  if (!open.value) show()
  if (event.key === 'Home') active.value = choices[0]
  else if (event.key === 'End') active.value = choices[choices.length - 1]
  else if (wasOpen) {
    const step = event.key === 'ArrowDown' ? 1 : -1
    active.value = choices[(choices.indexOf(active.value) + step + choices.length) % choices.length]
  }
}
</script>
<template>
  <header class="site-nav">
    <a class="site-brand" href="/">EHOMEWEI</a>
    <div class="site-language">
      <button
        ref="trigger"
        class="language-trigger"
        type="button"
        role="combobox"
        :aria-label="labels.language + ' · ' + languages[locale]"
        :aria-expanded="open"
        aria-controls="language-list"
        :aria-activedescendant="open ? 'lang-' + active : undefined"
        @click="open ? (open = false) : show()"
        @keydown="navigate"
        @blur="open = false"
      >
        <svg class="language-globe" viewBox="0 0 24 24" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <ellipse cx="12" cy="12" rx="4.5" ry="10" />
          <path d="M2 12h20" />
        </svg>
        <span>{{ languages[locale] }}</span>
        <svg class="language-chevron" viewBox="0 0 16 16" aria-hidden="true">
          <path d="m3 6 5 5 5-5" />
        </svg>
      </button>
      <div
        v-show="open"
        id="language-list"
        role="listbox"
        :aria-label="labels.language"
        class="language-menu"
        @mousedown.prevent
      >
        <div
          v-for="code in choices"
          :key="code"
          :id="'lang-' + code"
          role="option"
          :lang="code"
          :aria-selected="code === locale"
          :class="{ 'is-active': code === active }"
          @pointermove="active = code"
          @click="select(code)"
        >
          {{ languages[code] }}
          <svg v-if="code === locale" viewBox="0 0 20 20" aria-hidden="true">
            <path d="m4 10 4 4 8-8" />
          </svg>
        </div>
      </div>
    </div>
  </header>
</template>

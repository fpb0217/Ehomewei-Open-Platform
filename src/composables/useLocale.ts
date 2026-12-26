import {
  computed,
  inject,
  onBeforeUnmount,
  onMounted,
  provide,
  ref,
  watch,
  type InjectionKey,
  type Ref,
} from 'vue'
import { messages, type Locale } from '../content/messages'

const key: InjectionKey<Ref<Locale>> = Symbol('site locale')
const storageKey = 'ehomewei.platform.locale'

function initialLocale(): Locale {
  try {
    const saved = localStorage.getItem(storageKey)
    if (saved === 'en-US' || saved === 'zh-CN') return saved
  } catch {
    // Storage can be blocked in private browsing.
  }
  return /^en(-|$)/i.test(navigator.language) ? 'en-US' : 'zh-CN'
}

type Preview = { setLocale: (locale: Locale) => void; dispose: () => void }

export function provideLocale() {
  const locale = ref(initialLocale())
  provide(key, locale)
  let preview: Preview | undefined
  let disposed = false
  watch(
    locale,
    (value, previous) => {
      document.documentElement.lang = value
      document.title = 'EHOMEWEI · ' + messages[value].title
      preview?.setLocale(value)
      if (previous) {
        try {
          localStorage.setItem(storageKey, value)
        } catch {
          // The current page can still switch languages.
        }
      }
    },
    { immediate: true, flush: 'post' },
  )
  onMounted(async () => {
    // Absolute URLs keep Vite's dev import helper from appending ?import to public assets.
    const url = new URL('/assets/product-carousel/carousel.js?preview=bilingual', location.origin)
      .href
    const module: { mountProductPreviews: (value: Locale) => Preview } = await import(
      /* @vite-ignore */ url
    )
    if (!disposed) preview = module.mountProductPreviews(locale.value)
  })
  onBeforeUnmount(() => {
    disposed = true
    preview?.dispose()
  })
  return locale
}

export function useLocale() {
  const locale = inject(key)
  if (!locale) throw new Error('Missing site locale')
  return { locale, labels: computed(() => messages[locale.value]) }
}

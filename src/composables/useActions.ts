import { onBeforeUnmount, ref, provide, inject, computed, type Ref, type InjectionKey } from 'vue'
import { download, type ResourceId } from '../services/downloads'
import { copyPrompt } from '../services/clipboard'
import { messages, type Locale } from '../content/messages'
type Status = 'copied' | 'copyManually' | 'unavailable' | ''
const key: InjectionKey<{
  copy: (text: string) => Promise<void>
  requestDownload: (resource: ResourceId) => void
}> = Symbol('page actions')
export function provideActions(locale: Ref<Locale>) {
  const message = ref<Status>('')
  let timer: number | undefined
  let active = true
  function notify(text: Status) {
    if (!active) return
    window.clearTimeout(timer)
    message.value = text
    timer = window.setTimeout(() => (message.value = ''), 2800)
  }
  provide(key, {
    async copy(text) {
      notify((await copyPrompt(text)) ? 'copied' : 'copyManually')
    },
    requestDownload(resource) {
      notify(download(resource) ? '' : 'unavailable')
    },
  })
  onBeforeUnmount(() => {
    active = false
    window.clearTimeout(timer)
  })
  return computed(() => (message.value ? messages[locale.value][message.value] : ''))
}
export function useActions() {
  const actions = inject(key)
  if (!actions) throw new Error('Missing page actions')
  return actions
}

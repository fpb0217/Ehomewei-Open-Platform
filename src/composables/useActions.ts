import { onBeforeUnmount, ref, provide, inject, type InjectionKey } from 'vue'
import { download, type ResourceId } from '../services/downloads'
import { copyPrompt } from '../services/clipboard'
const key: InjectionKey<{
  copy: (text: string) => Promise<void>
  requestDownload: (resource: ResourceId) => void
}> = Symbol('page actions')
export function provideActions() {
  const message = ref('')
  let timer: number | undefined
  let active = true
  function notify(text: string) {
    if (!active) return
    window.clearTimeout(timer)
    message.value = text
    timer = window.setTimeout(() => (message.value = ''), 2800)
  }
  provide(key, {
    async copy(text) {
      notify((await copyPrompt(text)) ? '提示词已复制' : '请选中提示词复制')
    },
    requestDownload(resource) {
      notify(download(resource))
    },
  })
  onBeforeUnmount(() => {
    active = false
    window.clearTimeout(timer)
  })
  return message
}
export function useActions() {
  const actions = inject(key)
  if (!actions) throw new Error('Missing page actions')
  return actions
}

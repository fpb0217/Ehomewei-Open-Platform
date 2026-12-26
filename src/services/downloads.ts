import type { Example } from '../content/examples'
import type { toolkit } from '../content/toolkit'
export type ResourceId = Example['id'] | typeof toolkit.id

const downloads: Partial<Record<ResourceId, { name: string; version: string }>> = {
  toolkit: { name: 'Ehomewei-Card-Kit.zip', version: '0.20.3' },
  'example-1': { name: 'DIY_piano.zip', version: '1.0.0' },
}

export function download(resource: ResourceId) {
  const file = downloads[resource]
  if (!file) return '下载文件待提供'
  const link = document.createElement('a')
  link.href = `/downloads/${file.name}?v=${file.version}`
  link.download = file.name
  link.click()
  return ''
}

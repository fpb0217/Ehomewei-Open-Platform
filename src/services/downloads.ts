import type { Example } from '../content/examples'
import type { toolkit } from '../content/toolkit'
export type ResourceId = Example['id'] | typeof toolkit.id
// Replace only verified entries when real files are approved.
const downloads: Partial<Record<ResourceId, string>> = {}
export function download(resource: ResourceId) {
  const url = downloads[resource]
  if (!url) return '下载文件待提供'
  window.location.assign(url)
  return ''
}

import { describe, it, expect } from 'vitest'
import { scaleFor } from '../../src/composables/useLayout'
import { examples } from '../../src/content/examples'
import { toolkit } from '../../src/content/toolkit'
import { features } from '../../src/content/features'
import { download } from '../../src/services/downloads'
describe('layout', () => {
  it.each([390, 699, 700, 701, 1440, 1920, 2560])('preserves the original zoom at %i', (width) => {
    expect(scaleFor(width)).toBe(Math.min(width * 0.94, 1680) / 1920)
  })
})
it('keeps preview resources separate and unavailable', () => {
  const ids = [toolkit.id, ...examples.map((e) => e.id)]
  expect(new Set(ids).size).toBe(3)
  for (const id of ids) expect(download(id)).toBe('下载文件待提供')
})
it('provides complete content for both layouts', () => {
  expect(features).toHaveLength(4)
  for (const feature of features) expect(feature.description.trim()).not.toBe('')
  for (const example of examples) expect(example.prompt.split('\n')).toHaveLength(3)
})

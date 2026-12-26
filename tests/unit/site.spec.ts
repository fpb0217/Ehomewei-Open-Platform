import { describe, it, expect } from 'vitest'
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { scaleFor } from '../../src/composables/useLayout'
import { examples } from '../../src/content/examples'
import { defaultPrompt } from '../../src/content/prompts'
import { toolkit } from '../../src/content/toolkit'
import { features } from '../../src/content/features'
const sha256 = (path: string) => createHash('sha256').update(readFileSync(path)).digest('hex')
describe('layout', () => {
  it.each([390, 699, 700, 701, 1440, 1920, 2560])('preserves the original zoom at %i', (width) => {
    expect(scaleFor(width)).toBe(Math.min(width * 0.94, 1680) / 1920)
  })
})
it('serves the original Ehomewei Card Kit 0.20.3 archive', () => {
  expect(sha256('public/downloads/Ehomewei-Card-Kit.zip')).toBe(
    'f90d77f568527714553d5a155e934c2c9474f797e7c0dddb5caed29905dc9ac3',
  )
})
it('uses the original piano 1.0.0 package and its manifest preview', () => {
  expect(sha256('public/downloads/DIY_piano.zip')).toBe(
    '57ce82fef35ed8e86db9010ee3cefcebed67474aa3518a65b84f15ec3227be4d',
  )
  expect(sha256('public' + examples[0].preview)).toBe(
    '2e27f40fdd0929805bf2bb9aa6e3add4f1bb9a77ef0c7d1dd7d5c1be4faf8ae3',
  )
})
it('provides complete content for both layouts', () => {
  expect(features).toHaveLength(4)
  for (const feature of features) expect(feature.description.trim()).not.toBe('')
  expect(examples.map((e) => e.title)).toEqual(['模拟钢琴'])
  expect(examples[0].id).not.toBe(toolkit.id)
  expect(examples[0].prompt).toContain('“Little Star”')
  expect(examples[0].prompt).toContain('“DIY_piano”')
  expect(defaultPrompt.split('\n')).toHaveLength(3)
})

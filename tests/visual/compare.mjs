import { chromium } from '@playwright/test'
import { PNG } from 'pngjs'
import { mkdirSync, unlinkSync, writeFileSync, existsSync, readFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { baseline, serve } from '../../tools/baseline.mjs'
import { pianoReference } from './piano.mjs'
const record = process.argv.includes('--record')
const sizes = [
  [1440, 900],
  [390, 844],
  [2560, 1440],
  [1920, 1080],
  [1366, 768],
  [1024, 768],
  [768, 1024],
  [701, 900],
  [700, 900],
  [699, 900],
  [430, 932],
  [360, 800],
]
const browser = await chromium.launch({
  channel: 'chromium',
  args: ['--disable-gpu', '--force-color-profile=srgb'],
})
const base = 'artifacts/' + process.platform + '-' + browser.version() + '-srgb'
const original = await serve(baseline(), 0)
const site = record ? null : await serve('dist', 0)
const errors = []
async function capture(name, width, height, port) {
  const dir = base + '/' + name
  mkdirSync(dir, { recursive: true })
  const page = await browser.newPage({
    viewport: { width, height },
    reducedMotion: 'reduce',
    timezoneId: 'Asia/Shanghai',
    locale: 'zh-CN',
  })
  page.on('pageerror', (e) => errors.push(e.message))
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  await page.clock.setFixedTime(new Date('2026-12-12T01:30:00Z'))
  await page.goto('http://127.0.0.1:' + port)
  const root = width > 700 ? '.stage' : '.mobile'
  await page.waitForSelector(root + ' .product-carousel-mount', { state: 'attached' })
  await page.evaluate(async () => {
    await Promise.all([...document.images].map((i) => i.decode()))
    await document.fonts.ready
    const roots = [
      document,
      ...[...document.querySelectorAll('*')].map((el) => el.shadowRoot).filter(Boolean),
    ]
    for (const root of roots) {
      const style = document.createElement('style')
      style.textContent =
        '*,*::before,*::after{animation-play-state:paused!important;transition:none!important}'
      ;(root.head ?? root).append(style)
      for (const a of root.getAnimations()) {
        a.pause()
        a.currentTime = 0
      }
    }
    await Promise.all(roots.flatMap((r) => [...r.querySelectorAll('img')].map((i) => i.decode())))
    await document.fonts.ready
  })
  await page.waitForTimeout(600)
  if (name === 'reference') {
    const saved = base + '/original/' + width + '.png'
    if (existsSync(saved)) {
      compare(width, readFileSync(saved), await page.screenshot({ fullPage: true }), dir)
    }
    await page.locator(root + ' .toolkit-release').evaluate((release) => {
      const [version, date] = release.querySelectorAll('span')
      version.textContent = 'V0.20.3'
      date.textContent = '12-25'
    })
    await pianoReference(page, root)
  }
  const metrics = await page
    .locator(
      root + ' :is(section,h1,h2,h3,.carousel,.example,.site-footer,.feature,button,.prompt-body)',
    )
    .evaluateAll((nodes) =>
      nodes.map((n) => {
        const { x, y, width, height } = n.getBoundingClientRect()
        const { font, color, lineHeight } = getComputedStyle(n)
        return [n.tagName, n.className, x, y, width, height, font, color, lineHeight]
      }),
    )
  writeFileSync(dir + '/' + width + '.json', JSON.stringify(metrics, null, 2))
  const file = dir + '/' + width + '.png'
  const png = await page.screenshot({ fullPage: true, path: file })
  if ([390, 1440].includes(width)) {
    let i = 0
    for (const el of await page
      .locator(
        root + ' > section, ' + root + ' > footer, ' + root + ' .carousel, .site-nav:visible',
      )
      .all()) {
      if (await el.isVisible())
        await el.screenshot({ path: dir + '/' + width + '-region-' + ++i + '.png' })
    }
  }
  await page.close()
  return png
}
function compare(width, ref, png, dir) {
  const a = PNG.sync.read(ref),
    b = PNG.sync.read(png)
  assert.equal(b.height, a.height)
  assert.equal(b.width, a.width)
  let count = 0
  const diff = new PNG({ width: a.width, height: a.height })
  for (let i = 0; i < a.data.length; i += 4) {
    if (a.data.readUInt32LE(i) !== b.data.readUInt32LE(i)) {
      count++
      diff.data.writeUInt32LE(0xff0066ff, i)
    }
  }
  if (!count && existsSync(dir + '/diff-' + width + '.png'))
    unlinkSync(dir + '/diff-' + width + '.png')
  if (count) {
    writeFileSync(dir + '/diff-' + width + '.png', PNG.sync.write(diff))
    errors.push(width + ' pixels: ' + count)
  }
  console.log(width, count)
}
try {
  for (const [w, h] of sizes) {
    const ref = await capture(record ? 'original' : 'reference', w, h, original.address().port)
    if (record) {
      console.log('original', w)
      continue
    }
    const actual = await capture('current', w, h, site.address().port)
    const metrics = (folder) => readFileSync(base + '/' + folder + '/' + w + '.json', 'utf8')
    if (metrics('reference') !== metrics('current')) errors.push(w + ' metrics')
    compare(w, ref, actual, base + '/current')
  }
  assert.deepEqual(errors, [])
} finally {
  await browser.close()
  original.close()
  site?.close()
}

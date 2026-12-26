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
    // Apply the approved page background only after checking the archived original.
    await page.addStyleTag({
      content: `
        body {
          background:
            radial-gradient(ellipse 78% 22% at 6% 32%, #204a7e99, transparent),
            radial-gradient(ellipse 85% 24% at 96% 60%, #28568680, transparent),
            radial-gradient(ellipse 80% 23% at 12% 91%, #204a7e80, transparent),
            #050912;
        }
        #n5130-31853 { --fade: linear-gradient(#000 82%, transparent) }
        .mobile .intro { --fade: linear-gradient(#000 calc(100% - 76px), transparent) }
        #n5130-31853, .mobile .intro { background: var(--fade) }
        .hero-fluid { mask-image: var(--fade) }
      `,
    })
    // Only the reference gets the expected replacement for the old download button.
    await page.locator('.site-nav-download').evaluate((button) => {
      button.outerHTML =
        '<button class="language-reference"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.5" ry="10"/><path d="M2 12h20"/></svg><span>中文</span><svg viewBox="0 0 16 16"><path d="m3 6 5 5 5-5"/></svg></button>'
    })
    await page.addStyleTag({
      content: `
      .language-reference {display:grid;grid-template-columns:20px 1fr 16px;align-items:center;width:150px;height:46px;padding:0 19px;font-weight:500;border-radius:100px;
        color: white; background: linear-gradient(155deg, rgb(255 255 255 / 15%), rgb(255 255 255 / 7%)), rgb(21 30 44 / 48%);
        backdrop-filter: blur(24px) saturate(135%);
        box-shadow: inset 0 1px 0 rgb(255 255 255 / 18%), inset 0 0 0 1px rgb(255 255 255 / 9%), 0 6px 22px rgb(0 0 0 / 14%); }
      .language-reference svg {width:100%;fill:none;stroke:currentColor;stroke-width:1.65;stroke-linecap:round;stroke-linejoin:round}
      @media(max-width:700px) {
        /* Exclude only the offscreen horizontal extent of the original mobile glow. */
        .mobile {overflow-x:clip}
        .language-reference {width:120px;height:40px;grid-template-columns:17px 1fr 14px;padding:0 14px;font-size:14px}
      }
    `,
    })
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

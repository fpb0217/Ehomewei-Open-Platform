import { chromium } from '@playwright/test'
import { mkdirSync, writeFileSync } from 'node:fs'
import assert from 'node:assert/strict'
import { baseline, serve } from '../../tools/baseline.mjs'
const browser = await chromium.launch({ channel: 'chromium' })
const dir = 'artifacts/profile'
mkdirSync(dir, { recursive: true })
const results = {}
try {
  for (const [name, directory] of [
    ['original', baseline()],
    ['current', 'dist'],
  ]) {
    const server = await serve(directory, 0)
    try {
      const page = await browser.newPage({
        locale: 'zh-CN',
        viewport: { width: 1440, height: 900 },
      })
      const client = await page.context().newCDPSession(page)
      await client.send('Performance.enable')
      const metrics = async () =>
        Object.fromEntries(
          (await client.send('Performance.getMetrics')).metrics
            .filter((m) =>
              [
                'TaskDuration',
                'JSHeapUsedSize',
                'JSEventListeners',
                'Nodes',
                'LayoutCount',
              ].includes(m.name),
            )
            .map((m) => [m.name, m.value]),
        )
      await page.goto('http://127.0.0.1:' + server.address().port)
      await page.waitForSelector('.stage .product-carousel-mount', { state: 'attached' })
      await page.evaluate(() => document.fonts.ready)
      await page.waitForTimeout(2100)
      const info = await page.evaluate(() => {
        const files = performance.getEntriesByType('resource')
        const bytes = (re) =>
          files.filter((r) => re.test(r.name)).reduce((n, r) => n + r.decodedBodySize, 0)
        return {
          requests: files.length,
          resourceBytes: bytes(/./),
          js: bytes(/\.js\b/),
          css: bytes(/\.css\b/),
          html: performance.getEntriesByType('navigation')[0].decodedBodySize,
          fcp: performance.getEntriesByName('first-contentful-paint')[0]?.startTime,
          renderer: document.querySelector('.hero-fluid').dataset.renderer,
        }
      })
      const start = await metrics()
      for (const y of [0, 550, 1400, 2400, 0]) {
        await page.evaluate((top) => scrollTo({ top, behavior: 'instant' }), y)
        await page.waitForTimeout(450)
        await page.screenshot({ path: dir + '/' + name + '-' + y + '.png' })
      }
      const paused = page.locator('.stage .pause')
      await paused.click()
      await page.evaluate(() => scrollTo({ top: 0, behavior: 'instant' }))
      await client.send('Page.setWebLifecycleState', { state: 'frozen' })
      await page.waitForTimeout(300)
      await client.send('Page.setWebLifecycleState', { state: 'active' })
      assert.equal(await paused.innerText(), '播放')
      await paused.click()
      for (let i = 0; i < 3; i++) {
        for (const width of [390, 1440]) {
          await page.setViewportSize({ width, height: 900 })
          await page.waitForTimeout(350)
          assert.equal(await page.locator('.hero-fluid').count(), 1)
          assert.equal(await page.locator('.carousel-edge-fade').count(), 1)
          assert.equal(
            await page
              .locator((width > 700 ? '.stage' : '.mobile') + ' .product-carousel-mount')
              .count(),
            2,
          )
        }
      }
      const warm = await metrics()
      await page.waitForTimeout(15000)
      const end = await metrics()
      const timing = await page.evaluate(() =>
        [...document.getAnimations()]
          .filter((a) => ['marquee', 'ai-logo-loop', 'hero-fluid-enter'].includes(a.animationName))
          .map((a) => [a.animationName, a.effect.getTiming().duration, a.playState])
          .sort(),
      )
      results[name] = { ...info, start, warm, end, timing }
      console.log(name, results[name])
      await page.close()
    } finally {
      server.close()
    }
  }
  writeFileSync(dir + '/metrics.json', JSON.stringify(results, null, 2))
  assert.deepEqual(results.current.timing, results.original.timing)
  assert.equal(results.current.renderer, results.original.renderer)
} finally {
  await browser.close()
}

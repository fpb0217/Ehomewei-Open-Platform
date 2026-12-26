import { createServer } from 'vite'
import { chromium } from '@playwright/test'
import assert from 'node:assert/strict'
const server = await createServer()
await server.listen()
const base = server.resolvedUrls.local[0]
console.log(base)
const browser = await chromium.launch({ channel: 'chromium' })
try {
  const page = await browser.newPage({
    viewport: { width: 390, height: 844 },
    hasTouch: true,
    isMobile: true,
  })
  const errors = []
  page.on('pageerror', (e) => errors.push(e.message))
  await page.goto(base)
  await page.waitForSelector('.mobile .product-carousel-mount', { state: 'attached' })
  await page.getByRole('combobox').tap()
  await page.getByRole('option', { name: '中文' }).tap()
  assert.equal(await page.getByRole('combobox').innerText(), '中文')
  await page.locator('.mobile .hero-setup').tap()
  await page.waitForTimeout(1600)
  assert.ok(
    await page
      .locator('#mobile-setup')
      .evaluate((el) => el.getBoundingClientRect().top < innerHeight),
  )
  const pending = page.waitForEvent('download')
  await page.locator('.mobile .toolkit-download').tap()
  const file = await pending
  assert.equal(file.suggestedFilename(), 'Ehomewei-Card-Kit.zip')
  assert.equal(await file.failure(), null)
  await page.close()
  // Exercise the site and preview lifecycle together.
  const harness = await browser.newPage()
  harness.on('pageerror', (e) => errors.push(e.message))
  await harness.route('**/lifecycle', (route) =>
    route.fulfill({ contentType: 'text/html', body: '<!doctype html><body></body>' }),
  )
  await harness.goto(base + 'lifecycle')
  const cycles = await harness.evaluate(async () => {
    const { default: App } = await import('/src/App.vue')
    const module = await (await fetch('/src/main.ts')).text()
    const url = module.match(/from "([^"]*vue.js[^"]*)"/)?.[1]
    if (!url) throw new Error('Vue runtime missing')
    const { createApp } = await import(url)
    const counts = []
    for (let i = 0; i < 4; i++) {
      const app = createApp(App)
      app.mount(document.body)
      const host = document.querySelector('.stage .set')
      const deadline = performance.now() + 5000
      do {
        await new Promise((resolve) => requestAnimationFrame(resolve))
      } while (!host.shadowRoot && performance.now() < deadline)
      if (!host.shadowRoot?.querySelector('.product-cards')) throw new Error('Preview missing')
      counts.push(document.querySelectorAll('canvas').length)
      app.unmount()
      if (host.shadowRoot.childElementCount) throw new Error('Preview still mounted')
      window.dispatchEvent(new Event('resize'))
      counts.push(document.querySelectorAll('canvas').length)
    }
    return counts
  })
  assert.deepEqual(cycles, [2, 0, 2, 0, 2, 0, 2, 0])
  assert.deepEqual(errors, [])
  console.log('Touch and lifecycle OK', cycles)
} finally {
  await browser.close()
  await server.close()
}

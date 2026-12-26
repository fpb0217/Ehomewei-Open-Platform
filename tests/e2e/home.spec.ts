import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
test.beforeEach(async ({ page, browserName }, info) => {
  const errors: string[] = []
  // Windows WebKit emits this once on the unmodified page when crossing 700px.
  let notified = false
  page.on('pageerror', (e) => {
    if (
      !notified &&
      process.platform === 'win32' &&
      browserName === 'webkit' &&
      info.title === 'desktop, breakpoint and mobile actions' &&
      e.message === 'ResizeObserver loop completed with undelivered notifications.'
    ) {
      notified = true
      info.annotations.push({ type: 'original-webkit', description: e.message })
      console.warn('Original WebKit resize warning:', e.message)
      return
    }
    errors.push(e.message)
  })
  page.on('response', (r) => {
    if (r.status() >= 400) errors.push(r.url())
  })
  page.on('request', (r) => {
    if (/^https?:/.test(r.url()) && new URL(r.url()).hostname !== '127.0.0.1') errors.push(r.url())
  })
  page.on('close', () => expect(errors).toEqual([]))
})
test('desktop, breakpoint and mobile actions', async ({ page }) => {
  await page.addInitScript(() =>
    Object.defineProperty(navigator, 'clipboard', {
      value: {
        writeText: async (text: string) => {
          document.body.dataset.copied = text
        },
      },
    }),
  )
  await page.goto('/')
  const original = process.env.ORIGINAL === '1'
  await expect(page.locator('[data-action=download]')).toHaveCount(original ? 7 : 5)
  await expect(page.locator('[data-action=copy]')).toHaveCount(original ? 6 : 4)
  await expect(page.locator('[data-action=setup]')).toHaveCount(2)
  for (const width of [1440, 390]) {
    await page.setViewportSize({ width, height: 900 })
    const root = page.locator(width > 700 ? '.stage' : '.mobile')
    if (!original) {
      await expect(root.locator('.toolkit-release span')).toHaveText(['V0.20.3', '12-25'])
      await expect(root.locator('.example h3')).toHaveText(['模拟钢琴'])
    }
    await expect(root.locator('.product-carousel-mount')).toHaveCount(2)
    await root.locator('.hero-setup').click()
    await expect(page.locator(width > 700 ? '#n5130-34164' : '#mobile-setup')).toBeInViewport()
    await expect(page.locator('.site-nav')).toHaveClass(/is-scrolled/)
    if (original) {
      for (const button of await page.locator('[data-action=download]:visible').all()) {
        await button.click()
        await expect(page.locator('.toast')).toHaveText('下载文件待提供')
        await expect(page.locator('.toast')).toBeVisible()
      }
    } else {
      const kitButtons = page.getByRole('button', { name: '下载工具包', exact: true })
      await expect(kitButtons).toHaveCount(2)
      for (const [button, name, version] of [
        [kitButtons.first(), 'Ehomewei-Card-Kit.zip', '0.20.3'],
        [kitButtons.last(), 'Ehomewei-Card-Kit.zip', '0.20.3'],
        [root.getByRole('button', { name: '下载组件 ZIP' }), 'DIY_piano.zip', '1.0.0'],
      ] as const) {
        const pending = page.waitForEvent('download')
        await button.click()
        const file = await pending
        expect(file.url()).toBe(new URL(`/downloads/${name}?v=${version}`, page.url()).href)
        expect(file.suggestedFilename()).toBe(name)
        const bytes = await readFile(await file.path())
        expect(bytes.equals(await readFile('public/downloads/' + name))).toBe(true)
      }
    }
    for (const button of await root.locator('[data-action=copy]').all()) {
      await button.click()
      const expected = await button.evaluate(
        (el) => el.closest('.prompt-panel,.example')!.querySelector('[data-prompt]')!.textContent!,
      )
      await expect(page.locator('body')).toHaveAttribute('data-copied', expected)
      await expect(page.locator('.toast')).toHaveText('提示词已复制')
    }
  }
  for (const width of [701, 700, 699, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    await expect(page.locator((width > 700 ? '.stage' : '.mobile') + ' .hero-fluid')).toHaveCount(1)
    await expect(page.locator('.hero-fluid')).toHaveCount(1)
    await expect(
      page.locator((width > 700 ? '.stage' : '.mobile') + ' .product-carousel-mount'),
    ).toHaveCount(2)
    await page.evaluate(
      () =>
        new Promise<void>((done) =>
          requestAnimationFrame(() => requestAnimationFrame(() => done())),
        ),
    )
  }
})
test('motion, pointer effects, controls and clipboard fallback', async ({ page }) => {
  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'clipboard', { value: undefined })
    document.execCommand = () => false
  })
  await page.goto('/')
  const root = page.locator('.stage')
  const setup = root.locator('.hero-setup')
  await setup.hover({ position: { x: 20, y: 15 } })
  await expect(setup).toHaveAttribute('style', /--setup-glow-x/)
  await expect(setup).toHaveAttribute('style', /--setup-x/)
  const pause = root.locator('.pause')
  await pause.click()
  await expect(root.locator('.carousel')).toHaveClass(/paused/)
  await expect(pause).toHaveText('播放')
  await pause.click()
  await expect(pause).toHaveText('暂停')
  const card = root.locator('.feature-visual')
  await card.hover()
  await expect(card).toHaveClass(/is-tracking-depth/)
  const toggle = root.locator('button[aria-pressed]').first()
  const initial = await toggle.getAttribute('aria-pressed')
  await toggle.click()
  await expect(toggle).toHaveAttribute('aria-pressed', String(initial !== 'true'))
  await root.locator('[data-action=copy]').first().click()
  await expect(page.locator('.toast')).toHaveText('请选中提示词复制')
  await expect(page.locator('textarea')).toHaveCount(0)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.reload()
  await expect(pause).toHaveText('播放')
  await expect(root.locator('.product-carousel-mount')).toHaveCount(2)
})

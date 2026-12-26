import { test, expect } from '@playwright/test'
import { readFile } from 'node:fs/promises'
test.use({ locale: 'zh-CN' })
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
  await expect(page.locator('[data-action=download]')).toHaveCount(original ? 7 : 4)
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
      await expect(kitButtons).toHaveCount(1)
      for (const [button, name, version] of [
        [kitButtons, 'Ehomewei-Card-Kit.zip', '0.20.3'],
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

test('page lighting moves below the hero and respects reduced motion', async ({ page }) => {
  test.skip(process.env.ORIGINAL === '1', 'The original page only animated the hero.')
  await page.emulateMedia({ reducedMotion: 'no-preference' })
  await page.goto('/')
  await page.locator('.stage .site-footer').scrollIntoViewIfNeeded()
  const lights = () =>
    page.evaluate(() =>
      ['::before', '::after'].map((layer) => getComputedStyle(document.body, layer).transform),
    )
  const initial = await lights()
  await expect.poll(lights).not.toEqual(initial)
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await expect.poll(lights).toEqual(['none', 'none'])
})

test.describe('language selection', () => {
  test.skip(process.env.ORIGINAL === '1', 'The original page was Chinese only.')
  test.use({ locale: 'en-US' })
  for (const width of [1440, 390]) {
    test('localizes all previews and copied prompts at ' + width, async ({ page }) => {
      await page.emulateMedia({ reducedMotion: 'reduce' })
      await page.setViewportSize({ width, height: 900 })
      await page.addInitScript(() => {
        Object.defineProperty(navigator, 'clipboard', {
          value: {
            writeText: async (text: string) => {
              document.body.dataset.copied = text
            },
          },
        })
      })
      await page.goto('/')
      const selector = page.getByRole('combobox')
      const root = page.locator(width > 700 ? '.stage' : '.mobile')
      const toggle = root.locator('.control-demo-toggle').first()
      await expect(page.locator('#language-list [role=option]')).toHaveText(['中文', 'English'])
      await expect(page.locator('.site-nav [data-action=download]')).toHaveCount(0)
      async function checkMenu() {
        await expect(page.getByRole('listbox')).toBeVisible()
        const [button, menu] = await page
          .locator('.language-trigger, .language-menu')
          .evaluateAll((nodes) =>
            nodes.map((node) => {
              const { left, right } = node.getBoundingClientRect()
              const { backgroundColor, backgroundImage, boxShadow, color, backdropFilter } =
                getComputedStyle(node)
              return {
                left,
                right,
                backgroundColor,
                backgroundImage,
                boxShadow,
                color,
                backdropFilter,
              }
            }),
          )
        expect(menu).toEqual(button)
      }
      await expect(selector).toHaveText('English')
      await selector.click()
      await checkMenu()
      await page.mouse.click(8, 200)
      await expect(selector).toHaveAttribute('aria-expanded', 'false')
      await expect(page).toHaveTitle('EHOMEWEI · Custom Widget Platform')
      await expect(root.locator('[data-card]')).toHaveCount(28)
      const agenda = root.locator('[data-card=schedule-agenda]').first()
      await expect(agenda.locator('.schedule-page-agenda__tab')).toHaveText(['Day', 'Week'])
      await expect(agenda.locator('.schedule-page-agenda__add')).toHaveText('Add Schedule')
      // WebKit can serialize 14px as 14.000001px under the mobile carousel's zoom.
      await expect
        .poll(() =>
          agenda
            .locator('.schedule-page-agenda__add')
            .evaluate((el) => parseFloat(getComputedStyle(el).paddingLeft)),
        )
        .toBeCloseTo(14, 4)
      await expect(agenda).toContainText('Code Review')
      await expect(root.locator('.product-assistant-preview')).toContainText('How can I help?')
      await expect(root.locator('.product-slider-preview')).toHaveText(['Brightness', 'Volume'])
      await expect(root.locator('.feature-copy h3')).toHaveText([
        'Widget design',
        'Built-in data',
        'Network access',
        'System controls',
      ])
      await expect(root.locator('.data-preview')).toContainText('About & Support')
      await toggle.click()
      await expect(toggle.locator('small')).toHaveText('Off')
      await selector.click()
      await checkMenu()
      await expect(page.getByRole('option', { selected: true })).toHaveText('English')
      await page.getByRole('option', { name: '中文' }).click()
      await expect(selector).toHaveAttribute('aria-expanded', 'false')
      await expect(toggle.locator('small')).toHaveText('关闭')
      await expect(root.locator('.product-slider-preview')).toHaveText(['亮度', '音量'])
      await expect(root.locator('[data-card=schedule-agenda]').first()).toContainText('代码审查')
      await page.reload()
      await expect(selector).toHaveText('中文')
      await expect(root.locator('.product-carousel-mount')).toHaveCount(2)
      await selector.press('Enter')
      await selector.press('Escape')
      await expect(page.getByRole('listbox')).toBeHidden()
      await selector.press('Space')
      await selector.press('ArrowDown')
      await selector.press('Enter')
      await expect(page.locator('html')).toHaveAttribute('lang', 'en-US')
      await expect(root.locator('[data-card=todo]').first()).toContainText('Team meeting')
      await expect(root.locator('.product-slider-preview')).toHaveText(['Brightness', 'Volume'])
      const untranslated = await root.evaluate((el) => {
        const roots = [el, ...Array.from(el.querySelectorAll('*'), (node) => node.shadowRoot)]
        return roots
          .flatMap((r) =>
            Array.from(r?.querySelectorAll('*:not(style,script)') ?? []).flatMap((node) => [
              ...Array.from(node.childNodes, (child) =>
                child.nodeType === Node.TEXT_NODE ? child.textContent : '',
              ),
              ...['aria-label', 'alt', 'placeholder', 'title'].map((attr) =>
                node.getAttribute(attr),
              ),
            ]),
          )
          .filter((text) => text && /\p{Script=Han}/u.test(text))
      })
      expect(untranslated).toEqual([])
      for (const panel of ['.prompt-panel', '.example']) {
        const prompt = (await root.locator(panel + ' [data-prompt]').textContent())!
        expect(prompt).toContain(panel === '.example' ? 'DIY_piano.zip' : 'Shanghai')
        await root.locator(panel + ' [data-action=copy]').click()
        await expect(page.locator('body')).toHaveAttribute('data-copied', prompt)
        await expect(page.locator('.toast')).toHaveText('Prompt copied')
      }
    })
  }
})

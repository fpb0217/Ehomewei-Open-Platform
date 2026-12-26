// Render the single piano example on the archived page only. Keep the production
// page untouched so the full-page comparison still covers the image and text.
export async function pianoReference(page, root) {
  const card = page.locator(root + ' .example')
  await card.nth(1).evaluate((el) => el.remove())
  await page.locator(root + ' .examples-note').evaluate((el) => el.remove())
  await page.locator(root + ' .examples h2').evaluate((el) => {
    el.style.textAlign = 'center'
  })
  await page.route('**/assets/examples/DIY_piano.jpg', (route) =>
    route.fulfill({ path: 'public/assets/examples/DIY_piano.jpg' }),
  )
  await card.evaluate(async (el) => {
    el.classList.add('example--stacked')
    const controls = el.closest('main').querySelector('.control-demo').closest('.feature')
    const surface = getComputedStyle(controls)
    el.style.backgroundColor = surface.backgroundColor
    el.style.boxShadow = surface.boxShadow
    const title = el.querySelector('h3')
    title.textContent = '模拟钢琴'
    title.style.alignSelf = 'center'
    el.querySelector('[data-prompt]').textContent =
      '根据该制作工具包的指引和要求，制作一张宽度占四格的精美模拟钢琴卡片，点击琴键可发出对应音高的声音。视觉风格可参考工具包里的素材，不需要添加没有必要的小字说明，右上角加一个“Little Star”按钮，点击后自动弹奏小星星。直接交付一个可直接导入应用的 ZIP 文件放到我桌面即可，命名为“DIY_piano”。'
    const desktop = el.closest('.stage')
    el.style.gridTemplateColumns = '1fr'
    if (desktop) {
      // Remove the second card, the import note and their grid gaps.
      const removed = 768 + 24 + 2 * 64
      desktop.style.height = 6917 - removed + 'px'
      el.closest('section').style.height = 2006 - removed + 'px'
      desktop.querySelector('.site-footer').style.top = 6739 - removed + 'px'
      el.style.height = '768px'
      el.style.gridTemplateRows = '1fr auto'
      el.style.gap = '32px'
    }
    const detail = el.querySelector('.example-detail')
    detail.style.order = '-1'
    detail.style.gridTemplate = 'auto 1fr / 1fr auto'
    const actions = detail.querySelector('.example-actions')
    actions.style.cssText = 'grid-area:1/2;margin:0;flex-wrap:nowrap'
    detail.querySelector('[data-prompt]').style.cssText = 'grid-column:1/-1;align-content:center'
    if (!desktop) {
      detail.style.columnGap = '8px'
      title.style.fontSize = 'clamp(16px, 5vw, 21px)'
      for (const button of actions.querySelectorAll('button')) {
        button.style.paddingInline = 'clamp(5px, 12vw - 35px, 19px)'
        button.style.fontSize = 'clamp(11px, 3.33vw, 14px)'
      }
    }
    const preview = el.querySelector('.example-preview')
    preview.style.aspectRatio = 'auto'
    preview.style.background = 'none'
    const image = preview.querySelector('img')
    image.style.cssText = 'position:static;display:block;width:100%'
    image.src = '/assets/examples/DIY_piano.jpg'
    await image.decode()
    await document.fonts.ready
  })
}

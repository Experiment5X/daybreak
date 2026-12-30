import { test, expect } from '@playwright/test'
test('home lists every park and fits its art', async ({ page }) => {
  let bytes = 0
  page.on('response', async (r) => {
    if (r.url().includes('/_next/image'))
      bytes += (await r.body().catch(() => Buffer.alloc(0))).length
  })
  await page.goto('/')
  await expect(page.getByRole('link', { name: 'Daybreak home' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Plan a national park trip',
  )
  const cards = page.locator('.catalog > li:not(.next)')
  await expect(cards).toHaveCount(14)
  for (const card of await cards.all()) {
    await card.scrollIntoViewIfNeeded()
    await expect(card.locator('.sights li')).toHaveCount(3)
    for (const img of await card.locator('img').all())
      await expect
        .poll(() => img.evaluate((x: HTMLImageElement) => x.naturalWidth))
        .toBeGreaterThan(0)
  }
  expect(bytes).toBeGreaterThan(0)
  expect(bytes).toBeLessThan(1_500_000)
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
  }
})
test('a park opens from its picture and from the keyboard', async ({
  page,
}) => {
  await page.goto('/')
  const link = page.getByRole('link', { name: 'Pinnacles', exact: true })
  await link.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/parks\/pinnacles$/)
  await page.goto('/')
  const art = page
    .locator('.catalog > li', { hasText: 'Guadalupe Mountains' })
    .locator('.art')
  await art.scrollIntoViewIfNeeded()
  const box = (await art.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  await expect(page).toHaveURL(/\/parks\/guadalupe-mountains$/)
})

import { test, expect } from '@playwright/test'
for (const [slug, lots] of [
  ['guadalupe-mountains', 7],
  ['hawaii-volcanoes', 8],
] as const) {
  test(slug, async ({ page }) => {
    await page.route('**/api/parks/**', (route) =>
      route.fulfill({
        json: { status: 'unavailable', checkedAt: null, data: null },
      }),
    )
    await page.route('https://server.arcgisonline.com/**', (route) =>
      route.abort(),
    )
    await page.goto('/parks/' + slug)
    await expect(page.getByText('Park alerts · Unavailable')).toBeVisible()
    await expect(page.getByLabel('Start date')).toHaveValue(
      /^\d{4}-\d{2}-\d{2}$/,
    )
    await expect(page.getByLabel('Length of stay')).toHaveValue('1 day')
    await expect(page.getByLabel('Hiking difficulty')).toHaveValue('')
    await page.getByLabel('Length of stay').selectOption({ label: '2 days' })
    await page.locator('.options button').first().press('Enter')
    await expect(page.locator('.day')).toHaveCount(2)
    const remove = page.getByRole('button', { name: /Remove / })
    const stops = page.locator('.stop')
    const original = await stops.count()
    await page.locator('.stop-info summary').first().click()
    await expect(page.locator('.stop-info details[open]')).toHaveCount(1)
    await page.locator('.actions summary').first().click()
    await remove.first().click()
    await page.getByRole('button', { name: 'Save', exact: true }).click()
    await page.reload()
    await expect(stops).toHaveCount(original - 1)
    await page.getByRole('button', { name: 'Copy link' }).click()
    await expect(page).toHaveURL(/plan=/)
    await page.getByRole('button', { name: 'Parking lots' }).click()
    await page.locator('#terrain').scrollIntoViewIfNeeded()
    await expect(page.locator('#terrain .pin')).toHaveCount(lots)
    await page.locator('.stop button').first().click()
    await expect(page.locator('#terrain .chosen')).toHaveCount(1)
    expect(
      await page
        .locator('body')
        .evaluate((b) => b.scrollWidth <= window.innerWidth),
    ).toBe(true)
  })
}

test('weather pairs days and nights without moving alerts', async ({
  page,
}) => {
  const data = Array.from({ length: 10 }, (_, i) => ({
    name: i % 2 ? 'Tonight' : 'Today',
    isDaytime: i % 2 === 0,
    temperature: i % 2 ? 38 : 55,
    temperatureUnit: 'F',
    shortForecast: 'Partly Sunny',
    startTime: new Date(Date.UTC(2026, 11, 29, 14 + i * 12)).toISOString(),
    endTime: new Date(Date.UTC(2026, 11, 29, 26 + i * 12)).toISOString(),
  }))
  await page.route('**/api/parks/**', (route) =>
    route.fulfill({
      json: {
        status: 'fresh',
        checkedAt: Date.now(),
        data: route.request().url().endsWith('weather') ? data : [],
      },
    }),
  )
  await page.goto('/parks/guadalupe-mountains')
  const button = page.getByRole('button', { name: /Today/ })
  await expect(button).toBeVisible()
  await expect(
    page.getByRole('region', { name: 'Weather' }).getByRole('button'),
  ).toBeVisible()
  await expect(page.locator('#stay #weather')).toHaveCount(0)
  const alerts = page.getByRole('button', { name: /0 park alerts/ })
  const before = await alerts.boundingBox()
  await button.click()
  await expect(page.locator('.forecast-day')).toHaveCount(5)
  await expect(page.locator('.degrees').first()).toHaveText('55°38°')
  await expect(button).toHaveCSS('color', 'rgb(22, 79, 67)')
  expect((await alerts.boundingBox())?.x).toBe(before?.x)
  await alerts.click()
  await expect(page.locator('#weather')).toBeVisible()
  await expect(page.locator('#alerts')).toBeVisible()
  expect(
    await page
      .locator('body')
      .evaluate((b) => b.scrollWidth <= window.innerWidth),
  ).toBe(true)
})

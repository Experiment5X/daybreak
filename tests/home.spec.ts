import { expect, test, type Page } from '@playwright/test'

const zoomIn = (page: Page) =>
  page.locator('.park-map-main .park-map-geography').evaluate((map) => {
    const box = map.getBoundingClientRect()
    map.dispatchEvent(
      new WheelEvent('wheel', {
        ctrlKey: true,
        cancelable: true,
        deltaY: -30,
        clientX: box.x + box.width / 2,
        clientY: box.y + box.height / 2,
      }),
    )
  })
test('the park catalog lists every guide and fits its art', async ({
  page,
}) => {
  let bytes = 0
  page.on('response', async (r) => {
    if (r.url().includes('/_next/image'))
      bytes += (await r.body().catch(() => Buffer.alloc(0))).length
  })
  await page.goto('/parks')
  await expect(page.getByRole('link', { name: 'Daybreak home' })).toBeVisible()
  await expect(page.getByRole('heading', { level: 1 })).toHaveText(
    'Explore the national parks',
  )
  const cards = page.locator('.catalog > li:not(.next)')
  await expect(cards).toHaveCount(64)
  for (const card of await cards.all()) {
    await card.scrollIntoViewIfNeeded()
    for (const img of await card.locator('img').all())
      await expect
        .poll(() => img.evaluate((x: HTMLImageElement) => x.naturalWidth))
        .toBeGreaterThan(0)
  }
  expect(bytes).toBeGreaterThan(0)
  expect(bytes).toBeLessThan(7_000_000)
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
  }
})
test('the park catalog sorts by days, date and visits', async ({ page }) => {
  await page.goto('/parks')
  const sort = page.getByRole('combobox', { name: 'Sort by' })
  const by = async (name: string) => {
    await sort.selectOption({ label: name })
    await expect(sort).toHaveValue(name)
  }
  const names = page.locator('.catalog h2')
  const notes = page.locator('.catalog .fact')
  await expect(names.first()).toHaveText('Acadia')
  await by('Shortest recommended stay')
  await expect(names.first()).toHaveText('Carlsbad Caverns')
  await expect(notes.first()).toContainText('1 day')
  await expect(names.nth(50)).toHaveText('Yosemite')
  await expect(notes.last()).toContainText('Allow extra travel time')
  await by('Date established (oldest first)')
  await expect(names.first()).toHaveText('Yellowstone')
  await expect(notes.first()).toContainText('March 1, 1872')
  await expect(names.nth(1)).toHaveText('Sequoia & Kings Canyon')
  await expect(names.last()).toHaveText('Ocmulgee Mounds')
  await by('Most visited')
  await expect(names.first()).toHaveText('Great Smoky Mountains')
  await expect(names.last()).toHaveText('Kobuk Valley')
  await by('Name (Z–A)')
  await expect(names.first()).toHaveText('Zion')
  await by('Name (A–Z)')
  await expect(names.first()).toHaveText('Acadia')
})
test('a park opens from its picture and from the keyboard', async ({
  page,
}) => {
  await page.goto('/parks')
  const link = page.getByRole('link', { name: 'Pinnacles', exact: true })
  await link.focus()
  await page.keyboard.press('Enter')
  await expect(page).toHaveURL(/\/parks\/pinnacles$/)
  await page.goto('/parks')
  const art = page
    .locator('.catalog > li', { hasText: 'Guadalupe Mountains' })
    .locator('.art')
  await art.scrollIntoViewIfNeeded()
  const box = (await art.boundingBox())!
  await page.mouse.click(box.x + box.width / 2, box.y + box.height / 2)
  await expect(page).toHaveURL(/\/parks\/guadalupe-mountains$/)
})

test('home maps all 65 parks and opens a selected guide', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.park-map-marker')).toHaveCount(65)
  await expect(
    page.getByRole('button', { name: 'Kings Canyon', exact: true }),
  ).toBeAttached()
  await expect(
    page.getByRole('button', { name: 'American Samoa', exact: true }),
  ).toBeAttached()
  const marker = page.getByRole('button', { name: 'Yellowstone', exact: true })
  const card = page.getByRole('region', { name: 'Yellowstone', exact: true })
  await marker.focus()
  await expect(card).toHaveCount(0)
  await marker.press('Enter')
  await expect(marker).toHaveAttribute('aria-pressed', 'true')
  await expect(card).toBeFocused()
  await page.keyboard.press('Tab')
  await expect(
    card.getByRole('link', { name: 'Explore the park' }),
  ).toBeFocused()
  await page.keyboard.press('Escape')
  await expect(card).toHaveCount(0)
  await expect(marker).toBeFocused()
  await page
    .getByRole('button', { name: 'Crater Lake', exact: true })
    .press('Enter')
  await expect(
    page.getByRole('heading', { name: 'Crater Lake', exact: true }),
  ).toBeVisible()
  await page.getByRole('link', { name: 'Explore the park' }).click()
  await expect(page).toHaveURL(/\/parks\/crater-lake$/)
  await page.goto('/')
  await page.getByRole('link', { name: 'List', exact: true }).click()
  await expect(page).toHaveURL(/\/parks$/)
})

test('a passport region highlights its parks and opens one on the map', async ({
  page,
}) => {
  await page.goto('/')
  await expect
    .poll(() =>
      page
        .locator('.panorama img')
        .evaluate((x: HTMLImageElement) => x.naturalWidth),
    )
    .toBeGreaterThan(0)
  const filter = page
    .getByRole('group', { name: 'Highlight a passport region' })
    .getByRole('button', { name: 'Southeast' })
  await filter.click()
  await expect(filter).toHaveAttribute('aria-pressed', 'true')
  await expect(
    page.locator('.park-map-marker[data-faded="false"]'),
  ).toHaveCount(8)
  await expect(page.locator('.passport-parks li')).toHaveCount(8)
  // A park from the list shows even when the map was zoomed in elsewhere.
  for (let i = 0; i < 5; i++) await zoomIn(page)
  await expect(
    page.getByRole('button', { name: 'Everglades', exact: true }),
  ).toBeHidden()
  await page.getByRole('button', { name: 'Show Everglades on the map' }).click()
  const card = page.getByRole('region', { name: 'Everglades', exact: true })
  await expect(card).toBeInViewport({ ratio: 1 })
  await expect(
    page.getByRole('button', { name: 'Everglades', exact: true }),
  ).toBeInViewport()
  await page.keyboard.press('Escape')
  await filter.click()
  await expect(page.locator('.passport-parks')).toHaveCount(0)
  await expect(page.locator('[data-faded="true"]')).toHaveCount(0)
  for (const width of [320, 390, 768, 1100, 1440]) {
    await page.setViewportSize({ width, height: 900 })
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(width)
  }
})

test('park names show in full on the small maps', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Names appear on hover')
  await page.goto('/')
  await page.getByRole('button', { name: 'Midwest' }).click()
  const dots = page.locator('.park-map-inset .park-map-marker')
  await expect(dots).toHaveCount(12)
  for (const dot of await dots.all()) {
    await dot.hover()
    await expect(dot).toHaveCSS('opacity', '1')
    // Just under 1, because the hovered dot's scaling rounds the measurement.
    await expect(dot.locator('.park-map-name')).toBeInViewport({ ratio: 0.99 })
  }
})

test('pressing outside the preview closes it', async ({ page }) => {
  await page.goto('/')
  const card = page.getByRole('region', { name: 'Acadia', exact: true })
  const marker = page.getByRole('button', { name: 'Acadia', exact: true })
  await marker.press('Enter')
  await card.getByRole('heading').click()
  await zoomIn(page)
  await expect(card).toBeVisible()
  // Empty map, then the page around it.
  const map = (await page
    .locator('.park-map-main .park-map-geography')
    .boundingBox())!
  await page.mouse.click(map.x + 4, map.y + map.height / 3)
  await expect(card).toHaveCount(0)
  await page
    .getByRole('button', { name: 'Reset Contiguous United States map' })
    .click()
  await marker.press('Enter')
  await expect(card).toBeVisible()
  await page.locator('.lede').click({ position: { x: 5, y: 5 } })
  await expect(card).toHaveCount(0)
  // Another dot swaps the preview.
  await marker.press('Enter')
  await page
    .getByRole('button', { name: 'Glacier', exact: true })
    .click({ position: { x: 4, y: 4 } })
  await expect(
    page.getByRole('region', { name: 'Glacier', exact: true }),
  ).toBeVisible()
  await expect(card).toHaveCount(0)
})

test('a tap on crowded dots zooms in before choosing', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Touch test')
  await page.goto('/')
  const map = page.locator('.park-map-main .park-map-geography')
  await page.getByRole('button', { name: 'Acadia', exact: true }).tap()
  await expect(page.getByRole('region', { name: 'Acadia' })).toBeInViewport({
    ratio: 1,
  })
  await page.getByRole('button', { name: 'Close preview' }).tap()
  const zion = page.getByRole('button', { name: 'Zion', exact: true })
  await zion.tap()
  await expect(map).toHaveAttribute('data-zoomed', 'true')
  const card = page.getByRole('region', { name: 'Zion', exact: true })
  await expect(card).toHaveCount(0)
  await zion.tap()
  await expect(card).toBeInViewport({ ratio: 1 })
  // The chosen dot stays clear of the sheet.
  const dot = (await zion.boundingBox())!
  expect(dot.y).toBeGreaterThan(0)
  expect(dot.y + dot.height).toBeLessThan((await card.boundingBox())!.y)
})

test('zoomed home maps keep touch scrolling until pan mode is enabled', async ({
  page,
  isMobile,
}) => {
  test.skip(!isMobile, 'Touch test')
  await page.goto('/')
  const map = page.locator('.park-map-main .park-map-geography')
  await zoomIn(page)
  await expect(map).toHaveCSS('touch-action', 'pan-y')
  const pan = map.getByRole('button', { name: 'Pan map' })
  await pan.tap()
  await expect(map).toHaveCSS('touch-action', 'none')
  await map.getByRole('button', { name: 'Done panning' }).tap()
  await expect(map).toHaveCSS('touch-action', 'pan-y')
  await pan.tap()
  await map
    .getByRole('button', { name: 'Reset Contiguous United States map' })
    .tap()
  await expect(map).toHaveCSS('touch-action', 'pan-y')
  await expect(pan).toHaveCount(0)
})
test('trackpad pinching zooms the home map around the pointer', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Trackpad gesture test')
  await page.goto('/')
  const map = page.locator('.park-map-main .park-map-geography')
  const svg = map.locator('svg')
  const initial = await svg.getAttribute('viewBox')
  const box = (await map.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  await page.mouse.wheel(0, 60)
  await expect(svg).toHaveAttribute('viewBox', initial!)
  await map.scrollIntoViewIfNeeded()
  const center = (await map.boundingBox())!
  await page.mouse.move(
    center.x + center.width / 2,
    center.y + center.height / 2,
  )
  await page.keyboard.down('Control')
  await page.mouse.wheel(0, -50)
  await page.keyboard.up('Control')
  await expect(map).toHaveAttribute('data-zoomed', 'true')
  await expect(svg).not.toHaveAttribute('viewBox', initial!)
  const zoomed = await svg.getAttribute('viewBox')
  await page.mouse.move(
    center.x + center.width / 2,
    center.y + center.height / 2,
  )
  await page.mouse.down()
  await page.mouse.move(
    center.x + center.width / 2 + 65,
    center.y + center.height / 2 + 35,
    { steps: 5 },
  )
  await page.mouse.up()
  await expect(svg).not.toHaveAttribute('viewBox', zoomed!)
  await page
    .getByRole('button', { name: 'Reset Contiguous United States map' })
    .click()
  await expect(svg).toHaveAttribute('viewBox', initial!)
  await map.evaluate((element) => {
    const start = new MouseEvent('gesturestart', {
      bubbles: true,
      cancelable: true,
    })
    element.dispatchEvent(start)
    const change = new MouseEvent('gesturechange', {
      bubbles: true,
      cancelable: true,
      clientX: element.getBoundingClientRect().left + element.clientWidth / 2,
      clientY: element.getBoundingClientRect().top + element.clientHeight / 2,
    })
    Object.defineProperty(change, 'scale', { value: 2 })
    element.dispatchEvent(change)
  })
  await expect(map).toHaveAttribute('data-zoomed', 'true')
})

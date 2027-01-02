import { readFileSync } from 'node:fs'
import { test, expect, type Page } from '@playwright/test'
import type { Park } from '../src/schema'

const mercator = (lat: number) =>
  Math.log(Math.tan(Math.PI / 4 + (lat * Math.PI) / 360)) * (180 / Math.PI)

// The map loads when it nears the screen. Drawing it is slow without a GPU, so
// tests that never look at it keep it from loading.
async function withoutMap(page: Page) {
  await page.addInitScript(() => {
    window.IntersectionObserver = class {
      observe() {}
      disconnect() {}
    } as unknown as typeof IntersectionObserver
  })
}

async function blockFeedsAndTiles(page: Page) {
  await page.route('**/api/parks/**', (route) =>
    route.fulfill({
      json: { status: 'unavailable', checkedAt: null, data: null },
    }),
  )
  await page.route('https://server.arcgisonline.com/**', (route) =>
    route.abort(),
  )
}

async function hoverName(page: Page, slug: string, file: 'roads' | 'trails') {
  const names = JSON.parse(
    readFileSync('public/parks/' + slug + '/' + file + '.geojson', 'utf8'),
  ).features.map((f: { properties: { name: string } }) => f.properties.name)
  const tip = page.locator('.road-tip')
  await expect(async () => {
    let seen = ''
    for (const { x, y } of await linePoints(page, slug, file)) {
      await page.mouse.move(x, y)
      await page.waitForTimeout(60)
      if (await tip.isVisible()) seen = (await tip.textContent())!
      if (names.includes(seen)) break
    }
    expect(names).toContain(seen)
  }).toPass()
}

// Find named roads or trails on screen by measuring from two landmark dots.
async function linePoints(page: Page, slug: string, file: 'roads' | 'trails') {
  const { places }: Park = JSON.parse(
    readFileSync('content/parks/' + slug + '/park.json', 'utf8'),
  )
  const west = places.reduce((a, b) => (a.lng < b.lng ? a : b))
  const east = places.reduce((a, b) => (a.lng > b.lng ? a : b))
  const dot = async (name: string) => {
    const box = (await page
      .locator('#terrain .pin')
      .and(page.locator(`[aria-label$="${name}"]`))
      .first()
      .boundingBox())!
    return { x: box.x + box.width / 2, y: box.y + box.height / 2 }
  }
  const a = await dot(west.name),
    b = await dot(east.name)
  const scale = (b.x - a.x) / (east.lng - west.lng)
  const map = (await page.locator('#terrain').boundingBox())!
  const roads: {
    properties: { name: string | null }
    geometry: { coordinates: [number, number][][] }
  }[] = JSON.parse(
    readFileSync('public/parks/' + slug + '/' + file + '.geojson', 'utf8'),
  ).features
  const points = roads
    .filter((r) => r.properties.name)
    .flatMap((r) => r.geometry.coordinates.flat())
    .map(([lng, lat]) => ({
      x: a.x + (lng - west.lng) * scale,
      y: a.y - (mercator(lat) - mercator(west.lat)) * scale,
    }))
    .filter(
      ({ x, y }) =>
        x > map.x + 5 &&
        x < map.x + map.width - 5 &&
        y > Math.max(map.y, 0) + 5 &&
        y < Math.min(map.y + map.height, page.viewportSize()!.height) - 5,
    )
  // Landmarks and labels cover some roads.
  return page.evaluate(
    (list) =>
      list
        .filter(({ x, y }) =>
          document.elementFromPoint(x, y)?.matches('canvas'),
        )
        .filter((_, i, all) => i % Math.ceil(all.length / 12) === 0),
    points,
  )
}

for (const [slug, lots] of [
  ['guadalupe-mountains', 7],
  ['hawaii-volcanoes', 8],
  ['pinnacles', 9],
  ['death-valley', 12],
  ['yosemite', 12],
  ['sequoia-kings-canyon', 14],
  ['redwood', 12],
  ['joshua-tree', 13],
  ['saguaro', 11],
  ['acadia', 14],
  ['white-sands', 9],
  ['carlsbad-caverns', 3],
  ['indiana-dunes', 13],
  ['haleakala', 8],
] as const) {
  test('planner: ' + slug, async ({ page }) => {
    await withoutMap(page)
    await blockFeedsAndTiles(page)
    await page.goto('/parks/' + slug)
    await expect(
      page.getByRole('link', { name: 'Daybreak home' }),
    ).toBeVisible()
    await expect(page.getByRole('heading', { name: 'Weather' })).toHaveCount(0)
    await expect(page.getByText('Park alerts · Unavailable')).toBeVisible()
    await expect(page.getByLabel('Length of stay')).toHaveValue('1 day')
    const slider = page.getByLabel('Max difficulty')
    await expect(slider).toHaveValue('1')
    await slider.press('Home')
    await expect(slider).toHaveAttribute('aria-valuetext', 'Casual')
    await expect(
      page.locator('.options').getByText(/^(Medium|Tough) ·/),
    ).toHaveCount(0)
    await slider.press('End')
    await expect(slider).toHaveAttribute('aria-valuetext', 'Tough')
    await page.getByLabel('Length of stay').selectOption({ label: '2 days' })
    await page.locator('.options button').first().press('Enter')
    await expect(page.locator('.day')).toHaveCount(2)
    await expect(page.getByLabel('Start date')).toHaveValue(
      /^\d{4}-\d{2}-\d{2}$/,
    )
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
  })
  test('map: ' + slug, async ({ page }) => {
    await blockFeedsAndTiles(page)
    await page.goto('/parks/' + slug)
    await page.getByLabel('Max difficulty').press('End')
    await page.getByLabel('Length of stay').selectOption({ label: '2 days' })
    await page.locator('.options button').first().press('Enter')
    await page
      .getByRole('button', { name: 'Parking lots', exact: true })
      .click()
    await page.locator('#terrain').scrollIntoViewIfNeeded()
    await expect(page.locator('#landmarks button')).toHaveCount(lots)
    await expect(
      page
        .locator('#terrain .access-badge img[src="/visitor-center.svg"]')
        .first(),
    ).toBeVisible()
    await expect(page.locator('#terrain .pin').first()).toBeAttached()
    await hoverName(page, slug, 'roads')
    await page.getByRole('button', { name: 'Full screen' }).click()
    await expect(page.locator('.frame.expanded')).toHaveCount(1)
    await page.getByRole('button', { name: 'Close full screen' }).click()
    await expect(page.locator('.frame.expanded')).toHaveCount(0)
    await page.locator('#map .bar button').first().click()
    await expect(page.locator('.caption')).toContainText(
      /Visitor Center|Welcome Center|Museum/,
    )
    await expect(page.locator('#terrain .access.chosen')).toHaveCount(1)
    await page.locator('.stop button').first().click()
    await expect(page.locator('#terrain .pin.chosen')).toHaveCount(1)
    await expect(page.locator('#terrain')).toBeInViewport({ ratio: 0.9 })
    expect(
      await page
        .locator('body')
        .evaluate((b) => b.scrollWidth <= window.innerWidth),
    ).toBe(true)
  })
}
test('a failed refresh keeps the last alerts', async ({ page }) => {
  await withoutMap(page)
  await page.clock.install()
  let online = true
  await page.route('**/api/parks/**', (route) =>
    online && route.request().url().endsWith('/conditions')
      ? route.fulfill({
          json: {
            status: 'fresh',
            checkedAt: Date.now(),
            data: [
              {
                title: 'Guadalupe Peak closed today',
                description: 'High wind.',
                category: 'Park Closure',
                url: '',
              },
            ],
          },
        })
      : route.abort(),
  )
  await page.goto('/parks/guadalupe-mountains')
  await page.getByLabel('Max difficulty').press('End')
  await expect(page.getByText('1 park alert')).toBeVisible()
  online = false
  await page.clock.runFor(900000)
  await expect(page.getByText('1 park alert · Outdated')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Summit day' })).toHaveCount(0)
})
for (const [title, message, trips] of [
  ['Park Closed', 'The park is reported closed', 0],
  ['Guadalupe Peak closed today', '1 trip is hidden', 2],
] as const) {
  test('explains hidden trips: ' + title, async ({ page }) => {
    await withoutMap(page)
    await page.route('**/api/parks/**', (route) =>
      route.fulfill({
        json: {
          status: 'fresh',
          checkedAt: Date.now(),
          data: route.request().url().endsWith('/conditions')
            ? [{ title, description: '', category: 'Park Closure', url: '' }]
            : [],
        },
      }),
    )
    await page.goto('/parks/guadalupe-mountains')
    await page.getByLabel('Max difficulty').press('End')
    await expect(page.getByText(message)).toBeVisible()
    await expect(page.getByText('No matching trips')).toHaveCount(0)
    await expect(page.locator('.options button')).toHaveCount(trips)
    await expect(page.getByRole('link', { name: title })).toHaveAttribute(
      'href',
      'https://www.nps.gov/gumo/planyourvisit/conditions.htm',
    )
  })
}
test('a plan warns when its seasonal roads are closed', async ({ page }) => {
  await withoutMap(page)
  await page.route('**/api/parks/**', (route) => route.abort())
  await page.goto('/parks/yosemite')
  const trip = page.getByRole('button', { name: 'Glacier Point and Sentinel' })
  await trip.click()
  await page.getByLabel('Start date').fill('2027-07-15')
  await expect(page.getByText('Usually closed on this date')).toHaveCount(0)
  await page.getByLabel('Start date').fill('2027-01-15')
  await expect(page.getByText('Usually closed on this date')).toHaveCount(2)
})
test('summit safety and long drives show without opening a stop', async ({
  page,
}) => {
  await withoutMap(page)
  await page.route('**/api/parks/**', (route) => route.abort())
  await page.goto('/parks/guadalupe-mountains')
  await page.getByLabel('Max difficulty').press('End')
  await page.getByRole('button', { name: 'Summit day' }).click()
  await expect(page.getByText('2,999 ft climb')).toBeVisible()
  await expect(page.getByText('gallon of water')).toBeVisible()
  await page.getByLabel('Length of stay').selectOption('4 days')
  await page.locator('.options button').first().click()
  await expect(page.getByText('About 120 min drive').first()).toBeVisible()
  await expect(
    page.getByLabel('Add stop on day 1').locator('option[value=dog]'),
  ).toHaveCount(0)
})
test('show on map frames the stop and its parking', async ({ page }) => {
  await page.route('**/api/parks/**', (route) => route.abort())
  await page.goto('/parks/guadalupe-mountains')
  await page.getByLabel('Max difficulty').press('End')
  await page.getByRole('button', { name: 'Summit day' }).click()
  await page.getByRole('button', { name: /^Show Guadalupe Peak/ }).click()
  await expect(page.locator('#terrain')).toBeInViewport({ ratio: 0.9 })
  await expect(page.locator('#terrain .pin.chosen')).toBeInViewport()
  await expect(
    page.locator('#terrain .access.chosen .access-badge'),
  ).toBeInViewport({ ratio: 1 })
  await expect(page.locator('.caption')).toContainText(
    'Park at Pine Springs Trailhead',
  )
})
test('choosing a parking pin scrolls the list to its row', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Phones show the map and list separately')
  await page.route('**/api/parks/**', (route) => route.abort())
  await page.goto('/parks/acadia')
  await page.locator('#terrain').scrollIntoViewIfNeeded()
  await expect(page.locator('#terrain .pin')).toHaveCount(13)
  // The last lot starts out below the visible part of the list.
  const lots = page.locator('#terrain .access:not([aria-label*="Zoom in"])')
  await lots.last().press('Enter')
  const row = page.locator('#landmarks button[aria-pressed="true"]')
  await expect(row).toBeInViewport()
})
test('a plan warns when the sun never rises but not when it never sets', async ({
  page,
}) => {
  await withoutMap(page)
  await page.route('**/api/parks/**', (route) => route.abort())
  await page.goto('/parks/gates-of-the-arctic')
  await page.getByLabel('Max difficulty').press('End')
  await page.locator('.options button').first().click()
  const warning = page.getByText('outside daylight hours').first()
  await page.getByLabel('Start date').fill('2027-12-20')
  await expect(warning).toBeVisible()
  await page.getByLabel('Start date').fill('2027-06-20')
  await expect(warning).toHaveCount(0)
})
test('every stop number is visible on the map', async ({ page }) => {
  await page.route('**/api/parks/**', (route) => route.abort())
  await page.goto('/parks/guadalupe-mountains')
  await page.getByLabel('Max difficulty').press('End')
  await page.getByRole('button', { name: 'Fossils and canyon' }).click()
  await page.locator('#terrain').scrollIntoViewIfNeeded()
  const numbers = page.locator('#terrain .numbered em')
  await expect(numbers).toHaveCount(3)
  await expect
    .poll(() =>
      numbers.evaluateAll((els) => {
        for (const el of els) {
          const r = el.getBoundingClientRect()
          const [x, y] = [r.x + r.width / 2, r.y + r.height / 2]
          if (document.elementFromPoint(x, y) !== el) return false
        }
        return true
      }),
    )
    .toBe(true)
  await expect(
    page.getByRole('button', { name: 'Stop 1: Pine Springs Visitor Center' }),
  ).toBeAttached()
})
test('phones show every landmark and roomy header links', async ({ page }) => {
  await page.route('**/api/parks/**', (route) => route.abort())
  for (const width of [320, 375, 390]) {
    await page.setViewportSize({ width, height: 812 })
    await page.goto('/parks/guadalupe-mountains')
    await page.getByLabel('Max difficulty').press('End')
    const list = page.locator('#landmarks')
    const views = page.getByRole('group', { name: 'Landmark view' })
    await expect(page.locator('#terrain')).toBeVisible()
    await expect(list).toBeHidden()
    await views.getByRole('button', { name: 'List' }).click()
    await expect(list).toBeVisible()
    await expect(page.locator('#terrain')).toBeHidden()
    expect(
      await list.evaluate((el) => el.scrollHeight <= el.clientHeight),
    ).toBe(true)
    const links = page.locator('header a:visible')
    await expect(links).toHaveCount(4)
    await expect(links.nth(1)).toHaveAttribute('href', '/parks')
    await expect(links.nth(2)).toHaveAttribute('href', '/')
    const boxes = await links.evaluateAll((els) =>
      els.map((el) => {
        const r = el.getBoundingClientRect()
        return { y: r.y, height: r.height, right: r.right }
      }),
    )
    for (const box of boxes) {
      expect(box.height).toBeGreaterThanOrEqual(44)
      expect(box.y).toBe(boxes[0].y)
      expect(box.right).toBeLessThanOrEqual(width)
    }
  }
})

test('phone map switches views and contains full-screen focus', async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 })
  await page.route('**/api/parks/**', (route) => route.abort())
  await page.route('https://server.arcgisonline.com/**', (route) =>
    route.abort(),
  )
  await page.goto('/parks/guadalupe-mountains')
  const views = page.getByRole('group', { name: 'Landmark view' })
  await views.getByRole('button', { name: 'List' }).click()
  await page.locator('#landmarks button').first().click()
  await expect(views.getByRole('button', { name: 'Map' })).toHaveAttribute(
    'aria-pressed',
    'true',
  )
  await expect(page.locator('.caption')).toBeVisible()
  const open = page.getByRole('button', { name: 'Full screen', exact: true })
  await open.click()
  const modal = page.getByRole('dialog', { name: 'Park map' })
  const close = modal.getByRole('button', { name: 'Close full screen' })
  await expect(modal).toBeVisible()
  await expect(close).toBeFocused()
  await expect
    .poll(() => page.evaluate(() => document.documentElement.style.overflow))
    .toBe('hidden')
  await page.keyboard.press('Tab')
  expect(
    await page.evaluate(() =>
      document.querySelector('dialog:modal')?.contains(document.activeElement),
    ),
  ).toBe(true)
  await page.keyboard.press('Escape')
  await expect(modal).toHaveCount(0)
  await expect(open).toBeFocused()
  await expect
    .poll(() => page.evaluate(() => document.documentElement.style.overflow))
    .toBe('')
})
test('pinching a trackpad zooms the map but scrolling moves the page', async ({
  page,
  isMobile,
}) => {
  test.skip(isMobile, 'Phones pinch by touch')
  await page.route('https://server.arcgisonline.com/**', (r) => r.abort())
  await page.goto('/parks/acadia')
  const map = page.locator('#terrain')
  await map.scrollIntoViewIfNeeded()
  const dots = page.locator('#terrain .pin')
  await expect(dots).toHaveCount(13)
  const spread = () =>
    dots.evaluateAll((els) => {
      const xs = els.map((el) => el.getBoundingClientRect().x)
      return Math.max(...xs) - Math.min(...xs)
    })
  // Let the first fit to the park boundary finish.
  await expect(async () => {
    const before = await spread()
    await page.waitForTimeout(300)
    expect(await spread()).toBe(before)
  }).toPass()
  const reset = page.getByRole('button', { name: 'Reset', exact: true })
  await expect(reset).toBeHidden()
  const start = await spread()
  const box = (await map.boundingBox())!
  await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2)
  const top = await page.evaluate(() => scrollY)
  await page.mouse.wheel(0, -60)
  await expect.poll(() => page.evaluate(() => scrollY)).toBeLessThan(top)
  expect(await spread()).toBeCloseTo(start, 0)
  await page.keyboard.down('Control')
  await page.mouse.wheel(0, -25)
  await page.keyboard.up('Control')
  await expect.poll(spread).toBeGreaterThan(start * 1.3)
  await reset.click()
  await expect(reset).toBeHidden()
  expect(await spread()).toBeCloseTo(start, 0)
  await page.getByRole('button', { name: 'Full screen' }).click()
  // Full screen refits the map to its new size.
  await expect.poll(spread).toBeGreaterThan(start)
  const full = await spread()
  await page.mouse.wheel(0, -100)
  await expect.poll(spread).toBeGreaterThan(full * 1.2)
})

test('hovering a trail shows its name', async ({ page }) => {
  await page.route('https://server.arcgisonline.com/**', (r) => r.abort())
  await page.goto('/parks/pinnacles')
  await page.locator('#terrain').scrollIntoViewIfNeeded()
  await expect(page.locator('#terrain .pin').first()).toBeAttached()
  await hoverName(page, 'pinnacles', 'trails')
})

test('entry rules show above the alerts, only where a park has them', async ({
  page,
}) => {
  await withoutMap(page)
  await page.goto('/parks/carlsbad-caverns')
  const notice = page.getByRole('region', { name: 'Before you go' })
  await expect(notice).toContainText('Timed entry for the cavern')
  const alerts = page.locator('.conditions')
  expect((await notice.boundingBox())!.y).toBeLessThan(
    (await alerts.boundingBox())!.y,
  )
  await page.goto('/parks/joshua-tree')
  await expect(alerts).toBeVisible()
  await expect(notice).toHaveCount(0)
})

// The new guides use the same shared page with a smaller set of NPS-sourced stops.
for (const slug of [
  'american-samoa',
  'arches',
  'badlands',
  'big-bend',
  'biscayne',
  'black-canyon-of-the-gunnison',
  'bryce-canyon',
  'canyonlands',
  'capitol-reef',
  'channel-islands',
  'chiricahua',
  'congaree',
  'crater-lake',
  'cuyahoga-valley',
  'denali',
  'dry-tortugas',
  'everglades',
  'gates-of-the-arctic',
  'gateway-arch',
  'glacier',
  'glacier-bay',
  'grand-canyon',
  'grand-teton',
  'great-basin',
  'great-sand-dunes',
  'great-smoky-mountains',
  'hot-springs',
  'isle-royale',
  'katmai',
  'kenai-fjords',
  'kobuk-valley',
  'lake-clark',
  'lassen-volcanic',
  'mammoth-cave',
  'mesa-verde',
  'mount-rainier',
  'new-river-gorge',
  'north-cascades',
  'ocmulgee-mounds',
  'olympic',
  'petrified-forest',
  'rocky-mountain',
  'shenandoah',
  'theodore-roosevelt',
  'virgin-islands',
  'voyageurs',
  'wind-cave',
  'wrangell-st-elias',
  'yellowstone',
  'zion',
]) {
  test('catalog guide: ' + slug, async ({ page }) => {
    const park: Park = JSON.parse(
      readFileSync('content/parks/' + slug + '/park.json', 'utf8'),
    )
    await withoutMap(page)
    await blockFeedsAndTiles(page)
    await page.goto('/parks/' + slug)
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(park.name)
    await expect(page.locator('#landmarks button')).toHaveCount(
      park.places.length,
    )
    await expect
      .poll(() =>
        page
          .locator('.park-hero > img')
          .first()
          .evaluate((image: HTMLImageElement) => image.naturalWidth),
      )
      .toBeGreaterThan(0)
    await page.getByLabel('Max difficulty').press('End')
    await page.getByLabel('Length of stay').selectOption({ label: '2 days' })
    const option = page.locator('.options button').first()
    const title = await option.locator('b').innerText()
    const trip = park.trips.find(
      (trip) => trip.title === title && trip.days.length === 2,
    )
    if (!trip) throw new Error(`Unknown two-day trip: ${title}`)

    await option.click()
    const days = page.locator('.day')
    await expect(days).toHaveCount(trip.days.length)
    for (const [index, activities] of trip.days.entries()) {
      await expect(days.nth(index).locator('.stop')).toHaveCount(
        activities.length,
      )
    }
  })
}

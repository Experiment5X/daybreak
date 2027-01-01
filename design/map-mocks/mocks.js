const REGIONS = {
  pn: { name: 'Pacific Northwest & Alaska', art: 'mount-rainier', focus: 0.62 },
  we: { name: 'Western', art: 'yosemite', focus: 0.1 },
  rm: { name: 'Rocky Mountain', art: 'grand-teton', focus: 0.54 },
  sw: { name: 'Southwest', art: 'big-bend', focus: 0.5 },
  mw: { name: 'Midwest', art: 'voyageurs', focus: 0.5 },
  se: { name: 'Southeast', art: 'great-smoky-mountains', focus: 0.75 },
  ma: { name: 'Mid-Atlantic', art: 'shenandoah', focus: 0.5 },
  na: { name: 'North Atlantic', art: 'acadia', focus: 0.84 },
}
const INSET_ART = ['', 'denali', 'hawaii-volcanoes', 'american-samoa', 'virgin-islands']
// West to east, like the map below, with each scene's middle as a percentage.
const PANORAMA = __PANORAMA__
const COPY = {
  regions: ['Explore the national parks', 'Discover all 65 national parks, grouped by passport region.'],
  panorama: ['Explore the national parks', 'Discover all 65 national parks and plan your next adventure.'],
  illustrated: ['Explore the national parks', 'Discover all 65 national parks. Pick a dot to see its park fill the region.'],
  years: ['How the parks grew', 'From Yellowstone in 1872 to all 65 national parks today.'],
}
const $ = (s, el = document) => el.querySelector(s)
const $$ = (s, el = document) => [...el.querySelectorAll(s)]
const hero = (slug) => IMAGES[slug]
const wide = (slug) => IMAGES['wide/' + slug] ?? IMAGES[slug]
const parks = MAPS.flatMap((m) => m.parks)
const still = matchMedia('(prefers-reduced-motion: reduce)').matches
let mode, region, timer

$('#pano').innerHTML = `<div><img src="${IMAGES.panorama}" alt="Six national parks joined into one landscape, from Mount Rainier in the west to Acadia in the east">${PANORAMA.map(
  ([slug, at]) => {
    const p = parks.find((p) => p.id === slug)
    return `<button data-slug="${slug}" data-r="${p.r}" style="left:${at}%"><i></i>${p.name}</button>`
  },
).join('')}</div>`

$('#legend').innerHTML = Object.entries(REGIONS)
  .map(([id, r]) => `<button data-r="${id}" aria-pressed="false"><i></i>${r.name} <b>${parks.filter((p) => p.r === id).length}</b></button>`)
  .join('')

$('#canvas').innerHTML =
  MAPS.map((m, i) => {
    const groups = [...new Set(m.states.map((s) => s.r))]
    const land = groups
      .map((r) => {
        const d = m.states.filter((s) => s.r === r).map((s) => `<path d="${s.d}"/>`).join('')
        const art = REGIONS[r] ? `<clipPath id="clip-${i}-${r}">${d}</clipPath><image clip-path="url(#clip-${i}-${r})" preserveAspectRatio="none"/>` : ''
        return `<g class="region" data-r="${r}"><g class="edge">${d}</g><g class="land">${d}</g>${art}<g class="lines">${d}</g></g>`
      })
      .join('')
    const dots = m.parks
      .map((p) => `<button class="dot" id="dot-${p.id}" data-r="${p.r}" data-side="${p.x > m.w * 0.62 ? 'left' : 'right'}" style="left:${(p.x / m.w) * 100}%;top:${(p.y / m.h) * 100}%" aria-label="${p.name}"><span>${p.name}</span></button>`)
      .join('')
    return `<figure class="${i ? 'inset' : 'mainland'}" style="--i:${i}">${i ? `<figcaption>${m.name}</figcaption>` : ''}<div class="geo" style="aspect-ratio:${m.w}/${m.h}"><svg viewBox="0 0 ${m.w} ${m.h}" aria-hidden="true">${land}</svg>${dots}</div></figure>`
  }).join('') + '<output id="big-year"></output><section id="card" tabindex="-1" hidden></section>'

// Fit a 3:1 banner over the region's bounding box, keeping its focal point in view.
function paint(i, r, slug, focus = 0.5) {
  const g = $(`#canvas figure:nth-of-type(${i + 1}) .region[data-r="${r}"]`)
  const box = $('.edge', g).getBBox()
  const h = Math.max(box.height, box.width / 3)
  const img = $('image', g)
  img.setAttribute('href', wide(slug))
  img.setAttribute('width', h * 3)
  img.setAttribute('height', h)
  img.setAttribute('x', box.x - (h * 3 - box.width) * focus)
  img.setAttribute('y', box.y - (h - box.height) / 2)
}
function paintAll() {
  for (const r in REGIONS) paint(0, r, REGIONS[r].art, REGIONS[r].focus)
  INSET_ART.forEach((slug, i) => i && paint(i, MAPS[i].states[0].r, slug))
}

function light(r) {
  $$('.region, .dot').forEach((el) => el.classList.toggle('dim', !!r && el.dataset.r !== r))
}

function pickRegion(r) {
  region = region === r ? undefined : r
  $$('#legend button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.r === region))
  light(region)
  const list = parks.filter((p) => p.r === region)
  $('#strip').innerHTML = region
    ? `<h2>${REGIONS[region].name}</h2><ul>${list.map((p) => `<li><button data-id="${p.id}"><img src="${hero(p.slug)}" alt="" loading="lazy">${p.name}</button></li>`).join('')}</ul>`
    : ''
}

function open(p) {
  const card = $('#card')
  const main = MAPS[0].parks.includes(p)
  $$('.dot').forEach((d) => d.setAttribute('aria-pressed', d.id === 'dot-' + p.id))
  card.innerHTML = `<img src="${hero(p.slug)}" alt=""><button class="close" aria-label="Close"><svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" stroke-width="2"><path d="M2 2l10 10M12 2L2 12"/></svg></button><div><h2>${p.name}</h2><p class="place" data-r="${p.r}"><i></i>${REGIONS[p.r].name} · established ${p.year}</p><p>${p.hook}</p><a class="go" target="_blank" href="http://localhost:3000/parks/${p.slug}">View park guide</a></div>`
  card.className = main && p.x > 380 ? 'at-left' : 'at-right'
  card.hidden = false
  card.focus({ preventScroll: true })
  if (mode === 'illustrated') {
    paintAll()
    paint(main ? 0 : MAPS.findIndex((m) => m.parks.includes(p)), p.r, p.slug, 0.5)
  }
}
function close() {
  if ($('#card').hidden) return
  $('#card').hidden = true
  const on = $('.dot[aria-pressed=true]')
  on?.setAttribute('aria-pressed', false)
  on?.focus({ preventScroll: true })
  if (mode === 'illustrated') paintAll()
}

function showYear(y) {
  $('#year').value = y
  $('#year').style.setProperty('--done', `${((y - 1872) / 154) * 100}%`)
  parks.forEach((p) => {
    const d = $('#dot-' + p.id)
    d.classList.toggle('later', p.year > y)
    d.classList.toggle('new', p.year === +y)
  })
  const count = parks.filter((p) => p.year <= y).length
  const fresh = parks.filter((p) => p.year === +y).map((p) => p.name)
  $('#big-year').innerHTML = `${y}<small>${count} ${count === 1 ? 'park' : 'parks'}</small>`
  $('#added').textContent = fresh.length ? `New in ${y}: ${fresh.join(', ')}` : ''
}
function stop() {
  clearTimeout(timer)
  timer = undefined
  $('#play').textContent = 'Play'
}
function tick() {
  const y = +$('#year').value
  if (y >= 2026) return stop()
  showYear(y + 1)
  timer = setTimeout(tick, parks.some((p) => p.year === y + 1) ? 650 : 60)
}

function setMode(next) {
  mode = next
  document.body.dataset.mode = mode
  $$('#switch button').forEach((b) => b.setAttribute('aria-pressed', b.dataset.mock === mode))
  $('h1').textContent = COPY[mode][0]
  $('.lede').textContent = COPY[mode][1]
  stop()
  close()
  if (region) pickRegion(region)
  parks.forEach((p) => $('#dot-' + p.id).classList.remove('later', 'new'))
  if (mode === 'illustrated') paintAll()
  if (mode === 'years') showYear(2026)
  scrollTo(0, 0)
}

document.addEventListener('click', (e) => {
  const t = e.target
  const dot = t.closest('.dot')
  const pick = t.closest('[data-id], [data-slug]')
  const mock = t.closest('[data-mock]')
  if (mock) setMode(mock.dataset.mock)
  else if (dot) open(parks.find((p) => 'dot-' + p.id === dot.id))
  else if (pick) {
    open(parks.find((p) => p.id === (pick.dataset.id ?? pick.dataset.slug)))
    $('#canvas').scrollIntoView({ block: 'center', behavior: still ? 'auto' : 'smooth' })
  } else if (t.closest('#legend button')) pickRegion(t.closest('button').dataset.r)
  else if (t.closest('.close') || !t.closest('#card')) close()
})
document.addEventListener('keydown', (e) => e.key === 'Escape' && close())
$('#canvas').addEventListener('pointerover', (e) => {
  if (e.pointerType === 'mouse' && !region && mode !== 'years')
    light(e.target.closest('[data-r]:not(.place)')?.dataset.r)
})
$('#canvas').addEventListener('pointerleave', () => light(region))
$('#year').addEventListener('input', (e) => (stop(), showYear(e.target.value)))
$('#play').addEventListener('click', () => {
  if (timer) return stop()
  if (+$('#year').value >= 2026) showYear(1872)
  $('#play').textContent = 'Pause'
  timer = setTimeout(tick, 650)
})
setMode(COPY[location.hash.slice(1)] ? location.hash.slice(1) : 'panorama')

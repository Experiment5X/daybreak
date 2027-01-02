import type { Park } from '../schema'
import { viewport, type Point, type View } from './camera'

const NUMBERED_MARKER_LIFT = 2500
const SELECTED_MARKER_LIFT = 4000
const STOP_BADGE_SIZE = 12

export function landmarkPin(
  row: Park['places'][number],
  active: string,
  route: string[],
  base: string,
) {
  const content = document.createElement('span')
  content.className = row.side
  if (row.icon !== 'visitor-center') {
    const img = document.createElement('img')
    img.src = base + row.icon + '.svg'
    img.alt = ''
    content.append(img)
  }
  const label = document.createElement('b')
  label.textContent = row.name
  content.append(label)
  const numbers = route.flatMap((id, i) => (id === row.id ? [i + 1] : []))
  const dot = document.createElement('em')
  dot.textContent = numbers.join(', ')
  const name = numbers.length
    ? 'Stop ' + dot.textContent + ': ' + row.name
    : row.name
  const pin = document.createElement('div')
  pin.className =
    'pin' +
    (active === row.id ? ' chosen' : '') +
    (numbers.length ? ' numbered' : '')
  pin.title = name
  pin.dataset.side = row.side
  pin.setAttribute('aria-label', name)
  pin.append(content, dot)
  let lift = numbers.length ? NUMBERED_MARKER_LIFT : 0
  if (row.id === active) lift = SELECTED_MARKER_LIFT
  return { pin, lift }
}

export function createMarkers(node: HTMLDivElement, getView: () => View) {
  const pins = document.createElement('div')
  pins.className = 'pins'
  let markers: { point: Point; element: HTMLElement; lift: number }[] = []
  function positionMarkers() {
    const screen = viewport(node, getView())
    for (const { point, element, lift } of markers) {
      const [x, y] = screen.project([point.lng, point.lat])
      element.style.transform = `translate(${x}px, ${y}px)`
      element.style.zIndex = '' + Math.max(0, Math.round(y) + lift)
    }
  }
  function addMarker(
    point: Point,
    element: HTMLElement,
    lift: number,
    press: () => void,
  ) {
    element.tabIndex = 0
    element.setAttribute('role', 'button')
    element.onclick = press
    element.onkeydown = (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return
      e.preventDefault()
      press()
    }
    markers.push({ point, element, lift })
    pins.append(element)
  }
  function refreshParking(draw: () => void) {
    const focused = document.activeElement?.closest('.access')
    const name = focused?.getAttribute('aria-label')
    for (const { element } of markers)
      if (element.matches('.access')) element.remove()
    markers = markers.filter(({ element }) => !element.matches('.access'))
    draw()
    positionMarkers()
    if (name)
      markers
        .find(({ element }) => element.getAttribute('aria-label') === name)
        ?.element.focus({ preventScroll: true })
  }
  return {
    element: pins,
    position: positionMarkers,
    add: addMarker,
    refreshParking,
    clear() {
      markers = []
      pins.replaceChildren()
    },
  }
}

export function liftOverlappingStopNumbers(node: HTMLElement) {
  // Lift stop numbers clear of the badges they would otherwise cover.
  const badges = [...node.querySelectorAll('.access-badge')].map((b) =>
    b.getBoundingClientRect(),
  )
  for (const pin of node.querySelectorAll('.pin.numbered')) {
    const { x, y } = pin.getBoundingClientRect()
    pin.classList.toggle(
      'badged',
      badges.some(
        (b) =>
          x + STOP_BADGE_SIZE > b.left &&
          x < b.right &&
          y + STOP_BADGE_SIZE > b.top &&
          y < b.bottom,
      ),
    )
  }
}

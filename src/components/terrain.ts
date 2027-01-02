import { Deck, MapView, type Layer } from '@deck.gl/core'
import type {
  FeatureCollection,
  Polygon,
  MultiPolygon,
  MultiLineString,
} from 'geojson'
import type { Park } from '../schema'
import { arrangeLabels } from '../labels'
import { accessLayer } from './access'
import {
  boundaryLayers,
  roadLayers,
  terrainTiles,
  trailLayers,
  type RoadProperties,
} from './terrainLayers'
import { around, at, viewport, type Point, type View } from './camera'
export type Controller = ReturnType<typeof init>

export function init(
  node: HTMLDivElement,
  park: Park,
  onPick: (id: string) => void,
  onError: () => void,
) {
  const base = '/parks/' + park.slug + '/'
  const tiles = terrainTiles()
  let bounds: Point[] = park.places
  let selected = ''
  let parked = ''
  let view = around(node, bounds, 45, 68)
  let boundary: Layer[] = []
  let trails: Layer[] = []
  let roads: Layer[] = []
  let markers: { point: Point; element: HTMLElement; lift: number }[] = []
  let layoutTimer: ReturnType<typeof setTimeout>

  const deck = new Deck({
    parent: node,
    // WebGPU, the default, breaks up lines this thin.
    deviceProps: { type: 'webgl' },
    views: new MapView({ repeat: true }),
    viewState: view,
    controller: {
      scrollZoom: false,
      dragRotate: false,
      touchRotate: false,
      inertia: 250,
    },
    layers: [tiles],
    pickingRadius: 8,
    getTooltip: ({ object }) =>
      object?.name
        ? { text: object.name, className: 'map-tip road-tip' }
        : null,
    onViewStateChange: ({ viewState }) => {
      updateView(viewState as View)
    },
    onError: (error, layer) => {
      console.error(error)
      if (!layer) onError()
    },
  })
  const pins = document.createElement('div')
  pins.className = 'pins'
  const zoom = document.createElement('div')
  zoom.className = 'zoom map-control'
  for (const [label, text, step] of [
    ['Zoom in', '+', 1],
    ['Zoom out', '−', -1],
  ] as const) {
    const button = document.createElement('button')
    button.type = 'button'
    button.title = label
    button.setAttribute('aria-label', label)
    button.textContent = text
    button.onclick = () =>
      updateView({
        ...view,
        zoom: Math.min(view.maxZoom, Math.max(view.minZoom, view.zoom + step)),
      })
    zoom.append(button)
  }
  const credit = document.createElement('div')
  credit.className = 'credit map-control'
  credit.textContent =
    'Tiles © Esri, USGS, National Geographic, GIS community · Boundary © NPS · Roads and trails © NPS and OpenStreetMap contributors'
  node.append(pins, zoom, credit)

  function positionMarkers() {
    const screen = viewport(node, view)
    for (const { point, element, lift } of markers) {
      const [x, y] = screen.project([point.lng, point.lat])
      element.style.transform = `translate(${x}px, ${y}px)`
      element.style.zIndex = '' + Math.max(0, Math.round(y) + lift)
    }
  }
  function updateView(next: View) {
    view = next
    deck.setProps({ viewState: view })
    positionMarkers()
    // Regroup badges and refit labels once the map stops moving.
    clearTimeout(layoutTimer)
    layoutTimer = setTimeout(layoutMarkers, 120)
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
  // Zoom toward the pointer, keeping the place under it still.
  function zoomTo(level: number, e: { clientX: number; clientY: number }) {
    const box = node.getBoundingClientRect()
    const spot = [e.clientX - box.left, e.clientY - box.top]
    const anchor = viewport(node, view).unproject(spot)
    const next = {
      ...view,
      zoom: Math.min(view.maxZoom, Math.max(view.minZoom, level)),
    }
    updateView({ ...next, ...viewport(node, next).panByPosition(anchor, spot) })
  }
  // The frame also holds the map's buttons and caption.
  const frame = node.parentElement!
  const listeners = new AbortController()
  const listen = { signal: listeners.signal, passive: false }
  frame.addEventListener(
    'wheel',
    (e) => {
      // Browsers report a trackpad pinch as a wheel event with Ctrl held.
      const pinch = e.ctrlKey || e.metaKey
      // Plain scrolling moves the page unless the map fills the screen.
      if (!pinch && !frame.matches('.expanded')) return
      e.preventDefault()
      const change = e.deltaY * (e.deltaMode ? 16 : 1) * (pinch ? 0.02 : 0.004)
      zoomTo(view.zoom - Math.max(-0.5, Math.min(0.5, change)), e)
    },
    listen,
  )
  // Safari on Mac reports a pinch with its own events instead.
  let pinchZoom = 0
  type Pinch = MouseEvent & { scale: number }
  if (!navigator.maxTouchPoints) {
    frame.addEventListener(
      'gesturestart',
      (e) => {
        e.preventDefault()
        pinchZoom = view.zoom
      },
      listen,
    )
    frame.addEventListener(
      'gesturechange',
      (e) => {
        e.preventDefault()
        zoomTo(pinchZoom + Math.log2((e as Pinch).scale), e as Pinch)
      },
      listen,
    )
  }
  const reset = () => updateView(around(node, bounds, 45, 68))

  const requests = new AbortController()
  async function loadGeoJSON<T>(file: string, draw: (geo: T) => void) {
    try {
      const response = await fetch(base + file, { signal: requests.signal })
      if (!response.ok) throw new Error(`Map data: ${response.status}`)
      const geo: T = await response.json()
      if (requests.signal.aborted) return
      draw(geo)
      // The boundary hugs some roads, so roads always draw above it.
      deck.setProps({ layers: [tiles, ...boundary, ...trails, ...roads] })
    } catch {
      if (!requests.signal.aborted) {
        credit.textContent += ' · ' + file.split('.')[0] + ' unavailable'
      }
    }
  }
  void loadGeoJSON<FeatureCollection<Polygon | MultiPolygon>>(
    'boundary.geojson',
    (geo) => {
      const result = boundaryLayers(geo, park.places[0].lng)
      bounds = result.bounds
      boundary = result.layers
      if (!selected) reset()
    },
  )
  void loadGeoJSON<FeatureCollection<MultiLineString, { name: string }>>(
    'trails.geojson',
    (geo) => {
      if (!geo.features.length)
        credit.textContent += ' · No trail lines available'
      trails = trailLayers(geo)
    },
  )
  void loadGeoJSON<FeatureCollection<MultiLineString, RoadProperties>>(
    'roads.geojson',
    (geo) => {
      if (!geo.features.length)
        credit.textContent += ' · No road lines available'
      roads = roadLayers(geo)
    },
  )

  const drawParking = accessLayer(
    {
      add: addMarker,
      project: (point) => {
        const [x, y] = viewport(node, view).project([point.lng, point.lat])
        return { x, y }
      },
      fit: (points) => updateView(around(node, points, 70, 70)),
      deepest: () => view.zoom >= view.maxZoom,
    },
    park,
    onPick,
  )
  function layoutMarkers() {
    const focused = document.activeElement?.closest('.access')
    const name = focused?.getAttribute('aria-label')
    for (const { element } of markers)
      if (element.matches('.access')) element.remove()
    markers = markers.filter(({ element }) => !element.matches('.access'))
    drawParking(parked || selected)
    positionMarkers()
    if (name)
      markers
        .find(({ element }) => element.getAttribute('aria-label') === name)
        ?.element.focus({ preventScroll: true })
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
            x + 12 > b.left && x < b.right && y + 12 > b.top && y < b.bottom,
        ),
      )
    }
    arrangeLabels(node.parentElement!)
  }
  const observer = new ResizeObserver(() => {
    if (!node.clientWidth || !node.clientHeight) return
    if (selected) positionMarkers()
    else reset()
    layoutMarkers()
  })
  observer.observe(node)
  function render(active: string, route: string[], lotName: string | null) {
    selected = active
    const stopLot = park.parking.findIndex((l) => l.name === lotName)
    parked = stopLot >= 0 ? 'lot' + stopLot : ''
    markers = []
    pins.replaceChildren()
    for (const row of park.places) {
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
      // Clear the access badges at 800 plus their vertical position.
      addMarker(
        row,
        pin,
        row.id === active ? 4000 : numbers.length ? 2500 : 0,
        () => onPick(row.id),
      )
      if (active === row.id)
        updateView(
          around(node, [row, park.parking[stopLot] ?? row], 70, 70, 14),
        )
    }
    const lot = park.parking.find((_, i) => active === 'lot' + i)
    if (lot) updateView(at(lot, 15))
    if (!active) reset()
    layoutMarkers()
  }
  return {
    reset,
    render,
    destroy() {
      requests.abort()
      listeners.abort()
      observer.disconnect()
      clearTimeout(layoutTimer)
      deck.finalize()
      node.replaceChildren()
    },
  }
}

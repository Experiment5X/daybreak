import { Deck, MapView, type Layer } from '@deck.gl/core'
import { MaskExtension, PathStyleExtension } from '@deck.gl/extensions'
import { TileLayer } from '@deck.gl/geo-layers'
import { BitmapLayer, PathLayer, SolidPolygonLayer } from '@deck.gl/layers'
import type {
  FeatureCollection,
  Polygon,
  MultiPolygon,
  MultiLineString,
  Position,
} from 'geojson'
import type { Park } from '../schema'
import { arrangeLabels } from '../labels'
import { accessLayer } from './access'
import { around, at, viewport, type Point, type View } from './camera'
export type Controller = ReturnType<typeof init>

type Road = {
  path: Position[]
  name: string | null
  minor: boolean
  unpaved: boolean
}
type Trail = { path: Position[]; name: string }
const line = (road: Road) => road.path as [number, number][]
const width = (road: Road) => (road.minor ? 2 : 3.5)

const terrain = () =>
  new TileLayer<ImageBitmap>({
    id: 'tiles',
    // Draw 256px source tiles at 128 CSS pixels for finer terrain detail.
    tileSize: 128,
    maxZoom: 18,
    maxRequests: 20,
    getTileData: async ({ index: { x, y, z }, signal }) => {
      const res = await fetch(
        `https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/${z}/${y}/${x}`,
        { signal },
      )
      if (!res.ok) throw Error('Tile ' + res.status)
      return createImageBitmap(await res.blob())
    },
    // A missing tile leaves a gap in the terrain; the rest of the map still works.
    onTileError: () => {},
    renderSubLayers: ({ id, data, tile }) => {
      const [[west, south], [east, north]] = tile.boundingBox
      return new BitmapLayer({
        id,
        image: data,
        bounds: [west, south, east, north],
        desaturate: 0.35,
        tintColor: [255, 251, 242],
      })
    },
  })

export function init(
  node: HTMLDivElement,
  p: Park,
  pick: (id: string) => void,
  fail: () => void,
) {
  const base = '/parks/' + p.slug + '/'
  const tiles = terrain()
  let bounds: Point[] = p.places
  let selected = ''
  let parked = ''
  let view = around(node, bounds, 45, 68)
  let boundary: Layer[] = []
  let trails: Layer[] = []
  let roads: Layer[] = []
  let markers: { point: Point; element: HTMLElement; lift: number }[] = []
  let settle: ReturnType<typeof setTimeout>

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
      show(viewState as View)
    },
    onError: (error, layer) => {
      console.error(error)
      if (!layer) fail()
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
      show({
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

  function place() {
    const screen = viewport(node, view)
    for (const { point, element, lift } of markers) {
      const [x, y] = screen.project([point.lng, point.lat])
      element.style.transform = `translate(${x}px, ${y}px)`
      element.style.zIndex = '' + Math.max(0, Math.round(y) + lift)
    }
  }
  function show(next: View) {
    view = next
    deck.setProps({ viewState: view })
    place()
    // Regroup badges and refit labels once the map stops moving.
    clearTimeout(settle)
    settle = setTimeout(layout, 120)
  }
  function add(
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
    show({ ...next, ...viewport(node, next).panByPosition(anchor, spot) })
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
  const reset = () => show(around(node, bounds, 45, 68))

  const controller = new AbortController()
  const load = <T>(file: string, draw: (geo: T) => void) =>
    fetch(base + file, { signal: controller.signal })
      .then((r) => r.json())
      .then((geo: T) => {
        if (controller.signal.aborted) return
        draw(geo)
        // The boundary hugs some roads, so roads always draw above it.
        deck.setProps({ layers: [tiles, ...boundary, ...trails, ...roads] })
      })
      .catch(() => {
        if (!controller.signal.aborted)
          credit.textContent += ' · ' + file.split('.')[0] + ' unavailable'
      })
  load<FeatureCollection<Polygon | MultiPolygon>>('boundary.geojson', (geo) => {
    const polygons = geo.features.flatMap((f) =>
      f.geometry.type === 'Polygon'
        ? [f.geometry.coordinates]
        : f.geometry.coordinates,
    )
    const rings = polygons.flat()
    bounds = rings.flat().map(([lng, lat]) => ({ lng, lat }))
    const lng = p.places[0].lng
    boundary = [
      // Shade all but the park. Cutting the park out of the shade instead can
      // take half a minute where two parks share a border.
      new SolidPolygonLayer<Position[][]>({
        id: 'park',
        operation: 'mask',
        data: polygons,
        getPolygon: (d) => d as [number, number][][],
      }),
      new SolidPolygonLayer<[number, number][]>({
        id: 'outside',
        data: [
          [
            [lng - 80, -80],
            [lng - 80, 80],
            [lng + 80, 80],
            [lng + 80, -80],
          ],
        ],
        getPolygon: (d) => d,
        getFillColor: [33, 77, 69, 59],
        extensions: [new MaskExtension()],
        ...{ maskId: 'park', maskInverted: true },
      }),
      new PathLayer<Position[]>({
        id: 'boundary',
        data: rings,
        getPath: (d) => d as [number, number][],
        getColor: [24, 98, 80],
        getWidth: 1.6,
        widthUnits: 'pixels',
        jointRounded: true,
      }),
    ]
    if (!selected) reset()
  })
  load<FeatureCollection<MultiLineString, { name: string }>>(
    'trails.geojson',
    (geo) => {
      if (!geo.features.length)
        credit.textContent += ' · No trail lines available'
      const shared = {
        data: geo.features.flatMap((f) =>
          f.geometry.coordinates.map((path) => ({ ...f.properties, path })),
        ),
        getPath: (d: Trail) => d.path as [number, number][],
        widthUnits: 'pixels',
        jointRounded: true,
      } as const
      trails = [
        // A pale line underneath keeps the dashes clear of the terrain.
        new PathLayer<Trail>({
          ...shared,
          id: 'trail-casings',
          pickable: true,
          getWidth: 3,
          getColor: [255, 255, 255, 170],
        }),
        new PathLayer<Trail>({
          ...shared,
          id: 'trails',
          getWidth: 1.6,
          getColor: [122, 40, 92],
          extensions: [
            new PathStyleExtension({ dash: true, dashMode: 'path' }),
          ],
          ...{ getDashArray: [6, 4], dashUnits: 'pixels' },
        }),
      ]
    },
  )
  load<FeatureCollection<MultiLineString, Omit<Road, 'path'>>>(
    'roads.geojson',
    (geo) => {
      if (!geo.features.length)
        credit.textContent += ' · No road lines available'
      const data = geo.features.flatMap((f) =>
        f.geometry.coordinates.map((path) => ({ ...f.properties, path })),
      )
      const shared = {
        data,
        getPath: line,
        widthUnits: 'pixels',
        capRounded: true,
        jointRounded: true,
      } as const
      roads = [
        // Draw every casing first so junctions stay joined.
        new PathLayer<Road>({
          ...shared,
          id: 'casings',
          getWidth: (d) => width(d) + 2.5,
          getColor: (d) => (d.unpaved ? [255, 255, 255] : [90, 61, 12]),
        }),
        new PathLayer<Road>({
          ...shared,
          id: 'roads',
          pickable: true,
          getWidth: width,
          getColor: (d) => (d.unpaved ? [143, 74, 31] : [255, 198, 41]),
        }),
      ]
    },
  )

  const drawLots = accessLayer(
    {
      add,
      project: (point) => {
        const [x, y] = viewport(node, view).project([point.lng, point.lat])
        return { x, y }
      },
      fit: (points) => show(around(node, points, 70, 70)),
      deepest: () => view.zoom >= view.maxZoom,
    },
    p,
    pick,
  )
  function layout() {
    const focused = document.activeElement?.closest('.access')
    const name = focused?.getAttribute('aria-label')
    for (const { element } of markers)
      if (element.matches('.access')) element.remove()
    markers = markers.filter(({ element }) => !element.matches('.access'))
    drawLots(parked || selected)
    place()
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
    if (selected) place()
    else reset()
    layout()
  })
  observer.observe(node)
  function render(active: string, route: string[], lotName: string | null) {
    selected = active
    const stopLot = p.parking.findIndex((l) => l.name === lotName)
    parked = stopLot >= 0 ? 'lot' + stopLot : ''
    markers = []
    pins.replaceChildren()
    for (const row of p.places) {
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
      add(row, pin, row.id === active ? 4000 : numbers.length ? 2500 : 0, () =>
        pick(row.id),
      )
      if (active === row.id)
        show(around(node, [row, p.parking[stopLot] ?? row], 70, 70, 14))
    }
    const lot = p.parking.find((_, i) => active === 'lot' + i)
    if (lot) show(at(lot, 15))
    if (!active) reset()
    layout()
  }
  return {
    reset,
    render,
    destroy() {
      controller.abort()
      listeners.abort()
      observer.disconnect()
      clearTimeout(settle)
      deck.finalize()
      node.replaceChildren()
    },
  }
}

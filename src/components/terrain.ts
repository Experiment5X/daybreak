import { Deck, MapView, type Layer } from '@deck.gl/core'
import type { Park } from '../schema'
import { arrangeLabels } from '../labels'
import { accessLayer } from './access'
import { terrainTiles } from './terrainLayers'
import { bindMapGestures } from './terrainGestures'
import {
  createMarkers,
  landmarkPin,
  liftOverlappingStopNumbers,
} from './terrainMarkers'
import { loadTerrainLayers } from './terrainData'
import {
  around,
  at,
  sameView,
  viewport,
  zoomAt,
  type Point,
  type View,
} from './camera'

const PARK_PADDING = { x: 45, y: 68 }
const LANDMARK_PADDING = 70
const LANDMARK_MAX_ZOOM = 14
const PARKING_ZOOM = 15
const LABEL_LAYOUT_DELAY_MS = 120
export type Controller = ReturnType<typeof init>

const closeUp = (node: HTMLElement, points: Point[], maxZoom?: number) =>
  around(node, points, LANDMARK_PADDING, LANDMARK_PADDING, maxZoom)

// The view for a selected landmark, with its stop's parking lot, or for a lot.
function focusedView(
  node: HTMLElement,
  park: Park,
  active: string,
  stopLot?: Point,
) {
  const place = park.places.find((row) => row.id === active)
  if (place) return closeUp(node, [place, stopLot ?? place], LANDMARK_MAX_ZOOM)
  const lot = park.parking.find((_, i) => active === 'lot' + i)
  return lot && at(lot, PARKING_ZOOM)
}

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
  const fullView = () => around(node, bounds, PARK_PADDING.x, PARK_PADDING.y)
  let view = fullView()
  let layoutTimer: ReturnType<typeof setTimeout>

  const deck = createDeck(node, view, tiles, updateView, onError)
  const markers = createMarkers(node, () => view)
  const credit = createCredit()
  node.append(markers.element, credit)

  function updateView(next: View) {
    view = next
    // The Reset button shows only while the map is away from its full view.
    node.toggleAttribute('data-moved', !sameView(view, fullView()))
    deck.setProps({ viewState: view })
    markers.position()
    // Regroup badges and refit labels once the map stops moving.
    clearTimeout(layoutTimer)
    layoutTimer = setTimeout(layoutMarkers, LABEL_LAYOUT_DELAY_MS)
  }
  const listeners = bindMapGestures(
    node,
    () => view.zoom,
    (level, e) => updateView(zoomAt(node, view, level, e)),
  )
  const reset = () => updateView(fullView())

  const requests = loadTerrainLayers(
    base,
    park,
    credit,
    deck,
    tiles,
    (nextBounds) => {
      bounds = nextBounds
      if (!selected) reset()
    },
  )

  const drawParking = accessLayer(
    {
      add: markers.add,
      project: ({ lng, lat }) => viewport(node, view).project([lng, lat]),
      fit: (points) => updateView(closeUp(node, points)),
      deepest: () => view.zoom >= view.maxZoom,
    },
    park,
    onPick,
  )
  function layoutMarkers() {
    markers.refreshParking(() => drawParking(parked || selected))
    liftOverlappingStopNumbers(node)
    arrangeLabels(node.parentElement!)
  }
  const observer = new ResizeObserver(() => {
    if (!node.clientWidth || !node.clientHeight) return
    if (selected) markers.position()
    else reset()
    layoutMarkers()
  })
  observer.observe(node)
  function render(active: string, route: string[], lotName: string | null) {
    selected = active
    const stopLot = park.parking.findIndex((l) => l.name === lotName)
    parked = stopLot >= 0 ? 'lot' + stopLot : ''
    markers.clear()
    for (const row of park.places) {
      const { pin, lift } = landmarkPin(row, active, route, base)
      markers.add(row, pin, lift, () => onPick(row.id))
    }
    const focused = focusedView(node, park, active, park.parking[stopLot])
    if (focused) updateView(focused)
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

function createCredit() {
  const credit = document.createElement('div')
  credit.className = 'credit map-control'
  credit.textContent =
    'Tiles © Esri, USGS, National Geographic, GIS community · Boundary © NPS · Roads and trails © NPS and OpenStreetMap contributors'
  return credit
}

function createDeck(
  node: HTMLDivElement,
  view: View,
  tiles: Layer,
  updateView: (view: View) => void,
  onError: () => void,
) {
  return new Deck({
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
}

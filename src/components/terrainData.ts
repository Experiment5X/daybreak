import type { Deck, MapView, Layer } from '@deck.gl/core'
import type {
  FeatureCollection,
  Polygon,
  MultiPolygon,
  MultiLineString,
} from 'geojson'
import type { Park } from '../schema'
import type { Point } from './camera'
import {
  boundaryLayers,
  roadLayers,
  trailLayers,
  type RoadProperties,
} from './terrainLayers'

function geoJSONLoader(
  base: string,
  signal: AbortSignal,
  credit: HTMLElement,
  renderLayers: () => void,
) {
  return async function loadGeoJSON<T>(file: string, draw: (geo: T) => void) {
    try {
      const response = await fetch(base + file, { signal: signal })
      if (!response.ok) throw new Error(`Map data: ${response.status}`)
      const geo: T = await response.json()
      if (signal.aborted) return
      draw(geo)
      // The boundary hugs some roads, so roads always draw above it.
      renderLayers()
    } catch {
      if (!signal.aborted) {
        credit.textContent += ' · ' + file.split('.')[0] + ' unavailable'
      }
    }
  }
}

export function loadTerrainLayers(
  base: string,
  park: Park,
  credit: HTMLElement,
  deck: Deck<MapView>,
  tiles: Layer,
  onBounds: (bounds: Point[]) => void,
) {
  let boundary: Layer[] = []
  let trails: Layer[] = []
  let roads: Layer[] = []
  const requests = new AbortController()
  const loadGeoJSON = geoJSONLoader(base, requests.signal, credit, () => {
    deck.setProps({ layers: [tiles, ...boundary, ...trails, ...roads] })
  })
  void loadGeoJSON<FeatureCollection<Polygon | MultiPolygon>>(
    'boundary.geojson',
    (geo) => {
      const result = boundaryLayers(geo, park.places[0].lng)
      boundary = result.layers
      onBounds(result.bounds)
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

  return requests
}

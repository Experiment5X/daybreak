import { WebMercatorViewport } from '@deck.gl/core'

export type Point = { lat: number; lng: number }
export type View = {
  longitude: number
  latitude: number
  zoom: number
  minZoom: number
  maxZoom: number
}
// deck.gl counts zoom from a 512px world, one level below common web maps.
const limits = { minZoom: 5, maxZoom: 16 }

export function viewport(node: HTMLElement, view: View) {
  return new WebMercatorViewport({
    ...view,
    width: node.clientWidth || 1,
    height: node.clientHeight || 1,
  })
}
export function at(point: Point, zoom: number): View {
  return { ...limits, longitude: point.lng, latitude: point.lat, zoom }
}
export function around(
  node: HTMLElement,
  points: Point[],
  x: number,
  y: number,
  maxZoom = limits.maxZoom,
): View {
  const lngs = points.map((p) => p.lng),
    lats = points.map((p) => p.lat)
  const { longitude, latitude, zoom } = new WebMercatorViewport({
    // Leave room inside the padding while the map is hidden or very small.
    width: Math.max(node.clientWidth, 2 * x + 50),
    height: Math.max(node.clientHeight, 2 * y + 50),
  }).fitBounds(
    [
      [Math.min(...lngs), Math.min(...lats)],
      [Math.max(...lngs), Math.max(...lats)],
    ],
    { padding: { left: x, right: x, top: y, bottom: y }, maxZoom },
  )
  return {
    ...at({ lng: longitude, lat: latitude }, Math.max(zoom, limits.minZoom)),
  }
}

import { WebMercatorViewport } from '@deck.gl/core'

const MIN_VISIBLE_MAP_SIZE = 50

export type Point = { lat: number; lng: number }
export type View = {
  longitude: number
  latitude: number
  zoom: number
  minZoom: number
  maxZoom: number
}
// deck.gl counts zoom from a 512px world, one level below common web maps.
const limits = { minZoom: 2, maxZoom: 16 }

export function viewport(node: HTMLElement, view: View) {
  return new WebMercatorViewport({
    ...view,
    width: node.clientWidth || 1,
    height: node.clientHeight || 1,
  })
}
export function sameView(a: View, b: View) {
  return (
    a.zoom === b.zoom &&
    a.longitude === b.longitude &&
    a.latitude === b.latitude
  )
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
    width: Math.max(node.clientWidth, 2 * x + MIN_VISIBLE_MAP_SIZE),
    height: Math.max(node.clientHeight, 2 * y + MIN_VISIBLE_MAP_SIZE),
  }).fitBounds(
    [
      [Math.min(...lngs), Math.min(...lats)],
      [Math.max(...lngs), Math.max(...lats)],
    ],
    { padding: { left: x, right: x, top: y, bottom: y }, maxZoom },
  )
  return at({ lng: longitude, lat: latitude }, Math.max(zoom, limits.minZoom))
}
// Zoom toward the pointer, keeping the place under it still.
export function zoomAt(
  node: HTMLElement,
  view: View,
  level: number,
  e: { clientX: number; clientY: number },
): View {
  const box = node.getBoundingClientRect()
  const spot = [e.clientX - box.left, e.clientY - box.top]
  const anchor = viewport(node, view).unproject(spot)
  const next = {
    ...view,
    zoom: Math.min(view.maxZoom, Math.max(view.minZoom, level)),
  }
  return { ...next, ...viewport(node, next).panByPosition(anchor, spot) }
}

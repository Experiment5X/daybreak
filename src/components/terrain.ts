import * as L from 'leaflet'
import type { FeatureCollection, Polygon, MultiPolygon } from 'geojson'
import type { Park } from '../schema'
import { arrangeLabels } from '../labels'
export type Controller = ReturnType<typeof init>

export function init(node: HTMLElement, p: Park, pick: (id: string) => void) {
  const base = '/parks/' + p.slug + '/'
  const map = L.map(node, {
    scrollWheelZoom: false,
    zoomSnap: 0.25,
    minZoom: 6,
    maxZoom: 16,
  })
  const layer = L.layerGroup().addTo(map)
  L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    {
      attribution: 'Tiles © Esri, USGS, National Geographic, GIS community',
    },
  ).addTo(map)
  let bounds = L.latLngBounds(p.places)
  let selected = ''
  const reset = () =>
    map.fitBounds(bounds, { padding: [45, 68], animate: false })
  reset()
  const controller = new AbortController()
  fetch(base + 'boundary.geojson', { signal: controller.signal })
    .then((r) => r.json())
    .then((geo: FeatureCollection<Polygon | MultiPolygon>) => {
      if (controller.signal.aborted) return
      const rings = geo.features
        .flatMap((f) =>
          f.geometry.type === 'Polygon'
            ? [f.geometry.coordinates]
            : f.geometry.coordinates,
        )
        .flatMap((poly) => poly.map((r) => r.map(([x, y]) => L.latLng(y, x))))
      const frame = [
        L.latLng(85, -180),
        L.latLng(85, 180),
        L.latLng(-85, 180),
        L.latLng(-85, -180),
      ]
      L.polygon([frame, ...rings], {
        interactive: false,
        stroke: false,
        fillColor: '#214d45',
        fillOpacity: 0.23,
        fillRule: 'evenodd',
        attribution: 'Boundary © NPS',
      }).addTo(map)
      bounds = L.polygon(rings, {
        fill: false,
        interactive: false,
        color: '#186250',
        weight: 1.6,
      })
        .addTo(map)
        .getBounds()
      if (!selected) reset()
    })
    .catch(() => {
      if (!controller.signal.aborted)
        map.attributionControl.addAttribution('Boundary unavailable')
    })
  const layout = () => arrangeLabels(node.parentElement!)
  map.on('moveend zoomend', layout)
  const observer = new ResizeObserver(() => {
    map.invalidateSize()
    if (!selected) reset()
    layout()
  })
  observer.observe(node)
  function render(parking: boolean, active: string, route: string[]) {
    selected = active
    layer.clearLayers()
    const rows = parking
      ? p.parking.map((x, i) => ({
          ...x,
          id: 'lot' + i,
          icon: '',
          side: 'below',
        }))
      : p.places
    for (const row of rows) {
      const content = document.createElement('span')
      content.className = row.side
      if (row.icon) {
        const img = document.createElement('img')
        img.src = base + row.icon + '.svg'
        img.alt = ''
        content.append(img)
      }
      const label = document.createElement('b')
      label.textContent = parking
        ? 'P · ' + ('capacity' in row ? (row.capacity ?? '?') : '') + ' spaces'
        : row.name
      content.append(label)
      const n = route.indexOf(row.id)
      const dot = document.createElement('em')
      dot.textContent = parking ? 'P' : n >= 0 ? String(n + 1) : ''
      const icon = L.divIcon({
        className:
          'pin' +
          (active === row.id ? ' chosen' : '') +
          (dot.textContent ? ' numbered' : ''),
        iconSize: [12, 12],
        html: content,
      })
      const marker = L.marker(row, {
        icon,
        title: row.name,
        zIndexOffset: row.id === active ? 1000 : 0,
      }).addTo(layer)
      const el = marker.getElement()!
      el.append(dot)
      el.dataset.side = row.side
      el.setAttribute('aria-label', row.name)
      marker.on('click', () => pick(row.id))
      if (active === row.id) map.setView(row, 15, { animate: false })
    }
    if (!active) reset()
    layout()
  }
  return {
    reset,
    render,
    destroy() {
      controller.abort()
      observer.disconnect()
      map.remove()
    },
  }
}

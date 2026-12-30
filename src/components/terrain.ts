import { accessLayer } from './access'
import * as L from 'leaflet'
import type {
  FeatureCollection,
  Polygon,
  MultiPolygon,
  MultiLineString,
} from 'geojson'
import type { Park } from '../schema'
import { arrangeLabels } from '../labels'
export type Controller = ReturnType<typeof init>

export function init(node: HTMLElement, p: Park, pick: (id: string) => void) {
  const base = '/parks/' + p.slug + '/'
  const map = L.map(node, {
    scrollWheelZoom: false,
    zoomSnap: 0.25,
    minZoom: 6,
    maxZoom: 17,
  })
  const layer = L.layerGroup().addTo(map)
  L.tileLayer(
    'https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',
    {
      // Render 256px source tiles at 128 CSS pixels for finer terrain detail.
      tileSize: 128,
      zoomOffset: 1,
      maxZoom: 17,
      keepBuffer: 1,
      updateWhenIdle: true,
      attribution: 'Tiles © Esri, USGS, National Geographic, GIS community',
    },
  ).addTo(map)
  let bounds = L.latLngBounds(p.places)
  let selected = ''
  let parked = ''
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
  // The boundary hugs McKittrick Road, so roads always draw above it.
  map.createPane('roads').style.zIndex = '410'
  fetch(base + 'roads.geojson', { signal: controller.signal })
    .then((r) => r.json())
    .then(
      (
        geo: FeatureCollection<
          MultiLineString,
          { name: string | null; minor: boolean; unpaved: boolean }
        >,
      ) => {
        if (controller.signal.aborted) return
        // Draw every casing first so junctions stay joined.
        for (const casing of [true, false])
          L.geoJSON(geo, {
            pane: 'roads',
            interactive: false,
            attribution: 'Roads © OpenStreetMap contributors',
            style: (f) => ({
              className: f?.properties.unpaved ? 'road unpaved' : 'road',
              color: f?.properties.unpaved
                ? casing
                  ? '#ffffff'
                  : '#8f4a1f'
                : casing
                  ? '#5a3d0c'
                  : '#ffc629',
              weight: (f?.properties.minor ? 2 : 3.5) + (casing ? 2.5 : 0),
              opacity: 1,
            }),
          }).addTo(map)
        // The drawn lines are thin, so a wide invisible one catches the pointer.
        L.geoJSON(geo, {
          pane: 'roads',
          filter: (f) => !!f.properties.name,
          style: { className: 'road-name', weight: 16, opacity: 0 },
          onEachFeature: (f, line) => {
            const name = document.createElement('b')
            name.textContent = f.properties.name
            line.bindTooltip(name, { sticky: true })
          },
        }).addTo(map)
      },
    )
    .catch(() => {
      if (!controller.signal.aborted)
        map.attributionControl.addAttribution('Roads unavailable')
    })
  const drawLots = accessLayer(map, p, pick)
  const layout = () => {
    drawLots(parked || selected)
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
  map.on('zoomend', layout)
  map.on('moveend', () => arrangeLabels(node.parentElement!))
  const observer = new ResizeObserver(() => {
    map.invalidateSize()
    if (!selected) reset()
    layout()
  })
  observer.observe(node)
  function render(active: string, route: string[], lotName: string | null) {
    selected = active
    const stopLot = p.parking.findIndex((l) => l.name === lotName)
    parked = stopLot >= 0 ? 'lot' + stopLot : ''
    layer.clearLayers()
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
        title: name,
        // Clear the access badges at 800 plus their vertical position.
        zIndexOffset: row.id === active ? 4000 : numbers.length ? 2500 : 0,
      }).addTo(layer)
      const el = marker.getElement()!
      el.append(dot)
      el.dataset.side = row.side
      el.setAttribute('aria-label', name)
      marker.on('click', () => pick(row.id))
      if (active === row.id)
        map.fitBounds(L.latLngBounds([row, p.parking[stopLot] ?? row]), {
          padding: [70, 70],
          maxZoom: 15,
          animate: false,
        })
    }
    const lot = p.parking.find((_, i) => active === 'lot' + i)
    if (lot) map.setView(lot, 16, { animate: false })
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

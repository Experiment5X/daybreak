import * as L from 'leaflet'
import type { Park } from '../schema'

// Co-located parking and information points share one badge. At low zoom,
// keep the visitor center visible and group nearby lots behind it.
export function accessLayer(
  map: L.Map,
  park: Park,
  pick: (id: string) => void,
) {
  const layer = L.layerGroup().addTo(map)
  const lots = park.parking
    .map((lot, i) => ({ ...lot, id: 'lot' + i }))
    .sort((a, b) => Number(!!b.center) - Number(!!a.center))
  return function draw(active: string) {
    layer.clearLayers()
    const groups: (typeof lots)[] = []
    for (const lot of lots) {
      const point = map.latLngToLayerPoint(lot)
      const group = groups.find(([anchor]) => {
        const other = map.latLngToLayerPoint(anchor)
        return (
          Math.abs(point.x - other.x) < 76 && Math.abs(point.y - other.y) < 36
        )
      })
      if (group) group.push(lot)
      else groups.push([lot])
    }
    for (const group of groups) {
      const lot = group.find((x) => x.id === active) ?? group[0]
      const multiple = group.length > 1
      const badge = document.createElement('div')
      badge.className = 'access-badge'
      if (lot.center) {
        const center = document.createElement('img')
        center.src = '/visitor-center.svg'
        center.alt = ''
        badge.append(center)
      }
      const parking = document.createElement('b')
      parking.textContent = multiple ? 'P ×' + group.length : 'P'
      badge.append(parking)
      const name = multiple
        ? (lot.center ? lot.center + ' · ' : '') +
          group.length +
          ' parking lots · Zoom in'
        : lot.name +
          ' · ' +
          (lot.capacity === null
            ? 'Capacity unknown'
            : lot.capacity + ' total spaces')
      const marker = L.marker(lot, {
        icon: L.divIcon({
          className: 'access' + (active === lot.id ? ' chosen' : ''),
          iconSize: [0, 0],
          html: badge,
        }),
        zIndexOffset: 800,
        riseOnHover: true,
      }).addTo(layer)
      marker.getElement()!.setAttribute('aria-label', name)
      const tip = document.createElement('span')
      tip.textContent = name
      marker.bindTooltip(tip, { direction: 'top', offset: [0, -14] })
      marker.on('click', () => {
        if (multiple && map.getZoom() < map.getMaxZoom()) {
          map.fitBounds(L.latLngBounds(group), {
            padding: [70, 70],
            maxZoom: 17,
          })
        } else pick(lot.id)
      })
    }
  }
}

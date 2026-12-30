import * as L from 'leaflet'
import park from './gumo.json'

// NPS Land Resources Division, ArcGIS service a2848257cf5541338bab9b656440bd0c
// Layer 2, UNIT_CODE = GUMO, WGS84. Preserve the interior exclusion.
export function shadeOutside(map: L.Map) {
  const rings = park.features.flatMap(f => f.geometry.coordinates.map(
    ring => ring.map(([lng, lat]) => L.latLng(lat, lng))
  ))
  const frame = [L.latLng(85,-179), L.latLng(85,0), L.latLng(-85,0), L.latLng(-85,-179)]
  L.polygon([frame,...rings], {
    interactive:false, stroke:false, fillColor:'#214d45', fillOpacity:0.23,
    fillRule:'evenodd', smoothFactor:0.3, attribution:'Boundary © NPS'
  }).addTo(map)
  const outline = L.polygon(rings, {
    interactive:false, fill:false, color:'#186250', weight:1.6, smoothFactor:0.3
  }).addTo(map)
  return outline.getBounds()
}

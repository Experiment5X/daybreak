import { arrangeLabels } from './labels'
import { shadeOutside } from './boundary'
import * as L from 'leaflet'
import { illustration } from './art'
import { places as texas, hawaii } from './places'

const volcanoes = document.body.dataset.park === 'havo'
const places = volcanoes ? hawaii : texas
const map = L.map('terrain', {scrollWheelZoom:false, zoomSnap:0.25, minZoom:7, maxZoom:16})
L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}',{
  attribution:'Tiles © Esri, USGS, National Geographic, GIS community'
}).addTo(map)

const list = document.querySelector<HTMLElement>('#landmarks')!
document.querySelector('#map h2')!.textContent = `Landmarks (${places.length})`
const layout = () => arrangeLabels(map.getContainer().parentElement!)
const bounds = shadeOutside(map,volcanoes)
function overview() {
  map.fitBounds(bounds,volcanoes ? {paddingTopLeft:[32,96],paddingBottomRight:[62,92],animate:false} : {paddingTopLeft:[24,36],paddingBottomRight:[96,110],animate:false})
}
overview()
const items = places.map(place => {
  const art = illustration(place.id)
  const button = document.createElement('button')
  button.innerHTML = `${art}<span><b>${place.name}</b>${place.note}</span>`
  button.setAttribute('aria-pressed','false')
  list.append(button)
  const icon = L.divIcon({
    className:'pin', iconSize:[12,12],
    html:`<span class="${place.side}">${art}<b>${place.name}</b></span>`
  })
  const marker = L.marker(place,{icon,title:place.name}).addTo(map)
  const pin = marker.getElement()!
  pin.setAttribute('aria-label',place.name)
  pin.dataset.side = place.side
  function select() {
    for (const item of items) {
      const active = item.button === button
      item.button.setAttribute('aria-pressed',String(active))
      item.marker.getElement()?.classList.toggle('chosen',active)
      item.marker.setZIndexOffset(active ? 1000 : 0)
    }
    map.setView(place,15)
    layout()
  }
  marker.on('click',()=>{
    select()
    button.scrollIntoView({block:'nearest'})
  })
  button.onclick = () => {
    select()
    map.getContainer().scrollIntoView({block:'nearest'})
  }
  return {button,marker}
})
document.querySelector<HTMLButtonElement>('#reset')!.onclick = () => {
  for(const {button,marker} of items){
    button.setAttribute('aria-pressed','false')
    marker.getElement()?.classList.remove('chosen')
    marker.setZIndexOffset(0)
  }
  overview()
  list.scrollTop=0
  layout()
}
map.on('resize',overview)
new ResizeObserver(() => map.invalidateSize()).observe(map.getContainer())
map.on('moveend zoomend',layout)
layout()

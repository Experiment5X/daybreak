import {feature} from 'topojson-client'
import type {GeometryCollection,Topology} from 'topojson-specification'
import {readFileSync,writeFileSync} from 'node:fs'

const atlas:Topology<{states:GeometryCollection}> = JSON.parse(
  readFileSync('node_modules/us-atlas/states-10m.json','utf8'))
const states = feature(atlas,atlas.objects.states).features
// Approximate island and atoll symbols for the northwestern chain (NOAA MFR 58, fig. 5).
const chain = [[-178.3,28.4],[-177.4,28.2],[-175.8,27.8],[-174,26.1],
  [-171.7,25.8],[-170.6,25.4],[-168,25],[-166.3,23.8],[-164.7,23.6],[-161.9,23.1]]

export function locator(state:number,lon:number,lat:number) {
  const mainland = state<=56 && state!==2 && state!==15
  const region = mainland ? states.filter(s=>Number(s.id)<=56 && ![2,15].includes(Number(s.id)))
    : states.filter(s=>Number(s.id)===state)
  const rad=Math.PI/180
  function project([x,y]:number[]) {
    if(!mainland) return [((x-lon+540)%360-180)*Math.cos(lat*rad),-y]
    const a=.602837*(x+96)*rad, r=Math.sqrt(1.35122-1.205674*Math.sin(y*rad))
    return [r*Math.sin(a),r*Math.cos(a)]
  }
  const shapes=region.map(s=>{
    const g=s.geometry
    const rings=g.type==='Polygon'?g.coordinates:g.type==='MultiPolygon'?g.coordinates.flat():[]
    return {active:Number(s.id)===state,rings:rings.map(r=>r.map(project))}
  })
  const dots=state===15?chain.map(project):[]
  const points=shapes.flatMap(s=>s.rings.flat()).concat(dots)
  if(!points.length) throw Error('Missing region')
  const [left,top]=[0,1].map(i=>points.reduce((v,p)=>Math.min(v,p[i]),Infinity))
  const [w,h]=[0,1].map(i=>points.reduce((v,p)=>Math.max(v,p[i]),-Infinity)-[left,top][i])
  const scale=Math.min(280/w,168/h)
  const xy=([x,y]:number[])=>[Math.round(150+(x-left-w/2)*scale),Math.round(94+(y-top-h/2)*scale)]
  function path(ring:number[][]) {
    let last=[-99,-99]
    const kept=ring.map(xy).filter(p=>{
      if(Math.hypot(p[0]-last[0],p[1]-last[1])<2)return false
      last=p
      return true
    })
    return kept.length>2?'M'+kept.join(' ')+'Z':''
  }
  const land=shapes.map(s=>`<path fill="${s.active?'#519883':'#c7dcd5'}" d="${s.rings.map(path).join('')}"/>`)
  const islands=dots.map(p=>`<circle cx="${xy(p)[0]}" cy="${xy(p)[1]}" r="3" fill="#519883"/>`)
  const [x,y]=xy(project([lon,lat]))
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 188">
  <g stroke="white" stroke-width="1.2" fill-rule="evenodd">${land.join('\n')}</g>
  ${islands.join('')}<circle cx="${x}" cy="${y}" r="9" fill="#ce5021" stroke="white" stroke-width="3"/></svg>`
}
if (import.meta.main) {
writeFileSync('design/location.svg',locator(48,-104.86,31.93))
  writeFileSync('design/hawaii.svg',locator(15,-155.29,19.41))
}

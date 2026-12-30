import { mkdir, writeFile } from 'node:fs/promises'
const code = process.argv[2]?.toLowerCase()
if (!/^[a-z]{4}$/.test(code || '')) throw Error('Usage: npm run ingest -- gumo')
const base =
  'https://services1.arcgis.com/fBc8EJBxQRMcHlei/arcgis/rest/services/NPS_Land_Resources_Division_Boundary_and_Tract_Data_Service/FeatureServer/2/query'
const query = new URLSearchParams({
  where: "UNIT_CODE='" + code.toUpperCase() + "'",
  outFields: 'UNIT_CODE',
  outSR: '4326',
  geometryPrecision: '6',
  f: 'geojson',
})
const [parks, boundary] = await Promise.all([
  fetch(
    'https://developer.nps.gov/api/v1/parks?parkCode=' +
      code +
      '&api_key=' +
      encodeURIComponent(process.env.NPS_API_KEY || 'DEMO_KEY'),
  ),
  fetch(base + '?' + query),
])
if (!parks.ok || !boundary.ok)
  throw Error('NPS lookup failed. Check API key and park code.')
const park = (await parks.json()).data.find(
  (p: { parkCode: string }) => p.parkCode === code,
)
const geo = await boundary.json()
if (!park || !geo.features?.length) throw Error('Missing park data')
await mkdir('drafts', { recursive: true })
const path = 'drafts/' + code + '-' + Date.now() + '.json'
await writeFile(path, JSON.stringify({ park, boundary: geo }, null, 2), {
  flag: 'wx',
})
console.log('Review before publishing:', path)

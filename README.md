# Parkside

A Next.js park guide with an illustrated Leaflet map, official alerts and forecasts, and editable trip ideas. Use Node 24 and npm.

```sh
npm ci
npm run validate
npm run dev
```

Open [the local index](http://localhost:3000). For a production build run `npm run build` then `npm start`. The HTML files in design are historical prototypes.

## Add a park

1. Run `npm run ingest -- gumo` with the desired four-letter NPS code. This writes a new ignored draft with the official park record and boundary for review. The command reads exported environment variables.
2. Copy [the Guadalupe Mountains guide](content/parks/guadalupe-mountains/park.json) to `content/parks/<slug>/park.json`. Update identifiers, editorial copy, local time zone and locator [state FIPS number, longitude, latitude]. Keep IDs stable when editing. Use unique activity IDs for different walks at the same place.
3. Put hero.png, boundary.geojson and trusted SVG illustrations named by icon ID in `public/parks/<slug>/`. The boundary is the draft's boundary FeatureCollection. Then run `npm run roads -- <slug>` to write roads.geojson, the OpenStreetMap visitor roads clipped to that boundary, and review the result on the map. Keep parking names consistent with activity references. Use null for missing capacities and set parkingSource to the park's official parking page. If parts of the park are not linked by road, or are hours apart, give the activities an area so a day never mixes them. Where a road is much longer than the straight line, set drive to the NPS drive time from the main visitor area, and give stops along the same road a shared drive road. Recheck NPS parking, trail details, hours and seasonal restrictions before publishing.
4. Group activity IDs by day in trips. Use minutes for estimated visits and local gate windows, meters for hike lengths and ascent, and Sunday = 0 for weekdays. Run `npm run validate` to check references and generate locator.svg. Rebuild to publish locally.

## Data and limits

The server exposes GET /api/parks, /api/parks/[slug], /api/parks/[slug]/conditions and /api/parks/[slug]/weather. Set NPS_API_KEY for regular use. The shared DEMO_KEY fallback is rate limited. Set WEATHER_AGENT to a descriptive NWS user agent with contact information. Keep both server-side. Alerts and forecasts refresh on demand after 15 minutes, with a per-process cache and five-minute retry after failures.

Capacity snapshots come from the [Guadalupe Mountains](https://www.nps.gov/gumo/planyourvisit/parking.htm) and [Hawaiʻi Volcanoes](https://www.nps.gov/havo/planyourvisit/parking.htm) NPS parking pages, and from the NPS API parkinglots records for Pinnacles. Death Valley publishes no capacities. Live occupancy is unknown. Only explicit closure title matches and park-wide closures filter trip suggestions. Always check the complete alerts. The timeline uses NPS drive times where a stop has one, approximate distance-based travel buffers elsewhere, and selected regular gate hours. Map numbers show stops. Highlighted roads are an OpenStreetMap snapshot and do not show current closures. No road routing or trail lines are inferred. Saved plans are local to a browser, and shared URLs include selected dates and stops.

## Checks

Run `npm run lint`, `npm run typecheck`, `npm test` and `npm run build`. Install Chromium with `npx playwright install chromium` then run `npm run test:browser`. Browser tests use a separate server on port 3160 and simulate unavailable feeds.

# Parkside · MVP implementation plan

Build one responsive guide that renders a validated JSON document for each park. Launch with Guadalupe Mountains. Use Hawaiʻi Volcanoes as the second complete example to prove that the same page works with different terrain, island geography, names and landmark counts.

## Approved experience

Use [Guadalupe Mountains](design/layouts.html) and [Hawaiʻi Volcanoes](design/volcanoes.html) as the visual references. Preserve the white page, modern sans serif type, panoramic illustrated header and restrained green accents.

1. Keep navigation to Overview, Trip ideas, Map and official park alerts. Show an alert notice near the top when conditions require attention.
2. Put a small locator to the left of the short park name. Highlight the state and mark the park. Frame the contiguous US, Alaska, the eight main Hawaiian Islands or the relevant island group. Pair a short introduction with recommended stay and a reason.
3. Show Trip ideas with visible summaries by duration. Selecting a trip opens its day-by-day plan. Keep the overview readable without opening the planner.
4. Below the trips, pair an illustrated landmark list with a terrain map. Match artwork across both. Show the total count, with no fixed limit. Selecting a place in either view highlights it in both. Keep all places accessible through the list when map labels collide. Preserve outside-boundary shading, Show all and keyboard controls.
5. On phones, stack the overview, trip summaries and map section. Provide a full-screen map with a selected-place sheet and an equivalent list view.

## One content file per park

Use a single route, `/parks/[slug]`. Discover park folders at build time and generate a small index of slugs, names and image references. Load only the requested park. A new park using existing features should require content and assets alone.

```text
content/parks/
  guadalupe-mountains/
    park.json
    boundary.geojson
    hero.webp
    icons/
    trails/
  hawaii-volcanoes/
    park.json
    …
```

Keep the readable guide in park.json. Reference large geographic files and artwork by relative path. Generate the locator from the park coordinates and region. Keep the source images and attribution records. Load the map, boundary and detailed trail lines only when needed.

| JSON field | What it contains |
| --- | --- |
| schemaVersion, slug, npsCode | Version, stable public URL key and official data key |
| name, officialName, region, timeZone | Short heading, full accessible name, location label and IANA time zone |
| overview, recommendedStay | Introductory copy, duration label and rationale |
| hero, locator, boundary | Image and alt text, locator region and pin, boundary file and source |
| places[] | Stable ID, kind, name, description, coordinates, illustration, access point IDs and optional amenities |
| parking[] | Place ID, capacity or null, official or estimated count, restrictions, accessible spaces, source and verification date |
| hikes[] | ID, trailhead ID, difficulty, distance, ascent, duration, terrain, access notes and optional verified route file |
| trips[] | ID, title, summary, duration, difficulty and ordered days with stops, breaks and transfers |
| sources[] | Source ID, official URL, attribution and last review date for referenced facts |

Use named latitude and longitude fields in content. Convert to GeoJSON longitude-first order at the map boundary. Store times in minutes, distances and ascent in meters, and format for display. Use stable IDs for references. A summit, its trailhead and its parking lot can have different coordinates.

Example of a trip fragment inside park.json, with illustrative timing:

```json
{
  "id": "pinery-morning",
  "title": "A taste of the desert",
  "summary": "Start at Pine Springs and walk the Pinery Trail.",
  "duration": "half-day",
  "difficulty": "casual",
  "days": [{
    "stops": [
      { "placeId": "pine-springs", "minutes": 30 },
      { "hikeId": "pinery-trail", "transferMinutes": 10 }
    ]
  }]
}
```

Define a runtime schema and infer strict TypeScript types from it. Validate every park during build and report the park, field and reason on failure. Check duplicate IDs, missing files, coordinates, references, unsupported durations, day counts and capacity sources. Accept Polygon and MultiPolygon boundaries with holes. Provide a template and a documented validation command for contributors.

## Rendering and live information

- **Page** — Use Next.js and React to render the overview, trip summaries and landmark list as HTML. Keep each section in a small component. Use client code for map interactions, date selection and trip edits. Share selection by place ID.
- **Map** — Keep the working Leaflet implementation for the first migration. Replace hardcoded park switches in the current map, boundary and locator code with park data. Keep the renderer separate so a later MapLibre trial can compare trail coverage, style control, mobile performance and tile costs before a switch.
- **Conditions** — A server endpoint keyed by park code fetches official NPS alerts. Cache results per park, target a 15-minute refresh where allowed and show the last successful check with the source link. Keep credentials server-side. Never write live status into park.json.
- **Failures** — On refresh failure, label cached information stale. With no cache, show unavailable and link to the official page. A missing alert never proves a trail is open. Suppress affected recommendations only for confirmed closures with reliable place matches. Flag saved trips and keep ambiguous alerts visible park-wide.
- **Other sources** — Verify coverage for weather, warnings, roads, fees, permits, fire restrictions and hours. Link to official guidance where feeds are unavailable. Keep estimated total spaces separate from live availability. Display occupancy only with a fresh, reliable source.

## Delivery order

Each step should land in small, independently testable commits. Keep the existing previews available for visual comparison.

1. **Content migration.** Add the schema, validator and tests. Move both previews’ copy, coordinates, art references and trip summaries into their park folders. Keep incomplete trip details optional during migration. Verify eight Texas and nine Hawaiʻi landmarks, plus a fixture with a different count.
2. **Shared page.** Render both routes from one template. Reuse the approved layout, responsive styles, locators and illustrations. Compare desktop and phone screenshots. Confirm that adding a fixture park requires no component edits.
3. **Interactive map.** Load the selected park’s geometry and illustrated markers. Test selection, zoom, collision handling, reset, keyboard access and mobile layout. Add parking cards and layer controls for trails, parking, closures and documented amenities.
4. **One complete trip.** Verify a casual Guadalupe Mountains half-day outing from arrival through return. Connect each stop to its map marker, parking, duration and hiking details. Show official alerts and test fresh, stale, unavailable and closed scenarios before expanding.
5. **Trip choices.** Add reviewed half-day and one- through four-day options where worthwhile. Smaller parks can omit multi-day plans. Offer casual, medium and tough hikes only where feasible. Use dates, local hours, daylight and forecast coverage to flag conflicts. Account for travel, breaks and return time.
6. **Editing and release.** Allow visitors to add, remove and reorder stops, recalculate times and reset to the original. Save locally and share by URL using park and stop IDs. Test missing or retired IDs. Complete the same checks for Hawaiʻi before publishing it.

Run ESLint, type checks, content validation, unit tests and production build in CI. Add browser tests for both guides and a keyboard-only trip selection. Keep the app free, ad-free and usable without sign-in.

## Deferred

Dedicated landmark and hike pages, elevation profiles, GPX downloads, offline guides, interest filters, nearby services and accounts.

# Guadalupe Mountains National Park · MVP plan

Help first-time visitors choose a realistic outing, find its trailhead and check current conditions. Launch one free, ad-free park page that works on desktop and mobile without an account.

## 1. Compare four designs

Show the same park overview, map extent, illustrated landmarks, parking card and one-day itinerary in each mockup. Use the same content and selected stop so the visual differences are easy to judge. Label sample conditions and estimates as examples. Choose a direction with the user before building the interface.

| Direction | Visual treatment |
| --- | --- |
| A · Vintage Americana | Screen-printed mountain silhouettes, warm colors and bold poster lettering |
| B · Illustrated adventure | Expressive cartoon scenery, playful icons and colorful trail markers |
| C · Modern outdoors | Landscape photography, editorial typography and restrained illustrated markers |
| D · Minimalist | White background, generous spacing, simple cartoon landmarks and fine map lines |

## 2. Verify park information

Check official National Park Service sources for alerts, closures, access hours, fees, permits and fire restrictions. Check weather warnings, forecasts, daylight, road information and parking coverage separately. Record source links, timestamps and refresh limits. Link to official guidance wherever a reliable feed is unavailable.

Verify coordinates, routes, access points and lot estimates before publishing. Candidate illustrations include El Capitan, Guadalupe Peak and McKittrick Canyon. Distinguish a summit from the place visitors park to reach it.

## 3. Build one complete outing

Start with a casual half-day plan. The visitor should be able to go from the overview to a selected stop, its parking and its current alerts on one page.

- Open with a short park introduction, essential visit information and timestamped alerts.
- Center the page on a full-screen-capable geographic map with terrain, roads, verified trails and anchored cartoon landmarks. Pair it with an accessible list. On phones, open selected places in a bottom sheet.
- Show landmarks, trails, parking and closures first. Offer toggles for viewpoints, visitor centers, restrooms, water, camping, picnic areas, historic sites and wildlife viewing where documented.
- Show estimated total spaces, source, restrictions and trailhead access in each parking card. Label missing counts as unknown. Only display spaces currently available with a fresh occupancy source.
- Fetch official alerts server-side. Mark stale or unavailable data clearly. Flag affected saved plans and exclude confirmed closures from recommendations. Keep alerts with uncertain locations visible park-wide.

## 4. Expand the planner

Offer half-day and one-day plans first. Add two-, three- and four-day plans where distinct, reviewed outings justify them. Cover casual, medium and tough hiking. Show only feasible combinations and suggest another duration or difficulty when needed.

Let visitors pick dates and see a chronological timeline linked to numbered map stops. Include hiking distance, elevation gain, walking time, transfers, breaks and return time. Check access windows and daylight. Show forecasts only for covered dates.

Allow adding, removing and reordering stops. Recalculate timing and flag conflicts. Save locally and support shareable links. Keep the original curated plan available to reset edits.

## Engineering and release checks

Use strict TypeScript, Next.js, React, MapLibre GL JS and ESLint. Confirm terrain tile coverage and licensing before choosing a provider. Keep map controls, place cards, conditions, trip controls and timeline in small components. Separate park content, feed adapters and scheduling logic. Commit each working increment.

Run lint, type checks and tests in CI. Verify a complete visit on mobile and desktop, keyboard navigation, shared links, date changes, missing capacity, stale feeds and closure handling.

## Outside the MVP

Defer dedicated landmark and hike pages, elevation profiles, GPX downloads and offline guides. Leave out interest filters, nearby businesses and services, accounts and additional parks.

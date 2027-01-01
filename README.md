# Daybreak

Illustrated guides to US national parks. Each one has editable day-by-day trip ideas, a map, current park alerts and a weather forecast. Free, with no sign-in.

![Illustrated Zabriskie Point with golden badlands, Manly Beacon and distant mountains](public/parks/death-valley/hero.webp)

The catalog covers all 65 national parks in 64 guides, with Sequoia and Kings Canyon sharing a guide. See the [NPS national park list](https://www.nps.gov/aboutus/national-park-system.htm).

| Park | Landmarks | Trip ideas |
| --- | ---: | ---: |
| Acadia | 13 | 13 |
| American Samoa | 5 | 7 |
| Arches | 8 | 11 |
| Badlands | 9 | 16 |
| Big Bend | 10 | 12 |
| Biscayne | 5 | 7 |
| Black Canyon of the Gunnison | 8 | 16 |
| Bryce Canyon | 7 | 13 |
| Canyonlands | 10 | 15 |
| Capitol Reef | 8 | 16 |
| Carlsbad Caverns | 11 | 10 |
| Channel Islands | 9 | 11 |
| Chiricahua | 7 | 11 |
| Congaree | 7 | 14 |
| Crater Lake | 8 | 13 |
| Cuyahoga Valley | 9 | 17 |
| Death Valley | 13 | 10 |
| Denali | 9 | 14 |
| Dry Tortugas | 6 | 8 |
| Everglades | 10 | 13 |
| Gates of the Arctic | 7 | 9 |
| Gateway Arch | 7 | 14 |
| Glacier | 9 | 11 |
| Glacier Bay | 8 | 10 |
| Grand Canyon | 7 | 13 |
| Grand Teton | 10 | 16 |
| Great Basin | 9 | 16 |
| Great Sand Dunes | 8 | 15 |
| Great Smoky Mountains | 10 | 16 |
| Guadalupe Mountains | 8 | 10 |
| Haleakalā | 14 | 11 |
| Hawaiʻi Volcanoes | 9 | 10 |
| Hot Springs | 8 | 16 |
| Indiana Dunes | 13 | 11 |
| Isle Royale | 10 | 12 |
| Joshua Tree | 13 | 13 |
| Katmai | 9 | 10 |
| Kenai Fjords | 8 | 9 |
| Kobuk Valley | 3 | 5 |
| Lake Clark | 6 | 8 |
| Lassen Volcanic | 8 | 15 |
| Mammoth Cave | 7 | 14 |
| Mesa Verde | 9 | 18 |
| Mount Rainier | 9 | 17 |
| New River Gorge | 10 | 16 |
| North Cascades | 10 | 13 |
| Ocmulgee Mounds | 7 | 14 |
| Olympic | 9 | 14 |
| Petrified Forest | 9 | 12 |
| Pinnacles | 10 | 11 |
| Redwood | 12 | 13 |
| Rocky Mountain | 10 | 20 |
| Saguaro | 12 | 12 |
| Sequoia & Kings Canyon | 12 | 14 |
| Shenandoah | 8 | 14 |
| Theodore Roosevelt | 10 | 18 |
| Virgin Islands | 8 | 16 |
| Voyageurs | 9 | 11 |
| White Sands | 10 | 11 |
| Wind Cave | 6 | 8 |
| Wrangell–St. Elias | 10 | 12 |
| Yellowstone | 9 | 12 |
| Yosemite | 13 | 15 |
| Zion | 10 | 19 |

Daybreak is independent and not affiliated with the National Park Service (NPS).

## Run it

You need Node 24 (`nvm use` picks it up) and npm.

```sh
npm ci
npm run dev
```

Then open [localhost:3000](http://localhost:3000). For a production build, run `npm run build` and then `npm start`.

### Settings

Both are optional. Put them in `.env.local`, which Git ignores, and restart the app. They stay on the server.

| Variable        | What it does                                                                                                                                                               |
| --------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NPS_API_KEY`   | Loads park alerts reliably. Without it the app uses a shared demo key that often hits its limit. [Get a free key](https://www.nps.gov/subjects/developer/get-started.htm). |
| `WEATHER_AGENT` | Identifies your copy of the app to the National Weather Service. Use a short description with contact information.                                                         |

## How it works

- **Next.js and React** render every park from one page, `src/app/parks/[slug]/page.tsx`. **deck.gl** draws the map.
- **There is no database.** Each park is a `park.json` file plus a folder of pictures and map data. Saved plans stay in the visitor's browser, and shared links carry the plan in the URL.
- **Alerts and forecasts** are fetched when someone opens a park, then shared between visitors for 15 minutes. After a failure the app waits five minutes before trying again.

| Path                             | What's there                                                              |
| -------------------------------- | ------------------------------------------------------------------------- |
| `content/parks/<slug>/park.json` | Landmarks, parking, activities and trips                                  |
| `public/parks/<slug>/`           | Hero picture, icons, boundary, roads, trails                              |
| `src/schema.ts`                  | The rules every `park.json` must follow                                   |
| `src/plan.ts`                    | Day timings, closures and saved plans                                     |
| `src/server/`                    | Park loading, alerts, forecasts and caching                               |
| `src/components/`                | The page, planner and map                                                 |
| `src/passport.ts`                | Which states belong to each passport region on the home map               |
| `design/`                        | Early prototypes. The app still uses some of its stylesheets, so keep it. |

The same data is available as JSON from `/api/parks`, `/api/parks/<slug>`, `/api/parks/<slug>/conditions` and `/api/parks/<slug>/weather`.

## Add a park

1. **Get the official record.** Find the park's four-letter NPS code and run the command below. It saves the park record and boundary to `drafts/`, which Git ignores. Leave out `--env-file` if you have no `.env.local`.

   ```sh
   node --env-file=.env.local src/ingest.mts gumo
   ```

2. **Write the guide.** Copy [the Guadalupe Mountains guide](content/parks/guadalupe-mountains/park.json) to `content/parks/<slug>/park.json` and replace its contents. Use `notices` (a yellow box) only for surprises that affect nearly every visitor, such as timed entry. See the notes below.
3. **Add the pictures and boundary** to `public/parks/<slug>/`: `hero.webp` (2172 × 724) and `boundary.geojson` from the draft's `boundary`. Draw the landmark icons in `content/parks/<slug>/icons.mts` with the shapes in `src/shapes.mts`, then run `npm run icons -- <slug>` to write the SVGs and a preview in `drafts/`. In Claude Code, the `landmark-icons` skill covers this step.
4. **Add the roads.** `npm run roads -- <slug>` writes `roads.geojson` from OpenStreetMap, clipped to the boundary. Check the result on the map. Then `npm run trails -- <slug>` does the same for named trails.
5. **Validate.** `npm run validate` checks every guide and draws `locator.svg`. Restart the app to see the new park.
6. **Update the tests.** Add the park to `tests/guides.spec.ts` and `src/plan.test.mts`, and raise the park count in `tests/home.spec.ts`.

### Notes on park.json

- **Units:** minutes for visits and opening hours (480 is 8 AM), meters for distance and climb, and Sunday = 0 for weekdays.
- **`stay`:** start with the number of days, such as `1–2 days`, so the park list can sort by it. Anything else sorts last.
- **`visits`:** recreation visits in 2025 from [NPS visitor statistics](https://irma.nps.gov/Stats/). Update every park together, along with the year in `src/components/Catalog.tsx` and `src/schema.ts`.
- **`locator`:** state FIPS number, longitude, latitude. It also sets where the forecast is for. Use a spot inside the park: the middle of a park split across islands is open water.
- **IDs:** keep them the same once published, because saved plans refer to them.
- **`established`:** the date it became a national park, such as `June 12, 1944`, not when it was authorized or first protected as a monument.
- **`trips`:** each day is a list of activity IDs.
- **`parking`:** use `null` when a capacity is unknown. Activities refer to lots by name.
- **`area`:** set it when parts of the park aren't linked by road or are hours apart. A day never mixes areas.
- **`season`:** the first and last month a snowbound road or trail is usually open. Trips that need it are hidden on other dates.
- **`drive`:** set it when the road is much longer than the straight line. Give the time from the main visitor area, and the same `road` to stops along one road.

Check trail details, hours and seasonal closures with NPS before publishing.

## Hosting

Vercel's free plan runs the app as it is. Import the repository there and set the two variables above. Every push to `main` then deploys.

GitHub Actions refreshes roads and trails on the first of each month and opens a pull request. This needs **Settings → Actions → General → Allow GitHub Actions to create and approve pull requests**. GitHub pauses the schedule after 60 days without activity in the repository; turn it back on from the Actions tab.

## Checks

```sh
npm run lint
npm run typecheck
npm test
npx playwright install chromium
npm run build
npm run test:browser
```

The browser tests run against the latest build on port 3160 and don't call the alert or forecast services. GitHub Actions runs every check on each push and pull request.

## Limits

- **Closures:** a trip is hidden only when an alert's title names one of its stops as closed, or says the whole park is closed. Always read the full alerts. Seasonal closures use typical months, so check the real opening dates.
- **Roads:** the map shows snapshots from public NPS and OpenStreetMap datasets, not current closures. Very rough backcountry roads are left out.
- **Trails:** from NPS and OpenStreetMap. Some park maps have incomplete or unavailable route layers. Unnamed paths are left out, and lines are for planning, not navigation.
- **Timings:** days are estimates. They use a set drive time where a stop has one, and straight-line distance everywhere else. Drive times come from NPS where it publishes them. The rest are estimates, from the OSRM routing service for the newer parks.
- **Parking:** the app doesn't know how full a lot is. Capacities come from the NPS pages for [Guadalupe Mountains](https://www.nps.gov/gumo/planyourvisit/parking.htm) and [Hawaiʻi Volcanoes](https://www.nps.gov/havo/planyourvisit/parking.htm), and the NPS API for Pinnacles, Yosemite, Sequoia & Kings Canyon, Joshua Tree, Acadia and Indiana Dunes. None were found for the other parks.

## Credits

Boundaries, alerts and park information come from the National Park Service, forecasts from the National Weather Service, and roads and trails from NPS public geospatial datasets and [OpenStreetMap contributors](https://www.openstreetmap.org/copyright). Map tiles are from Esri.

## License

Free for noncommercial use. See [LICENSE](LICENSE). Data and libraries from others keep their own terms.

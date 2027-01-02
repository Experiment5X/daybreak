---
name: landmark-icons
description: Draw or change the landmark icons on a Daybreak park's map. Use when adding a park, adding a landmark, or when an icon is unclear or looks wrong.
---

# Landmark icons

Each park's icons are drawn in `content/parks/<slug>/icons.mts`. The SVGs in `public/parks/<slug>/` are generated from it, so change the drawing, not the SVG. Guadalupe Mountains, Hawaiʻi Volcanoes, Pinnacles and Death Valley have no `icons.mts`; edit their SVGs by hand.

1. **List the icons.** Every `icon` in the park's `park.json` needs a drawing with the same name, except `visitor-center`, which is shared.
2. **Learn what the place looks like.** Check its NPS page. Draw the feature a visitor would recognize, not a generic mountain.
3. **Draw it.** Copy the layout of `content/parks/saguaro/icons.mts`. Reuse the colors and shapes in `src/shapes.mts`. Add a shape there only when two or more icons need it.
4. **Generate.** Run `bun run icons <slug>` with Node 24 (`nvm use`). It fails if a drawing is missing or unused.
5. **Look at `drafts/icons-<slug>.png`.** Each icon appears large and at map size. Fix any that you can't name from the small one, that look like another icon in the park, or that run off the canvas. Generate again until all pass.
6. **Run `bun run test`.** It checks that the SVGs match the drawings and that no two landmarks, in any park, share an icon.

## Style

- The canvas is 100 × 62. Keep drawings between x 3 and 97, with the ground near y 55.
- Use flat fills with the default dark outline. Three to six shapes is usually enough.
- Never draw a sun, moon or lone round dot. On the map it looks like the dot that marks the exact location.
- Leave out text and anything thinner than the default outline.

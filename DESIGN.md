# National Parks · Design overview

**The first screen should answer “What can I see in the time I have?”** Start with one U.S. national park. Use Yosemite as the design example because a valley view, a waterfall and a granite cliff each make a distinctive illustrated marker. All interface examples below are illustrative.

## Park page

Give each park a permanent URL. Open with a wide illustrated landscape, park name, location and a two-sentence introduction. Keep the current conditions strip and the top of the map visible on a typical laptop. Follow the map with a short guide to the park’s regions, seasonal highlights, entrances, transit and accessibility.

```text
  Parks  /  California                        Overview   Map   Plan a visit
  Yosemite National Park                                [landscape artwork]
  Official alerts · Last checked …                       See park updates ↗

  ┌─────────────────────────────────────────────┬──────────────────────────┐
  │ Landmarks    Trails    Parking    Transit   │ Plan a visit             │
  │                                             │ Half day  1  2  3  4 days│
  │        [cliff]              [waterfall]     │ Casual   Medium   Tough  │
  │                                             │                          │
  │             Geographic map                  │ Day 1 · Valley highlights│
  │                   P ─── ① ─── ②             │ ① Viewpoint              │
  │                                             │ ② Waterfall walk         │
  │  Scale                       Attribution    │ See day details          │
  └─────────────────────────────────────────────┴──────────────────────────┘
```

On phones, stack the introduction and a compact map above the trip controls. Expand the map to full screen with a draggable stop card. Keep a list view with the same places, filters and actions for keyboard and screen reader users.

## Map and artwork

Use a real geographic basemap with terrain, water, trails and roads. Layer original cartoon illustrations over verified coordinates. Anchor each drawing with a small dot so the exact location stays clear. Use pine green ink, warm paper, blue water and a burnt orange route line. Reserve red for closures.

At park scale show a handful of signature landmarks. Zooming in reveals trailheads, lots and smaller sights. Selecting a drawing opens a card with a short description, nearest access point, relevant alerts and **Show in plans**. Selecting a stop in a plan focuses the map and highlights the corresponding route. Keep viewpoint and summit coordinates distinct.

const DOT_STROKE_WIDTH = 4
const ICON_STROKE_WIDTH = 1.8
const paths = {
  map: 'M3 5l6-2 6 2 6-2v16l-6 2-6-2-6 2zM9 3v16M15 5v16',
  time: 'M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2',
  trail: 'M2 19l8-14 5 9 3-5 5 10zM7 11l3 1 2-2',
  sunset: 'M2 17h20M5 21h14M6 17a6 6 0 0 1 12 0M12 4v4M4 8l2 2M20 8l-2 2',
  more: 'M5 12h.1M12 12h.1M19 12h.1',
  up: 'M12 20V4m-7 7 7-7 7 7',
  climb: 'M2 18l7-8 4 5 9-10M16 5h6v6',
  down: 'M12 4v16m-7-7 7 7 7-7',
  remove: 'M4 6h16M9 6V3h6v3M6 6l1 15h10l1-15M10 10v7M14 10v7',
  chevron: 'M6 9l6 6 6-6',
  expand: 'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',
  close: 'M6 6l12 12M18 6L6 18',
}
export default function Icon({ name }: { name: keyof typeof paths }) {
  return (
    <svg
      aria-hidden="true"
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={name === 'more' ? DOT_STROKE_WIDTH : ICON_STROKE_WIDTH}
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name]} />
    </svg>
  )
}

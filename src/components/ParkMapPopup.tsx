import type { ReactNode } from 'react'

const FULL_PERCENT = 100

const MAP_MIDPOINT = 50
const POPUP_GAP = 4
const WESTERN_MAP_CLEARANCE = 45
const MAX_RIGHT_OFFSET = 54

export default function ParkMapPopup({
  spot,
  children,
}: {
  spot?: { left: number; top: number }
  children: ReactNode
}) {
  const left = spot?.left ?? FULL_PERCENT
  const top = Math.max(0, Math.min(FULL_PERCENT, spot?.top ?? MAP_MIDPOINT))
  // Open western parks over the plains, clear of the crowded west.
  const horizontal =
    left < MAP_MIDPOINT
      ? { left: Math.max(WESTERN_MAP_CLEARANCE, left + POPUP_GAP) + '%' }
      : {
          right:
            Math.min(
              MAX_RIGHT_OFFSET,
              Math.max(0, FULL_PERCENT + POPUP_GAP - left),
            ) + '%',
        }

  return (
    <div
      className="park-map-popup"
      style={{
        ...horizontal,
        top: top + '%',
        translate: '0 -' + top + '%',
      }}
    >
      {children}
    </div>
  )
}

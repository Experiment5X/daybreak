import { useState, useEffect, useRef, useCallback } from 'react'
import { flushSync } from 'react-dom'
import type { Park } from '../schema'
import { useTerrain } from './useTerrain'

export type Focus = { id: string; lot: string | null }

export function useExplorer(
  park: Park,
  focus: Focus | undefined,
  route: string[],
) {
  const [parking, setParking] = useState(false)
  const [active, setActive] = useState('')
  const [list, setList] = useState(false)
  const dialog = useRef<HTMLDialogElement>(null)
  const fullscreen = useRef<HTMLButtonElement>(null)
  const scrollToMap = useRef(false)
  const frame = useRef<HTMLDivElement>(null)
  const selectedRow = useRef<HTMLButtonElement>(null)
  const shown = useRef<Focus>(undefined)
  const lot = focus?.id === active ? focus.lot : null
  const selectMapPin = useCallback((id: string) => {
    // Draw the row first, since a parking pin can switch the list to parking.
    flushSync(() => {
      setParking(/^lot\d+$/.test(id))
      setActive(id)
    })
    // On phones the map and list are alternate views.
    if (
      !dialog.current?.matches(':modal') &&
      matchMedia('(min-width: 851px)').matches
    )
      selectedRow.current?.scrollIntoView({ block: 'nearest' })
  }, [])
  const { controller, error } = useTerrain(frame, park, selectMapPin)
  useEffect(() => {
    if (focus) {
      setParking(false)
      setActive(focus.id)
      setList(false)
    }
  }, [focus])
  // Wait for the map view to be visible before scrolling to a trip stop.
  useEffect(() => {
    if (
      !focus ||
      focus === shown.current ||
      parking ||
      list ||
      active !== focus.id
    )
      return
    shown.current = focus
    frame.current?.scrollIntoView({ block: 'center' })
  }, [focus, parking, active, list])
  // biome-ignore lint/correctness/useExhaustiveDependencies: A repeated focus or parking-mode change must recenter the map.
  useEffect(() => {
    controller?.render(active, route, lot)
    if (scrollToMap.current && !list) {
      scrollToMap.current = false
      fullscreen.current?.focus({ preventScroll: true })
      frame.current?.scrollIntoView({ block: 'nearest' })
    }
  }, [controller, parking, active, route, focus, lot, list])

  function openMap() {
    if (list) {
      setList(false)
      scrollToMap.current = true
    } else {
      frame.current?.scrollIntoView({ block: 'nearest' })
    }
  }

  return {
    parking,
    active,
    list,
    setList,
    lot,
    error,
    refs: { dialog, fullscreen, frame },
    selectedRow,
    select(id: string) {
      setActive(id)
      openMap()
    },
    selectLot(id: string) {
      setParking(true)
      setActive(id)
      openMap()
    },
    toggleParking() {
      setParking(!parking)
      setActive('')
    },
    reset() {
      setActive('')
      controller?.reset()
    },
  }
}

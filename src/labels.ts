function overlaps(a: DOMRect, b: DOMRect) {
  return (
    a.left < b.right + 3 &&
    a.right + 3 > b.left &&
    a.top < b.bottom + 3 &&
    a.bottom + 3 > b.top
  )
}

// Keep every point clickable even when there isn't space for its illustration.
export function arrangeLabels(frame: HTMLElement) {
  const box = frame.getBoundingClientRect()
  const pins = Array.from(frame.querySelectorAll<HTMLElement>('.pin'))
  const occupied = Array.from(
    frame.querySelectorAll(
      '.map-control, #reset, .access-badge, .expand, .caption, .badged em',
    ),
    (el) => el.getBoundingClientRect(),
  )
  const dots = pins.map((pin) => pin.getBoundingClientRect())
  pins.sort(
    (a, b) => Number(b.matches('.chosen')) - Number(a.matches('.chosen')),
  )
  for (const pin of pins) {
    const label = pin.querySelector('span')!
    const dot = pin.getBoundingClientRect()
    if (!overlaps(box, dot)) continue
    label.style.visibility = 'hidden'
    for (const side of new Set([
      pin.dataset.side,
      'above',
      'below',
      'right',
      'left',
    ])) {
      label.className = side!
      const r = label.getBoundingClientRect()
      if (
        r.left < box.left ||
        r.top < box.top ||
        r.right > box.right ||
        r.bottom > box.bottom
      )
        continue
      if (occupied.some((other) => overlaps(r, other))) continue
      if (
        !pin.matches('.chosen') &&
        dots.some((other) => !overlaps(dot, other) && overlaps(r, other))
      )
        continue
      label.style.visibility = 'visible'
      occupied.push(r)
      break
    }
  }
}

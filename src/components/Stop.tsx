import { useRef } from 'react'
import { iconPath } from '../iconPath'
import Icon from './Icon'
import {
  closed,
  clock,
  inSeason,
  MINUTES_PER_HOUR,
  LUNCH_BREAK_MINUTES,
  type schedule,
} from '../plan'
import type { Inputs } from './Day'

const METERS_PER_MILE = 1609
const FEET_PER_METER = 3.281
type StopProps = Pick<Inputs, 'park' | 'alerts' | 'focus'> & {
  stop: ReturnType<typeof schedule>['stops'][number]
  i: number
  last: boolean
  move: (i: number, d: number) => void
  remove: () => void
  info: { instant: Date } | null
}

export default function Stop({
  park: p,
  alerts,
  focus,
  stop,
  i,
  last,
  move,
  remove,
  info,
}: StopProps) {
  const { activity: a, start } = stop
  const menuButton = useRef<HTMLElement>(null)
  const place = p.places.find((x) => x.id === a.place)!
  return (
    <div className="stop">
      <time>{clock(start)}</time>
      <img src={iconPath(p.slug, place.icon)} alt="" />
      <div className="stop-info">
        <StopDetails park={p} stop={stop} i={i} />
        <StopWarnings park={p} stop={stop} info={info} alerts={alerts} />
      </div>
      <div className="actions">
        <button
          type="button"
          title="Show on map"
          aria-label={'Show ' + a.title + ' on map'}
          onClick={() => focus(a.place, a.lot)}
        >
          <Icon name="map" />
        </button>
        <details
          onBlur={(e) => {
            if (!e.currentTarget.contains(e.relatedTarget))
              e.currentTarget.open = false
          }}
          onKeyDown={(e) => {
            if (e.key === 'Escape') {
              e.currentTarget.open = false
              menuButton.current?.focus()
            }
          }}
        >
          <summary
            ref={menuButton}
            aria-label={'Edit ' + a.title}
            title="Edit stop"
          >
            <Icon name="more" />
          </summary>
          <div>
            {i > 0 && (
              <button type="button" onClick={() => move(i, -1)}>
                <Icon name="up" />
                Move up
              </button>
            )}
            {!last && (
              <button type="button" onClick={() => move(i, 1)}>
                <Icon name="down" />
                Move down
              </button>
            )}
            <button
              type="button"
              aria-label={'Remove ' + a.title}
              onClick={remove}
            >
              <Icon name="remove" />
              Remove
            </button>
          </div>
        </details>
      </div>
    </div>
  )
}

function StopDetails({
  park: p,
  stop,
  i,
}: Pick<StopProps, 'park' | 'stop' | 'i'>) {
  const { activity: a, transfer, pause } = stop
  const place = p.places.find((x) => x.id === a.place)!
  const lot = p.parking.find((x) => x.name === a.lot)
  return (
    <details>
      <summary>
        <span className="stop-name">
          {a.title}
          <Icon name="chevron" />
        </span>
        <span className="stats">
          <span>
            <Icon name="time" />
            {formatStopDuration(a.minutes)}
          </span>
          {!!a.meters && (
            <span>
              <Icon name="trail" />
              {(a.meters / METERS_PER_MILE).toFixed(1)} mi
            </span>
          )}
          {!!a.ascent && (
            <span>
              <Icon name="climb" />
              {Math.round(a.ascent * FEET_PER_METER).toLocaleString('en-US')} ft
              climb
            </span>
          )}
          {a.difficulty}
        </span>
      </summary>
      <p>{a.terrain || place.note}</p>
      {lot && (
        <p>
          Parking · {lot.name} · {lot.capacity ?? 'Unknown'} total spaces
        </p>
      )}
      <p>
        {pause ? `${LUNCH_BREAK_MINUTES} min break · ` : ''}
        {transfer} min for {i ? 'travel and parking' : 'arrival and parking'}
      </p>
      {a.access && <a href={a.access.source}>{a.access.label} ↗</a>}
    </details>
  )
}
function StopWarnings({
  park: p,
  stop,
  info,
  alerts,
}: Pick<StopProps, 'park' | 'stop' | 'info' | 'alerts'>) {
  const { activity: a, start } = stop
  const outside = outsideAccessHours(a, start, info)
  return (
    <>
      {a.safety && <p>{a.safety.note}</p>}
      {a.drive && (
        <p>
          About {a.drive.minutes} min drive from {a.drive.from}.
        </p>
      )}
      {outside && (
        <p className="warn">
          Outside regular access hours.{' '}
          <a href={a.access?.source}>{a.access?.label} ↗</a>
        </p>
      )}
      {a.season && info && !inSeason(a, info.instant) && (
        <p className="warn">Usually closed on this date. {a.season.note}</p>
      )}
      {closed(p, a.id, alerts) && (
        <p className="warn">
          Closure reported. Review park alerts before visiting.
        </p>
      )}
    </>
  )
}

function outsideAccessHours(
  a: StopProps['stop']['activity'],
  start: number,
  info: StopProps['info'],
) {
  return (
    a.access &&
    ((info && !a.access.days.includes(info.instant.getUTCDay())) ||
      start < a.access.start ||
      start + a.minutes >= a.access.end)
  )
}

function formatStopDuration(duration: number) {
  const hours = Math.floor(duration / MINUTES_PER_HOUR)
  const minutes = duration % MINUTES_PER_HOUR
  return `${hours ? `${hours}h ` : ''}${minutes ? `${minutes}m` : ''}`
}

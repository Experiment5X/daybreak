import { iconPath } from '../iconPath'
import Icon from './Icon'
import { closed, clock, inSeason, type schedule } from '../plan'
import type { Inputs } from './Day'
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
}: Pick<Inputs, 'park' | 'alerts' | 'focus'> & {
  stop: ReturnType<typeof schedule>['stops'][number]
  i: number
  last: boolean
  move: (i: number, d: number) => void
  remove: () => void
  info: { instant: Date } | null
}) {
  const { activity: a, start, transfer, pause } = stop
  const place = p.places.find((x) => x.id === a.place)!
  const lot = p.parking.find((x) => x.name === a.lot)
  const outside =
    a.access &&
    ((info && !a.access.days.includes(info.instant.getUTCDay())) ||
      start < a.access.start ||
      start + a.minutes >= a.access.end)
  const minutes = a.minutes % 60
  return (
    <div className="stop">
      <time>{clock(start)}</time>
      <img src={iconPath(p.slug, place.icon)} alt="" />
      <div className="stop-info">
        <details>
          <summary>
            <span className="stop-name">
              {a.title}
              <Icon name="chevron" />
            </span>
            <span className="stats">
              <span>
                <Icon name="time" />
                {a.minutes >= 60 ? Math.floor(a.minutes / 60) + 'h ' : ''}
                {minutes ? minutes + 'm' : ''}
              </span>
              {a.meters && (
                <span>
                  <Icon name="trail" />
                  {(a.meters / 1609).toFixed(1)} mi
                </span>
              )}
              {!!a.ascent && (
                <span>
                  <Icon name="climb" />
                  {Math.round(a.ascent * 3.281).toLocaleString('en-US')} ft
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
            {pause ? '30 min break · ' : ''}
            {transfer} min for{' '}
            {i ? 'travel and parking' : 'arrival and parking'}
          </p>
          {a.access && <a href={a.access.source}>{a.access.label} ↗</a>}
        </details>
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
      </div>
      <div className="actions">
        <button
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
              e.currentTarget.querySelector('summary')?.focus()
            }
          }}
        >
          <summary aria-label={'Edit ' + a.title} title="Edit stop">
            <Icon name="more" />
          </summary>
          <div>
            {i > 0 && (
              <button onClick={() => move(i, -1)}>
                <Icon name="up" />
                Move up
              </button>
            )}
            {!last && (
              <button onClick={() => move(i, 1)}>
                <Icon name="down" />
                Move down
              </button>
            )}
            <button aria-label={'Remove ' + a.title} onClick={remove}>
              <Icon name="remove" />
              Remove
            </button>
          </div>
        </details>
      </div>
    </div>
  )
}

import { closed, clock, type schedule } from '../plan'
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
  return (
    <div className="stop">
      <p>
        {pause ? '30 min break · ' : ''}
        {transfer} min for {i ? 'travel and parking' : 'arrival and parking'}
      </p>
      <div className="bar">
        <b>
          {clock(start)} · {a.title}
        </b>
        <div className="tools">
          <button onClick={() => focus(a.place)}>Map</button>
          <button
            aria-label={'Move ' + a.title + ' up'}
            disabled={!i}
            onClick={() => move(i, -1)}
          >
            ↑
          </button>
          <button
            aria-label={'Move ' + a.title + ' down'}
            disabled={last}
            onClick={() => move(i, 1)}
          >
            ↓
          </button>
          <button aria-label={'Remove ' + a.title} onClick={() => remove()}>
            Remove
          </button>
        </div>
      </div>
      {a.access && (
        <p>
          <a href={a.access.source}>{a.access.label} ↗</a>
          {((info && !a.access.days.includes(info.instant.getUTCDay())) ||
            start < a.access.start ||
            start + a.minutes >= a.access.end) && (
            <b className="warn">
              {' '}
              Outside regular access hours. Change the day or stop.
            </b>
          )}
        </p>
      )}
      {closed(p, a.id, alerts) && (
        <b className="warn">
          Closure reported. Review park alerts before visiting.
        </b>
      )}
      <p>
        {a.difficulty} · {a.minutes} min
        {a.meters ? ' · ' + (a.meters / 1609).toFixed(1) + ' mi' : ''}
        {a.ascent ? ' · ' + Math.round(a.ascent * 3.281) + ' ft gain' : ''}{' '}
        {a.terrain && '· ' + a.terrain}
      </p>
      {a.lot && (
        <p>
          Parking · {a.lot} ·{' '}
          {p.parking.find((l) => l.name === a.lot)?.capacity ?? 'Unknown'} total
          spaces
        </p>
      )}
    </div>
  )
}

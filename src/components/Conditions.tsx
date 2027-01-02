import { useState } from 'react'
import Icon from './Icon'
import type { Park } from '../schema'
import type { Alerts } from '../server/feeds'
function stamp(park: Park, value?: Alerts | null) {
  if (value === undefined) return 'Checking…'
  if (!value?.checkedAt) return 'Unavailable'
  return (
    (value.status === 'stale' ? 'Outdated · ' : 'Checked ') +
    new Date(value.checkedAt).toLocaleString('en-US', {
      timeZone: park.timeZone,
      month: 'short',
      day: 'numeric',
      hour: 'numeric',
      minute: '2-digit',
      timeZoneName: 'short',
    })
  )
}
export default function Conditions({
  park,
  alerts,
}: {
  park: Park
  alerts?: Alerts | null
}) {
  const base = 'https://www.nps.gov/' + park.code + '/planyourvisit/'
  const [expanded, setExpanded] = useState(false)
  return (
    <div className="conditions">
      <div className="condition-bar">
        <button
          type="button"
          aria-expanded={expanded}
          aria-controls="alerts"
          onClick={() => setExpanded(!expanded)}
        >
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            aria-hidden="true"
          >
            <circle cx="12" cy="12" r="9" />
            <path d="M12 6v8m0 2v2" />
          </svg>
          {alerts?.data
            ? alerts.data.length +
              (alerts.data.length === 1 ? ' park alert' : ' park alerts')
            : 'Park alerts'}
          {!alerts?.data && ' · ' + stamp(park, alerts)}
          {alerts?.data && alerts.status === 'stale' && ' · Outdated'}
          <Icon name="chevron" />
        </button>
      </div>
      <div id="alerts" hidden={!expanded}>
        {stamp(park, alerts)}
        {alerts?.data?.map((a, i) => (
          <div key={i}>
            <h3>{a.title}</h3>
            <p>{a.description}</p>
            {a.url.startsWith('https://') && <a href={a.url}>Details ↗</a>}
          </div>
        ))}
        <a href={base + 'conditions.htm'}>NPS conditions ↗</a> ·{' '}
        <a href={base + 'fees.htm'}>Fees and passes ↗</a> ·{' '}
        <a href={base + 'hours.htm'}>Hours ↗</a>
      </div>
    </div>
  )
}

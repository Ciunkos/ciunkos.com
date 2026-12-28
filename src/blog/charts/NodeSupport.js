import React from 'react'

import Figure from './Figure'

// Snapshot of the upstream schedule. Keep the date next to the phase labels.
const checked = '2026-12-26'
const lines = [
  [26, 'Lithium', 'Active LTS', '2029-04-30'],
  [24, 'Krypton', 'Maintenance LTS', '2028-04-30'],
  [22, 'Jod', 'Maintenance LTS', '2027-04-30']
]

const label = iso =>
  new Date(iso).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC'
  })

const compact = date => date.replaceAll('-', '')
function calendar(major, end) {
  const review = new Date(Date.parse(end) - 90 * 86400000)
    .toISOString()
    .slice(0, 10)
  const event = (date, type, summary) => [
    'BEGIN:VEVENT',
    `UID:node-${major}-${type}@ciunkos.com`,
    `DTSTAMP:${compact(checked)}T000000Z`,
    `DTSTART;VALUE=DATE:${compact(date)}`,
    `SUMMARY:${summary}`,
    'URL:https://github.com/nodejs/Release',
    'TRANSP:TRANSPARENT',
    'END:VEVENT'
  ]
  const file = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//ciunkos.com//Node.js support dates//EN',
    ...event(
      review,
      'review',
      `Review Node.js ${major} migration (90 days to EOL)`
    ),
    ...event(end, 'end', `Node.js ${major} reaches end of life`),
    'END:VCALENDAR',
    ''
  ].join('\r\n')
  return `data:text/calendar;charset=utf-8,${encodeURIComponent(file)}`
}

const NodeSupport = () => (
  <Figure
    name="node-support"
    title="Node.js LTS versions and end-of-life dates"
    subtitle={`As of ${label(checked)}`}
    sources={[
      {
        name: 'Official release schedule',
        href: 'https://github.com/nodejs/Release/blob/main/schedule.json'
      }
    ]}
    readout="Each calendar file contains two all-day events. The first is a suggested review 90 days before support ends. The second marks the scheduled end of support."
  >
    <table
      className="SupportDates"
      aria-label="Node.js support by major version"
    >
      <thead>
        <tr>
          <th scope="col">Version</th>
          <th scope="col">End of life</th>
          <th scope="col">Calendar</th>
        </tr>
      </thead>
      <tbody>
        {lines.map(([major, name, phase, end]) => (
          <tr id={`node-${major}`} key={major}>
            <th scope="row">
              Node.js {major}
              <small>{name}</small>
            </th>
            <td>
              <time dateTime={end}>{label(end)}</time>
              <small>{phase}</small>
            </td>
            <td>
              <a
                href={calendar(major, end)}
                download={`node-${major}-eol.ics`}
                aria-label={`Save .ics with the Node.js ${major} dates`}
              >
                Save .ics
              </a>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </Figure>
)

export default NodeSupport

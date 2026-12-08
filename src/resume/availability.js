// Earliest availability while employed: today plus the notice period plus a buffer,
// shown as month and year.
// Senior Forward Deployed Engineer at Nomtek since December 2026: 30-day notice, 7 days of slack.
export const PERIOD_OF_NOTICE_DAYS = 30
export const AVAILABILITY_BUFFER_DAYS = 7

const yearMonthDateFormatter = new Intl.DateTimeFormat(['en-US', 'en'], {
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC'
})

export const earliestAvailability = now => {
  const estimatedAvailability = new Date(now)
  estimatedAvailability.setUTCDate(
    estimatedAvailability.getUTCDate() +
      PERIOD_OF_NOTICE_DAYS +
      AVAILABILITY_BUFFER_DAYS
  )
  return estimatedAvailability
}

export const formatEarliestAvailability = now =>
  yearMonthDateFormatter.format(earliestAvailability(now))

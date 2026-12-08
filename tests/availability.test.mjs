import assert from 'node:assert/strict'
import test from 'node:test'

import {
  AVAILABILITY_BUFFER_DAYS,
  PERIOD_OF_NOTICE_DAYS,
  earliestAvailability,
  formatEarliestAvailability
} from '../src/resume/availability.js'

test('earliest availability is a 30-day notice plus a 7-day buffer', () => {
  assert.equal(PERIOD_OF_NOTICE_DAYS, 30)
  assert.equal(AVAILABILITY_BUFFER_DAYS, 7)
  assert.equal(
    earliestAvailability(new Date('2026-12-08T12:00:00Z'))
      .toISOString()
      .slice(0, 10),
    '2027-01-14'
  )
})

test('earliest availability is shown as month and year', () => {
  assert.equal(
    formatEarliestAvailability(new Date('2026-12-08T12:00:00Z')),
    'January 2027'
  )
  assert.equal(
    formatEarliestAvailability(new Date('2026-12-20T12:00:00Z')),
    'January 2027'
  )
  assert.equal(
    formatEarliestAvailability(new Date('2026-12-28T12:00:00Z')),
    'February 2027'
  )
})

test('the input date is not changed', () => {
  const now = new Date('2026-12-08T12:00:00Z')
  earliestAvailability(now)
  assert.equal(now.toISOString(), '2026-12-08T12:00:00.000Z')
})

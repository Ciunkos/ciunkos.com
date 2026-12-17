import test from 'node:test'
import assert from 'node:assert/strict'
import { referral } from '../src/utils/referral.mjs'

const action = (href, type = 'click', button = 0) => ({
  type,
  button,
  target: { closest: () => ({ href, dataset: { where: 'card' } }) }
})

test('one referral per native activation, without query or fragment data', () => {
  const url = 'https://www.nomtek.com/services?utm_content=hire#details'
  for (const e of [action(url), action(url), action(url, 'auxclick', 1)]) {
    assert.deepEqual(referral(e), {
      where: 'card',
      destination_path: '/services',
      variant: 'hire'
    })
  }
  assert.equal(referral(action('https://nomtek.com')).destination_path, '/')
  for (const e of [
    action(url, 'auxclick', 2),
    action(url, 'click', 1),
    action('https://nomtek.com.example.org'),
    action('https://other.example/?next=nomtek.com'),
    action('mailto:hello@nomtek.com'),
    action('bad'),
    { ...action(url), defaultPrevented: true }
  ])
    assert.equal(referral(e), null)
})

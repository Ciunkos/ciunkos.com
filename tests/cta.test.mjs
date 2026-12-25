import test from 'node:test'
import assert from 'node:assert/strict'
import { describeCta, startCtas, viewId } from '../scripts/posthog/cta.mjs'

const link = (href, dataset = {}) => ({
  href,
  dataset,
  isConnected: true,
  closest: () => null,
  checkVisibility: () => true
})
const partner =
  'https://www.nomtek.com/contactus?utm_content=home-project&text=private'

test('CTA labels separate profile actions, inbound links and partner placements without query data', () => {
  const profile = {
    track: 'profile_outbound_clicked',
    where: 'hero',
    cel: 'contact',
    firma: 'example'
  }
  const other = describeCta(link('https://example.org/?q=private', profile))
  assert.equal(other.cta, 'hero-contact')
  assert.equal(other.cta_target, 'company')
  assert.equal(describeCta(link(partner, profile)).cta_target, 'nomtek')
  assert.equal(
    describeCta(link(partner, { ...profile, cel: 'site' })).cta,
    'hero-site'
  )
  assert.equal(
    describeCta(
      link('https://ciunkos.com/best-companies/example', {
        track: 'profile_cta_clicked',
        where: 'entry',
        firma: 'example'
      })
    ).cta,
    'entry-profile-example'
  )
  assert.equal(describeCta(link(partner)).cta, 'home-project')
  assert.equal(describeCta(link(partner, { where: 'card' })).cta, 'card')
  assert.equal(describeCta(link('https://nomtek.com.example.org')), null)
  assert.equal(describeCta(link('mailto:hello@example.org', profile)), null)
  assert.doesNotMatch(
    JSON.stringify([other, describeCta(link(partner))]),
    /private|\?/
  )
})

test('views need continuous visible dwell, clicks are linked once and page changes reset them', t => {
  t.mock.timers.enable({ apis: ['setTimeout'] })
  const a = link(partner),
    events = [],
    listeners = {}
  let intersect, onEvent
  const doc = {
    hidden: false,
    querySelectorAll: () => [a],
    addEventListener: (k, fn) => {
      listeners[k] = fn
    }
  }
  const win = {
    document: doc,
    location: new URL('https://ciunkos.com/apps?referral_qa=1'),
    navigator: {},
    crypto,
    IntersectionObserver: class {
      constructor(cb) {
        intersect = cb
      }
      observe() {}
      disconnect() {}
      unobserve() {}
    },
    MutationObserver: class {
      observe() {}
    },
    addEventListener() {},
    localStorage: { getItem: () => null }
  }
  doc.documentElement = { lang: 'en' }
  const ph = {
    on: (k, f) => {
      onEvent = f
    },
    get_property: k => (k === 'app' ? 'tool' : undefined),
    has_opted_out_capturing: () => false,
    capture: (e, p) => events.push([e, p])
  }
  startCtas(ph, win)
  const see = ratio =>
    intersect([
      {
        target: a,
        intersectionRatio: ratio,
        isIntersecting: ratio > 0,
        intersectionRect: { width: 10, height: 10 }
      }
    ])
  const click = (button = 0) =>
    listeners[button ? 'auxclick' : 'click']({
      type: button ? 'auxclick' : 'click',
      target: { closest: () => a },
      button
    })
  see(0.49)
  t.mock.timers.tick(1001)
  see(0.5)
  t.mock.timers.tick(990)
  see(0)
  t.mock.timers.tick(100)
  see(1)
  doc.hidden = true
  listeners.visibilitychange()
  t.mock.timers.tick(1200)
  assert.equal(events.length, 0)
  doc.hidden = false
  listeners.visibilitychange()
  see(1)
  t.mock.timers.tick(1000)
  see(1)
  t.mock.timers.tick(1000)
  click(2)
  click(1)
  click()
  assert.deepEqual(
    events.map(x => x[0]),
    ['cta_impression', 'cta_clicked']
  )
  assert.equal(events[0][1].cta_view_id, events[1][1].cta_view_id)
  assert.equal(events[0][1].internal, true)
  win.location = new URL('https://ciunkos.com/resume')
  onEvent({ event: '$pageview' })
  click()
  assert.deepEqual(
    events.slice(2).map(x => x[0]),
    ['cta_impression', 'cta_clicked']
  )
  assert.notEqual(events[0][1].cta_view_id, events[2][1].cta_view_id)
  assert.equal(events[3][1].path, '/resume')
  ph.has_opted_out_capturing = () => true
  onEvent({ event: '$pageview' })
  click()
  see(1)
  t.mock.timers.tick(1200)
  assert.equal(events.length, 4)
})

test('a browser without crypto.randomUUID still gets a unique view id', () => {
  const old = {
    crypto: { getRandomValues: bytes => crypto.getRandomValues(bytes) }
  }
  assert.match(viewId(old), /^[0-9a-f]{32}$/)
  assert.notEqual(viewId(old), viewId(old))
  assert.match(viewId({ crypto }), /^[0-9a-f-]{36}$/)
})

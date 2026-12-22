import assert from 'node:assert/strict'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'

// Since December 2026: Senior Forward Deployed Engineer at Nomtek. Checks the prerendered pages after `npm run build`.
const dist = new URL('../../dist/', import.meta.url)
if (!existsSync(dist)) throw new Error('dist/ is missing: run npm run build first')
const page = name => readFileSync(new URL(name, dist), 'utf8')
const nomtekLinks = html => html.match(/<a [^>]*nomtek\.com[^>]*>/g) ?? []
const text = html => html.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|\s+/g, ' ')

test('resume: Nomtek is the current job and "Available now" is gone', () => {
  const html = page('resume.html')
  const body = text(html)
  assert.match(body, /Nomtek · Senior Forward Deployed Engineer/)
  assert.match(body, /December 2026 - present/)
  assert.match(body, /Working as a Senior Forward Deployed Engineer for\s+Nomtek\s+now/)
  assert.match(body, /Fully booked, but happy to hear about just about anything/)
  assert.doesNotMatch(body, /Earliest availability/)
  assert.doesNotMatch(body, /Available now|available from/i)
  assert.ok(body.indexOf('December 2026 - present') < body.indexOf('April 2023 - October 2026'))
})

test('home: a happy Nomtek badge in the hero', () => {
  const html = page('index.html')
  assert.match(html, /class="NomtekBadge"/)
  assert.match(text(html), /I work with Nomtek now/)
})

for (const name of ['index.html', 'resume.html', 'about.html']) {
  test(`${name}: Nomtek links are regular followed links`, () => {
    const links = nomtekLinks(page(name))
    assert.ok(links.length >= 1)
    for (const a of links) {
      assert.match(a, /rel="[^"]*noopener/)
      assert.doesNotMatch(a, /nofollow|noreferrer/)
      assert.match(a, /utm_source=ciunkos\.com/)
    }
  })
}

test('about: fully booked, a reply within 24 hours or a free hour, and no "Available now"', () => {
  const body = text(page('about.html'))
  assert.match(body, /I reply within 24 hours on working days/)
  assert.match(body, /fully booked with Nomtek/)
  assert.match(body, /If I am late, the first hour of work is free/)
  assert.doesNotMatch(body, /Available now/i)
})

for (const [file, placement, path] of [
  ['index', 'home-project', '/contactus'],
  ['resume', 'resume-team', '/contactus'],
  ['apps', 'apps-web', '/services/web-development'],
  ['node-js-26-lts-whats-new-and-how-to-upgrade', 'node26-checklist', '/contactus']
]) {
  test(`${file}: one attributed project link at ${placement}`, () => {
    const links = nomtekLinks(page(file + '.html'))
      .map(tag => new URL(tag.match(/href="([^"]+)"/)[1].replaceAll('&amp;', '&')))
      .filter(url => url.searchParams.get('utm_content') === placement)
    assert.equal(links.length, 1)
    assert.equal(links[0].origin, 'https://www.nomtek.com')
    assert.equal(links[0].pathname, path)
    assert.equal(links[0].searchParams.get('utm_medium'), 'referral')
  })
}

test('home emphasizes the contact action within the tracked project link', () => {
  const badge = page('index.html').match(/<a [^>]*utm_content=home-project[^>]*>(.*?)<\/a>/s)
  assert.match(badge[1], /<strong>Contact them about your app/i)
})

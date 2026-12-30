import assert from 'node:assert/strict'
import { createHash } from 'node:crypto'
import { existsSync, readFileSync } from 'node:fs'
import test from 'node:test'
import { isLive, rollingBuilds } from '../scripts/posthog-builds.mjs'

const www = new URL('../src/www/', import.meta.url)
const manifest = JSON.parse(
  readFileSync(new URL('vendor/posthog/versions.json', www), 'utf8')
)
const sri = bytes =>
  `sha384-${createHash('sha384').update(bytes).digest('base64')}`

test('the current and the previous PostHog build are both served, intact', () => {
  const { current, previous } = rollingBuilds(manifest)
  assert.notEqual(current.src, previous.src)
  for (const { src, integrity } of [current, previous]) {
    const file = new URL(`.${src}`, www)
    assert.ok(existsSync(file), src)
    assert.equal(sri(readFileSync(file)), integrity, src)
  }
})

test('previous is the build vendored just before the current one', () => {
  const versions = { a: { src: 'a' }, b: { src: 'b' }, c: { src: 'c' } }
  assert.equal(rollingBuilds({ current: 'c', versions }).previous.src, 'b')
  assert.equal(rollingBuilds({ current: 'a', versions }).previous, null)
  assert.throws(() => rollingBuilds({ current: 'x', versions }))
})

test('a build is live only when the served bytes match its hash', async () => {
  const build = { src: '/x.js', integrity: sri('sdk') }
  assert.equal(await isLive(build, async () => new Response('sdk')), true)
  assert.equal(await isLive(build, async () => new Response('other')), false)
  assert.equal(
    await isLive(build, async () => new Response('sdk', { status: 404 })),
    false
  )
})

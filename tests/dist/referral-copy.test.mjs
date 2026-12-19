import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync, readdirSync } from 'node:fs'

test('referrals keep the homepage placement without implying team ownership', () => {
  const home = readFileSync('dist/index.html', 'utf8')
  assert.match(home, /utm_content=home-project/)
  const team = /\bmy team\b|moj\S+ zespoł|mój zespół/iu
  for (const file of readdirSync('dist', { recursive: true })) {
    if (!file.endsWith('.html')) continue
    const html = readFileSync('dist/' + file, 'utf8')
    for (const [, body] of html.matchAll(/<a\b[^>]*utm_medium=referral[^>]*>([\s\S]*?)<\/a>/g)) {
      const label = body.replace(/<[^>]*>/g, ' ').replace(/&nbsp;|\s+/g, ' ')
      assert.doesNotMatch(label, team, file)
    }
  }
  for (const file of ['index.js', 'index.pl.js']) {
    const source = readFileSync('src/home/locale/' + file, 'utf8')
    assert.doesNotMatch(source, team)
  }
})

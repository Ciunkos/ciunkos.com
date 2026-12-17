import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

test('migration guide has working shortcuts and a contextual team referral', () => {
  const html = readFileSync('dist/node-js-26-lts-whats-new-and-how-to-upgrade.html', 'utf8')
  assert.match(html, /<title[^>]*>Node.js 26 LTS vs 24: Breaking Changes and Upgrade Guide/)
  for (const id of ['corepack','libatomic','native-addons','removed-apis','typescript','localstorage','checklist']) {
    assert.ok(html.slice(0,html.indexOf('id="schedule"')).includes('href="#' + id + '"'),id)
    assert.ok(html.includes('id="' + id + '"'))
  }
  assert.match(html,/nomtek\.com\/services\/web-development\?[^"]*utm_content=node26-migration/)
})

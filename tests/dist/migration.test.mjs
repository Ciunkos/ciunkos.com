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

test('runtime comparison is available before hydration and links to the migration fixes', () => {
  const html = readFileSync('dist/node-js-26-lts-whats-new-and-how-to-upgrade.html', 'utf8')
  const figure = html.match(/<figure[^>]*data-chart="node-runtime"[^>]*>([\s\S]*?)<\/figure>/)?.[1]
  assert.ok(figure)
  for (const label of ['24.22.0', '26.13.0', '137', '147', 'fs.R_OK', 'localStorage', 'Temporal', 'Map.getOrInsert']) {
    assert.ok(figure.includes(label), label)
  }
  for (const id of ['removed-apis', 'native-addons', 'localstorage', 'temporal']) {
    assert.ok(figure.includes('href="#' + id + '"'))
  }
  assert.ok(html.includes('id="runtime-check"') && html.includes('id="reproduce"'))
})

test('the comparison has a native filter and all results before scripts load', () => {
  const html = readFileSync('dist/node-js-26-lts-whats-new-and-how-to-upgrade.html', 'utf8')
  const figure = html.match(/<figure[^>]*data-chart="node-runtime"[^>]*>([\s\S]*?)<\/figure>/)?.[1]
  assert.ok(figure?.includes('type="checkbox"'))
  assert.equal(figure.match(/scope="row"/g).length, 8)
  assert.equal(figure.match(/class="RuntimeChanged"/g).length, 5)
  assert.ok(figure.includes('download="node-24-vs-26.csv"'))
})

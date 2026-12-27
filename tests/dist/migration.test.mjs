import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

test('migration guide has working shortcuts and a contextual referral', () => {
  const html = readFileSync('dist/node-js-26-lts-whats-new-and-how-to-upgrade.html', 'utf8')
  assert.match(html, /<title[^>]*>Node.js 26 LTS vs 24 and 22 – EOL dates and upgrade guide/)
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

test('each supported Node.js line has a matching 90-day planning date and end date before hydration', () => {
  const html = readFileSync('dist/node-js-26-lts-whats-new-and-how-to-upgrade.html', 'utf8')
  const calendar = html.match(/<figure[^>]*data-chart="node-support"[^>]*>([\s\S]*?)<\/figure>/)?.[1]
  assert.ok(calendar)
  for (const [major, end] of [[22, '2027-04-30'], [24, '2028-04-30'], [26, '2029-04-30']]) {
    const row = calendar.match(new RegExp('<tr id="node-' + major + '">([\\s\\S]*?)</tr>'))?.[1]
    assert.ok(row?.includes('dateTime="' + end + '"'))
    assert.ok(row.includes(major === 26 ? 'Active LTS' : 'Maintenance LTS'))
    const href = row.match(/href="data:text\/calendar;charset=utf-8,([^"]+)"/)?.[1]
    assert.ok(href)
    const ics = decodeURIComponent(href)
    const plan = new Date(Date.parse(end) - 90 * 86400000).toISOString().slice(0, 10)
    const dates = [...ics.matchAll(/DTSTART;VALUE=DATE:(\d{8})\r\n/g)].map(m => m[1])
    assert.deepEqual(dates, [plan, end].map(s => s.replaceAll('-', '')))
    assert.equal(new Set(ics.match(/^UID:.+/gm)).size, 2)
    assert.ok(ics.endsWith('END:VCALENDAR\r\n'))
  }
  for (const term of ['codemod', 'lts-and-end-of-life']) {
    assert.ok(html.includes('/glossary/' + term + '#worked-example'))
  }
})

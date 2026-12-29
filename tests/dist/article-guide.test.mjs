import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const page = slug => readFileSync(`dist/${slug}.html`, 'utf8')

for (const [suffix, label, title, example] of [
  ['coding-is-dead', 'In this article', 'What is a Forward Deployed Engineer', 'dispatcher'],
  ['koniec-klepania-kodu', 'W tym artykule', 'Forward Deployed Engineer (FDE) – kto to', 'spedytor']
]) {
  test(`${suffix} answers the role question and links to unique sections before scripts run`, () => {
    const html = page('forward-deployed-engineer-' + suffix)
    assert.ok(html.match(/<title[^>]*>([^<]+)/)?.[1].startsWith(title))
    const intro = html.split('data-chart="role-shift"')[0]
    assert.ok(html.includes('data-chart="role-shift"'))
    const answer = intro.split('id="what-is-fde"')[1]?.split('<nav')[0]
    assert.ok(answer?.includes('<strong>Forward Deployed Engineer (FDE)</strong>'))
    assert.ok(answer.includes(example))
    const guide = intro.match(/<nav class="ArticleGuide"[^>]*>[\s\S]*?<\/nav>/)?.[0]
    assert.ok(guide?.includes(`aria-label="${label}"`))
    const ids = [...guide.matchAll(/href="#([^"]+)"/g)].map(match => match[1])
    assert.deepEqual(ids, ['full-stack', 'discovery', 'pay', 'junior', 'faq-poland', 'hire'])
    for (const id of ['what-is-fde', ...ids]) {
      assert.equal(html.split(`id="${id}"`).length, 2, id)
      assert.ok(html.includes(`<h2 id="${id}"`) || html.includes(`<h3 id="${id}"`))
    }
    assert.ok(html.includes('https://openai.com/careers/forward-deployed-engineer-singapore-singapore/'))
    assert.ok(!html.includes('[!CONTENTS]'))
  })
}

test('article navigation is opt-in', () => {
  assert.ok(!page('node-js-26-lts-whats-new-and-how-to-upgrade').includes('class="ArticleGuide"'))
})

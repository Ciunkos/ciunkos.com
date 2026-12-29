import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const page = slug => readFileSync(`dist/${slug}.html`, 'utf8')
const apps = page('apps')
const archiveLinks = [...apps.matchAll(/<a class="ArchiveLink" href="#([^"]+)">([\s\S]*?)<\/a>/g)]

test('both portfolio pages link directly to the same three destinations before hydration', () => {
  for (const [slug, prefix] of [['apps', ''], ['about', '/apps']]) {
    const nav = page(slug).match(/<nav class="PortfolioNav"[^>]*>([\s\S]*?)<\/nav>/)?.[1]
    assert.ok(nav, slug)
    for (const id of ['now', 'tools', 'archive']) {
      assert.ok(nav.includes(`href="${prefix}#${id}"`), id)
      assert.equal(apps.split(`id="${id}"`).length, 2, id)
    }
  }
})

test('the portfolio tells the four phases in order and leaves the old gallery unlinked', () => {
  for (const html of [apps, page('about')]) {
    const intro = html.split('<h1>')[1].split('<nav class="PortfolioNav"')[0]
    const description = html.match(/<meta [^>]*name="description" content="([^"]+)"/)?.[1]
    for (const text of [intro, description]) {
      assert.ok(/games.*Windows Phone.*web.*AI/is.test(text), text?.slice(0, 220))
      assert.ok(!/promegle/i.test(text))
    }
    assert.ok(!html.includes('#promegle'))
  }
  assert.ok(apps.includes('id="promegle"'))
})

test('all other projects have named shortcuts and counts matching their galleries', () => {
  const sections = [...apps.matchAll(/<section [^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)]
    .filter(([, , html]) => html.includes('class="AppHeader '))
  assert.ok(sections.length >= 12)
  const linked = sections.filter(([, id]) => id !== 'promegle')
  assert.deepEqual(archiveLinks.map(link => link[1]), linked.map(section => section[1]))
  for (const [, id, html] of linked) {
    const link = archiveLinks.find(item => item[1] === id)[2]
    assert.ok(link.includes('<strong>'), id)
    // Three sections also have lazy-loaded background images outside the gallery.
    const gallery = html.split('class="Screenshots ')[1] || ''
    const count = (gallery.match(/<img /g) || []).length
    assert.ok(link.includes(count ? `${count} screenshot` : 'Project notes'), id)
  }
  assert.ok(!apps.includes('is the best client for'))
})

test('the structured list follows the cards, tools and archive in reading order', () => {
  const nodes = [...apps.matchAll(/<script[^>]*application\/ld\+json[^>]*>([\s\S]*?)<\/script>/g)]
    .flatMap(match => JSON.parse(match[1])['@graph'])
  const collection = nodes.find(n => n['@type'] === 'CollectionPage')
  const items = collection.mainEntity.itemListElement
  const tools = apps.match(/<ul class="NowTools">([\s\S]*?)<\/ul>/)?.[1]
  assert.ok(tools?.includes('class="NowTool"'))
  assert.equal(tools.match(/<li>/g).length, apps.match(/class="NowTool"/g).length)
  const links = [...apps.matchAll(/<a class="(?:NowCard|NowTool|ArchiveLink)" href="([^"]+)"/g)]
  assert.ok(links.length > 30)
  assert.deepEqual(items.map(i => i.url), links.map(m => new URL(m[1].replaceAll('&amp;', '&'), collection.url).href))
  assert.equal(new Set(items.map(item => item.url)).size, links.length)
  assert.ok(items.every((item, index) => item.name && item.position === index + 1))
})

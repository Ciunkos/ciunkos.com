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

test('every project has a named shortcut and a count matching the actual gallery', () => {
  const sections = [...apps.matchAll(/<section [^>]*id="([^"]+)"[^>]*>([\s\S]*?)<\/section>/g)]
    .filter(([, , html]) => html.includes('class="AppHeader '))
  assert.ok(sections.length >= 12)
  assert.deepEqual(archiveLinks.map(link => link[1]), sections.map(section => section[1]))
  for (const [, id, html] of sections) {
    const link = archiveLinks.find(item => item[1] === id)[2]
    assert.ok(link.includes('<strong>'), id)
    // Three sections also have lazy-loaded background images outside the gallery.
    const gallery = html.split('class="Screenshots ')[1] || ''
    const count = (gallery.match(/<img /g) || []).length
    assert.ok(link.includes(count ? `${count} screenshot` : 'Project notes'), id)
  }
  assert.match(apps, /href="#promegle"[^>]*>[^<]*Promegle/)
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

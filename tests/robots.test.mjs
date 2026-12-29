import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'
import test from 'node:test'

const robots = readFileSync(
  new URL('../src/www/robots.txt', import.meta.url),
  'utf8'
)

// Share and sign-in redirects are linked from thousands of pages; crawling them only wastes budget.
test('robots.txt keeps crawlers out of redirect-only endpoints', () => {
  for (const path of ['/korpo-tlumacz/dalej', '/codewarriors/auth/']) {
    assert.match(robots, new RegExp(`^Disallow: ${path}$`, 'm'))
  }
})

test('robots.txt allows everything else', () => {
  assert.doesNotMatch(robots, /^Disallow: \/$/m)
})

test('robots.txt lists the sitemap of the 3D game', () => {
  assert.match(
    robots,
    /^Sitemap: https:\/\/ciunkos\.com\/roza-i-felek\/sitemap\.xml$/m
  )
})

test('robots.txt lists the sitemap of the site search', () => {
  assert.match(
    robots,
    /^Sitemap: https:\/\/ciunkos\.com\/search\/sitemap\.xml$/m
  )
})

// Search engines find a tool's pages through these lines; SEO Desk was missing for its first week.
test('robots.txt lists the sitemap of every Desk, once', () => {
  const desks = [
    '/domain-authority-checker/a/sitemap.xml',
    '/seo/sitemap.xml',
    '/core-web-vitals-monitor/a/sitemap.xml',
    '/checks/sitemap.xml',
    '/ai-visibility/a/sitemap.xml',
    '/ai-prompt-testing/a/sitemap.xml',
    '/quote-desk/a/sitemap.xml',
    '/email-list-validator/a/sitemap.xml',
    '/email-signature-generator/a/sitemap.xml',
    '/posthog-dashboard-generator/a/sitemap.xml'
  ]
  for (const path of desks) {
    assert.match(
      robots,
      new RegExp(
        `^Sitemap: https://ciunkos\\.com${path.replaceAll('.', '\\.')}$`,
        'm'
      ),
      path
    )
  }
  const all = robots.match(/^Sitemap: .*$/gm)
  assert.equal(new Set(all).size, all.length)
})

test('the short stack URL resolves to the stack page, and /services is left to its own page', () => {
  const redirects = readFileSync(
    new URL('../src/www/_redirects', import.meta.url),
    'utf8'
  )
  /* /services is a page of its own now (served by the hire Worker): a redirect here would shadow it. */
  assert.ok(!/^\/services\b/m.test(redirects))
  for (const [from, to] of [['/stack', '/tech-stack']]) {
    for (const suffix of ['', '/'])
      assert.ok(redirects.split('\n').includes(`${from}${suffix} ${to} 301`))
  }
})

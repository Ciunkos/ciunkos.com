import assert from 'node:assert/strict'
import test from 'node:test'
import { chromium } from 'playwright'

// Serve dist/ locally and point HOMEPAGE_URL at it to run this browser test.
const base = process.env.HOMEPAGE_URL ?? 'http://127.0.0.1:4173'
const BLOCKS = '.Page > main > section ~ section, .SiteFooter'
const waiting = page =>
  page.evaluate(
    blocks =>
      [...document.querySelectorAll(blocks)].filter(
        block => getComputedStyle(block).contentVisibility === 'auto'
      ).length,
    BLOCKS
  )

test('blocks below the first section wait, then all get laid out', async t => {
  const browser = await chromium.launch()
  t.after(() => browser.close())
  for (const path of ['/', '/resume', '/apps']) {
    const page = await browser.newPage({
      viewport: { width: 412, height: 823 }
    })
    const script = Promise.withResolvers()
    await page.route('**/app-*.js', async route => {
      await script.promise
      await route.continue()
    })
    await page.goto(base + path, { waitUntil: 'commit' })
    await page.locator('.SiteFooter').waitFor({ state: 'attached' })
    // The parser reaches the footer before the stylesheet arrives over a real
    // network. Nothing is painted until then, so the rule counts from there.
    await page.waitForFunction(() =>
      [...document.querySelectorAll('link[rel="stylesheet"]')].every(
        link => link.sheet
      )
    )
    assert.ok((await waiting(page)) > 2, `${path}: blocks wait`)
    script.resolve()
    await page.waitForFunction(() =>
      document.documentElement.hasAttribute('data-laid-out')
    )
    assert.equal(await waiting(page), 0, `${path}: everything is laid out`)
    await page.close()
  }
})

test('an anchor in the address lands on its section', async t => {
  const browser = await chromium.launch()
  t.after(() => browser.close())
  const page = await browser.newPage({ viewport: { width: 412, height: 823 } })
  await page.goto(`${base}/resume#projects`)
  await page.waitForTimeout(1500)
  const top = await page
    .locator('#projects')
    .evaluate(section => section.getBoundingClientRect().top)
  assert.ok(Math.abs(top) < 150, `#projects is ${top} px from the top`)
})

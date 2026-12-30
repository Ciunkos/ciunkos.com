/* check-posthog-copies.mjs: every repo under ~ that serves pages on ciunkos.com keeps a copy of
   src/utils/posthog-sdk.mjs at src/shared/posthog-sdk.mjs or src/posthog-sdk.mjs (src + SRI of the self-hosted SDK).
   Two rolling builds are supported: a copy may hold the current or the previous one. Anything older is drift.
   --fix moves every copy to the current build, but only once ciunkos.com serves it: before that, an app
   deployed with the new copy would load a 404 and lose its analytics.
   node scripts/check-posthog-copies.mjs [--fix] */
import { readFileSync, writeFileSync, existsSync, readdirSync } from 'node:fs'
import { homedir } from 'node:os'
import { join } from 'node:path'
import { isLive, rollingBuilds } from './posthog-builds.mjs'

const HOME = homedir()
const ROOT = new URL('..', import.meta.url).pathname
const original = readFileSync(join(ROOT, 'src/utils/posthog-sdk.mjs'), 'utf8')
const manifest = JSON.parse(
  readFileSync(join(ROOT, 'src/www/vendor/posthog/versions.json'), 'utf8')
)
const { current, previous } = rollingBuilds(manifest)
const vendored = new Set(Object.values(manifest.versions).map(e => e.src))
const fix = process.argv.includes('--fix')
if (fix && !(await isLive(current))) {
  console.error(
    `${current.src} is not live on ciunkos.com yet: deploy ciunkos.com first, then run --fix again. No copy was changed.`
  )
  process.exit(1)
}
let ok = 0
let behind = 0
let drift = 0
let missing = 0
/* memelib keeps its copy next to its browser files (src/posthog-sdk.mjs): it drifted to an old build unseen. */
const PATHS = ['src/shared/posthog-sdk.mjs', 'src/posthog-sdk.mjs']
for (const repo of readdirSync(HOME)) for (const path of PATHS) {
  const file = join(HOME, repo, path)
  if (repo === 'ciunkos.com' || !existsSync(file)) continue
  const copy = readFileSync(file, 'utf8')
  const src = /src: "([^"]+)"/.exec(copy)?.[1]
  const integrity = /integrity: "([^"]+)"/.exec(copy)?.[1]
  if (!vendored.has(src)) {
    missing += 1
    console.log(`NOT VENDORED ${file} points at ${src}`)
  }
  if (copy === original) {
    ok += 1
    continue
  }
  const onPrevious = src === previous?.src && integrity === previous.integrity
  if (onPrevious) behind += 1
  else drift += 1
  console.log(
    `${fix ? 'FIXED' : onPrevious ? 'PREVIOUS (supported)' : 'DRIFT'} ${file} (${src})`
  )
  if (fix) writeFileSync(file, original)
}
console.log(
  `copies on the current build: ${ok}, on the previous: ${behind}, drifted: ${drift}`
)
if (missing || (drift && !fix)) process.exit(1)

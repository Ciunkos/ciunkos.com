/* posthog-builds.mjs: the two rolling builds of the self-hosted PostHog SDK.
   The current and the previous build are both supported, so the site that serves them and the
   apps that load them can deploy in any order, and one app can stay a version behind. */
import { createHash } from 'node:crypto'

/* versions.json lists builds in the order they were vendored. */
export const rollingBuilds = ({ current, versions }) => {
  const ids = Object.keys(versions)
  const at = ids.indexOf(current)
  if (at < 0) throw new Error(`versions.json has no build ${current}`)
  return {
    current: versions[current],
    previous: at ? versions[ids[at - 1]] : null
  }
}

/* Live means: ciunkos.com serves the exact bytes that the SRI hash allows. */
export const isLive = async ({ src, integrity }, get = fetch) => {
  const response = await get(`https://ciunkos.com${src}`, {
    signal: AbortSignal.timeout(20_000)
  })
  if (!response.ok) return false
  const bytes = Buffer.from(await response.arrayBuffer())
  return (
    `sha384-${createHash('sha384').update(bytes).digest('base64')}` ===
    integrity
  )
}

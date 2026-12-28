// Everything below the first section waits with its layout (styles/common/staged-layout.css),
// so the first frame lays out only what is on screen. This lays out the rest one block per
// frame instead of the whole page in one task. A gesture, a key, an anchor, printing, a reload
// or a background tab lays out everything at once, so scrolling and links land in the right
// place. Pages opened later by the router are never delayed.
const BLOCKS = '.Page > main > section ~ section, .SiteFooter'
const GESTURES = [
  'pointerdown',
  'keydown',
  'click',
  'hashchange',
  'beforeprint'
]

const layOutInStages = () => {
  const page = document.documentElement
  const blocks = [...document.querySelectorAll(BLOCKS)]

  const finish = () => {
    page.setAttribute('data-laid-out', '')
    blocks.length = 0
    GESTURES.forEach(name => window.removeEventListener(name, finish, true))
  }

  const [navigation] = performance.getEntriesByType('navigation')
  if (
    document.hidden ||
    window.location.hash.length > 1 ||
    /reload|back_forward/.test(navigation?.type)
  ) {
    finish()
    return
  }

  GESTURES.forEach(name =>
    window.addEventListener(name, finish, { capture: true, passive: true })
  )

  const step = () => {
    const block = blocks.shift()
    if (!block) {
      finish()
      return
    }
    block.setAttribute('data-laid-out', '')
    requestAnimationFrame(() => setTimeout(step, 0))
  }
  requestAnimationFrame(() => setTimeout(step, 0))
}

export default layOutInStages

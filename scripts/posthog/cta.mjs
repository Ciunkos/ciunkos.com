// One exposure per logical placement per pageview. Keep person data, text and
// destination query strings out of dimensions, including on company profiles.
const label = value => (/^[a-z0-9_-]{1,90}$/i.test(value || '') ? value : '')
const selector = 'a[href]'
// Safari before 15.4 and old Chrome builds have no randomUUID.
export const viewId = ({ crypto }) =>
  crypto.randomUUID
    ? crypto.randomUUID()
    : Array.from(crypto.getRandomValues(new Uint8Array(16)), byte =>
        byte.toString(16).padStart(2, '0')
      ).join('')
export function describeCta(link) {
  const d = link.dataset
  const outbound = d.track === 'profile_outbound_clicked'
  const inbound = d.track === 'profile_cta_clicked'
  if (!outbound && !inbound && !link.href?.includes('nomtek.com')) return null
  let url
  try {
    url = new URL(link.href)
  } catch {
    return null
  }
  if (!['https:', 'http:'].includes(url.protocol)) return null
  const team = ['www.nomtek.com', 'nomtek.com'].includes(url.hostname)
  if (!team && !outbound && !inbound) return null
  const placement =
    label(d.where) ||
    label(d.placement) ||
    label(d.akcja) ||
    label(link.closest('[data-company-placement]')?.dataset.companyPlacement) ||
    label(url.searchParams.get('utm_content')) ||
    'link'
  const action = label(d.cel)
  const cta = inbound
    ? [placement, 'profile', label(d.firma)]
    : outbound || action
      ? [placement, action]
      : [placement]
  return {
    cta: cta.filter(Boolean).join('-'),
    cta_target: inbound ? 'profile' : team ? 'nomtek' : 'company'
  }
}

export function startCtas(ph, win) {
  if (!ph || !win.IntersectionObserver || win.__ctaTracking) return
  const doc = win.document
  const app = label(ph.get_property('app'))
  if (!app) return
  win.__ctaTracking = true
  const initialUrl = win.performance?.getEntriesByType('navigation')[0]?.name
  const internal = Boolean(
    ph.get_property('internal') ||
    /[?&](referral_qa=|i=1(?:&|$|#))/.test(initialUrl || win.location.href)
  )
  const allowed = () => {
    try {
      return (
        !doc.hidden &&
        !win.navigator.globalPrivacyControl &&
        win.navigator.doNotTrack !== '1' &&
        win.doNotTrack !== '1' &&
        !ph.has_opted_out_capturing() &&
        win.localStorage.getItem('ph_optout') !== '1'
      )
    } catch {
      return false
    }
  }
  const views = new Map(),
    pending = new Map()
  const cancel = a => {
    clearTimeout(pending.get(a))
    pending.delete(a)
  }
  const visible = a =>
    a.isConnected &&
    (!a.checkVisibility ||
      a.checkVisibility({ checkOpacity: true, checkVisibilityCSS: true }))
  const record = (a, click) => {
    if (!allowed() || !visible(a)) return
    const info = describeCta(a)
    if (!info) return
    const path = win.location.pathname
    const key = [path, info.cta_target, info.cta].join('|')
    let view = views.get(key)
    const instant = { send_instantly: true, transport: 'sendBeacon' }
    if (!view) {
      const props = {
        ...info,
        app,
        path,
        lang: doc.documentElement.lang,
        internal,
        cta_view_id: viewId(win),
        view_reason: click ? 'activation' : 'dwell'
      }
      view = { props, clicked: false }
      views.set(key, view)
      ph.capture('cta_impression', props, click ? instant : undefined)
    }
    if (click && !view.clicked) {
      view.clicked = true
      ph.capture('cta_clicked', view.props, instant)
    }
  }
  const io = new win.IntersectionObserver(
    entries => {
      for (const e of entries) {
        const a = e.target
        cancel(a)
        if (
          !e.isIntersecting ||
          e.intersectionRatio < 0.5 ||
          !e.intersectionRect.width ||
          !e.intersectionRect.height ||
          !allowed()
        )
          continue
        pending.set(
          a,
          setTimeout(() => {
            pending.delete(a)
            record(a, false)
          }, 1000)
        )
      }
    },
    { threshold: [0, 0.5] }
  )
  function visit(root, remove = false) {
    const watch = a => {
      if (remove) {
        cancel(a)
        io.unobserve(a)
      } else if (describeCta(a)) io.observe(a)
    }
    if (root.matches?.(selector)) watch(root)
    root.querySelectorAll?.(selector).forEach(watch)
  }
  function refresh() {
    io.disconnect()
    for (const a of pending.keys()) cancel(a)
    if (!doc.hidden) visit(doc)
  }
  const activate = e => {
    if (e.defaultPrevented || e.button !== (e.type === 'click' ? 0 : 1)) return
    const a = e.target?.closest?.(selector)
    if (a) record(a, true)
  }
  doc.addEventListener('click', activate)
  doc.addEventListener('auxclick', activate)
  doc.addEventListener('visibilitychange', refresh)
  const reset = () => {
    views.clear()
    refresh()
  }
  ph.on('eventCaptured', e => {
    if (e.event === '$pageview') reset()
  })
  win.addEventListener('pageshow', e => {
    if (e.persisted) reset()
  })
  new win.MutationObserver(changes => {
    for (const m of changes) {
      if (m.type === 'attributes') {
        const a = m.target
        if (m.attributeName === 'href' || a.matches('[data-sticky]')) {
          visit(a, true)
          visit(a)
        }
      } else {
        for (const n of m.removedNodes) if (n.nodeType === 1) visit(n, true)
        for (const n of m.addedNodes) if (n.nodeType === 1) visit(n)
      }
    }
  }).observe(doc.documentElement, {
    subtree: true,
    childList: true,
    attributes: true,
    attributeFilter: ['href', 'class']
  })
  refresh()
}

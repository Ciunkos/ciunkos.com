// One event per link activation. Do not copy query strings or text into analytics.
export function referral(event) {
  if (
    event.defaultPrevented ||
    !(
      (event.type === 'click' && event.button === 0) ||
      (event.type === 'auxclick' && event.button === 1)
    )
  )
    return null
  const link = event.target?.closest?.('a[href]')
  if (!link) return null
  let url
  try {
    url = new URL(link.href)
  } catch {
    return null
  }
  if (
    !['http:', 'https:'].includes(url.protocol) ||
    !['nomtek.com', 'www.nomtek.com'].includes(url.hostname)
  )
    return null
  const content = url.searchParams.get('utm_content')
  const variant = content && /^[a-z0-9_-]{1,80}$/i.test(content) ? content : ''
  return {
    where: link.dataset.where || link.dataset.placement || variant || 'link',
    destination_path: url.pathname,
    variant: link.dataset.variant || variant
  }
}

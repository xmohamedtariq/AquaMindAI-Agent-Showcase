/** Progressive enhancement: the page is never hidden while waiting for JavaScript. */
export function enhanceSiteMotion(root: HTMLElement): () => void {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)')
  const header = root.querySelector<HTMLElement>('.site-header')
  const sections = Array.from(root.querySelectorAll<HTMLElement>('main > section[id], main #product-tour, main #safety'))
  const navLinks = Array.from(root.querySelectorAll<HTMLAnchorElement>('.main-nav a[href^="#"], .mobile-nav a[href^="#"]'))
  const bar = document.createElement('div')
  bar.className = 'aqua-reading-progress'
  bar.setAttribute('aria-hidden', 'true')
  document.body.append(bar)
  root.classList.add('aqua-motion')
  const animations = new Map<Element, Animation>()
  const ease = 'cubic-bezier(0.22, 1, 0.36, 1)'
  let frame = 0
  let active = ''
  let chartVisible = false

  function animate(element: Element, keys: Keyframe[], duration: number, delay = 0) {
    if (reduced.matches || typeof element.animate !== 'function') return
    animations.get(element)?.cancel()
    const animation = element.animate(keys, { duration, delay, easing: ease, fill: 'backwards' })
    animations.set(element, animation)
    const clear = () => { if (animations.get(element) === animation) animations.delete(element) }
    animation.onfinish = clear
    animation.oncancel = clear
  }

  function reveal(element: Element, delay = 0) {
    // Do not animate an element the user has already focused with the keyboard.
    if (element.contains(document.activeElement)) return
    animate(element, [
      { opacity: 0.36, transform: 'translateY(14px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], 560, delay)
  }

  function drawChart() {
    if (reduced.matches || !chartVisible) return
    const chart = root.querySelector<SVGSVGElement>('.case-chart')
    const line = chart?.querySelector<SVGPolylineElement>('polyline')
    if (!chart || !line || typeof line.getTotalLength !== 'function') return
    const length = Math.ceil(line.getTotalLength()) + 2
    if (!Number.isFinite(length) || length <= 2) return
    const area = chart.querySelector('polygon')
    if (area) animate(area, [{ opacity: 0.18 }, { opacity: 1 }], 550)
    animate(line, [
      { strokeDasharray: `${length} ${length}`, strokeDashoffset: `${length}` },
      { strokeDasharray: `${length} ${length}`, strokeDashoffset: '0' },
    ], 760)
    chart.querySelectorAll('circle').forEach((point, index) => {
      animate(point, [{ opacity: 0.22 }, { opacity: 1 }], 380, index * 30)
    })
  }

  // Reveal existing editorial columns independently, without adding layout wrappers.
  const targets = Array.from(root.querySelectorAll<HTMLElement>([
    '.hero-copy > .eyebrow', '.hero-copy > h1', '.hero-description',
    '.hero-actions', '.hero-copy > .text-links', '.hero-dashboard',
    'main .section-meta', 'main .section-copy', 'main .chart-wrap',
    'main .tool-list', 'main .evidence-list', 'main .video-heading',
    'main .docs-panel', 'main .impact-panel', 'main .pilot-list',
    'main .film-player', 'main .developer-portrait',
  ].join(', ')))
  const seen = new WeakSet<Element>()
  let revealObserver: IntersectionObserver | undefined
  let chartObserver: IntersectionObserver | undefined
  const panel = root.querySelector<HTMLElement>('.chart-panel')
  if ('IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(entries => {
      entries.filter(entry => entry.isIntersecting).forEach((entry, index) => {
        const element = entry.target
        if (!seen.has(element)) {
          seen.add(element)
          reveal(element, Math.min(index * 40, 120))
        }
        revealObserver?.unobserve(element)
      })
    }, { threshold: 0.08, rootMargin: '0px 0px -3% 0px' })
    targets.forEach(target => revealObserver?.observe(target))
    if (panel) {
      chartObserver = new IntersectionObserver(entries => {
        const entry = entries[0]
        if (!entry) return
        const next = entry.isIntersecting
        if (next && !chartVisible) {
          chartVisible = true
          if (!seen.has(panel)) { seen.add(panel); drawChart() }
        } else chartVisible = next
      }, { threshold: 0.18 })
      chartObserver.observe(panel)
    }
  } else {
    targets.filter(element => element.closest('.hero')).forEach((element, index) => reveal(element, index * 40))
    chartVisible = true
  }
  const chartChanges = new MutationObserver(records => {
    if (records.some(record => record.type === 'attributes' && (record.target as Element).matches('polyline'))) drawChart()
  })
  if (panel) chartChanges.observe(panel, { subtree: true, attributes: true, attributeFilter: ['points'] })

  function update() {
    frame = 0
    const max = document.documentElement.scrollHeight - window.innerHeight
    const progress = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
    bar.style.transform = `scaleX(${progress})`
    const threshold = (header?.getBoundingClientRect().bottom ?? 0) + Math.min(180, window.innerHeight * 0.25)
    let next = ''
    for (const section of sections) {
      const bounds = section.getBoundingClientRect()
      if (bounds.top <= threshold && bounds.bottom > threshold) next = `#${section.id}`
    }
    if (next !== active) {
      active = next
      navLinks.forEach(link => {
        if (link.getAttribute('href') === active) link.setAttribute('aria-current', 'location')
        else link.removeAttribute('aria-current')
      })
    }
    header?.classList.toggle('aqua-scrolled', window.scrollY > 12)
  }
  function scheduleUpdate() { if (!frame) frame = window.requestAnimationFrame(update) }
  function toggle(event: Event) {
    const details = event.target
    if (!(details instanceof HTMLDetailsElement)) return
    if (details.open && details.matches('.tool-row, .chart-table, .more-evidence, .mobile-nav')) {
      const children = Array.from(details.children).filter(child => child.tagName !== 'SUMMARY')
      children.forEach((child, index) => animate(child, [
        { opacity: 0.35, transform: 'translateY(-5px)' }, { opacity: 1, transform: 'translateY(0)' },
      ], 260, Math.min(index * 25, 75)))
    }
    scheduleUpdate()
  }
  function motionPreferenceChanged() {
    if (reduced.matches) {
      animations.forEach(animation => animation.cancel())
      animations.clear()
    }
  }
  window.addEventListener('scroll', scheduleUpdate, { passive: true })
  window.addEventListener('resize', scheduleUpdate, { passive: true })
  root.addEventListener('toggle', toggle, true)
  reduced.addEventListener('change', motionPreferenceChanged)
  const resizeObserver = typeof ResizeObserver === 'function' ? new ResizeObserver(scheduleUpdate) : undefined
  resizeObserver?.observe(root)
  scheduleUpdate()

  return () => {
    if (frame) window.cancelAnimationFrame(frame)
    revealObserver?.disconnect()
    chartObserver?.disconnect()
    chartChanges.disconnect()
    resizeObserver?.disconnect()
    window.removeEventListener('scroll', scheduleUpdate)
    window.removeEventListener('resize', scheduleUpdate)
    root.removeEventListener('toggle', toggle, true)
    reduced.removeEventListener('change', motionPreferenceChanged)
    animations.forEach(animation => animation.cancel())
    animations.clear()
    navLinks.forEach(link => link.removeAttribute('aria-current'))
    header?.classList.remove('aqua-scrolled')
    root.classList.remove('aqua-motion')
    bar.remove()
  }
}

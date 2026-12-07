import { useEffect } from 'react'
import { formatNumber } from '../lib/format'

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function countUp(el: HTMLElement) {
  const to = Number(el.dataset.count)
  const dec = Number(el.dataset.dec ?? 0)
  if (reducedMotion()) {
    el.textContent = formatNumber(to, dec)
    return
  }
  const start = performance.now()
  const duration = 1400
  const step = (now: number) => {
    const k = Math.min(1, (now - start) / duration)
    const eased = 1 - (1 - k) ** 4
    el.textContent = formatNumber(to * eased, dec)
    if (k < 1) requestAnimationFrame(step)
  }
  requestAnimationFrame(step)
}

/**
 * Page-level motion that works on the prerendered DOM: entrance, sticky header and dock,
 * scroll-linked timeline, reveal-on-scroll and count-ups. Everything is skipped or settled
 * under prefers-reduced-motion.
 */
export function useSiteEffects() {
  useEffect(() => {
    const root = document.documentElement
    const body = document.body
    const reduce = reducedMotion()
    const cleanup: (() => void)[] = []

    // Entrance (hero words and fades).
    const raf = requestAnimationFrame(() => requestAnimationFrame(() => body.classList.add('ready')))
    cleanup.push(() => cancelAnimationFrame(raf))

    // Header, dock and timeline progress on scroll.
    const hdr = document.getElementById('hdr')
    const dock = document.getElementById('dock')
    const hero = document.getElementById('top')
    const tl = document.getElementById('tl')
    const steps = tl ? Array.from(tl.querySelectorAll<HTMLElement>('.st')) : []
    const desktop = matchMedia('(min-width: 960px)')
    let ticking = false
    const onScroll = () => {
      ticking = false
      const y = scrollY
      hdr?.classList.toggle('sc', y > 20)
      if (dock && hero) dock.classList.toggle('show', y > hero.offsetHeight * 0.75 && !body.classList.contains('open'))
      if (!tl) return
      const r = tl.getBoundingClientRect()
      const vh = innerHeight
      let p = desktop.matches ? (vh * 0.85 - r.top) / (vh * 0.5) : (vh * 0.62 - r.top) / r.height
      p = Math.max(0, Math.min(1, p))
      if (reduce) p = r.top < vh ? 1 : 0
      tl.style.setProperty('--p', p.toFixed(3))
      steps.forEach((s, i) => s.classList.toggle('lit', p >= (desktop.matches ? i / 4 + 0.05 : (s.offsetTop + 20) / r.height)))
    }
    const schedule = () => {
      if (!ticking) {
        ticking = true
        requestAnimationFrame(onScroll)
      }
    }
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    cleanup.push(() => {
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    })
    onScroll()

    // Reveal on scroll + count-ups.
    const items = Array.from(document.querySelectorAll<HTMLElement>('.rv'))
    if ('IntersectionObserver' in window && !reduce) {
      root.classList.add('js-rv')
      const io = new IntersectionObserver(
        (entries) =>
          entries.forEach((e) => {
            if (!e.isIntersecting) return
            const el = e.target as HTMLElement
            el.classList.add('in')
            el.querySelectorAll<HTMLElement>('[data-count]').forEach(countUp)
            if (el.matches('[data-count]')) countUp(el)
            io.unobserve(el)
          }),
        { threshold: 0.15, rootMargin: '0px 0px -6% 0px' },
      )
      items.forEach((el) => io.observe(el))
      cleanup.push(() => io.disconnect())
    } else {
      items.forEach((el) => el.classList.add('in'))
    }

    return () => cleanup.forEach((fn) => fn())
  }, [])
}

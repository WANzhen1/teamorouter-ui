import { useEffect } from 'react'

/**
 * The vendored stylesheet hides scroll-revealed blocks until the original
 * runtime adds `.is-in` (and `.is-shown` on `.t-stagger` containers). We don't
 * ship that runtime, so this hook reproduces the same behaviour: it opts the
 * document into `.reveal-on`, then flips each element once it scrolls into
 * view. Elements already on screen are revealed immediately.
 */
export function useReveal() {
  useEffect(() => {
    const root = document.documentElement
    root.classList.add('reveal-on')

    const stagger = Array.from(document.querySelectorAll<HTMLElement>('.t-stagger'))
    const targets = Array.from(
      document.querySelectorAll<HTMLElement>(
        [
          '.agents .sec-head',
          '.buy-actions',
          '.buy-sub',
          '.buy-title',
          '.buy-trust',
          '.features .sec-head',
          '.live .sec-head',
          '.live-controls',
          '.live-panel',
          '.metric-cards > .mc-card',
          '.price-featured > .pf-card',
          '.price-toggle-row',
          '.pricing .sec-head',
          '.qsx-main',
          '.qsx-side > *',
          '.site-foot .foot-bottom',
          '.site-foot .foot-top',
          '.route-tiers .tier',
          '.duo-col > *',
          '.ranking .sec-head',
          '.rank-wrap',
          '.faq .sec-head',
          '.faq-list',
        '.statbar',
        '.ent-strip',
        '.capstrip',
        '.route-tiers .tier-media',
        '.route-tiers .tier-body',
        '.tier-graph',
        '.rank-wrap',
        '.faq-list',
        '.brand-finale',
        ].join(','),
      ),
    )

    const show = (el: HTMLElement) => {
      el.classList.add('is-in')
    }

    // Anything visible in the first viewport shows with no animation delay.
    const viewport = window.innerHeight
    for (const el of targets) {
      const top = el.getBoundingClientRect().top
      if (top < viewport * 0.92) show(el)
    }
    for (const el of stagger) {
      if (el.getBoundingClientRect().top < viewport) el.classList.add('is-shown')
    }

    if (!('IntersectionObserver' in window)) {
      targets.forEach(show)
      stagger.forEach((el) => el.classList.add('is-shown'))
      return
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue
          const el = entry.target as HTMLElement
          if (el.classList.contains('t-stagger')) el.classList.add('is-shown')
          else show(el)
          io.unobserve(el)
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.06 },
    )

    for (const el of targets) io.observe(el)
    for (const el of stagger) io.observe(el)

    return () => {
      io.disconnect()
      root.classList.remove('reveal-on')
    }
  }, [])
}

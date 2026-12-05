import { useEffect } from 'react'

/**
 * The original adds `.floating` to `.nav-pill` once the page scrolls past the
 * hero title, which swaps the transparent overlay nav for the paper-coloured
 * bar with the dashed rule along its bottom edge.
 */
export function useNavFloating() {
  useEffect(() => {
    const nav = document.querySelector<HTMLElement>('.nav-pill')
    if (!nav) return

    // Interior pages have no hero, so the nav is always in its solid state.
    const interior = !document.querySelector('.page-curtain > .stage')
    const sync = () => {
      nav.classList.toggle('floating', interior || window.scrollY > 24)
    }
    sync()
    window.addEventListener('scroll', sync, { passive: true })
    return () => window.removeEventListener('scroll', sync)
  }, [])
}

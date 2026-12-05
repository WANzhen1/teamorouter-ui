import { useEffect } from 'react'

/**
 * The homepage chrome (language picker, account menu, playground submenu and the
 * Base URL protocol switcher) is rendered from the original markup, whose CSS
 * opens panels via `.open` on the wrapper. This wires those interactions and the
 * copy button once the tree is mounted.
 */
export function useSiteMenus() {
  useEffect(() => {
    const root = document.querySelector('.page-curtain')
    if (!root) return

    const closeAll = (except?: Element | null) => {
      for (const el of Array.from(document.querySelectorAll('.lang-wrap.open, .account-wrap.open, .hero-baseurl.open'))) {
        if (except && el.contains(except)) continue
        el.classList.remove('open')
      }
      for (const trigger of Array.from(document.querySelectorAll<HTMLElement>('[data-nav-trigger]'))) {
        const panel = document.getElementById(trigger.getAttribute('aria-controls') ?? '')
        if (panel) panel.setAttribute('hidden', '')
        trigger.setAttribute('aria-expanded', 'false')
      }
    }

    const onClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement

      const navTrigger = target.closest<HTMLElement>('[data-nav-trigger]')
      if (navTrigger) {
        const panel = document.getElementById(navTrigger.getAttribute('aria-controls') ?? '')
        const willOpen = panel?.hasAttribute('hidden') ?? false
        closeAll(navTrigger)
        if (panel) panel.toggleAttribute('hidden', !willOpen)
        navTrigger.setAttribute('aria-expanded', String(willOpen))
        return
      }

      const langBtn = target.closest<HTMLElement>('#langBtn')
      if (langBtn) {
        const wrap = langBtn.closest('.lang-wrap')
        const willOpen = !wrap?.classList.contains('open')
        closeAll(langBtn)
        wrap?.classList.toggle('open', willOpen)
        langBtn.setAttribute('aria-expanded', String(willOpen))
        return
      }

      const account = target.closest<HTMLElement>('.account')
      if (account) {
        event.preventDefault()
        const wrap = account.closest('.account-wrap')
        const willOpen = !wrap?.classList.contains('open')
        closeAll(account)
        wrap?.classList.toggle('open', willOpen)
        account.setAttribute('aria-expanded', String(willOpen))
        return
      }

      const proto = target.closest<HTMLElement>('.hb-proto')
      if (proto) {
        const box = proto.closest('.hero-baseurl')
        const willOpen = !box?.classList.contains('open')
        closeAll(proto)
        box?.classList.toggle('open', willOpen)
        proto.setAttribute('aria-expanded', String(willOpen))
        return
      }

      const opt = target.closest<HTMLElement>('.hb-opt')
      if (opt) {
        const box = opt.closest('.hero-baseurl')
        if (box) {
          for (const el of Array.from(box.querySelectorAll('.hb-opt'))) el.classList.remove('is-on')
          opt.classList.add('is-on')
          const label = opt.querySelector('span')?.textContent ?? ''
          const labelEl = box.querySelector('.hb-proto-tx')
          if (labelEl) labelEl.textContent = label
          const host = box.querySelector('.host')
          const path = box.querySelector('.path')
          const scheme = box.querySelector('.scheme')
          const requested = opt.getAttribute('data-path') ?? ''
          if (path) path.textContent = requested
          if (host) host.textContent = 'api.teamorouter.com'
          if (scheme) scheme.textContent = 'https://'
        }
        box?.classList.remove('open')
        return
      }

      const copy = target.closest<HTMLElement>('.hb-copy')
      if (copy) {
        const box = copy.closest('.hero-baseurl')
        const text = box?.querySelector('.hb-url')?.textContent ?? ''
        navigator.clipboard?.writeText(text).then(() => {
          copy.classList.add('is-copied')
          window.setTimeout(() => copy.classList.remove('is-copied'), 1600)
        })
        return
      }

      if (!target.closest('.lang-wrap, .account-wrap, .hero-baseurl, .nav-create')) closeAll()
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}

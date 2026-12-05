import { Outlet, useRouterState } from '@tanstack/react-router'
import { LineGradDefs } from '@/components/icons'
import { IconSprite } from '@/components/icons/sprite'
import { ShapeDefs } from '@/components/icons/shape-defs'
import { useReveal } from '@/hooks/use-reveal'
import { useNavFloating } from '@/hooks/use-nav-floating'
import { useSiteMenus } from '@/hooks/use-site-menus'
import { LaunchBanner } from './launch-banner'
import { SiteHeader } from './site-header'

/**
 * Mirrors the original document shell:
 *
 *   body > div.min-h-screen > div#home-baseten-root.light.has-launch-banner
 *                            > svg (shared gradient defs)
 *                            > svg.lb-sprite (shared <symbol> ids)
 *                            > div.page-curtain  <- routed page content
 *                            > section.brand-finale#finale
 *
 * The data-* flags and the `light` class are what the vendored stylesheet keys
 * off, so they have to stay exactly as the original emits them.
 */
export function RootLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  const isHome = pathname === '/'

  useReveal()
  useNavFloating()
  useSiteMenus()

  return (
    <div className="min-h-screen">
      <LaunchBanner />
      <div
        id="home-baseten-root"
        data-site-host="teamorouter.com"
        data-free-models="true"
        data-desktop-downloads="true"
        data-region-locked="false"
        data-auth-status="authenticated"
        data-pricing-status="ready"
        data-discounts-status="ready"
        data-sla-status="ready"
        data-leaderboard-status="ready"
        data-config-status="ready"
        data-quickstart-model="gpt-6.2-astra"
        data-quickstart-protocol="openai"
        className="home-baseten-root light has-launch-banner"
        style={{ '--launch-banner-h': '44px', '--launch-banner-offset': '44px' } as React.CSSProperties}
      >
        <LineGradDefs />
        <ShapeDefs />
        <IconSprite />
        {isHome ? null : <SiteHeader />}
        <div className={isHome ? 'page-curtain' : 'page-curtain interior'}>
          <Outlet />
        </div>
        <BrandFinale />
      </div>
    </div>
  )
}

/** The closing brand band that sits after the page curtain. */
function BrandFinale() {
  return (
    <section aria-label="TeamoRouter 品牌收尾" className="brand-finale" id="finale">
      <div className="finale-band">
        <canvas aria-hidden="true" className="dim-gl" id="dimGl" />
        <div className="dim-tx">
          <span className="dim-kick">
            <span>TeamoRouter</span>
          </span>
          <h2 className="dim-title">每一次调用，都穿越最优通道</h2>
        </div>
      </div>
    </section>
  )
}

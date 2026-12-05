import { Outlet, useRouterState } from '@tanstack/react-router'
import { LineGradDefs } from '@/components/icons'
import { IconSprite } from '@/components/icons/sprite'
import { ShapeDefs } from '@/components/icons/shape-defs'
import { useReveal } from '@/hooks/use-reveal'
import { useNavFloating } from '@/hooks/use-nav-floating'
import { useSiteMenus } from '@/hooks/use-site-menus'
import { LaunchBanner } from './launch-banner'
import { SiteShell } from './site-shell'

/**
 * The homepage and the interior pages are different documents on the original
 * site: the homepage is a stage-driven landing page, while every inner page
 * ships its own `site-navbar-glass` header and `site-foot--app` footer.
 *
 * So the shell is only applied on `/`; inner routes render the full page they
 * were captured from.
 */
export function RootLayout() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })
  if (pathname === '/') return <HomeShell />

  // Detail routes reuse the original interior chrome. The list pages already
  // ship their own header/footer, so they render bare.
  const isDetail = /^\/(models|docs|blogs|solutions)\/.+/.test(pathname)
  if (isDetail) {
    return (
      <SiteShell>
        <div className="animate-page-enter">
          <Outlet />
        </div>
      </SiteShell>
    )
  }
  return <Outlet />
}

function HomeShell() {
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
        <div className="page-curtain">
          <Outlet />
        </div>
        <BrandFinale />
      </div>
    </div>
  )
}

/** The closing brand band that sits after the page curtain on the homepage. */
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

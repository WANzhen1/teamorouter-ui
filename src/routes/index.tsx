import { createFileRoute } from '@tanstack/react-router'
import { HeroStage } from '@/components/sections/hero-stage'
import { Pricing } from '@/components/sections/pricing'
import { BuyHook, BuyCta } from '@/components/sections/buy-sections'
import { Quickstart } from '@/components/sections/quickstart'
import { Features } from '@/components/sections/features'
import { Duo } from '@/components/sections/duo'
import { RouteTiers } from '@/components/sections/route-tiers'
import { LiveDiscount } from '@/components/sections/live-discount'
import { Ranking } from '@/components/sections/ranking'
import { Faq } from '@/components/sections/faq'
import { SiteFooter } from '@/components/sections/footer'

export const Route = createFileRoute('/')({
  component: HomePage,
})

/**
 * Section order matches the original document exactly. `HeroStage` and
 * `Pricing` each own the nested sections that follow them in the source
 * (capstrip / statbar), so the page reads as the same flat list.
 */
function HomePage() {
  return (
    <>
      <HeroStage />
      <Pricing />
      <BuyHook />
      <Quickstart />
      <Features />
      <Duo />
      <RouteTiers />
      <LiveDiscount />
      <Ranking />
      <BuyCta />
      <Faq />
      <SiteFooter />
    </>
  )
}

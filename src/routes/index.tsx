import { createFileRoute } from '@tanstack/react-router'
import { Hero } from '@/components/sections/hero'
import { StatBar } from '@/components/sections/stat-bar'
import { LivePricing } from '@/components/sections/live-pricing'
import { Quickstart } from '@/components/sections/quickstart'
import { Features } from '@/components/sections/features'
import { WhyUs } from '@/components/sections/why-us'
import { RouteTiers } from '@/components/sections/route-tiers'
import { LiveDiscount } from '@/components/sections/live-discount'
import { Ranking } from '@/components/sections/ranking'
import { BuyCta } from '@/components/sections/buy-cta'
import { Faq } from '@/components/sections/faq'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function HomePage() {
  return (
    <>
      <Hero />
      <StatBar />
      <LivePricing />
      <Quickstart />
      <Features />
      <WhyUs />
      <RouteTiers />
      <LiveDiscount />
      <Ranking />
      <BuyCta />
      <Faq />
    </>
  )
}

import { Link } from '@tanstack/react-router'
import { ArrowRight, TrendingDown } from 'lucide-react'
import { MODELS, type Model } from '@/data/models'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatUsd } from '@/lib/utils'

const FEATURED_IDS = [
  'gemini-4-neon',
  'gemini-4-hydrogen',
  'claude-fable-5-2',
  'gpt-6.2-astra',
  'claude-opus-5-5',
  'deepseek-flash-1017',
]

function pickFeatured(): Model[] {
  const byId = new Map(MODELS.map((m) => [m.id, m]))
  const found = FEATURED_IDS.map((id) => byId.get(id)).filter((m): m is Model => Boolean(m))
  if (found.length >= 6) return found.slice(0, 6)
  return MODELS.filter((m) => !m.upcoming && m.modality === 'text').slice(0, 6)
}

function PriceBlock({ label, official, ours }: { label: string; official: number | null; ours: number | null }) {
  return (
    <div className="rounded-md border border-border/60 bg-secondary/30 p-3">
      <div className="text-[10px] tracking-wider text-muted-foreground uppercase">{label}</div>
      <div className="mt-1.5 flex items-baseline gap-2">
        <span className="text-lg font-semibold tabular-nums text-[#fd924f]">
          {ours != null ? formatUsd(ours) : '—'}
        </span>
        {official != null ? (
          <span className="text-xs tabular-nums text-muted-foreground line-through">
            {formatUsd(official)}
          </span>
        ) : null}
      </div>
    </div>
  )
}

export function LivePricing() {
  const featured = pickFeatured()

  return (
    <section id="pricing" className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">
              实时价格 · 低至 1 折
            </h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
              价格实时更新，折扣随上游成本波动；每次调用按请求时的实时折扣结算。价格单位：USD / 1M Tokens。
            </p>
          </div>
          <Button variant="outline" size="sm" render={<a href="#live" />}>
            <TrendingDown className="size-4" />
            查看实时折扣曲线
          </Button>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((m) => (
            <div
              key={m.id}
              className="flex flex-col rounded-lg border border-border bg-card p-5 transition-colors hover:border-[#fd924f]/40"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-base font-semibold">{m.name}</h3>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    {m.vendor ?? '—'} · 上下文 {m.context ?? '—'}
                  </p>
                </div>
                {m.discountLabel ? (
                  <Badge variant="discount" className="shrink-0">
                    {m.discountLabel}
                  </Badge>
                ) : null}
              </div>

              <div className="mt-4 grid grid-cols-2 gap-2">
                <PriceBlock
                  label="输入 / 1M TOKENS"
                  official={m.input.official}
                  ours={m.input.ours}
                />
                <PriceBlock
                  label="输出 / 1M TOKENS"
                  official={m.output.official}
                  ours={m.output.ours}
                />
              </div>

              <div className="mt-4 flex items-center justify-between gap-2 pt-1">
                <Link
                  to="/models/$modelId"
                  params={{ modelId: m.id }}
                  className="text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                >
                  查看详情
                </Link>
                <Button
                  variant="ghost"
                  size="sm"
                  render={<Link to="/docs" />}
                  className="text-[#fd924f] hover:text-[#fd924f]"
                >
                  快速接入
                  <ArrowRight className="size-3.5" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-lg border border-border bg-secondary/20 p-5">
          <div className="text-sm">
            <span className="font-medium">企业采购</span>
            <span className="mx-2 text-muted-foreground">·</span>
            <span className="text-muted-foreground">获取专属报价与定制折扣</span>
          </div>
          <div className="flex items-center gap-3">
            <Button variant="outline" size="sm" render={<Link to="/models" />}>
              查看全部模型价格
            </Button>
            <Button variant="brand" size="sm" render={<Link to="/enterprise" />}>
              联系销售
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}

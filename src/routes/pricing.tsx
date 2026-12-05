import { createFileRoute, Link } from '@tanstack/react-router'
import { MODELS } from '@/data/models'
import { Button } from '@/components/ui/button'
import { ModelsTable } from '@/components/models/models-table'

export const Route = createFileRoute('/pricing')({
  component: PricingPage,
})

function PricingPage() {
  const discounted = MODELS.filter((m) => m.discount != null && !m.upcoming)
  const best = [...discounted].sort((a, b) => (a.discount ?? 99) - (b.discount ?? 99)).slice(0, 3)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          大模型 API 价格对比
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
          DeepSeek、Claude、GPT、Gemini 等大模型的 API 价格表：官方输入 / 输出 / 缓存价、上下文、
          首字时延、可用率和供应商线路，一个 API Key 调用全部模型，按量计费无月费。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="brand" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
            获取 API Key
          </Button>
          <Button variant="outline" render={<Link to="/docs" />}>
            查看 API 文档
          </Button>
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {best.map((m) => (
          <div key={m.id} className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-start justify-between gap-3">
              <h2 className="text-base font-semibold">{m.name}</h2>
              <span className="shrink-0 rounded-full border border-[#fd924f]/30 bg-[#fd924f]/10 px-2 py-0.5 text-xs text-[#fd924f]">
                {m.discountLabel}
              </span>
            </div>
            <p className="mt-1 text-xs text-muted-foreground">
              {m.vendor ?? '—'} · 上下文 {m.context ?? '—'}
            </p>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-2xl font-semibold tabular-nums text-[#fd924f]">
                {m.input.ours != null ? `$${m.input.ours}` : '—'}
              </span>
              <span className="text-xs text-muted-foreground">输入 / 1M Tokens</span>
            </div>
          </div>
        ))}
      </div>

      <div className="mt-10">
        <ModelsTable />
      </div>
    </div>
  )
}

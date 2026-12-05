import { createFileRoute, Link } from '@tanstack/react-router'
import { MODELS } from '@/data/models'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { formatUsd } from '@/lib/utils'

export const Route = createFileRoute('/free-models')({
  component: FreeModelsPage,
})

function FreeModelsPage() {
  const free = MODELS.filter((m) => m.discount != null && m.discount <= 0.05)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">免费模型</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
          浏览 TeamoRouter 免费模型，查看模型能力、上下文、供应商和价格，用一个 API Key 开始调用。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="brand" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
            获取 API Key
          </Button>
          <Button variant="outline" render={<Link to="/models" />}>
            查看全部模型
          </Button>
        </div>
      </div>

      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {free.map((m) => (
          <div key={m.id} className="rounded-lg border border-border bg-card p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold">{m.name}</h2>
                <p className="mt-0.5 text-xs text-muted-foreground">
                  {m.vendor ?? '—'} · 上下文 {m.context ?? '—'}
                </p>
              </div>
              <Badge variant="discount">{m.discountLabel}</Badge>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-2">
              {[
                { label: '输入', p: m.input },
                { label: '输出', p: m.output },
                { label: '缓存', p: m.cache },
              ].map((x) => (
                <div key={x.label} className="rounded-md border border-border/60 bg-secondary/30 p-3">
                  <div className="text-[10px] tracking-wider text-muted-foreground uppercase">
                    {x.label}
                  </div>
                  <div className="mt-1 text-sm font-semibold tabular-nums text-[#fd924f]">
                    {x.p.ours != null ? formatUsd(x.p.ours) : '—'}
                  </div>
                </div>
              ))}
            </div>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {m.providers.map((p) => (
                <Badge key={p} variant="secondary">
                  {p}
                </Badge>
              ))}
              {m.sla != null ? <Badge variant="success">SLA {m.sla.toFixed(2)}%</Badge> : null}
            </div>
          </div>
        ))}
      </div>

      <p className="mt-8 text-xs text-muted-foreground">
        共 {free.length} 个模型 · 美元计价；视频已折算成每秒价格
      </p>
    </div>
  )
}

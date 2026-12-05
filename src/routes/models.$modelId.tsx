import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft, Check, Copy } from 'lucide-react'
import { useState } from 'react'
import { MODELS } from '@/data/models'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { formatUsd } from '@/lib/utils'

export const Route = createFileRoute('/models/$modelId')({
  loader: ({ params }) => {
    const model = MODELS.find((m) => m.id === params.modelId)
    if (!model) throw notFound()
    return { model }
  },
  component: ModelDetailPage,
})

function PriceRow({
  label,
  official,
  ours,
  ladder,
}: {
  label: string
  official: number | null
  ours: number | null
  ladder: boolean
}) {
  return (
    <div className="flex items-center justify-between gap-4 border-b border-border/50 py-3 last:border-b-0">
      <span className="text-sm text-muted-foreground">{label}</span>
      <div className="text-right">
        <div className="flex items-baseline justify-end gap-2">
          <span className="text-base font-semibold tabular-nums text-[#fd924f]">
            {ours != null ? formatUsd(ours) : '—'}
          </span>
          {official != null ? (
            <span className="text-xs tabular-nums text-muted-foreground line-through">
              {formatUsd(official)}
            </span>
          ) : null}
        </div>
        {ladder ? <div className="text-[11px] text-muted-foreground">上下文阶梯定价</div> : null}
      </div>
    </div>
  )
}

function ModelDetailPage() {
  const { model } = Route.useLoaderData()
  const [copied, setCopied] = useState(false)

  async function copyId() {
    try {
      await navigator.clipboard.writeText(model.id)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <Link
        to="/models"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        返回模型广场
      </Link>

      <div className="mt-6 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">{model.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {model.discountLabel ? <Badge variant="discount">{model.discountLabel}</Badge> : null}
            {model.vendor ? <Badge variant="secondary">{model.vendor}</Badge> : null}
            {model.upcoming ? <Badge variant="outline">即将上线</Badge> : null}
            <Badge variant="muted">
              {model.modality === 'text' ? '文本' : model.modality === 'image' ? '图像' : '视频'}
            </Badge>
          </div>
        </div>
        <Button variant="brand" render={<Link to="/docs" />}>
          接入此模型
        </Button>
      </div>

      <div className="mt-8 grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-sm font-medium">价格 · USD / 1M Tokens</h2>
          <div className="mt-3">
            <PriceRow
              label="输入"
              official={model.input.official}
              ours={model.input.ours}
              ladder={model.input.ladder}
            />
            <PriceRow
              label="输出"
              official={model.output.official}
              ours={model.output.ours}
              ladder={model.output.ladder}
            />
            <PriceRow
              label="缓存"
              official={model.cache.official}
              ours={model.cache.ours}
              ladder={model.cache.ladder}
            />
          </div>
        </Card>

        <Card className="p-5">
          <h2 className="text-sm font-medium">性能与可用性</h2>
          <dl className="mt-3 divide-y divide-border/50 text-sm">
            <div className="flex justify-between py-3">
              <dt className="text-muted-foreground">上下文 / 时长</dt>
              <dd className="tabular-nums">{model.context ?? '—'}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-muted-foreground">首字时延（TTFT）</dt>
              <dd className="tabular-nums">{model.ttftMs != null ? `${model.ttftMs}ms` : '—'}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-muted-foreground">输出速度（TPS）</dt>
              <dd className="tabular-nums">{model.tps != null ? `${model.tps} tok/s` : '—'}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-muted-foreground">可用率（SLA）</dt>
              <dd className="tabular-nums">{model.sla != null ? `${model.sla.toFixed(2)}%` : '—'}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-muted-foreground">数据安全</dt>
              <dd>{model.safety ?? '—'}</dd>
            </div>
            <div className="flex justify-between py-3">
              <dt className="text-muted-foreground">发布时间</dt>
              <dd className="tabular-nums">{model.release ?? '—'}</dd>
            </div>
          </dl>
        </Card>
      </div>

      <Card className="mt-4 p-5">
        <h2 className="text-sm font-medium">调用方式</h2>
        <div className="mt-3 flex items-center gap-2 rounded-md border border-border bg-secondary/40 px-3 py-2">
          <code className="min-w-0 flex-1 truncate font-mono text-xs">{model.id}</code>
          <Button variant="ghost" size="icon" className="size-7" aria-label="复制模型 ID" onClick={copyId}>
            {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
          </Button>
        </div>
        <pre className="mt-3 overflow-x-auto rounded-md border border-border bg-secondary/20 p-4 font-mono text-xs leading-6">
{`curl https://api.teamorouter.com/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $TEAMOROUTER_API_KEY" \\
  -d '{
    "model": "${model.id}",
    "messages": [{"role": "user", "content": "Hello"}]
  }'`}
        </pre>
        {model.providers.length ? (
          <div className="mt-4">
            <div className="text-xs text-muted-foreground">供应商线路</div>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {model.providers.map((p) => (
                <Badge key={p} variant="secondary">
                  {p}
                </Badge>
              ))}
            </div>
          </div>
        ) : null}
      </Card>
    </div>
  )
}

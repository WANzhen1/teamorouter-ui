import { useMemo, useState } from 'react'
import { useQuery } from '@tanstack/react-query'
import { MODELS, type Model } from '@/data/models'
import { LIVE_VENDOR_TABS } from '@/data/site'
import { TabsIndicator, TabsList, TabsRoot, TabsTrigger } from '@/components/ui/tabs'
import { Badge } from '@/components/ui/badge'
import { cn, formatUsd } from '@/lib/utils'

interface DiscountPoint {
  hour: string
  discount: number
}

function seedSeries(model: Model | undefined, hours = 48): DiscountPoint[] {
  const base = model?.discount ?? 3
  const out: DiscountPoint[] = []
  const now = new Date('2026-12-05T12:00:00Z')
  for (let i = hours - 1; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 3600_000)
    // deterministic wobble
    const wobble = Math.sin(i / 3.1) * 0.12 + Math.cos(i / 7.3) * 0.08
    const value = Math.max(0.1, Number((base + wobble).toFixed(2)))
    out.push({ hour: `${String(d.getUTCHours()).padStart(2, '0')}:00`, discount: value })
  }
  return out
}

async function fetchDiscounts(vendor: string) {
  await new Promise((r) => setTimeout(r, 120))
  const list = MODELS.filter(
    (m) =>
      !m.upcoming &&
      m.discount != null &&
      (vendor === '精选' ? true : (m.vendor ?? '').toLowerCase() === vendor.toLowerCase()),
  )
    .sort((a, b) => (a.discount ?? 99) - (b.discount ?? 99))
    .slice(0, 60)
  return list
}

export function LiveDiscount() {
  const [vendor, setVendor] = useState<string>('精选')
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const { data = [], isPending } = useQuery({
    queryKey: ['live-discount', vendor],
    queryFn: () => fetchDiscounts(vendor),
    staleTime: 60_000,
  })

  const selected = useMemo(
    () => data.find((m) => m.id === selectedId) ?? data[0],
    [data, selectedId],
  )
  const series = useMemo(() => seedSeries(selected), [selected])

  const stats = useMemo(() => {
    if (!selected) return null
    const ds = series.map((p) => p.discount)
    const avg = ds.reduce((a, b) => a + b, 0) / ds.length
    return {
      current: ds[ds.length - 1],
      avg: Number(avg.toFixed(1)),
      min: Math.min(...ds),
    }
  }, [series, selected])

  const chart = useMemo(() => {
    const w = 720
    const h = 180
    const pad = 12
    const max = Math.max(...series.map((p) => p.discount), 0.1)
    const min = Math.min(...series.map((p) => p.discount))
    const span = Math.max(max - min, 0.2)
    const pts = series.map((p, i) => {
      const x = pad + (i / (series.length - 1)) * (w - pad * 2)
      const y = h - pad - ((p.discount - min) / span) * (h - pad * 2)
      return { x, y, ...p }
    })
    const line = pts.map((p, i) => `${i === 0 ? 'M' : 'L'}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')
    const area = `${line} L${pts[pts.length - 1].x.toFixed(1)},${h - pad} L${pts[0].x.toFixed(1)},${h - pad} Z`
    return { w, h, pts, line, area }
  }, [series])

  return (
    <section id="live" className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">实时折扣</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            折扣随上游成本按小时浮动，数据实时更新；每次调用按请求时的实时折扣结算。
          </p>
        </div>

        <TabsRoot value={vendor} onValueChange={(v) => setVendor(v as string)} className="mt-8">
          <TabsList className="max-w-full">
            {LIVE_VENDOR_TABS.map((t) => (
              <TabsTrigger key={t} value={t}>
                {t}
              </TabsTrigger>
            ))}
            <TabsIndicator />
          </TabsList>
        </TabsRoot>

        <div className="mt-8 grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)]">
          <div className="rounded-lg border border-border bg-card p-4">
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-medium">折扣榜</span>
              <span className="text-xs text-muted-foreground">
                {isPending ? '加载中…' : `共 ${data.length} 款`}
              </span>
            </div>
            <div className="max-h-[420px] space-y-1 overflow-y-auto pr-1">
              {data.map((m) => {
                const active = selected?.id === m.id
                return (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setSelectedId(m.id)}
                    className={cn(
                      'flex w-full items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
                      active ? 'bg-accent text-accent-foreground' : 'hover:bg-accent/50',
                    )}
                  >
                    <span className="truncate">{m.name}</span>
                    <Badge variant="discount" className="shrink-0">
                      {m.discountLabel ?? '—'}
                    </Badge>
                  </button>
                )
              })}
              {!isPending && data.length === 0 ? (
                <div className="px-3 py-8 text-center text-sm text-muted-foreground">
                  该厂商暂无折扣数据
                </div>
              ) : null}
            </div>
          </div>

          <div className="rounded-lg border border-border bg-card p-5">
            {selected && stats ? (
              <>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <h3 className="text-lg font-semibold">{selected.name}</h3>
                    <p className="mt-0.5 text-xs text-muted-foreground">
                      {selected.vendor ?? '—'} · 上下文 {selected.context ?? '—'}
                    </p>
                  </div>
                  <Badge variant="brand">{selected.discountLabel ?? '—'}</Badge>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-5">
                  <div className="rounded-md border border-border/60 bg-secondary/30 p-3">
                    <div className="text-[10px] tracking-wider text-muted-foreground uppercase">
                      当前折扣
                    </div>
                    <div className="mt-1 text-lg font-semibold tabular-nums">{stats.current}折</div>
                  </div>
                  <div className="rounded-md border border-border/60 bg-secondary/30 p-3">
                    <div className="text-[10px] tracking-wider text-muted-foreground uppercase">
                      48H 平均
                    </div>
                    <div className="mt-1 text-lg font-semibold tabular-nums">{stats.avg}折</div>
                  </div>
                  <div className="rounded-md border border-border/60 bg-secondary/30 p-3">
                    <div className="text-[10px] tracking-wider text-muted-foreground uppercase">
                      48H 最低
                    </div>
                    <div className="mt-1 text-lg font-semibold tabular-nums">{stats.min}折</div>
                  </div>
                  <div className="rounded-md border border-border/60 bg-secondary/30 p-3">
                    <div className="text-[10px] tracking-wider text-muted-foreground uppercase">
                      折后输入
                    </div>
                    <div className="mt-1 text-lg font-semibold tabular-nums text-[#fd924f]">
                      {selected.input.ours != null ? formatUsd(selected.input.ours) : '—'}
                      <span className="text-[10px] text-muted-foreground">/1M</span>
                    </div>
                  </div>
                  <div className="rounded-md border border-border/60 bg-secondary/30 p-3">
                    <div className="text-[10px] tracking-wider text-muted-foreground uppercase">
                      折后输出
                    </div>
                    <div className="mt-1 text-lg font-semibold tabular-nums text-[#fd924f]">
                      {selected.output.ours != null ? formatUsd(selected.output.ours) : '—'}
                      <span className="text-[10px] text-muted-foreground">/1M</span>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <svg
                    viewBox={`0 0 ${chart.w} ${chart.h}`}
                    className="h-44 w-full"
                    role="img"
                    aria-label={`${selected.name} 近 48 小时折扣曲线`}
                  >
                    <defs>
                      <linearGradient id="disc-fill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#fd924f" stopOpacity="0.35" />
                        <stop offset="100%" stopColor="#fd924f" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    <path d={chart.area} fill="url(#disc-fill)" />
                    <path
                      d={chart.line}
                      fill="none"
                      stroke="#fd924f"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                    {chart.pts
                      .filter((_, i) => i % 6 === 0)
                      .map((p) => (
                        <circle key={p.hour + p.x} cx={p.x} cy={p.y} r="2.5" fill="#fd924f" />
                      ))}
                  </svg>
                  <div className="mt-2 flex justify-between text-[10px] text-muted-foreground tabular-nums">
                    {chart.pts
                      .filter((_, i) => i % 8 === 0)
                      .map((p) => (
                        <span key={p.hour + p.x}>{p.hour}</span>
                      ))}
                  </div>
                </div>

                <p className="mt-4 text-xs text-muted-foreground">近 48 小时 · 每小时更新</p>
              </>
            ) : (
              <div className="py-20 text-center text-sm text-muted-foreground">加载中…</div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}

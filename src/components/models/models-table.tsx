import { useMemo, useRef, useState } from 'react'
import { Link } from '@tanstack/react-router'
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getSortedRowModel,
  type SortingState,
  useReactTable,
} from '@tanstack/react-table'
import { useVirtualizer } from '@tanstack/react-virtual'
import { ArrowUpDown, Search } from 'lucide-react'
import { MODELS, VENDORS, type Model } from '@/data/models'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { SimpleSelect } from '@/components/ui/select'
import { TabsIndicator, TabsList, TabsRoot, TabsTrigger } from '@/components/ui/tabs'
import { cn, formatUsd } from '@/lib/utils'

const columnHelper = createColumnHelper<Model>()

function PriceCell({
  official,
  ours,
  ladder,
}: {
  official: number | null
  ours: number | null
  ladder: boolean
}) {
  return (
    <div className="flex flex-col gap-0.5">
      <div className="flex items-baseline gap-1.5">
        <span className="text-sm font-semibold tabular-nums text-[#fd924f]">
          {ours != null ? formatUsd(ours) : '—'}
        </span>
        {official != null ? (
          <span className="text-[11px] tabular-nums text-muted-foreground line-through">
            {formatUsd(official)}
          </span>
        ) : null}
      </div>
      {ladder ? <span className="text-[10px] text-muted-foreground">上下文阶梯定价</span> : null}
    </div>
  )
}

const columns = [
  columnHelper.accessor('name', {
    header: '模型名称',
    size: 260,
    cell: (info) => {
      const m = info.row.original
      return (
        <div className="flex flex-col gap-1">
          <Link
            to="/models/$modelId"
            params={{ modelId: m.id }}
            className="font-medium underline-offset-4 hover:text-[#fd924f] hover:underline"
          >
            {m.name}
          </Link>
          <div className="flex flex-wrap items-center gap-1.5">
            {m.discountLabel ? (
              <Badge variant={m.upcoming ? 'muted' : 'discount'}>{m.discountLabel}</Badge>
            ) : null}
            {m.vendor ? <span className="text-[11px] text-muted-foreground">{m.vendor}</span> : null}
            {m.upcoming ? <Badge variant="outline">即将上线</Badge> : null}
          </div>
        </div>
      )
    },
  }),
  columnHelper.accessor('context', {
    header: '上下文 / 时长',
    size: 110,
    cell: (info) => (
      <span className="tabular-nums text-muted-foreground">{info.getValue() ?? '—'}</span>
    ),
  }),
  columnHelper.accessor((row) => row.input.ours, {
    id: 'input',
    header: '输入价格',
    size: 150,
    cell: (info) => {
      const p = info.row.original.input
      return <PriceCell official={p.official} ours={p.ours} ladder={p.ladder} />
    },
  }),
  columnHelper.accessor((row) => row.output.ours, {
    id: 'output',
    header: '输出价格',
    size: 150,
    cell: (info) => {
      const p = info.row.original.output
      return <PriceCell official={p.official} ours={p.ours} ladder={p.ladder} />
    },
  }),
  columnHelper.accessor((row) => row.cache.ours, {
    id: 'cache',
    header: '缓存价格',
    size: 150,
    cell: (info) => {
      const p = info.row.original.cache
      return <PriceCell official={p.official} ours={p.ours} ladder={p.ladder} />
    },
  }),
  columnHelper.accessor('ttftMs', {
    header: '首字时延（TTFT）',
    size: 130,
    cell: (info) => {
      const v = info.getValue()
      return (
        <span className="tabular-nums text-muted-foreground">{v != null ? `${v}ms` : '—'}</span>
      )
    },
  }),
  columnHelper.accessor('tps', {
    header: '输出速度（TPS）',
    size: 130,
    cell: (info) => {
      const v = info.getValue()
      return (
        <span className="tabular-nums text-muted-foreground">{v != null ? `${v} tok/s` : '—'}</span>
      )
    },
  }),
  columnHelper.accessor('providers', {
    header: '供应商',
    size: 170,
    cell: (info) => {
      const list = info.getValue()
      if (!list.length) return <span className="text-muted-foreground">—</span>
      return (
        <div className="flex flex-wrap gap-1">
          {list.map((p) => (
            <span
              key={p}
              className="rounded-sm bg-secondary px-1.5 py-0.5 text-[11px] text-muted-foreground"
            >
              {p}
            </span>
          ))}
        </div>
      )
    },
  }),
  columnHelper.accessor('sla', {
    header: '可用率（SLA）',
    size: 120,
    cell: (info) => {
      const v = info.getValue()
      if (v == null) return <span className="text-muted-foreground">—</span>
      const tone = v >= 99.9 ? 'text-emerald-400' : v >= 99 ? 'text-amber-400' : 'text-rose-400'
      return <span className={cn('tabular-nums', tone)}>{v.toFixed(2)}%</span>
    },
  }),
  columnHelper.accessor('safety', {
    header: '数据安全',
    size: 110,
    cell: (info) => <span className="text-muted-foreground">{info.getValue() ?? '—'}</span>,
  }),
  columnHelper.accessor('release', {
    header: '发布时间',
    size: 130,
    cell: (info) => (
      <span className="tabular-nums text-muted-foreground">{info.getValue() ?? '—'}</span>
    ),
  }),
]

const MODALITY_TABS = [
  { value: 'all', label: '全部' },
  { value: 'text', label: '文本' },
  { value: 'image', label: '图像' },
  { value: 'video', label: '视频' },
] as const

export function ModelsTable({
  initialModality = 'all',
  initialVendor = 'all',
  initialQuery = '',
}: {
  initialModality?: string
  initialVendor?: string
  initialQuery?: string
}) {
  const [query, setQuery] = useState(initialQuery)
  const [modality, setModality] = useState(initialModality)
  const [vendor, setVendor] = useState(initialVendor)
  const [onlyDiscount, setOnlyDiscount] = useState(false)
  const [sorting, setSorting] = useState<SortingState>([])

  const data = useMemo(() => {
    const q = query.trim().toLowerCase()
    return MODELS.filter((m) => {
      if (modality !== 'all' && m.modality !== modality) return false
      if (vendor !== 'all' && (m.vendor ?? '') !== vendor) return false
      if (onlyDiscount && (m.discount == null || m.discount >= 5)) return false
      if (q) {
        const hay = `${m.name} ${m.vendor ?? ''} ${m.providers.join(' ')}`.toLowerCase()
        if (!hay.includes(q)) return false
      }
      return true
    })
  }, [query, modality, vendor, onlyDiscount])

  const table = useReactTable({
    data,
    columns,
    state: { sorting },
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
  })

  const { rows } = table.getRowModel()
  const parentRef = useRef<HTMLDivElement>(null)
  const virtualizer = useVirtualizer({
    count: rows.length,
    getScrollElement: () => parentRef.current,
    estimateSize: () => 76,
    overscan: 12,
  })

  const virtualRows = virtualizer.getVirtualItems()
  const totalSize = virtualizer.getTotalSize()

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-3">
        <div className="relative min-w-[220px] flex-1">
          <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="搜索模型名称、厂商或供应商…"
            className="pl-9"
            aria-label="搜索模型"
          />
        </div>

        <TabsRoot value={modality} onValueChange={(v) => setModality(v as string)}>
          <TabsList>
            {MODALITY_TABS.map((t) => (
              <TabsTrigger key={t.value} value={t.value}>
                {t.label}
              </TabsTrigger>
            ))}
            <TabsIndicator />
          </TabsList>
        </TabsRoot>

        <SimpleSelect
          value={vendor}
          onValueChange={setVendor}
          ariaLabel="筛选厂商"
          options={[
            { value: 'all', label: '模型厂商' },
            ...VENDORS.map((v) => ({ value: v, label: v })),
          ]}
        />

        <button
          type="button"
          onClick={() => setOnlyDiscount((v) => !v)}
          aria-pressed={onlyDiscount}
          className={cn(
            'h-9 rounded-md border px-3 text-sm transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring',
            onlyDiscount
              ? 'border-[#fd924f]/40 bg-[#fd924f]/10 text-[#fd924f]'
              : 'border-border text-muted-foreground hover:bg-accent',
          )}
        >
          低至 5 折
        </button>

        <span className="ml-auto text-sm text-muted-foreground">
          共 <span className="font-medium text-foreground tabular-nums">{data.length}</span> 个模型
        </span>
      </div>

      <div className="overflow-hidden rounded-lg border border-border bg-card">
        <div ref={parentRef} className="max-h-[720px] overflow-auto">
          <div className="min-w-[1160px]">
            <div className="sticky top-0 z-10 flex border-b border-border bg-secondary/70 backdrop-blur-sm">
              {table.getHeaderGroups()[0].headers.map((header) => (
                <button
                  key={header.id}
                  type="button"
                  onClick={header.column.getToggleSortingHandler()}
                  className="flex shrink-0 items-center gap-1 px-3 py-3 text-left text-xs font-medium text-muted-foreground transition-colors hover:text-foreground"
                  style={{ width: header.getSize() }}
                >
                  {flexRender(header.column.columnDef.header, header.getContext())}
                  {header.column.getCanSort() ? <ArrowUpDown className="size-3 opacity-50" /> : null}
                </button>
              ))}
            </div>

            <div style={{ height: `${totalSize}px`, position: 'relative' }}>
              {virtualRows.map((vr) => {
                const row = rows[vr.index]
                return (
                  <div
                    key={row.id}
                    className="flex border-b border-border/50 transition-colors hover:bg-accent/30"
                    style={{
                      position: 'absolute',
                      top: 0,
                      left: 0,
                      width: '100%',
                      height: `${vr.size}px`,
                      transform: `translateY(${vr.start}px)`,
                    }}
                  >
                    {row.getVisibleCells().map((cell) => (
                      <div
                        key={cell.id}
                        className="flex shrink-0 items-center px-3 py-3 text-sm"
                        style={{ width: cell.column.getSize() }}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </div>
                    ))}
                  </div>
                )
              })}
            </div>

            {data.length === 0 ? (
              <div className="py-16 text-center text-sm text-muted-foreground">
                没有匹配的模型，试试调整筛选条件
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  )
}

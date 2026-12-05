import { useQuery } from '@tanstack/react-query'
import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import { Card } from '@/components/ui/card'
import { cn } from '@/lib/utils'

interface RankRow {
  rank: number
  name: string
  vendor: string
  share: number
  delta: number | null
}

const MODEL_RANK: RankRow[] = [
  { rank: 1, name: 'Deepseek V4.1 Flash 1017', vendor: 'DeepSeek', share: 29.1, delta: 6.6 },
  { rank: 2, name: 'DeepSeek V4.1 Flash', vendor: 'DeepSeek', share: 16.2, delta: 53.2 },
  { rank: 3, name: 'Claude Opus 5.5', vendor: 'Anthropic', share: 13.1, delta: 9.0 },
  { rank: 4, name: 'GPT 6.1 Sol', vendor: 'OpenAI', share: 9.4, delta: 15.8 },
  { rank: 5, name: 'Claude Sonnet 5.5', vendor: 'Anthropic', share: 6.2, delta: 12.3 },
  { rank: 6, name: 'Claude Fable 5.2', vendor: 'Anthropic', share: 4.9, delta: 65.7 },
  { rank: 7, name: 'DeepSeek V4 Flash', vendor: 'DeepSeek', share: 3.4, delta: 24.2 },
  { rank: 8, name: 'Claude Haiku 5.5', vendor: 'Anthropic', share: 2.6, delta: 10.4 },
  { rank: 9, name: 'GPT 6.2 Sol', vendor: 'OpenAI', share: 2.6, delta: null },
  { rank: 10, name: 'GPT-6 Astra', vendor: 'OpenAI', share: 2.1, delta: 25.4 },
]

const AGENT_RANK: RankRow[] = [
  { rank: 1, name: 'Claude Code', vendor: 'Anthropic', share: 34.8, delta: 4.2 },
  { rank: 2, name: 'Codex CLI', vendor: 'OpenAI', share: 26.4, delta: 18.7 },
  { rank: 3, name: 'OpenCode', vendor: 'OpenCode', share: 11.9, delta: 31.5 },
  { rank: 4, name: 'CC Switch', vendor: 'CC Switch', share: 8.3, delta: 7.1 },
  { rank: 5, name: 'Cherry Studio', vendor: 'Cherry Studio', share: 5.6, delta: -2.4 },
]

const USAGE_SERIES = [
  { label: '7月', value: 1.1 },
  { label: '8月', value: 1.4 },
  { label: '9月', value: 1.6 },
  { label: '10月', value: 1.8 },
  { label: '11月', value: 2.1 },
  { label: '12月', value: 1.95 },
]

async function fetchRanking() {
  await new Promise((r) => setTimeout(r, 180))
  return { models: MODEL_RANK, agents: AGENT_RANK, usage: USAGE_SERIES }
}

function Delta({ value }: { value: number | null }) {
  if (value == null) {
    return <span className="text-[11px] text-muted-foreground">新上榜</span>
  }
  const up = value >= 0
  return (
    <span
      className={cn(
        'inline-flex items-center gap-0.5 text-[11px] tabular-nums',
        up ? 'text-emerald-400' : 'text-rose-400',
      )}
    >
      {up ? <ArrowUpRight className="size-3" /> : <ArrowDownRight className="size-3" />}
      {Math.abs(value).toFixed(1)}%
    </span>
  )
}

function RankList({ rows, loading }: { rows: RankRow[]; loading: boolean }) {
  if (loading) {
    return (
      <ul className="space-y-2">
        {Array.from({ length: 5 }).map((_, i) => (
          <li key={i} className="h-9 animate-pulse rounded-md bg-secondary/60" />
        ))}
      </ul>
    )
  }
  return (
    <ul className="space-y-1">
      {rows.map((r) => (
        <li
          key={r.rank}
          className="flex items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors hover:bg-accent/40"
        >
          <span className="w-5 shrink-0 text-xs tabular-nums text-muted-foreground">{r.rank}.</span>
          <span className="min-w-0 flex-1 truncate">{r.name}</span>
          <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">{r.vendor}</span>
          <span className="w-14 shrink-0 text-right text-xs tabular-nums font-medium">
            {r.share.toFixed(1)}%
          </span>
          <span className="w-16 shrink-0 text-right">
            <Delta value={r.delta} />
          </span>
        </li>
      ))}
    </ul>
  )
}

export function Ranking() {
  const { data, isPending } = useQuery({
    queryKey: ['home-ranking'],
    queryFn: fetchRanking,
    staleTime: 300_000,
  })

  const maxUsage = Math.max(...USAGE_SERIES.map((u) => u.value), 1)

  return (
    <section id="ranking" className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-wrap items-end justify-between gap-3">
          <div>
            <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">使用排行榜</h2>
            <p className="mt-2 text-sm text-muted-foreground">每日零点刷新</p>
          </div>
          <span className="text-xs text-muted-foreground">
            每日 00:00 刷新 · 最后更新 2026/12/05 00:00
          </span>
        </div>

        <div className="mt-10 grid gap-4 lg:grid-cols-3">
          <Card className="p-5">
            <h3 className="text-sm font-medium">模型使用量</h3>
            <p className="mt-1 text-xs text-muted-foreground">每日经 TeamoRouter 路由的 token 总量</p>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-3xl font-semibold tracking-tight tabular-nums">1.9T</span>
              <span className="text-xs text-muted-foreground">tokens</span>
              <span className="ml-auto inline-flex items-center gap-0.5 text-xs text-rose-400 tabular-nums">
                <ArrowDownRight className="size-3" />
                10.3% 较昨日
              </span>
            </div>
            <div className="mt-6 flex h-32 items-end gap-2">
              {(data?.usage ?? USAGE_SERIES).map((u) => (
                <div key={u.label} className="flex flex-1 flex-col items-center gap-1.5">
                  <div className="flex w-full flex-1 items-end">
                    <div
                      className="w-full rounded-t-sm bg-gradient-to-t from-[#fd924f]/20 to-[#fd924f] transition-all"
                      style={{ height: `${(u.value / maxUsage) * 100}%` }}
                    />
                  </div>
                  <span className="text-[10px] text-muted-foreground">{u.label}</span>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-medium">Agent 排行榜</h3>
            <p className="mt-1 text-xs text-muted-foreground">按客户端周调用量排名 · 趋势为周环比</p>
            <div className="mt-4">
              <RankList rows={data?.agents ?? []} loading={isPending} />
            </div>
          </Card>

          <Card className="p-5">
            <h3 className="text-sm font-medium">模型排行榜</h3>
            <p className="mt-1 text-xs text-muted-foreground">按模型周调用量排名 · 趋势为周环比</p>
            <div className="mt-4">
              <RankList rows={data?.models ?? []} loading={isPending} />
            </div>
          </Card>
        </div>
      </div>
    </section>
  )
}

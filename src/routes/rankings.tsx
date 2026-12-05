import { createFileRoute, Link } from '@tanstack/react-router'
import { ArrowDownRight, ArrowUpRight } from 'lucide-react'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FaqAccordion } from '@/components/ui/accordion'
import { cn } from '@/lib/utils'

export const Route = createFileRoute('/rankings')({
  component: RankingsPage,
})

interface Row {
  rank: number
  name: string
  vendor: string
  share: number
  delta: number | null
}

const HOT: Row[] = [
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

const BY_CLIENT: Row[] = [
  { rank: 1, name: 'Deepseek V4.1 Flash 1017', vendor: 'DeepSeek', share: 22.1, delta: 0.0 },
  { rank: 2, name: 'GPT 6.1 Sol', vendor: 'OpenAI', share: 16.5, delta: 18.2 },
  { rank: 3, name: 'Claude Opus 5.5', vendor: 'Anthropic', share: 12.8, delta: 7.4 },
  { rank: 4, name: 'Claude Sonnet 5.5', vendor: 'Anthropic', share: 9.6, delta: 11.1 },
  { rank: 5, name: 'DeepSeek V4.1 Flash', vendor: 'DeepSeek', share: 8.2, delta: 42.0 },
]

const VENDOR_SHARE = [
  { name: 'DeepSeek', share: 48.7, color: '#fd924f' },
  { name: 'Anthropic', share: 27.2, color: '#ff6b9d' },
  { name: 'OpenAI', share: 19.4, color: '#8b5cf6' },
  { name: 'Google', share: 3.1, color: '#38bdf8' },
  { name: '其他', share: 1.6, color: '#525252' },
]

const OPEN_CLOSED = [
  { name: '闭源', share: 51.3, color: '#fd924f' },
  { name: '开源', share: 48.7, color: '#ff6b9d' },
]

const GROWTH: Row[] = [
  { rank: 1, name: 'Claude Fable 5.2', vendor: 'Anthropic', share: 4.9, delta: 65.7 },
  { rank: 2, name: 'DeepSeek V4.1 Flash', vendor: 'DeepSeek', share: 16.2, delta: 53.2 },
  { rank: 3, name: 'DeepSeek V4 Flash', vendor: 'DeepSeek', share: 3.4, delta: 24.2 },
  { rank: 4, name: 'GPT-6 Astra', vendor: 'OpenAI', share: 2.1, delta: 25.4 },
  { rank: 5, name: 'GPT 6.1 Sol', vendor: 'OpenAI', share: 9.4, delta: 15.8 },
]

const SPEED = [
  { name: 'Gemini 3.1 Flash Lite Preview', tps: 525, ttft: 1528 },
  { name: 'Gemini 3.6 Flash', tps: 379, ttft: 5650 },
  { name: 'Gemini 3.5 Flash Lite', tps: 362, ttft: 1486 },
  { name: 'DeepSeek V4 Flash', tps: 243, ttft: 832 },
  { name: 'Gemini 4 Hydrogen', tps: 243, ttft: 3814 },
]

const FAQS = [
  {
    q: '排行榜多久更新一次？',
    a: '每周更新一次，统计周期为上周一 00:00 至周日 23:59（UTC+8）。首页的模型使用量为每日零点刷新。',
  },
  {
    q: '份额是怎么计算的？',
    a: '按该模型在统计周期内经 TeamoRouter 路由的 token 总量占全部模型 token 总量的比例计算。',
  },
  {
    q: '周环比代表什么？',
    a: '代表该模型本周 token 用量相对上周的变化百分比。「新上榜」表示上周未进入榜单。',
  },
  {
    q: '为什么有些模型没有时延数据？',
    a: '图像与视频模型按张或按任务计费，不产生逐 token 的时延与吞吐指标，因此显示为「—」。',
  },
]

function Delta({ value }: { value: number | null }) {
  if (value == null) return <span className="text-[11px] text-muted-foreground">新上榜</span>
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

function RankTable({ rows, title, note }: { rows: Row[]; title: string; note: string }) {
  return (
    <Card className="p-5">
      <h2 className="text-base font-medium">{title}</h2>
      <p className="mt-1 text-xs text-muted-foreground">{note}</p>
      <ul className="mt-4 space-y-1">
        {rows.map((r) => (
          <li
            key={`${title}-${r.rank}-${r.name}`}
            className="flex items-center gap-3 rounded-md px-2 py-2 text-sm transition-colors hover:bg-accent/40"
          >
            <span className="w-5 shrink-0 text-xs tabular-nums text-muted-foreground">{r.rank}.</span>
            <span className="min-w-0 flex-1 truncate">{r.name}</span>
            <span className="hidden shrink-0 text-xs text-muted-foreground sm:inline">{r.vendor}</span>
            <span className="w-14 shrink-0 text-right text-xs font-medium tabular-nums">
              {r.share.toFixed(1)}%
            </span>
            <span className="w-16 shrink-0 text-right">
              <Delta value={r.delta} />
            </span>
          </li>
        ))}
      </ul>
    </Card>
  )
}

function ShareBars({ items }: { items: { name: string; share: number; color: string }[] }) {
  return (
    <div className="space-y-3">
      <div className="flex h-3 overflow-hidden rounded-full bg-secondary">
        {items.map((i) => (
          <div key={i.name} style={{ width: `${i.share}%`, backgroundColor: i.color }} />
        ))}
      </div>
      <ul className="space-y-1.5">
        {items.map((i) => (
          <li key={i.name} className="flex items-center gap-2 text-sm">
            <span className="size-2.5 rounded-full" style={{ backgroundColor: i.color }} />
            <span className="flex-1">{i.name}</span>
            <span className="tabular-nums text-muted-foreground">{i.share.toFixed(1)}%</span>
          </li>
        ))}
      </ul>
    </div>
  )
}

function RankingsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">大模型调用排行榜</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
          TeamoRouter 上各模型的 token 用量排名，每周更新。本周 11月16日 – 11月22日, 2026年
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="brand" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
            获取 API Key
          </Button>
          <Button variant="outline" render={<Link to="/models" />}>
            查看模型广场
          </Button>
        </div>
      </div>

      <div className="mt-10 grid gap-4 lg:grid-cols-2">
        <RankTable rows={HOT} title="热门模型" note="TeamoRouter 上各模型每周的 token 用量。" />
        <RankTable rows={BY_CLIENT} title="按接入方式" note="按接入方式分别统计的 token 份额。" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <Card className="p-5">
          <h2 className="text-base font-medium">厂商占比</h2>
          <p className="mt-1 mb-4 text-xs text-muted-foreground">按模型厂商统计的 token 份额。</p>
          <ShareBars items={VENDOR_SHARE} />
        </Card>
        <Card className="p-5">
          <h2 className="text-base font-medium">开源与闭源占比</h2>
          <p className="mt-1 mb-4 text-xs text-muted-foreground">按模型权重开放性统计。</p>
          <ShareBars items={OPEN_CLOSED} />
        </Card>
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-2">
        <RankTable rows={GROWTH} title="用量增长排名" note="按周环比增幅排序。" />
        <Card className="p-5">
          <h2 className="text-base font-medium">响应速度排名</h2>
          <p className="mt-1 text-xs text-muted-foreground">按输出速度（TPS）排序。</p>
          <ul className="mt-4 space-y-1">
            {SPEED.map((s, i) => (
              <li
                key={s.name}
                className="flex items-center gap-3 rounded-md px-2 py-2 text-sm hover:bg-accent/40"
              >
                <span className="w-5 shrink-0 text-xs tabular-nums text-muted-foreground">
                  {i + 1}.
                </span>
                <span className="min-w-0 flex-1 truncate">{s.name}</span>
                <span className="shrink-0 text-xs tabular-nums font-medium">{s.tps} tok/s</span>
                <span className="w-20 shrink-0 text-right text-xs tabular-nums text-muted-foreground">
                  {s.ttft}ms
                </span>
              </li>
            ))}
          </ul>
        </Card>
      </div>

      <Card className="mt-4 p-5">
        <h2 className="text-base font-medium">统计口径</h2>
        <ul className="mt-3 space-y-2 text-sm leading-7 text-muted-foreground">
          <li>· 份额 = 该模型 token 用量 / 全部模型 token 用量。</li>
          <li>· 周环比 = (本周用量 − 上周用量) / 上周用量。</li>
          <li>· 时延与吞吐来自生产环境实测采样，不含缓存命中请求。</li>
          <li>· 数据每小时汇总一次，榜单每周一 00:00 更新。</li>
        </ul>
      </Card>

      <div className="mx-auto mt-12 max-w-3xl">
        <h2 className="text-center text-2xl font-semibold">常见问题</h2>
        <FaqAccordion items={FAQS} className="mt-8" />
      </div>
    </div>
  )
}

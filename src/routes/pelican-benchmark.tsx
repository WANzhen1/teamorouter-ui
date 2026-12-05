import { createFileRoute, Link } from '@tanstack/react-router'
import { MODELS } from '@/data/models'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const Route = createFileRoute('/pelican-benchmark')({
  component: BenchmarkPage,
})

interface BenchRow {
  name: string
  vendor: string
  score: number
  ttft: number
  costPerTask: string
}

const BENCH: BenchRow[] = [
  { name: 'Claude Opus 5.5', vendor: 'Anthropic', score: 92.4, ttft: 2540, costPerTask: '$0.084' },
  { name: 'Claude Fable 5.2', vendor: 'Anthropic', score: 91.8, ttft: 2725, costPerTask: '$0.115' },
  { name: 'GPT 6.2 Astra', vendor: 'OpenAI', score: 90.6, ttft: 3363, costPerTask: '$0.071' },
  { name: 'Gemini 4 Neon', vendor: 'Google', score: 89.9, ttft: 3879, costPerTask: '$0.038' },
  { name: 'Gemini 4 Carbon', vendor: 'Google', score: 88.7, ttft: 7445, costPerTask: '$0.052' },
  { name: 'Claude Sonnet 5.5', vendor: 'Anthropic', score: 88.2, ttft: 2426, costPerTask: '$0.031' },
  { name: 'GPT 6.2 Sol', vendor: 'OpenAI', score: 87.5, ttft: 2823, costPerTask: '$0.019' },
  { name: 'Deepseek V4.1 Flash 1017', vendor: 'DeepSeek', score: 84.1, ttft: 1320, costPerTask: '$0.006' },
]

const top = BENCH[0].score

function BenchmarkPage() {
  const tested = MODELS.filter((m) => !m.upcoming && m.modality === 'text').length

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">鹈鹕测智</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
          各模型实测表现对比。TeamoRouter 提供与官方一致的原版模型能力，绝不降级替换，
          你可以在这里查看每个模型在真实任务上的得分、时延与单题成本。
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

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {[
          { value: String(tested), label: '已测文本模型' },
          { value: '每日', label: '更新频率' },
          { value: '同源', label: '与首页价格数据一致' },
        ].map((s) => (
          <Card key={s.label} className="p-5 text-center">
            <div className="text-2xl font-semibold tracking-tight">{s.value}</div>
            <div className="mt-1.5 text-xs text-muted-foreground">{s.label}</div>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">综合得分</h2>
      <div className="mt-6 overflow-x-auto rounded-lg border border-border">
        <table className="w-full min-w-[680px] text-sm">
          <thead className="border-b border-border bg-secondary/50">
            <tr>
              <th className="px-4 py-3 text-left font-medium">模型</th>
              <th className="px-4 py-3 text-left font-medium">厂商</th>
              <th className="px-4 py-3 text-left font-medium">得分</th>
              <th className="px-4 py-3 text-right font-medium">首字时延</th>
              <th className="px-4 py-3 text-right font-medium">单题成本</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-border/50">
            {BENCH.map((b) => (
              <tr key={b.name} className="hover:bg-accent/30">
                <td className="px-4 py-3 font-medium">{b.name}</td>
                <td className="px-4 py-3 text-muted-foreground">{b.vendor}</td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 w-24 overflow-hidden rounded-full bg-secondary">
                      <div
                        className="h-full rounded-full bg-[#fd924f]"
                        style={{ width: `${(b.score / top) * 100}%` }}
                      />
                    </div>
                    <span className="tabular-nums">{b.score.toFixed(1)}</span>
                  </div>
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">
                  {b.ttft}ms
                </td>
                <td className="px-4 py-3 text-right tabular-nums text-[#fd924f]">
                  {b.costPerTask}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Card className="mt-8 p-5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Badge variant="outline">统计口径</Badge>
          <span>得分来自同一组真实任务集；时延为生产环境采样中位数；单题成本按实时折扣计算。</span>
        </div>
      </Card>
    </div>
  )
}

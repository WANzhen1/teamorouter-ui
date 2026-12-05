import { createFileRoute, Link } from '@tanstack/react-router'
import { MODELS } from '@/data/models'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FaqAccordion } from '@/components/ui/accordion'
import { formatUsd } from '@/lib/utils'

export const Route = createFileRoute('/enterprise')({
  component: EnterprisePage,
})

const QUICK_QUOTES = [
  { name: 'GPT 6.2 Sol', discount: '1.6折', input: 0.3, output: 1.6 },
  { name: 'GPT 6.2 Astra', discount: '1.6折', input: 1.3, output: 6.4 },
  { name: 'Claude Opus 5.5', discount: '3.1折', input: 1.2, output: 6.1 },
  { name: 'Claude Fable 5.2', discount: '3.2折', input: 2.5, output: 12.7 },
  { name: 'Claude Sonnet 5.5', discount: '3.1折', input: 0.6, output: 3.1 },
  { name: 'Gemini 4 Argon', discount: '2.9折', input: 1.2, output: 5.8 },
  { name: 'Deepseek V4.1 Flash 1017', discount: '9.0折', input: 0.3, output: 1.1 },
]

const VENDOR_COUNTS = [
  { name: 'OpenAI', count: 20 },
  { name: 'Anthropic', count: 18 },
  { name: 'Google', count: 13 },
  { name: 'DeepSeek', count: 12 },
  { name: 'GLM', count: 6 },
  { name: 'Qwen', count: 4 },
  { name: '豆包', count: 3 },
  { name: 'MiniMax', count: 2 },
  { name: 'Kimi', count: 2 },
  { name: 'Grok', count: 2 },
]

const ROLES = [
  {
    title: '一个 Key 接入多模型',
    body: '统一网关覆盖 120+ 模型，团队无需为每个厂商单独注册账号与充值。',
  },
  {
    title: '每笔用量有据可查',
    body: '按成员、按项目、按模型维度追踪 token 消耗，账单逐条可审计。',
  },
  {
    title: '组织权限与额度',
    body: '为团队成员分配预算上限与路由策略，避免意外账单。',
  },
  {
    title: '商务合作更简单',
    body: '支持对公充值与开票，企业认证后可直接使用 Azure / AWS / Vertex 资源。',
  },
]

const ENTERPRISE_FAQS = [
  {
    q: '企业用户能拿到更低价格吗？',
    a: '可以。企业用户可享受额外折扣，用量越大价格越低。联系销售获取企业专属报价。',
  },
  {
    q: '支持对公转账和开票吗？',
    a: '支持。对公充值可开具发票，企业认证后即可开通。',
  },
  {
    q: '能开通 Azure、AWS、Vertex 资源吗？',
    a: '可以。开通 Azure、AWS、Vertex 资源请联系销售，我们会根据合规要求配置专线资源。',
  },
  {
    q: '有 SLA 保障吗？',
    a: '提供生产级 SLA 保障与 Cache 命中保障，多通道故障自动切换，7x24 服务不中断。',
  },
  {
    q: '数据会用于训练吗？',
    a: 'TeamoRouter 平台本身绝不将用户数据用于模型训练或对外出售。如对数据零留存有严格合规要求，可联系我们获取企业级专属方案。',
  },
]

function EnterprisePage() {
  const total = MODELS.length

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <section className="mx-auto max-w-3xl text-center">
        <h1 className="text-3xl leading-tight font-semibold tracking-tight sm:text-5xl">
          企业级生产环境
          <br />
          统一大模型网关
        </h1>
        <p className="mt-5 text-sm leading-7 text-muted-foreground sm:text-base">
          企业用户可享受额外折扣，联系销售获取企业专属报价。
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="brand" size="lg" render={<a href="#quote" />}>
            查看企业报价
          </Button>
          <Button variant="outline" size="lg" render={<a href="mailto:1152654747@qq.com" />}>
            联系销售
          </Button>
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">企业报价速览</h2>
        <p className="mt-2 text-sm text-muted-foreground">输入 / 输出 · USD / 1M Tokens</p>
        <div className="mt-6 overflow-x-auto rounded-lg border border-border">
          <table className="w-full min-w-[560px] text-sm">
            <thead className="border-b border-border bg-secondary/50">
              <tr>
                <th className="px-4 py-3 text-left font-medium">模型</th>
                <th className="px-4 py-3 text-left font-medium">折扣</th>
                <th className="px-4 py-3 text-right font-medium">输入</th>
                <th className="px-4 py-3 text-right font-medium">输出</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border/50">
              {QUICK_QUOTES.map((q) => (
                <tr key={q.name} className="hover:bg-accent/30">
                  <td className="px-4 py-3 font-medium">{q.name}</td>
                  <td className="px-4 py-3">
                    <Badge variant="discount">{q.discount}</Badge>
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-[#fd924f]">
                    {formatUsd(q.input)}
                  </td>
                  <td className="px-4 py-3 text-right tabular-nums text-[#fd924f]">
                    {formatUsd(q.output)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Button variant="outline" size="sm" className="mt-4" render={<Link to="/models" />}>
          查看全部 {total} 款模型报价
        </Button>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">用量越大，价格越低</h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { value: '99.98%', label: '服务可用性 SLA' },
            { value: '高并发', label: '单客户并发峰值' },
            { value: '>99%', label: 'Cache 命中保障' },
            { value: '100+', label: '企业入驻' },
          ].map((s) => (
            <Card key={s.label} className="p-6 text-center">
              <div className="text-2xl font-semibold tracking-tight sm:text-3xl">{s.value}</div>
              <div className="mt-2 text-xs text-muted-foreground">{s.label}</div>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">一个平台，连接多种企业角色</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-2">
          {ROLES.map((r) => (
            <Card key={r.title} className="p-6">
              <h3 className="text-base font-medium">{r.title}</h3>
              <p className="mt-2 text-sm leading-7 text-muted-foreground">{r.body}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-semibold tracking-tight">
          {total}+ 模型，总有一款适合你的业务
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">接入一次，探索全部模型。</p>
        <div className="mt-6 flex flex-wrap gap-2">
          {VENDOR_COUNTS.map((v) => (
            <div
              key={v.name}
              className="flex items-center gap-2 rounded-md border border-border bg-card px-3 py-2 text-sm"
            >
              <span>{v.name}</span>
              <Badge variant="secondary" className="tabular-nums">
                {v.count}
              </Badge>
            </div>
          ))}
        </div>
      </section>

      <section id="quote" className="mt-16">
        <Card className="p-8">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl font-semibold tracking-tight">为你的团队选择合适的模型</h2>
            <p className="mt-3 text-sm leading-7 text-muted-foreground">
              价格单位：USD / 1M Tokens。开通 Azure、AWS、Vertex 资源请联系销售。
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Button variant="brand" size="lg" render={<a href="mailto:1152654747@qq.com" />}>
                联系销售获取底价
              </Button>
              <Button variant="outline" size="lg" render={<Link to="/models" />}>
                浏览模型广场
              </Button>
            </div>
          </div>
        </Card>
      </section>

      <section className="mx-auto mt-16 max-w-3xl">
        <h2 className="text-center text-2xl font-semibold">企业常见问题</h2>
        <FaqAccordion items={ENTERPRISE_FAQS} className="mt-8" />
      </section>
    </div>
  )
}

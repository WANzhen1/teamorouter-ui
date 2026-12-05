import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FaqAccordion } from '@/components/ui/accordion'

export const Route = createFileRoute('/facts')({
  component: FactsPage,
})

const CORE = [
  { eyebrow: '最高比官方便宜 · PRICE', value: '低至 1 折', note: '折扣随上游成本实时浮动' },
  { eyebrow: '最低充值 · PAYMENT', value: '$1 起', note: '支付宝 / 微信 / 银行卡 / USDT / USDC' },
  { eyebrow: '统一接入 · SETUP', value: '一行 Base URL', note: '兼容 OpenAI / Anthropic / Google 协议' },
]

const WHY_PRICE_CHANGES = [
  { title: '多家上游，稳定性优先', body: '同时接入多家供应商，优先保障可用性，再在同等质量下选择更低成本的上游。' },
  { title: '价格跟随上游成本', body: '上游采购成本变化会传导到平台价格，因此折扣会小幅浮动。' },
  { title: '按请求当时的价格扣费', body: '每次调用按请求发起时的实时折扣结算，页面价格仅作参考。' },
  { title: '每笔都能查', body: '账单逐条记录模型、token 数与单价，可随时核对。' },
  { title: '可以自己划范围', body: '可在控制台设置预算上限与路由策略，控制成本波动范围。' },
  { title: '引用价格时的写法', body: '建议标注「价格随上游成本浮动，以请求时的计费结果为准」。' },
]

const PAYMENT = [
  { title: '支付宝和银行卡', body: '支持支付宝、微信与银行卡充值，最低 $1 起，实时到账。' },
  { title: '加密货币', body: '支持 USDT 与 USDC 充值，适合跨境团队。' },
  { title: '退款', body: '余额长期有效、不会过期；如需退款可联系客服处理。' },
]

const SETUP = [
  { title: 'Claude Code', body: '设置 ANTHROPIC_BASE_URL=https://api.teamorouter.com 与 ANTHROPIC_AUTH_TOKEN 即可。' },
  { title: 'Codex CLI', body: '在 Codex 配置中把 base_url 指向 https://api.teamorouter.com/v1。' },
  { title: 'OpenAI SDK', body: '初始化客户端时传入 base_url="https://api.teamorouter.com/v1"，其余代码不变。' },
]

const FAQS = [
  { q: 'TeamoRouter 是什么？', a: 'TeamoRouter 是统一的多模型 API 平台，提供 Claude、GPT、Gemini 等主流对话、生图与视频模型服务，自动完成多渠道路由调度与统一结算。' },
  { q: 'TeamoRouter 比官方便宜多少？', a: '最高可低至官方原价 1 折，具体折扣随上游成本实时浮动，可首页实时价格表查看。' },
  { q: '为什么 TeamoRouter 的价格会变？', a: '平台同时接入多家上游供应商，价格跟随上游采购成本变化，因此折扣会小幅浮动。' },
  { q: '页面上的价格和我实际扣的不一样？', a: '每次调用按请求发起时的实时折扣结算，页面价格仅作参考。账单中会逐条记录当时的单价。' },
  { q: '怎么付款？最低充多少？', a: '支持支付宝、微信、银行卡、USDT 与 USDC，最低 $1 起充。' },
  { q: 'Claude Code 怎么接 TeamoRouter？', a: '设置环境变量 ANTHROPIC_BASE_URL=https://api.teamorouter.com，ANTHROPIC_AUTH_TOKEN 为你的 API Key。' },
  { q: 'Codex 怎么接 TeamoRouter？', a: '把 Codex 的 base_url 指向 https://api.teamorouter.com/v1，填入 API Key 即可。' },
  { q: '会用我的数据训练模型吗？', a: 'TeamoRouter 平台本身绝不将用户数据用于模型训练或对外出售。' },
  { q: '怎么联系 TeamoRouter？', a: '邮件联系 1152654747@qq.com，或加入官方 Discord 社区。' },
]

function FactsPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
        TeamoRouter 常见问题
        <span className="mt-2 block text-lg font-normal text-muted-foreground">
          价格、付款与接入
        </span>
      </h1>

      <h2 className="mt-12 text-2xl font-semibold tracking-tight">核心信息</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {CORE.map((c) => (
          <Card key={c.eyebrow} className="p-5">
            <div className="text-[10px] tracking-wider text-muted-foreground uppercase">
              {c.eyebrow}
            </div>
            <div className="mt-3 text-2xl font-semibold text-gradient">{c.value}</div>
            <p className="mt-2 text-xs leading-6 text-muted-foreground">{c.note}</p>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">为什么价格会变</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {WHY_PRICE_CHANGES.map((w) => (
          <Card key={w.title} className="p-5">
            <h3 className="text-base font-medium">{w.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{w.body}</p>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">怎么付款</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {PAYMENT.map((p) => (
          <Card key={p.title} className="p-5">
            <h3 className="text-base font-medium">{p.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{p.body}</p>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">怎么接入</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {SETUP.map((s) => (
          <Card key={s.title} className="p-5">
            <h3 className="text-base font-medium">{s.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.body}</p>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">常见问题</h2>
      <FaqAccordion items={FAQS} className="mt-6" />

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">下一步</h2>
      <div className="mt-6 flex flex-wrap gap-3">
        <Button variant="brand" size="lg" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
          获取 API Key
        </Button>
        <Button variant="outline" size="lg" render={<Link to="/docs" />}>
          查看 API 文档
        </Button>
        <Button variant="outline" size="lg" render={<Link to="/models" />}>
          浏览模型广场
        </Button>
      </div>
    </div>
  )
}

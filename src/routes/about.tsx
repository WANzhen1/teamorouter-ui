import { createFileRoute, Link } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const Route = createFileRoute('/about')({
  component: AboutPage,
})

const DIFFERENCES = [
  {
    title: '模型不降级',
    body: '模型请求直达已验证上游，绝不静默替换或降级，支持请求级真伪验证。',
  },
  {
    title: '统一结算',
    body: '一个账户、一张账单，美元计费，无需逐家注册和重复充值。',
  },
  {
    title: '生产级路由',
    body: '2000+ 供应商实时竞价与质量监控，多通道故障自动切换。',
  },
  {
    title: '可审计',
    body: '账单逐条可查，可控制团队预算与路由策略。',
  },
]

const STEPS = [
  { step: '1', title: '获取 API Key', body: '在控制台创建你的 API Key。' },
  { step: '2', title: '改 Base URL', body: '把客户端的 Base URL 指向 api.teamorouter.com。' },
  { step: '3', title: '开始调用', body: '其余代码保持不变，按量计费。' },
]

function AboutPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">关于 TeamoRouter</h1>
      <p className="mt-5 text-base leading-8 text-muted-foreground">
        TeamoRouter 是面向企业和专业人士的 Agentic LLM 统一网关：一个 API Key 接入 Claude、GPT、
        Gemini、DeepSeek 等模型，支持 Claude Code、Codex，按量付费无月费。
      </p>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">TeamoRouter 是什么？</h2>
      <p className="mt-3 text-sm leading-7 text-muted-foreground">
        TeamoRouter 是统一的多模型 API 平台，提供 Claude、GPT、Gemini 等主流对话、生图与视频模型服务，
        自动完成多渠道路由调度与统一结算。
      </p>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">
        TeamoRouter 与中转站有什么区别？
      </h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {DIFFERENCES.map((d) => (
          <Card key={d.title} className="p-5">
            <h3 className="text-base font-medium">{d.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{d.body}</p>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">三步接入，立即开始</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {STEPS.map((s) => (
          <Card key={s.step} className="p-5">
            <span className="grid size-8 place-items-center rounded-full bg-[#fd924f]/10 text-sm font-semibold text-[#fd924f]">
              {s.step}
            </span>
            <h3 className="mt-4 text-base font-medium">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{s.body}</p>
          </Card>
        ))}
      </div>

      <div className="mt-12 flex flex-wrap gap-3">
        <Button variant="brand" size="lg" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
          获取 API Key
        </Button>
        <Button variant="outline" size="lg" render={<Link to="/docs" />}>
          查看 API 文档
        </Button>
      </div>
    </div>
  )
}

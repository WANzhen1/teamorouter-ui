import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/privacy')({
  component: PrivacyPage,
})

const SECTIONS = [
  {
    title: '我们收集什么',
    body: '为完成路由、计量、计费与技术支持，我们会处理你的请求内容（Prompt 与模型输出）、API Key、调用元数据（模型、时间、token 数、时延）以及账户信息。',
  },
  {
    title: '我们怎么用',
    body: '请求内容仅用于路由到上游模型、计量计费与故障排查。TeamoRouter 平台本身绝不将用户数据用于模型训练或对外出售。',
  },
  {
    title: '上游厂商',
    body: '上游推理环节遵循你所选模型厂商各自的 API 隐私政策。如业务对数据零留存有严格合规要求，可联系我们获取企业级专属方案。',
  },
  {
    title: '数据存储与保留',
    body: '调用元数据按账单审计需要保留；请求内容在完成路由与计费后按最短必要周期清理。',
  },
  {
    title: '你的权利',
    body: '你可以随时联系我们要访问、更正或删除账户数据，也可以注销账户并导出账单记录。',
  },
  {
    title: '联系我们',
    body: '如对隐私政策有任何疑问，请邮件联系 1152654747@qq.com。',
  },
]

function PrivacyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">隐私政策</h1>
      <p className="mt-3 text-sm text-muted-foreground">最后更新：2026-12-05</p>
      <div className="mt-8 space-y-8">
        {SECTIONS.map((s) => (
          <section key={s.title}>
            <h2 className="text-lg font-medium">{s.title}</h2>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </div>
    </div>
  )
}

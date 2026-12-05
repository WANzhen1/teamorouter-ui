import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/terms')({
  component: TermsPage,
})

const SECTIONS = [
  {
    title: '服务范围',
    body: 'TeamoRouter 提供统一的多模型 API 网关服务，包括请求路由、计量计费与账单查询。具体模型能力以上游厂商实际提供为准。',
  },
  {
    title: '计费与付款',
    body: '采用按量付费模式，按请求发起时的实时折扣结算，无月费、无最低消费。余额长期有效，不会过期。',
  },
  {
    title: '使用规范',
    body: '不得将服务用于违反法律法规的用途，不得通过技术手段绕过限流或滥用平台资源。违规账号可能被限制或关闭。',
  },
  {
    title: '可用性与免责',
    body: '我们尽力保障服务可用性，但上游厂商的故障、限流或政策变化可能导致部分模型暂时不可用或价格变动。',
  },
  {
    title: '知识产权',
    body: '模型输出的知识产权归属遵循上游厂商的相应条款。TeamoRouter 平台自身不主张对用户输入与模型输出的权利。',
  },
  {
    title: '条款变更',
    body: '我们可能不时更新服务条款，重大变更会在站内公告。继续使用服务视为接受更新后的条款。',
  },
]

function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">服务条款</h1>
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

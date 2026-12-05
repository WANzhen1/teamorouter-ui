import { Link } from '@tanstack/react-router'
import { ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'

const META = '美元计费 · 无最低消费 · 随时充值 · 支持支付宝 · USDT 付款'

export function BuyCta({
  title = '每一份 token 都更划算',
  body = '现在充值，让每一次调用都跑在更低的成本上。美元余额持续保留在你的账户中，随用随扣。',
}: {
  title?: string
  body?: string
}) {
  return (
    <section className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">{title}</h2>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">{body}</p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="brand"
            size="lg"
            render={<Link to="/dashboard" search={{ tab: 'balance', topup: 1 }} />}
          >
            购买额度
            <ArrowRight className="size-4" />
          </Button>
          <Button variant="outline" size="lg" render={<Link to="/docs" />}>
            快速接入
          </Button>
        </div>
        <p className="mt-5 text-xs text-muted-foreground">{META}</p>
      </div>
    </section>
  )
}

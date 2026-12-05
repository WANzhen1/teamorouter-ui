import { ROUTE_TIERS } from '@/data/site'

export function RouteTiers() {
  return (
    <section className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-3xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">生产级路由算法</h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            严格保障效率，通过多级容灾和效率敏感的路由策略优先保障服务质量，响应稳稳接住、始终丝滑，
            价格随上游成本波动，实际费用以请求时的计费结果为准。
          </p>
        </div>

        <div className="mt-10 grid gap-px overflow-hidden rounded-lg border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {ROUTE_TIERS.map((tier) => (
            <div key={tier.label} className="bg-card p-6">
              <div className="text-xs tracking-widest text-muted-foreground uppercase">
                {tier.label}
              </div>
              <div className="mt-3 text-base leading-7 font-medium">{tier.value}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

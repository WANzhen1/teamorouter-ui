import { PRICE_ORIGIN, WHY_US } from '@/data/site'
import { ShieldCheck, Lock, Receipt, Handshake, Layers, Coins } from 'lucide-react'

const WHY_ICONS = [ShieldCheck, Lock, Receipt]
const ORIGIN_ICONS = [Handshake, Layers, Coins]

export function WhyUs() {
  return (
    <section className="border-b border-border/60 py-20">
      <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-2">
        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            为什么选 TeamoRouter？
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            可低成本稳定运行 Agent Harness 任务，模型表现与成本控制稳定、可审计。
          </p>
          <ul className="mt-8 space-y-5">
            {WHY_US.map((item, i) => {
              const Icon = WHY_ICONS[i] ?? ShieldCheck
              return (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-secondary/60">
                    <Icon className="size-4 text-[#fd924f]" />
                  </span>
                  <div>
                    <h3 className="text-base font-medium">{item.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">{item.body}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>

        <div>
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">
            这个价格是怎么做到的？
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground">
            一个账户，一张账单。上游供应商由我们逐家验。
          </p>
          <ul className="mt-8 space-y-5">
            {PRICE_ORIGIN.map((item, i) => {
              const Icon = ORIGIN_ICONS[i] ?? Coins
              return (
                <li key={item.title} className="flex gap-4">
                  <span className="mt-0.5 grid size-9 shrink-0 place-items-center rounded-lg border border-border bg-secondary/60">
                    <Icon className="size-4 text-[#fd924f]" />
                  </span>
                  <div>
                    <h3 className="text-base font-medium">{item.title}</h3>
                    <p className="mt-1 text-sm leading-7 text-muted-foreground">{item.body}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}

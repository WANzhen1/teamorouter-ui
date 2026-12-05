import { FEATURES } from '@/data/site'

export function Features() {
  return (
    <section id="features" className="border-b border-border/60 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="max-w-2xl">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-4xl">
            一个敢用于生产环境的路由层
          </h2>
          <p className="mt-3 text-sm leading-7 text-muted-foreground sm:text-base">
            三项核心指标均来自生产环境实测，与首页实时数据同源可查证。
          </p>
        </div>

        <div className="mt-10 grid gap-4 md:grid-cols-3">
          {FEATURES.map((f) => (
            <div
              key={f.key}
              className="group relative overflow-hidden rounded-lg border border-border bg-card p-6 transition-colors hover:border-[#fd924f]/40"
            >
              <div className="text-xs tracking-widest text-muted-foreground uppercase">
                {f.eyebrow}
              </div>
              <div className="mt-4 text-4xl font-semibold tracking-tight text-gradient sm:text-5xl">
                {f.value}
              </div>
              <p className="mt-4 text-sm leading-7 text-muted-foreground">{f.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

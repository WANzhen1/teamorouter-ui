import { STATS } from '@/data/site'

export function StatBar() {
  return (
    <section className="border-b border-border/60 bg-secondary/20">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-px px-4 sm:px-6 lg:grid-cols-4">
        {STATS.map((s) => (
          <div key={s.label} className="px-2 py-8 text-center">
            <div className="text-2xl font-semibold tracking-tight sm:text-4xl">{s.value}</div>
            <div className="mt-1.5 text-xs text-muted-foreground sm:text-sm">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

import { createFileRoute, Link } from '@tanstack/react-router'
import { DocsSidebar } from '@/components/layout/docs-sidebar'
import { DOCS_DEEP_DIVE, DOCS_INTRO, DOCS_KEY_NOTE, PROTOCOL_ROWS } from '@/data/docs'
import { MODELS } from '@/data/models'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/docs/')({
  component: DocsIndexPage,
})

function DocsIndexPage() {
  const available = MODELS.filter((m) => !m.upcoming && m.modality === 'text').slice(0, 24)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <DocsSidebar />
        </aside>

        <div className="min-w-0">
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">模型与协议总览</h1>
          <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">{DOCS_INTRO}</p>
          <p className="mt-3 rounded-md border border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs text-amber-400">
            {DOCS_KEY_NOTE}
          </p>

          <h2 className="mt-10 text-xl font-semibold">Base URL 与请求头</h2>
          <p className="mt-2 text-sm text-muted-foreground">根据调用的模型选择协议与端点：</p>
          <div className="mt-4 overflow-x-auto rounded-lg border border-border">
            <table className="w-full min-w-[720px] text-sm">
              <thead className="border-b border-border bg-secondary/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">协议</th>
                  <th className="px-4 py-3 text-left font-medium">Base URL</th>
                  <th className="px-4 py-3 text-left font-medium">鉴权 Header</th>
                  <th className="px-4 py-3 text-left font-medium">接口参考</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {PROTOCOL_ROWS.map((p) => (
                  <tr key={p.name} className="hover:bg-accent/30">
                    <td className="px-4 py-3 font-medium">{p.name}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.baseUrl}</td>
                    <td className="px-4 py-3 font-mono text-xs text-muted-foreground">{p.header}</td>
                    <td className="px-4 py-3">
                      <Link
                        to={p.ref}
                        className="text-[#fd924f] underline-offset-4 hover:underline"
                      >
                        查看
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h2 className="mt-10 text-xl font-semibold">可用模型</h2>
          <p className="mt-2 text-sm text-muted-foreground">
            当前主要文本模型 ID（共 {MODELS.filter((m) => !m.upcoming && m.modality === 'text').length}{' '}
            款），完整列表见模型广场。
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            {available.map((m) => (
              <Link
                key={m.id}
                to="/models/$modelId"
                params={{ modelId: m.id }}
                className="rounded-md border border-border bg-secondary/40 px-2.5 py-1.5 font-mono text-xs transition-colors hover:border-[#fd924f]/40 hover:text-[#fd924f]"
              >
                {m.id}
              </Link>
            ))}
          </div>
          <Button variant="outline" size="sm" className="mt-4" render={<Link to="/models" />}>
            查看全部模型
          </Button>

          <h2 className="mt-10 text-xl font-semibold">按需求深入阅读</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {DOCS_DEEP_DIVE.map((d) => (
              <Link
                key={d.to}
                to={d.to}
                className="rounded-lg border border-border bg-card p-4 text-sm transition-colors hover:border-[#fd924f]/40"
              >
                {d.label}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

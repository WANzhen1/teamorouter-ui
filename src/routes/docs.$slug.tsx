import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { DocsSidebar } from '@/components/layout/docs-sidebar'
import { DOCS_NAV, PROTOCOL_ROWS } from '@/data/docs'
import { MODELS } from '@/data/models'
import { Badge } from '@/components/ui/badge'
import { Card } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export const Route = createFileRoute('/docs/$slug')({
  loader: ({ params }) => {
    const all = DOCS_NAV.flatMap((g) => g.items)
    const item = all.find((i) => i.to === `/docs/${params.slug}`)
    if (!item) throw notFound()
    const group = DOCS_NAV.find((g) => g.items.some((i) => i.to === `/docs/${params.slug}`))
    return { item, group: group?.title ?? '文档', slug: params.slug }
  },
  component: DocsDetailPage,
})

function docsBody(slug: string, label: string) {
  const base = `https://api.teamorouter.com`
  const isCli = slug.startsWith('install-')
  const isApiRef = ['messages', 'chat-completions', 'responses', 'gemini-generate', 'images-generations', 'video-generation-api', 'jev-api', 'midjourney-api', 'models-pricing'].includes(slug)

  if (isCli) {
    return {
      intro: `把 ${label} 接入 TeamoRouter：只需把 Base URL 指向 TeamoRouter 并填入你的 API Key，其余配置保持不变。`,
      blocks: [
        {
          title: '环境变量配置',
          code: `# Anthropic 协议（Claude Code / Claude 客户端）
export ANTHROPIC_BASE_URL="${base}"
export ANTHROPIC_AUTH_TOKEN="sk-teamo-xxxxxx"

# OpenAI 协议（Codex / OpenAI SDK / 其他兼容客户端）
export OPENAI_BASE_URL="${base}/v1"
export OPENAI_API_KEY="sk-teamo-xxxxxx"`,
        },
        {
          title: '验证是否生效',
          code: `curl ${base}/v1/models \\
  -H "Authorization: Bearer $OPENAI_API_KEY"`,
        },
      ],
      notes: [
        '文中的 sk-teamo-xxxxxx 请替换为你自己的 API Key，妥善保管、不要提交到代码仓库。',
        '同一个 API Key 可同时用于 OpenAI、Anthropic 与 Google 协议。',
        '也可以下载 Teamo 客户端，登录后自动完成配置（新手推荐）。',
      ],
    }
  }

  if (isApiRef) {
    return {
      intro: `${label} 接口参考。TeamoRouter 100% 兼容官方协议，请求与响应结构保持一致。`,
      blocks: [
        {
          title: '请求示例',
          code: `curl ${base}/v1/chat/completions \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $TEAMOROUTER_API_KEY" \\
  -d '{
    "model": "gpt-6.2-astra",
    "messages": [{"role": "user", "content": "Hello"}]
  }'`,
        },
        {
          title: '鉴权 Header',
          code: `# OpenAI 兼容
Authorization: Bearer sk-teamo-xxxxxx

# Anthropic 原生
x-api-key: sk-teamo-xxxxxx

# Google Gemini 原生
x-goog-api-key: sk-teamo-xxxxxx`,
        },
      ],
      notes: [
        '每个请求按发起时的实时折扣计费，账单中会逐条记录模型与单价。',
        '模型 ID 可在模型广场查看，完整列表见 /models。',
      ],
    }
  }

  return {
    intro: `${label}。TeamoRouter 同时提供 Anthropic 原生、OpenAI 兼容与 Google Gemini 原生协议。`,
    blocks: [
      {
        title: 'Base URL 与请求头',
        code: PROTOCOL_ROWS.map(
          (p) => `# ${p.name}\nBase URL: ${p.baseUrl}\nHeader:   ${p.header}`,
        ).join('\n\n'),
      },
    ],
    notes: ['文中的 sk-teamo-xxxxxx 请替换为你自己的 API Key。'],
  }
}

function DocsDetailPage() {
  const { item, group, slug } = Route.useLoaderData()
  const body = docsBody(slug, item.label)
  const textModels = MODELS.filter((m) => !m.upcoming && m.modality === 'text').slice(0, 12)

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="grid gap-10 lg:grid-cols-[220px_minmax(0,1fr)]">
        <aside className="lg:sticky lg:top-20 lg:self-start">
          <DocsSidebar />
        </aside>

        <div className="min-w-0">
          <Link
            to="/docs"
            className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-4" />
            返回文档总览
          </Link>

          <div className="mt-6">
            <Badge variant="outline">{group}</Badge>
            <h1 className="mt-3 text-3xl font-semibold tracking-tight sm:text-4xl">{item.label}</h1>
            <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
              {body.intro}
            </p>
          </div>

          {body.blocks.map((b) => (
            <section key={b.title} className="mt-10">
              <h2 className="text-xl font-semibold">{b.title}</h2>
              <pre className="mt-4 overflow-x-auto rounded-lg border border-border bg-secondary/20 p-4 font-mono text-xs leading-6">
                {b.code}
              </pre>
            </section>
          ))}

          <section className="mt-10">
            <h2 className="text-xl font-semibold">注意事项</h2>
            <ul className="mt-4 space-y-2">
              {body.notes.map((n) => (
                <li key={n} className="flex gap-2 text-sm leading-7 text-muted-foreground">
                  <span className="text-[#fd924f]">·</span>
                  {n}
                </li>
              ))}
            </ul>
          </section>

          <section className="mt-10">
            <h2 className="text-xl font-semibold">常用模型 ID</h2>
            <div className="mt-4 flex flex-wrap gap-2">
              {textModels.map((m) => (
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
          </section>

          <Card className="mt-10 p-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-medium">准备好了吗？</h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  创建 API Key，改一行 Base URL 即可接入。
                </p>
              </div>
              <div className="flex gap-3">
                <Button variant="brand" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
                  获取 API Key
                </Button>
                <Button variant="outline" render={<Link to="/models" />}>
                  模型广场
                </Button>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

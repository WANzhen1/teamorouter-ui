import { createFileRoute, Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { Search } from 'lucide-react'
import { BLOG_POSTS, BLOG_COUNT } from '@/data/blogs'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/blogs/')({
  component: BlogsPage,
})

const PAGE_SIZE = 20

function BlogsPage() {
  const [query, setQuery] = useState('')
  const [page, setPage] = useState(1)

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) return BLOG_POSTS
    return BLOG_POSTS.filter(
      (p) => p.title.toLowerCase().includes(q) || p.summary.toLowerCase().includes(q),
    )
  }, [query])

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const current = Math.min(page, totalPages)
  const slice = filtered.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE)

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">博客</h1>
      <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
        关于 Claude Code、Codex、AI 编程 Agent 与 LLM 成本控制的文章。共 {BLOG_COUNT} 篇。
      </p>

      <div className="relative mt-8">
        <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
        <Input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value)
            setPage(1)
          }}
          placeholder="搜索文章标题或摘要…"
          className="pl-9"
          aria-label="搜索文章"
        />
      </div>

      <ul className="mt-8 divide-y divide-border">
        {slice.map((post) => (
          <li key={post.slug} className="py-6">
            <Link
              to="/blogs/$slug"
              params={{ slug: post.slug }}
              className="group block outline-none"
            >
              <h2 className="text-lg font-medium transition-colors group-hover:text-[#fd924f]">
                {post.title}
              </h2>
              {post.summary ? (
                <p className="mt-2 line-clamp-2 text-sm leading-7 text-muted-foreground">
                  {post.summary}
                </p>
              ) : null}
              {post.date ? (
                <div className="mt-3">
                  <Badge variant="outline" className="tabular-nums">
                    {post.date}
                  </Badge>
                </div>
              ) : null}
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <div className="py-16 text-center text-sm text-muted-foreground">没有匹配的文章</div>
      ) : null}

      {totalPages > 1 ? (
        <div className="mt-8 flex items-center justify-center gap-2">
          <button
            type="button"
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            disabled={current === 1}
            className="rounded-md border border-border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            上一页
          </button>
          <span className="text-sm text-muted-foreground tabular-nums">
            {current} / {totalPages}
          </span>
          <button
            type="button"
            onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
            disabled={current === totalPages}
            className="rounded-md border border-border px-3 py-1.5 text-sm disabled:opacity-40"
          >
            下一页
          </button>
        </div>
      ) : null}
    </div>
  )
}

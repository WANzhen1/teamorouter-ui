import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { BLOG_POSTS } from '@/data/blogs'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/blogs/$slug')({
  loader: ({ params }) => {
    const post = BLOG_POSTS.find((p) => p.slug === params.slug)
    if (!post) throw notFound()
    const index = BLOG_POSTS.indexOf(post)
    return {
      post,
      prev: BLOG_POSTS[index + 1] ?? null,
      next: BLOG_POSTS[index - 1] ?? null,
    }
  },
  component: BlogPostPage,
})

function BlogPostPage() {
  const { post, prev, next } = Route.useLoaderData()

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <Link
        to="/blogs"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        返回博客
      </Link>

      <h1 className="mt-6 text-2xl leading-tight font-semibold tracking-tight sm:text-4xl">
        {post.title}
      </h1>
      {post.date ? (
        <div className="mt-4">
          <Badge variant="outline" className="tabular-nums">
            {post.date}
          </Badge>
        </div>
      ) : null}

      {post.summary ? (
        <p className="mt-6 border-l-2 border-[#fd924f]/50 pl-4 text-base leading-8 text-muted-foreground">
          {post.summary}
        </p>
      ) : null}

      <div className="mt-8 rounded-lg border border-border bg-card p-6">
        <p className="text-sm leading-7 text-muted-foreground">
          本文完整内容请访问原站：
          <a
            href={`https://teamorouter.com/blogs/${post.slug}`}
            target="_blank"
            rel="noreferrer"
            className="ml-1 text-[#fd924f] underline-offset-4 hover:underline"
          >
            teamorouter.com/blogs/{post.slug}
          </a>
        </p>
      </div>

      <nav className="mt-10 grid gap-3 sm:grid-cols-2">
        {prev ? (
          <Link
            to="/blogs/$slug"
            params={{ slug: prev.slug }}
            className="rounded-lg border border-border p-4 transition-colors hover:border-[#fd924f]/40"
          >
            <div className="text-xs text-muted-foreground">上一篇</div>
            <div className="mt-1 line-clamp-2 text-sm">{prev.title}</div>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            to="/blogs/$slug"
            params={{ slug: next.slug }}
            className="rounded-lg border border-border p-4 text-right transition-colors hover:border-[#fd924f]/40"
          >
            <div className="text-xs text-muted-foreground">下一篇</div>
            <div className="mt-1 line-clamp-2 text-sm">{next.title}</div>
          </Link>
        ) : null}
      </nav>
    </article>
  )
}

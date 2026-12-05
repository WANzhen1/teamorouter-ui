import { Link } from '@tanstack/react-router'
import { Sparkles } from 'lucide-react'
import { FOOTER_GROUPS, HOT_MODELS, SOCIALS } from '@/data/site'

export function SiteFooter() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_repeat(4,minmax(0,1fr))]">
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 text-sm font-semibold">
              <span className="grid size-6 place-items-center rounded-md text-white [background-image:linear-gradient(96deg,#fd924f_0%,#ff6b9d_100%)]">
                <Sparkles className="size-3.5" />
              </span>
              TeamoRouter
            </Link>
            <p className="max-w-xs text-sm leading-6 text-muted-foreground">
              为企业和专业人士打造的 Agentic LLM 统一网关
            </p>
            <div className="space-y-1 text-sm">
              <div className="text-muted-foreground">联系我们</div>
              <a
                href="mailto:1152654747@qq.com"
                className="text-foreground underline-offset-4 hover:underline"
              >
                1152654747@qq.com
              </a>
            </div>
            <div className="flex items-center gap-3 pt-1">
              {SOCIALS.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-muted-foreground transition-colors hover:text-foreground"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>

          {FOOTER_GROUPS.map((group) => (
            <div key={group.title} className="space-y-3">
              <h4 className="text-sm font-medium text-foreground">{group.title}</h4>
              <ul className="space-y-2">
                {group.links.map((l) => (
                  <li key={l.label}>
                    {l.to.includes('#') ? (
                      <a
                        href={l.to}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </a>
                    ) : (
                      <Link
                        to={l.to as never}
                        className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                      >
                        {l.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-10 border-t border-border pt-8">
          <h4 className="text-sm font-medium">热门模型</h4>
          <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2">
            {HOT_MODELS.map((m) => (
              <li key={m}>
                <Link
                  to="/models"
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                >
                  {m}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-8 text-xs text-muted-foreground">
          @2026 Teamo HK Limited. 保留所有权利。
        </div>
      </div>
    </footer>
  )
}

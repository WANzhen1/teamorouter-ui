import { Link, useRouterState } from '@tanstack/react-router'
import { DOCS_NAV } from '@/data/docs'
import { cn } from '@/lib/utils'

export function DocsSidebar() {
  const pathname = useRouterState({ select: (s) => s.location.pathname })

  return (
    <nav aria-label="文档导航" className="space-y-6">
      {DOCS_NAV.map((group) => (
        <div key={group.title}>
          <h4 className="mb-2 text-xs font-semibold tracking-wider text-muted-foreground uppercase">
            {group.title}
          </h4>
          <ul className="space-y-0.5 border-l border-border">
            {group.items.map((item) => {
              const active = pathname === item.to
              return (
                <li key={item.to}>
                  <Link
                    to={item.to}
                    className={cn(
                      '-ml-px block border-l py-1.5 pl-4 text-sm transition-colors',
                      active
                        ? 'border-[#fd924f] font-medium text-foreground'
                        : 'border-transparent text-muted-foreground hover:border-border hover:text-foreground',
                    )}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      ))}
    </nav>
  )
}

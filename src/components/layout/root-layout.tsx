import { Outlet } from '@tanstack/react-router'
import { SiteHeader } from './site-header'
import { SiteFooter } from './site-footer'

export function RootLayout() {
  return (
    <div className="flex min-h-screen flex-col">
      <SiteHeader />
      <main className="flex-1">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

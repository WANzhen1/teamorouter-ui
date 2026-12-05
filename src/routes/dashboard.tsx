import { createFileRoute } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

const Page = lazy(() => import('@/pages/dashboard-page'))

export const Route = createFileRoute('/dashboard')({
  component: PageRoute,
})

function PageRoute() {
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  )
}

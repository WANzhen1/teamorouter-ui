import { createFileRoute } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

const Page = lazy(() => import('@/pages/enterprise-page'))

export const Route = createFileRoute('/enterprise')({
  component: PageRoute,
})

function PageRoute() {
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

const Page = lazy(() => import('@/pages/docs-page'))

export const Route = createFileRoute('/docs/')({
  component: PageRoute,
})

function PageRoute() {
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  )
}

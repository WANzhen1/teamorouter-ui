import { createFileRoute } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

const Page = lazy(() => import('@/pages/free-models-page'))

export const Route = createFileRoute('/free-models')({
  component: PageRoute,
})

function PageRoute() {
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  )
}

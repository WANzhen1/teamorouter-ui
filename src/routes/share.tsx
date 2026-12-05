import { createFileRoute } from '@tanstack/react-router'
import { lazy, Suspense } from 'react'

const Page = lazy(() => import('@/pages/share-page'))

export const Route = createFileRoute('/share')({
  component: PageRoute,
})

function PageRoute() {
  return (
    <Suspense fallback={null}>
      <Page />
    </Suspense>
  )
}

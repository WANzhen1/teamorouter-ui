import { createFileRoute, Link } from '@tanstack/react-router'
import { ModelsTable } from '@/components/models/models-table'
import { Button } from '@/components/ui/button'
import { MODEL_COUNT } from '@/data/models'

type ModelsSearch = { modality?: string; vendor?: string; q?: string }

export const Route = createFileRoute('/models/')({
  validateSearch: (search: Record<string, unknown>): ModelsSearch => ({
    modality: typeof search.modality === 'string' ? search.modality : undefined,
    vendor: typeof search.vendor === 'string' ? search.vendor : undefined,
    q: typeof search.q === 'string' ? search.q : undefined,
  }),
  component: ModelsPage,
})

function ModelsPage() {
  const search = Route.useSearch()
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">
          一个 Key，全部模型，
          <br />
          可用于生产环境
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
          比较全球先进 AI 模型供应商的价格、时延、可用性等全方位指标。共 {MODEL_COUNT} 款模型。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="brand" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
            获取 API Key
          </Button>
          <Button variant="outline" render={<Link to="/docs" />}>
            查看 API 文档
          </Button>
        </div>
      </div>

      <div className="mt-10">
        <ModelsTable
          initialModality={search.modality ?? 'all'}
          initialVendor={search.vendor ?? 'all'}
          initialQuery={search.q ?? ''}
        />
      </div>
    </div>
  )
}

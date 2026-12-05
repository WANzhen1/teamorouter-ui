import { createFileRoute, Link } from '@tanstack/react-router'
import { MODELS } from '@/data/models'
import { Badge } from '@/components/ui/badge'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { FaqAccordion } from '@/components/ui/accordion'

export const Route = createFileRoute('/video-api')({
  component: VideoApiPage,
})

const VIDEO = MODELS.filter((m) => m.modality === 'video')

const SCENES = [
  { title: '短剧与漫剧', body: '按分镜批量生成镜头素材，配合文本模型写剧本。' },
  { title: '跨境电商', body: '商品图转视频，批量产出多语言营销素材。' },
  { title: '游戏与动画', body: '角色设定图转动态镜头，降低美术成本。' },
  { title: '创意平台', body: '为用户提供视频生成能力，统一计费与限流。' },
]

const FAQS = [
  { q: '视频模型怎么计费？', a: '按秒计费，价格已折算成每秒价格；不同分辨率与时长档位价格不同。' },
  { q: '支持哪些视频模型？', a: '目前支持 Seedance 系列与 MiniMax H3 系列，涵盖文生视频、图生视频与参考生视频。' },
  { q: '接入方式是什么？', a: '使用 OpenAI 兼容协议，Base URL 指向 https://api.teamorouter.com/v1，填入 API Key 即可。' },
  { q: '企业采购流程怎么走？', a: '联系销售获取企业报价，支持对公充值与开票，可开通 Azure / AWS / Vertex 资源。' },
]

function VideoApiPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <div className="max-w-3xl">
        <div className="text-sm text-muted-foreground">面向企业的</div>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight sm:text-5xl">视频生成 API</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
          一套接口，调用全部视频模型。按量计费，价格透明。
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button variant="brand" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
            获取 API Key
          </Button>
          <Button variant="outline" render={<Link to="/docs" />}>
            查看接入文档
          </Button>
        </div>
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">可用视频模型</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {VIDEO.map((m) => (
          <Card key={m.id} className="p-5">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h3 className="text-base font-semibold">{m.name.split(' ')[0]} {m.name.split(' ')[1] ?? ''}</h3>
                <p className="mt-0.5 text-xs text-muted-foreground">时长 {m.context ?? '—'}</p>
              </div>
              {m.discountLabel ? <Badge variant="discount">{m.discountLabel}</Badge> : null}
            </div>
            <div className="mt-4 flex items-baseline gap-2">
              <span className="text-2xl font-semibold tabular-nums text-[#fd924f]">
                {m.input.official != null ? `$${m.input.official}` : '—'}
              </span>
              <span className="text-xs text-muted-foreground">/ 秒起</span>
            </div>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">适合这些业务场景</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {SCENES.map((s) => (
          <Card key={s.title} className="p-5">
            <h3 className="text-base font-medium">{s.title}</h3>
            <p className="mt-2 text-sm leading-7 text-muted-foreground">{s.body}</p>
          </Card>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">三步接入，几行代码出片</h2>
      <pre className="mt-6 overflow-x-auto rounded-lg border border-border bg-secondary/20 p-4 font-mono text-xs leading-6">
{`curl https://api.teamorouter.com/v1/videos/generations \\
  -H "Content-Type: application/json" \\
  -H "Authorization: Bearer $TEAMOROUTER_API_KEY" \\
  -d '{
    "model": "seedance-2-5",
    "prompt": "一只猫在雨中走过霓虹街道",
    "duration": 5,
    "resolution": "720p"
  }'`}
      </pre>

      <div className="mx-auto mt-14 max-w-3xl">
        <h2 className="text-center text-2xl font-semibold">采购前常问的几件事</h2>
        <FaqAccordion items={FAQS} className="mt-8" />
      </div>
    </div>
  )
}

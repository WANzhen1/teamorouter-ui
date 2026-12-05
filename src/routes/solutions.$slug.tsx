import { createFileRoute, Link, notFound } from '@tanstack/react-router'
import { ArrowLeft } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const Route = createFileRoute('/solutions/$slug')({
  loader: ({ params }) => {
    const solution = SOLUTIONS[params.slug]
    if (!solution) throw notFound()
    return { solution, slug: params.slug }
  },
  component: SolutionPage,
})

interface Solution {
  title: string
  summary: string
  models: string[]
  steps: { title: string; body: string }[]
}

const SOLUTIONS: Record<string, Solution> = {
  'short-drama-script': {
    title: 'AI 短剧',
    summary: '从故事大纲到分集脚本，用模型组合把剧本产能提上来，同时把成本压到可控范围。',
    models: ['Claude Opus 5.5', 'Claude Sonnet 5.5', 'Deepseek V4.1 Flash 1017'],
    steps: [
      { title: '大纲与人物档案', body: '用强模型生成故事大纲、人物动机与分集状态表。' },
      { title: '分集脚本', body: '按集批量生成旁白、对白与画面指令，分开交付。' },
      { title: '审稿与连续性', body: '用检查表核对人物动机、时间线与可拍性。' },
    ],
  },
  'product-image': {
    title: 'AI 跨境电商',
    summary: '商品图生成与多语言营销素材批量产出，一个 Key 覆盖文本与图像模型。',
    models: ['GPT Image 2.6 Sunburst', 'GPT Image 2.6 Flare', 'Claude Sonnet 5.5'],
    steps: [
      { title: '商品图生成', body: '按尺寸档位批量生成主图与场景图。' },
      { title: '卖点文案', body: '用文本模型生成多语言卖点与详情页文案。' },
      { title: '批量交付', body: '统一接口调用，按张计费，成本可逐笔核对。' },
    ],
  },
  'creative-platform': {
    title: 'AI 艺术创作',
    summary: '为创作平台提供文本与图像生成能力，统一计费、限流与账单。',
    models: ['GPT Image 2.5 Sunburst', 'Gemini 3 Pro Image', 'Claude Sonnet 5.5'],
    steps: [
      { title: '统一接入', body: '一个 API Key 调用全部文本与图像模型。' },
      { title: '按量计费', body: '文本按 token、图像按张计费，账单逐条可查。' },
      { title: '成本控制', body: '按团队与项目设置预算上限。' },
    ],
  },
  'comic-production': {
    title: 'AI 漫剧',
    summary: '把旁白、对白和画面指令分开交付，批量产出连贯的漫剧内容。',
    models: ['Claude Sonnet 5.5', 'GPT Image 2.6 Flare', 'Seedance 2.5'],
    steps: [
      { title: '剧本拆分', body: '把脚本拆成旁白、对白与画面指令三部分。' },
      { title: '画面生成', body: '按镜号批量生成画面与动态镜头。' },
      { title: '一致性控制', body: '用人物档案与分集状态表控制连续性。' },
    ],
  },
  'multi-model-agent': {
    title: '多模型 Agent 接入',
    summary: '为 Agent 框架提供统一网关，一个 Key 覆盖 Claude、GPT、Gemini、DeepSeek。',
    models: ['Claude Opus 5.5', 'GPT 6.2 Astra', 'Gemini 4 Neon', 'Deepseek V4.1 Flash 1017'],
    steps: [
      { title: '改 Base URL', body: '把 Agent 框架的 Base URL 指向 api.teamorouter.com。' },
      { title: '按任务选模型', body: '规划用强模型、执行用快模型，成本可控。' },
      { title: '统一账单', body: '一张账单看清每个 Agent 的 token 消耗。' },
    ],
  },
  'game-narrative': {
    title: 'AI 游戏制作',
    summary: '用模型生成剧情、对白与角色设定，配合图像模型产出美术素材。',
    models: ['Claude Fable 5.2', 'GPT Image 2.6 Sunburst', 'Seedance 2.0'],
    steps: [
      { title: '世界观与剧情', body: '用强模型生成世界观、任务线与分支对白。' },
      { title: '美术素材', body: '按角色设定图批量生成立绘与场景。' },
      { title: '动态镜头', body: '用视频模型生成过场动画素材。' },
    ],
  },
}

function SolutionPage() {
  const { solution } = Route.useLoaderData()

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <Link
        to="/models"
        className="inline-flex items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground"
      >
        <ArrowLeft className="size-4" />
        返回模型广场
      </Link>

      <h1 className="mt-6 text-3xl font-semibold tracking-tight sm:text-5xl">{solution.title}</h1>
      <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
        {solution.summary}
      </p>

      <div className="mt-8 flex flex-wrap gap-3">
        <Button variant="brand" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
          获取 API Key
        </Button>
        <Button variant="outline" render={<Link to="/enterprise" />}>
          企业解决方案
        </Button>
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">推荐模型</h2>
      <div className="mt-6 flex flex-wrap gap-2">
        {solution.models.map((m) => (
          <span
            key={m}
            className="rounded-md border border-border bg-secondary/40 px-3 py-1.5 text-sm"
          >
            {m}
          </span>
        ))}
      </div>

      <h2 className="mt-14 text-2xl font-semibold tracking-tight">落地流程</h2>
      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {solution.steps.map((s, i) => (
          <Card key={s.title} className="p-5">
            <span className="grid size-8 place-items-center rounded-full bg-[#fd924f]/10 text-sm font-semibold text-[#fd924f]">
              {i + 1}
            </span>
            <h3 className="mt-4 text-base font-medium">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{s.body}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

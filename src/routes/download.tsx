import { createFileRoute, Link } from '@tanstack/react-router'
import { Download, Monitor, Sparkles, Wrench } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const Route = createFileRoute('/download')({
  component: DownloadPage,
})

const FEATURES = [
  { icon: Sparkles, title: '一键接入', body: '登录即用 · 免配置' },
  { icon: Monitor, title: '模型自由切换', body: 'GPT / Claude / DeepSeek / GLM 随时换' },
  { icon: Wrench, title: 'AI 调试修复', body: '帮你管理、调试、修复本地 Agent' },
]

function DownloadPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <h1 className="text-3xl font-semibold tracking-tight sm:text-5xl">下载 Teamo 客户端</h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
          免订阅，一键尝鲜全球 Agents。
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button variant="brand" size="lg" render={<a href="#download" />}>
            <Download className="size-4" />
            下载 Windows 版
          </Button>
          <Button variant="outline" size="lg" render={<Link to="/docs" />}>
            查看手动接入文档
          </Button>
        </div>
      </div>

      <div className="mt-14 grid gap-4 sm:grid-cols-3">
        {FEATURES.map((f) => {
          const Icon = f.icon
          return (
            <Card key={f.title} className="p-6">
              <span className="grid size-9 place-items-center rounded-lg border border-border bg-secondary/60">
                <Icon className="size-4 text-[#fd924f]" />
              </span>
              <h2 className="mt-4 text-base font-medium">{f.title}</h2>
              <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{f.body}</p>
            </Card>
          )
        })}
      </div>

      <Card id="download" className="mt-10 p-8 text-center">
        <h2 className="text-lg font-medium">Teamo 桌面客户端</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          支持 macOS 与 Windows。登录后自动完成 Claude Code、Codex 等工具的配置。
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Button variant="brand" render={<a href="https://teamorouter.com/download" target="_blank" rel="noreferrer" />}>
            前往官方下载页
          </Button>
        </div>
      </Card>
    </div>
  )
}

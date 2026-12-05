import { createFileRoute } from '@tanstack/react-router'
import { Check, Copy, Gift } from 'lucide-react'
import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'

export const Route = createFileRoute('/share')({
  component: SharePage,
})

const REFERRAL = 'https://teamorouter.com/?ref=1152654747'

function SharePage() {
  const [copied, setCopied] = useState(false)

  async function copy() {
    try {
      await navigator.clipboard.writeText(REFERRAL)
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <div className="text-center">
        <span className="mx-auto grid size-12 place-items-center rounded-xl border border-border bg-secondary/60">
          <Gift className="size-5 text-[#fd924f]" />
        </span>
        <h1 className="mt-5 text-3xl font-semibold tracking-tight sm:text-5xl">
          成为 TeamoRouter 推荐官
        </h1>
        <p className="mt-4 text-sm leading-7 text-muted-foreground sm:text-base">
          把 TeamoRouter 分享给正在使用 Claude Code、Codex 和 AI 编程 Agent 的开发者，
          邀请好友充值后获得返现。
        </p>
      </div>

      <Card className="mt-10 p-6">
        <h2 className="text-base font-medium">你的专属邀请链接</h2>
        <div className="mt-3 flex items-center gap-2 rounded-md border border-border bg-secondary/40 px-3 py-2">
          <code className="min-w-0 flex-1 truncate font-mono text-xs">{REFERRAL}</code>
          <Button variant="ghost" size="icon" className="size-7" aria-label="复制链接" onClick={copy}>
            {copied ? <Check className="size-3.5 text-emerald-400" /> : <Copy className="size-3.5" />}
          </Button>
        </div>
        <p className="mt-3 text-xs text-muted-foreground">
          好友通过该链接注册并充值后，返现会自动计入你的账户余额。
        </p>
      </Card>

      <div className="mt-6 grid gap-4 sm:grid-cols-3">
        {[
          { step: '1', title: '分享链接', body: '把专属链接发给开发者朋友。' },
          { step: '2', title: '好友充值', body: '好友注册并完成首次充值。' },
          { step: '3', title: '获得返现', body: '返现自动计入你的美元余额。' },
        ].map((s) => (
          <Card key={s.step} className="p-5">
            <span className="grid size-8 place-items-center rounded-full bg-[#fd924f]/10 text-sm font-semibold text-[#fd924f]">
              {s.step}
            </span>
            <h3 className="mt-4 text-base font-medium">{s.title}</h3>
            <p className="mt-1.5 text-sm leading-7 text-muted-foreground">{s.body}</p>
          </Card>
        ))}
      </div>
    </div>
  )
}

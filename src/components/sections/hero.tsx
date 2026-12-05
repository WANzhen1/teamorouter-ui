import { useState } from 'react'
import { Link } from '@tanstack/react-router'
import { ArrowRight, Building2, Check, Copy, KeyRound } from 'lucide-react'
import { HERO_CAPABILITIES, HERO_TRUST, PROTOCOLS, type ProtocolId } from '@/data/site'
import { Button } from '@/components/ui/button'
import { SimpleSelect } from '@/components/ui/select'
import { cn } from '@/lib/utils'

export function Hero() {
  const [protocol, setProtocol] = useState<ProtocolId>('openai')
  const [copied, setCopied] = useState(false)
  const current = PROTOCOLS.find((p) => p.id === protocol) ?? PROTOCOLS[0]
  const baseUrl = `https://${current.host}${current.path}`

  async function copyBaseUrl() {
    try {
      await navigator.clipboard.writeText(baseUrl)
      setCopied(true)
      setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="relative overflow-hidden border-b border-border/60">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 -top-40 h-[520px] opacity-40 [background:radial-gradient(60%_60%_at_50%_0%,#fd924f_0%,transparent_70%)] blur-3xl"
      />
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-14 sm:px-6 sm:pt-24 sm:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary/60 px-3 py-1 text-xs text-muted-foreground">
            <span className="size-1.5 rounded-full bg-[#fd924f]" />
            全球模型直连 · 低至 1 折
          </div>

          <h1 className="mt-6 text-4xl leading-[1.12] font-semibold tracking-tight sm:text-6xl">
            <span className="text-gradient">Agent</span> 接入
            <br />
            大模型的统一入口
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
            专用于生产环境的统一大模型网关。一个 API Key 接入 Claude、GPT、Gemini、DeepSeek
            等模型，按量付费无月费。
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <Button variant="brand" size="lg" render={<Link to="/dashboard" search={{ tab: 'api-keys' }} />}>
              <KeyRound className="size-4" />
              获取 API Key
            </Button>
            <Button variant="outline" size="lg" render={<Link to="/enterprise" />}>
              <Building2 className="size-4" />
              企业解决方案
            </Button>
          </div>

          <div className="mx-auto mt-8 flex max-w-xl items-center gap-2 rounded-lg border border-border bg-card p-2">
            <SimpleSelect
              value={protocol}
              onValueChange={(v) => setProtocol(v as ProtocolId)}
              options={PROTOCOLS.map((p) => ({ value: p.id, label: p.label }))}
              ariaLabel="选择协议"
              className="h-8 shrink-0 border-0 bg-secondary/60"
            />
            <code className="min-w-0 flex-1 truncate text-left font-mono text-xs text-muted-foreground sm:text-sm">
              <span className="text-muted-foreground/60">https://</span>
              <span className="text-foreground">{current.host}</span>
              <span className="text-[#fd924f]">{current.path}</span>
            </code>
            <Button
              variant="ghost"
              size="icon"
              className="size-8 shrink-0"
              aria-label="复制 Base URL"
              onClick={copyBaseUrl}
            >
              {copied ? <Check className="size-4 text-emerald-400" /> : <Copy className="size-4" />}
            </Button>
          </div>

          <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2">
            {HERO_CAPABILITIES.map((c) => (
              <li key={c} className="flex items-center gap-1.5 text-sm text-muted-foreground">
                <Check className="size-3.5 text-[#fd924f]" />
                {c}
              </li>
            ))}
          </ul>

          <p className="mt-6 text-xs text-muted-foreground">{HERO_TRUST}</p>
        </div>
      </div>
    </section>
  )
}

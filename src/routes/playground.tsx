import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { Send, RotateCcw } from 'lucide-react'
import { MODELS } from '@/data/models'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { SimpleSelect } from '@/components/ui/select'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'

export const Route = createFileRoute('/playground')({
  component: PlaygroundPage,
})

const TEXT_MODELS = MODELS.filter((m) => !m.upcoming && m.modality === 'text')

interface Turn {
  role: 'user' | 'assistant'
  content: string
}

const DEMO_REPLY = `这是 TeamoRouter 训练场的演示回复。

实际调用会把请求路由到上游模型，并按请求时的实时折扣计费。你可以在「模型广场」查看每个模型的输入 / 输出 / 缓存价格，以及首字时延、输出速度和可用率。

把 Base URL 指向 https://api.teamorouter.com/v1 并填入 API Key，即可在自己的代码里复现同样的调用。`

function PlaygroundPage() {
  const [model, setModel] = useState('gpt-6.2-astra')
  const [input, setInput] = useState('')
  const [turns, setTurns] = useState<Turn[]>([])
  const [pending, setPending] = useState(false)

  const current = TEXT_MODELS.find((m) => m.id === model)

  function send() {
    const text = input.trim()
    if (!text || pending) return
    setTurns((prev) => [...prev, { role: 'user', content: text }])
    setInput('')
    setPending(true)
    setTimeout(() => {
      setTurns((prev) => [...prev, { role: 'assistant', content: DEMO_REPLY }])
      setPending(false)
    }, 500)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">训练场</h1>
          <p className="mt-2 text-sm text-muted-foreground">
            演示界面 · 实际请求需要 API Key，请在控制台创建后接入
          </p>
        </div>
        <SimpleSelect
          value={model}
          onValueChange={setModel}
          ariaLabel="选择模型"
          options={TEXT_MODELS.slice(0, 80).map((m) => ({ value: m.id, label: m.name }))}
        />
      </div>

      {current ? (
        <div className="mt-4 flex flex-wrap items-center gap-2 text-xs text-muted-foreground">
          <Badge variant="discount">{current.discountLabel ?? '—'}</Badge>
          <span>上下文 {current.context ?? '—'}</span>
          {current.input.ours != null ? <span>输入 ${current.input.ours}/1M</span> : null}
          {current.output.ours != null ? <span>输出 ${current.output.ours}/1M</span> : null}
          {current.ttftMs != null ? <span>TTFT {current.ttftMs}ms</span> : null}
          {current.tps != null ? <span>{current.tps} tok/s</span> : null}
        </div>
      ) : null}

      <Card className="mt-6 flex min-h-[420px] flex-col p-5">
        <div className="flex-1 space-y-4">
          {turns.length === 0 ? (
            <div className="flex h-full min-h-[320px] items-center justify-center text-center text-sm text-muted-foreground">
              在下方输入内容开始对话
            </div>
          ) : null}
          {turns.map((t, i) => (
            <div
              key={i}
              className={t.role === 'user' ? 'flex justify-end' : 'flex justify-start'}
            >
              <div
                className={`max-w-[80%] whitespace-pre-wrap rounded-lg px-4 py-3 text-sm leading-7 ${
                  t.role === 'user'
                    ? 'bg-primary text-primary-foreground'
                    : 'border border-border bg-secondary/40'
                }`}
              >
                {t.content}
              </div>
            </div>
          ))}
          {pending ? (
            <div className="text-sm text-muted-foreground">生成中…</div>
          ) : null}
        </div>

        <div className="mt-4 flex items-center gap-2 border-t border-border pt-4">
          <Input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') send()
            }}
            placeholder="输入内容，回车发送…"
            aria-label="输入内容"
          />
          <Button variant="brand" onClick={send} disabled={pending}>
            <Send className="size-4" />
            发送
          </Button>
          <Button variant="ghost" size="icon" aria-label="清空对话" onClick={() => setTurns([])}>
            <RotateCcw className="size-4" />
          </Button>
        </div>
      </Card>
    </div>
  )
}

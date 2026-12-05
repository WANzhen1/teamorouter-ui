import { createFileRoute, Link } from '@tanstack/react-router'
import { useMemo, useState } from 'react'
import { Check, Copy, KeyRound, Plus, Trash2, Wallet } from 'lucide-react'
import { TabsIndicator, TabsList, TabsRoot, TabsTrigger } from '@/components/ui/tabs'
import { Button } from '@/components/ui/button'
import { Card } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Modal } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'

type DashboardSearch = { tab?: string; topup?: number }

export const Route = createFileRoute('/dashboard')({
  validateSearch: (search: Record<string, unknown>): DashboardSearch => ({
    tab: typeof search.tab === 'string' ? search.tab : undefined,
    topup: typeof search.topup === 'number' ? search.topup : undefined,
  }),
  component: DashboardPage,
})

interface ApiKey {
  id: string
  name: string
  masked: string
  createdAt: string
  lastUsed: string
}

const INITIAL_KEYS: ApiKey[] = [
  {
    id: 'k1',
    name: '生产环境',
    masked: 'sk-teamo-****-9f2a',
    createdAt: '2026-11-02',
    lastUsed: '2 分钟前',
  },
  {
    id: 'k2',
    name: '本地开发',
    masked: 'sk-teamo-****-31c7',
    createdAt: '2026-11-18',
    lastUsed: '3 小时前',
  },
]

const USAGE = [
  { date: '12-05', tokens: '1.95T', cost: '$412.30' },
  { date: '12-04', tokens: '2.17T', cost: '$468.05' },
  { date: '12-03', tokens: '1.82T', cost: '$389.71' },
  { date: '12-02', tokens: '1.64T', cost: '$351.28' },
  { date: '12-01', tokens: '1.71T', cost: '$366.90' },
]

const TOPUP_OPTIONS = [10, 50, 100, 500]

function DashboardPage() {
  const search = Route.useSearch()
  const [tab, setTab] = useState(search.tab ?? 'api-keys')
  const [keys, setKeys] = useState<ApiKey[]>(INITIAL_KEYS)
  const [newKeyName, setNewKeyName] = useState('')
  const [createOpen, setCreateOpen] = useState(false)
  const [topupOpen, setTopupOpen] = useState(Boolean(search.topup))
  const [copiedId, setCopiedId] = useState<string | null>(null)
  const [amount, setAmount] = useState(50)

  const balance = 128.4
  const totalUsed = useMemo(
    () => USAGE.reduce((acc, u) => acc + Number(u.cost.replace('$', '')), 0),
    [],
  )

  function createKey() {
    const name = newKeyName.trim() || `密钥 ${keys.length + 1}`
    const suffix = Math.random().toString(16).slice(2, 6)
    setKeys((prev) => [
      { id: `k${Date.now()}`, name, masked: `sk-teamo-****-${suffix}`, createdAt: '2026-12-05', lastUsed: '从未' },
      ...prev,
    ])
    setNewKeyName('')
    setCreateOpen(false)
  }

  function removeKey(id: string) {
    setKeys((prev) => prev.filter((k) => k.id !== id))
  }

  async function copyMasked(id: string, value: string) {
    try {
      await navigator.clipboard.writeText(value)
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 1500)
    } catch {
      setCopiedId(null)
    }
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight sm:text-3xl">控制台</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            演示界面 · 数据为示例，实际账户数据请登录原站查看
          </p>
        </div>
        <Button variant="outline" size="sm" render={<Link to="/docs" />}>
          查看 API 文档
        </Button>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        <Card className="p-5">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <Wallet className="size-3.5" />
            钱包余额
          </div>
          <div className="mt-2 text-2xl font-semibold tabular-nums">${balance.toFixed(2)}</div>
          <Button variant="brand" size="sm" className="mt-4" onClick={() => setTopupOpen(true)}>
            购买额度
          </Button>
        </Card>
        <Card className="p-5">
          <div className="text-xs text-muted-foreground">近 5 日消费</div>
          <div className="mt-2 text-2xl font-semibold tabular-nums">${totalUsed.toFixed(2)}</div>
          <p className="mt-4 text-xs text-muted-foreground">美元计费 · 无最低消费</p>
        </Card>
        <Card className="p-5">
          <div className="text-xs text-muted-foreground">API Key</div>
          <div className="mt-2 text-2xl font-semibold tabular-nums">{keys.length}</div>
          <p className="mt-4 text-xs text-muted-foreground">每个 Key 可独立限流与统计</p>
        </Card>
      </div>

      <TabsRoot value={tab} onValueChange={(v) => setTab(v as string)} className="mt-8">
        <TabsList>
          <TabsTrigger value="api-keys">API Key</TabsTrigger>
          <TabsTrigger value="balance">钱包</TabsTrigger>
          <TabsTrigger value="usage">用量</TabsTrigger>
          <TabsIndicator />
        </TabsList>
      </TabsRoot>

      {tab === 'api-keys' ? (
        <div className="mt-6">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-medium">API Key</h2>
            <Button variant="brand" size="sm" onClick={() => setCreateOpen(true)}>
              <Plus className="size-3.5" />
              创建密钥
            </Button>
          </div>
          <div className="mt-4 overflow-hidden rounded-lg border border-border">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="border-b border-border bg-secondary/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">名称</th>
                  <th className="px-4 py-3 text-left font-medium">密钥</th>
                  <th className="px-4 py-3 text-left font-medium">创建时间</th>
                  <th className="px-4 py-3 text-left font-medium">最近使用</th>
                  <th className="px-4 py-3 text-right font-medium">操作</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {keys.map((k) => (
                  <tr key={k.id} className="hover:bg-accent/30">
                    <td className="px-4 py-3 font-medium">{k.name}</td>
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-2">
                        <code className="font-mono text-xs text-muted-foreground">{k.masked}</code>
                        <Button
                          variant="ghost"
                          size="icon"
                          className="size-7"
                          aria-label="复制密钥"
                          onClick={() => copyMasked(k.id, k.masked)}
                        >
                          {copiedId === k.id ? (
                            <Check className="size-3.5 text-emerald-400" />
                          ) : (
                            <Copy className="size-3.5" />
                          )}
                        </Button>
                      </div>
                    </td>
                    <td className="px-4 py-3 tabular-nums text-muted-foreground">{k.createdAt}</td>
                    <td className="px-4 py-3 text-muted-foreground">{k.lastUsed}</td>
                    <td className="px-4 py-3 text-right">
                      <Button
                        variant="ghost"
                        size="icon"
                        className="size-7 text-rose-400 hover:text-rose-400"
                        aria-label="删除密钥"
                        onClick={() => removeKey(k.id)}
                      >
                        <Trash2 className="size-3.5" />
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-xs text-muted-foreground">
            密钥仅在创建时完整显示一次，请妥善保管、不要提交到代码仓库。
          </p>
        </div>
      ) : null}

      {tab === 'balance' ? (
        <div className="mt-6">
          <Card className="p-6">
            <h2 className="text-base font-medium">钱包余额</h2>
            <div className="mt-3 text-3xl font-semibold tabular-nums">${balance.toFixed(2)}</div>
            <p className="mt-2 text-sm text-muted-foreground">
              美元计费 · 无最低消费 · 随时充值 · 支持支付宝 · USDT 付款
            </p>
            <Button variant="brand" className="mt-5" onClick={() => setTopupOpen(true)}>
              购买额度
            </Button>
          </Card>
          <Card className="mt-4 p-6">
            <h3 className="text-base font-medium">购买记录</h3>
            <p className="mt-2 text-sm text-muted-foreground">暂无购买记录。</p>
          </Card>
        </div>
      ) : null}

      {tab === 'usage' ? (
        <div className="mt-6">
          <div className="overflow-hidden rounded-lg border border-border">
            <table className="w-full text-sm">
              <thead className="border-b border-border bg-secondary/50">
                <tr>
                  <th className="px-4 py-3 text-left font-medium">日期</th>
                  <th className="px-4 py-3 text-right font-medium">Token 用量</th>
                  <th className="px-4 py-3 text-right font-medium">消费</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border/50">
                {USAGE.map((u) => (
                  <tr key={u.date} className="hover:bg-accent/30">
                    <td className="px-4 py-3 tabular-nums">{u.date}</td>
                    <td className="px-4 py-3 text-right tabular-nums text-muted-foreground">
                      {u.tokens}
                    </td>
                    <td className="px-4 py-3 text-right tabular-nums text-[#fd924f]">{u.cost}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      ) : null}

      <Modal
        open={createOpen}
        onOpenChange={setCreateOpen}
        title="创建 API Key"
        description="为密钥起一个名字，方便在账单中区分用途。"
      >
        <div className="space-y-4">
          <div>
            <label htmlFor="key-name" className="mb-1.5 block text-sm font-medium">
              名称
            </label>
            <Input
              id="key-name"
              value={newKeyName}
              onChange={(e) => setNewKeyName(e.target.value)}
              placeholder="例如：生产环境"
            />
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              取消
            </Button>
            <Button variant="brand" onClick={createKey}>
              <KeyRound className="size-3.5" />
              创建
            </Button>
          </div>
        </div>
      </Modal>

      <Modal
        open={topupOpen}
        onOpenChange={setTopupOpen}
        title="购买额度"
        description="美元余额长期有效，随用随扣。"
      >
        <div className="space-y-4">
          <div className="grid grid-cols-4 gap-2">
            {TOPUP_OPTIONS.map((v) => (
              <button
                key={v}
                type="button"
                onClick={() => setAmount(v)}
                aria-pressed={amount === v}
                className={`rounded-md border py-2 text-sm tabular-nums transition-colors ${
                  amount === v
                    ? 'border-[#fd924f] bg-[#fd924f]/10 text-[#fd924f]'
                    : 'border-border hover:bg-accent'
                }`}
              >
                ${v}
              </button>
            ))}
          </div>
          <div>
            <label htmlFor="amount" className="mb-1.5 block text-sm font-medium">
              自定义金额（USD）
            </label>
            <Input
              id="amount"
              type="number"
              min={1}
              value={amount}
              onChange={(e) => setAmount(Number(e.target.value) || 0)}
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {['支付宝', '微信', '银行卡', 'USDT', 'USDC'].map((m) => (
              <Badge key={m} variant="secondary">
                {m}
              </Badge>
            ))}
          </div>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setTopupOpen(false)}>
              取消
            </Button>
            <Button variant="brand" onClick={() => setTopupOpen(false)}>
              前往支付 ${amount}
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  )
}

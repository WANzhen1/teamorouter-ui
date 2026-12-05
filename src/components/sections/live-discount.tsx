import { useMemo, useState } from 'react'
import { PRICE_ROWS } from '@/data/pricing'
import {
  SearchIcon,
  VendorAnthropic,
  VendorDeepseek,
  VendorGlm,
  ModelGpt,
  ModelGemini,
  LiveEmptyIcon,
} from '@/components/icons'

type Prov = 'OpenAI' | 'Anthropic' | 'Google' | 'DeepSeek' | 'GLM'

const MODELS: Array<{ name: string; prov: Prov }> = [
  { name: 'GPT-5.6 Sol', prov: 'OpenAI' },
  { name: 'GPT-5.6 Terra', prov: 'OpenAI' },
  { name: 'GPT-5.6 Luna', prov: 'OpenAI' },
  { name: 'GPT-5.5', prov: 'OpenAI' },
  { name: 'GPT-5.4', prov: 'OpenAI' },
  { name: 'GPT-5.4-Mini', prov: 'OpenAI' },
  { name: 'GPT Image 2', prov: 'OpenAI' },
  { name: 'Claude Opus 5', prov: 'Anthropic' },
  { name: 'Claude Fable 5', prov: 'Anthropic' },
  { name: 'Claude Opus 4.8', prov: 'Anthropic' },
  { name: 'Claude Opus 4.7', prov: 'Anthropic' },
  { name: 'Claude Opus 4.6', prov: 'Anthropic' },
  { name: 'Claude Sonnet 5', prov: 'Anthropic' },
  { name: 'Claude Sonnet 4.6', prov: 'Anthropic' },
  { name: 'Claude Haiku 4.5', prov: 'Anthropic' },
  { name: 'Gemini 3.6 Flash', prov: 'Google' },
  { name: 'Gemini 3.5 Flash Lite', prov: 'Google' },
  { name: 'Gemini 3.1 Pro Preview', prov: 'Google' },
  { name: 'Gemini 3.5 Flash', prov: 'Google' },
  { name: 'DeepSeek V4 Pro', prov: 'DeepSeek' },
  { name: 'DeepSeek V4 Flash', prov: 'DeepSeek' },
  { name: 'GLM-5.2', prov: 'GLM' },
]

const CHIPS: Array<{ key: string; label: string; color?: string }> = [
  { key: 'all', label: '精选' },
  { key: 'OpenAI', label: 'OpenAI', color: '#0b0a08' },
  { key: 'Anthropic', label: 'Anthropic', color: '#d97757' },
  { key: 'Google', label: 'Google', color: '#4285f4' },
  { key: 'DeepSeek', label: 'DeepSeek', color: '#4d6bfe' },
  { key: 'GLM', label: 'GLM', color: '#3859ff' },
]

function iconFor(prov: Prov) {
  switch (prov) {
    case 'OpenAI':
      return ModelGpt
    case 'Anthropic':
      return VendorAnthropic
    case 'Google':
      return ModelGemini
    case 'DeepSeek':
      return VendorDeepseek
    case 'GLM':
      return VendorGlm
  }
}

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

/** Deterministic 48-hour hourly discount series for one model. */
function seriesFor(name: string) {
  let seed = hash(name)
  const out: number[] = []
  let v = 0.55 + (seed % 30) / 100
  for (let i = 0; i < 48; i++) {
    seed = (Math.imul(seed, 1103515245) + 12345) >>> 0
    const drift = ((seed % 1000) / 1000 - 0.5) * 0.06
    v = Math.min(0.95, Math.max(0.08, v + drift))
    out.push(v)
  }
  return out
}

function fmtDiscount(v: number) {
  const zhe = v * 10
  return `${zhe >= 9.95 ? '10' : zhe.toFixed(zhe < 2 ? 1 : 1)} 折`
}

function fmtPct(v: number) {
  return `${Math.round((1 - v) * 100)}% off`
}

function money(n: number) {
  if (!Number.isFinite(n)) return '—'
  return `$${n >= 1 ? n.toFixed(2).replace(/0$/, '') : n.toFixed(3)}`
}

function parsePrice(s: string) {
  const m = /([\d.]+)/.exec(s)
  return m ? Number(m[1]) : NaN
}

export function LiveDiscount() {
  const [prov, setProv] = useState('all')
  const [q, setQ] = useState('')
  const [active, setActive] = useState(MODELS[0].name)

  const list = useMemo(
    () =>
      MODELS.filter((m) => (prov === 'all' ? true : m.prov === prov)).filter((m) =>
        m.name.toLowerCase().includes(q.trim().toLowerCase()),
      ),
    [prov, q],
  )

  const current = MODELS.find((m) => m.name === active) ?? MODELS[0]
  const series = useMemo(() => seriesFor(current.name), [current.name])

  const now = series[series.length - 1]
  const avg = series.reduce((a, b) => a + b, 0) / series.length
  const min = Math.min(...series)

  const row =
    PRICE_ROWS.find((r) => r.name.toLowerCase() === current.name.toLowerCase()) ??
    PRICE_ROWS.find((r) =>
      r.name.toLowerCase().includes(current.name.toLowerCase().split(' ')[0].toLowerCase()),
    )
  const baseIn = row ? parsePrice(row.inOff.main) : NaN
  const baseOut = row ? parsePrice(row.outOff.main) : NaN
  const baseCache = row?.inOff.cache ? parsePrice(row.inOff.cache) : NaN

  const W = 760
  const H = 210
  const max = Math.max(...series) * 1.06
  const minY = Math.min(...series) * 0.94
  const x = (i: number) => (i / (series.length - 1)) * W
  const y = (v: number) => H - ((v - minY) / (max - minY)) * (H - 10) - 5
  const line = series.map((v, i) => `${i === 0 ? 'M' : 'L'} ${x(i).toFixed(1)} ${y(v).toFixed(1)}`).join(' ')
  const area = `${line} L ${W} ${H} L 0 ${H} Z`

  return (
    <section aria-label="实时折扣" className="live" id="live">
      <div className="sec-head">
        <h2 className="sec-title">
          <span>实时折扣</span>
        </h2>
        <p className="sec-sub">
          折扣随上游成本按小时浮动，数据实时更新；每次调用按请求时的实时折扣结算。
        </p>
      </div>

      <div className="live-controls">
        <div aria-label="按提供商筛选" className="live-filters" role="group">
          {CHIPS.map((c) => (
            <button
              key={c.key}
              className={prov === c.key ? 'lf-chip is-active' : 'lf-chip'}
              data-prov={c.key}
              type="button"
              onClick={() => setProv(c.key)}
            >
              {c.color ? <ChipIcon prov={c.key} color={c.color} /> : null}
              {c.label}
            </button>
          ))}
        </div>
        <label className="live-search">
          <SearchIcon />
          <input
            aria-label="搜索模型"
            autoComplete="off"
            id="liveSearch"
            placeholder="搜索模型…"
            type="search"
            value={q}
            onChange={(e) => setQ(e.target.value)}
          />
        </label>
      </div>

      <div className="live-panel">
        <div aria-label="选择模型" className="live-models" id="liveModels" role="listbox">
          {list.map((m) => {
            const Icon = iconFor(m.prov)
            const on = m.name === current.name
            return (
              <button
                key={m.name}
                className={on ? 'lm-pill is-on' : 'lm-pill'}
                data-name={m.name}
                data-prov={m.prov}
                type="button"
                onClick={() => setActive(m.name)}
              >
                <Icon />
                <span className="nm">{m.name}</span>
                <b className="cur">{on ? fmtDiscount(seriesFor(m.name).at(-1) ?? 0) : '—'}</b>
              </button>
            )
          })}
        </div>

        <div className="live-chart">
          {list.length === 0 ? (
            <div className="live-empty" id="liveEmpty" role="status" style={{ display: 'grid' }}>
              <LiveEmptyIcon />
              <b>未找到匹配的模型</b>
              <small>换个关键词，或点上方「全部」清除筛选</small>
            </div>
          ) : null}

          <div className="lc2-head">
            <div className="lc2-stats">
              <div className="st">
                <span className="k">当前折扣</span>
                <b id="lcNow">{fmtDiscount(now)}</b>
              </div>
              <div className="st">
                <span className="k">48h 平均</span>
                <b id="lcAvg">{fmtDiscount(avg)}</b>
              </div>
              <div className="st">
                <span className="k">48h 最低</span>
                <b id="lcMin">{fmtDiscount(min)}</b>
              </div>
              <div className="st">
                <span className="k">折后输入</span>
                <b id="lcPrice">{money(baseIn * now)}</b>
              </div>
              <div className="st">
                <span className="k">折后输出</span>
                <b id="lcOut">{money(baseOut * now)}</b>
              </div>
              <div className="st">
                <span className="k">折后缓存</span>
                <b id="lcCache">{money(baseCache * now)}</b>
              </div>
            </div>
          </div>

          <div className="lc2-px" id="lcPx">
            <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
              <defs>
                <linearGradient id="lcFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="#f97316" stopOpacity="0.28" />
                  <stop offset="1" stopColor="#f97316" stopOpacity="0" />
                </linearGradient>
              </defs>
              {[0.2, 0.4, 0.6, 0.8].map((p) => (
                <line
                  key={p}
                  x1="0"
                  x2={W}
                  y1={H * p}
                  y2={H * p}
                  stroke="currentColor"
                  strokeOpacity="0.16"
                  strokeDasharray="3 5"
                />
              ))}
              <path d={area} fill="url(#lcFill)" />
              <path d={line} fill="none" stroke="#f97316" strokeWidth="2" />
              <circle cx={x(series.length - 1)} cy={y(now)} r="4" fill="#f97316" />
            </svg>
            <span className="lc2-tip" id="lcTip" />
          </div>

          <div aria-hidden="true" className="lc2-axis" id="lcAxis">
            <span style={{ left: '0%' }}>48h前</span>
            <span style={{ left: '25%' }}>36h</span>
            <span style={{ left: '50%' }}>24h</span>
            <span style={{ left: '75%' }}>12h</span>
            <span style={{ left: '100%' }}>现在</span>
          </div>

          <p className="lc2-note">近 48 小时 · 每小时更新</p>
        </div>
      </div>
    </section>
  )
}

function ChipIcon({ prov, color }: { prov: string; color: string }) {
  const Icon = iconFor(prov as Prov)
  return (
    <span className="lg" style={{ color } as React.CSSProperties}>
      <Icon />
    </span>
  )
}

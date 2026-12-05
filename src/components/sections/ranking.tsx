import {
  AgentClaudeCode,
  AgentCodex,
  ModelClaude,
  ModelGemini,
  ModelGpt,
  VendorDeepseek,
  VendorGlm,
} from '@/components/icons'

const AGENTS = [
  { name: 'Claude Code', sub: 'Anthropic CLI', tokens: '118.4B', delta: '+12.6%', up: true, Icon: AgentClaudeCode },
  { name: 'Codex', sub: 'OpenAI CLI', tokens: '96.1B', delta: '+9.4%', up: true, Icon: AgentCodex },
  { name: 'CC Switch', sub: 'Community', tokens: '58.7B', delta: '+4.1%', up: true, Icon: null },
  { name: 'OpenClaw', sub: 'Open source', tokens: '41.2B', delta: '-1.8%', up: false, Icon: null },
  { name: 'Cursor', sub: 'IDE', tokens: '32.5B', delta: '+2.2%', up: true, Icon: null },
]

const MODELS = [
  { name: 'GPT-6.2 Astra', sub: 'OpenAI', tokens: '84.2B', delta: '+6.5%', up: true, Icon: ModelGpt },
  { name: 'Claude Fable 5.2', sub: 'Anthropic', tokens: '72.9B', delta: '+8.8%', up: true, Icon: ModelClaude },
  { name: 'Gemini 4 Neon', sub: 'Google', tokens: '61.3B', delta: '+15.2%', up: true, Icon: ModelGemini },
  { name: 'DeepSeek V4.1', sub: 'DeepSeek', tokens: '48.6B', delta: '+3.4%', up: true, Icon: VendorDeepseek },
  { name: 'GLM-5.3', sub: 'Zhipu', tokens: '27.4B', delta: '-0.9%', up: false, Icon: VendorGlm },
]

const DAYS = 30
const STACK = ['#f4a261', '#e76f51', '#2a9d8f', '#264653']

function hash(s: string) {
  let h = 2166136261
  for (let i = 0; i < s.length; i++) {
    h ^= s.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

const BARS = Array.from({ length: DAYS }, (_, i) => {
  const seed = hash(`bar-${i}`)
  const total = 180 + (seed % 90) + i * 2.4
  const parts = [0.34, 0.27, 0.22, 0.17].map((p, k) => total * p * (0.85 + ((seed >> (k * 3)) % 30) / 100))
  return parts
})

const MAX = Math.max(...BARS.map((p) => p.reduce((a, b) => a + b, 0))) * 1.12

export function Ranking() {
  const W = 760
  const H = 230
  const gap = 4
  const bw = W / DAYS - gap

  return (
    <section aria-label="使用排行榜" className="ranking" id="ranking">
      <div className="sec-head">
        <h2 className="sec-title">
          <span>使用排行榜</span>
        </h2>
        <p className="sec-sub">每日零点刷新</p>
      </div>

      <div className="rank-wrap">
        <div className="lb-usage">
          <div className="lb-uhd">
            <div className="lb-uhd-tx">
              <h3>模型使用量</h3>
              <p>每日经 TeamoRouter 路由的 token 总量</p>
            </div>
            <div className="lb-uhd-n">
              <b>354.3B</b>
              <i>tokens</i>
              <span className="lb-tr up">
                ↗ 11.0% <em>较昨日</em>
              </span>
            </div>
          </div>

          <div className="lb-chart">
            <div aria-hidden="true" className="lb-y">
              <span>450B</span>
              <span>300B</span>
              <span>150B</span>
              <span>0B</span>
            </div>
            <div
              aria-label="近 30 日每日路由 token 总量堆叠柱状图"
              className="lb-plot"
              id="lbPlot"
              role="img"
            >
              <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" aria-hidden="true">
                {BARS.map((parts, i) => {
                  let acc = 0
                  return (
                    <g key={i}>
                      {parts.map((v, k) => {
                        const h = (v / MAX) * H
                        const yPos = H - acc - h
                        acc += h
                        return (
                          <rect
                            key={k}
                            x={i * (bw + gap)}
                            y={yPos}
                            width={bw}
                            height={Math.max(h - 1, 0)}
                            fill={STACK[k]}
                            rx="1"
                            opacity={k === 0 ? 0.95 : 0.8}
                          />
                        )
                      })}
                    </g>
                  )
                })}
              </svg>
            </div>
            <div aria-hidden="true" className="lb-x" id="lbX">
              <span style={{ left: '2%' }}>30天前</span>
              <span style={{ left: '36%' }}>20天前</span>
              <span style={{ left: '68%' }}>10天前</span>
              <span style={{ left: '96%' }}>今天</span>
            </div>
          </div>
        </div>

        <div className="lb-boards">
          <Board title="Agent 排行榜" sub="按客户端周调用量排名 · 趋势为周环比" rows={AGENTS} />
          <Board title="模型排行榜" sub="按模型周调用量排名 · 趋势为周环比" rows={MODELS} />
        </div>
      </div>
    </section>
  )
}

type BoardRow = {
  name: string
  sub: string
  tokens: string
  delta: string
  up: boolean
  Icon: ((props: React.SVGProps<SVGSVGElement>) => React.ReactElement) | null
}

function Board({ title, sub, rows }: { title: string; sub: string; rows: BoardRow[] }) {
  return (
    <div className="lb-board">
      <h3>{title}</h3>
      <p>{sub}</p>
      <ul className="lb-list">
        {rows.map((r, i) => {
          const Icon = r.Icon
          return (
            <li className="lb-row" key={r.name}>
              <span className="lb-rk">{i + 1}.</span>
              <span className="lb-ic">{Icon ? <Icon /> : null}</span>
              <span className="lb-tx">
                <b>{r.name}</b>
                <small>{r.sub}</small>
              </span>
              <span className="lb-val">
                <b>
                  <i className="lb-dot" />
                  {r.tokens}
                </b>
                <i style={{ display: 'none' }}>tokens</i>
                <span className={r.up ? 'lb-tr up' : 'lb-tr down'}>{r.delta}</span>
              </span>
            </li>
          )
        })}
      </ul>
    </div>
  )
}

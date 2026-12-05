import { useMemo, useState } from 'react'
import {
  SubLinkArrow,
  VendorGoogle,
  ModelGemini,
  VendorAnthropic,
  ModelGpt,
  VendorDeepseek,
  VendorMoonshot,
  VendorXai,
  VendorTypeSafe,
  VendorQwen,
  VendorGlm,
  VendorBytedance,
  VendorMidjourney,
  VendorMinimax,
  VendorTencent,
  VendorXiaomi,
  SearchIcon,
  EntStripArrow,
  ToggleLogoA,
  ToggleLogoB,
  ToggleLogoC,
  ToggleLogoD
} from '@/components/icons'
import { FEATURED_CARDS, PRICE_ROWS, type PriceRow } from '@/data/pricing'

const VENDOR_ICON: Record<string, typeof VendorAnthropic> = {
  openai: ModelGpt,
  anthropic: VendorAnthropic,
  google: ModelGemini,
  deepseek: VendorDeepseek,
  moonshot: VendorMoonshot,
  xai: VendorXai,
  typesafe: VendorTypeSafe,
  qwen: VendorQwen,
  zhipu: VendorGlm,
  bytedance: VendorBytedance,
  midjourney: VendorMidjourney,
  minimax: VendorMinimax,
  tencent: VendorTencent,
  xiaomi: VendorXiaomi,
}

function PriceCellView({ cell }: { cell: { main: string; cache: string | null } }) {
  return (
    <>
      {cell.main}
      {cell.cache ? <small className="cache">{cell.cache}</small> : null}
    </>
  )
}

function PriceTableRow({ row }: { row: PriceRow }) {
  const Icon = VENDOR_ICON[row.vendor] ?? VendorAnthropic
  return (
    <tr data-model-id={row.modelId} data-model-name={row.name} data-vendor={row.vendor}>
      <td className="model">
        <span className="ent">
          <span className="ent-logo">
            <span className="mono-logo" aria-hidden="true">
              {row.mono}
            </span>
          </span>
          <span className="ent-txt">
            <span className="ent-name-row">
              <a className="ent-link" href={row.href}>
                <span className="ent-name">{row.name}</span>
              </a>
            </span>
            <span className="ent-meta">
              <span className="ent-sub">{row.sub}</span>
              <span className="cmp-ctx">{row.cmpCtx}</span>
            </span>
          </span>
        </span>
      </td>
      <td className="ctx">{row.ctx}</td>
      <td className="off">
        <PriceCellView cell={row.inOff} />
      </td>
      <td className="off">
        <PriceCellView cell={row.outOff} />
      </td>
      <td className="tr">
        <PriceCellView cell={row.inTr} />
      </td>
      <td className="tr">
        <PriceCellView cell={row.outTr} />
      </td>
      <td className="rts">
        <span className="rts-wrap">
          <Icon />
        </span>
      </td>
      <td className="sla">
        <span className="sla-v">—</span>
        <span className="sla-strip" hidden />
      </td>
    </tr>
  )
}

function FeaturedCardView({ card }: { card: (typeof FEATURED_CARDS)[number] }) {
  const Icon = VENDOR_ICON[card.vendor] ?? VendorAnthropic
  return (
    <article
      className="pf-card"
      data-model-id={card.modelId}
      data-vendor={card.vendor}
      data-quickstart-card="true"
      role="button"
      tabIndex={0}
      data-live="true"
      id={`pricing-model-${card.modelId}`}
      data-region-locked="false"
    >
      <header className="pf-hd">
        <Icon />
        <span className="pf-tx">
          <a className="pf-name-link" href={card.href ?? '#'}>
            <b className="pf-name">{card.name}</b>
          </a>
          <small className="pf-sub">{card.sub}</small>
        </span>
        <span className="pf-disc is-linkable">{card.disc}</span>
      </header>
      <div className="pf-prices">
        <div className="pf-col">
          <span className="pf-cap">输入 / 1M Tokens</span>
          <span className="pf-off">{card.input.off}</span>
          <b className="pf-now">{card.input.now}</b>
        </div>
        <div className="pf-col">
          <span className="pf-cap">输出 / 1M Tokens</span>
          <span className="pf-off">{card.output.off}</span>
          <b className="pf-now">{card.output.now}</b>
        </div>
      </div>
      <div className="pf-acts">
        <button type="button" className="pf-act pf-act-full" data-act="quickstart" data-act-model={card.modelId}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M7 7h10v10" />
            <path d="M7 17 17 7" />
          </svg>
          快速接入
        </button>
      </div>
    </article>
  )
}

export function Pricing() {
  const [vendor, setVendor] = useState<string>('featured')
  const [query, setQuery] = useState('')
  const [open, setOpen] = useState(false)

  const rows = useMemo(() => {
    const q = query.trim().toLowerCase()
    return PRICE_ROWS.filter((row) => {
      if (vendor !== 'featured' && row.vendor !== vendor) return false
      if (!q) return true
      return (
        row.name.toLowerCase().includes(q) ||
        row.sub.toLowerCase().includes(q) ||
        row.modelId.toLowerCase().includes(q)
      )
    })
  }, [vendor, query])

  return (
    <section aria-label="实时价格" className="pricing" id="pricing">
    <div className="sec-head">
      <h2 className="sec-title">
        <span>实时价格 · 低至 1 折</span>
      </h2>
      <p className="sec-sub">
        <span>价格实时更新，折扣随上游成本波动；每次调用按请求时的实时折扣结算。</span>
        <span style={{ display: "block", marginTop: "2px" }}>价格单位：USD / 1M Tokens。</span>
        <a className="sub-link" href="#live">
          <span>查看实时折扣曲线</span>
          <SubLinkArrow />
        </a>
      </p>
    </div>
    <div className="price-featured">
      {FEATURED_CARDS.map((c) => (
        <FeaturedCardView key={c.modelId} card={c} />
      ))}
    </div>
    <div className="price-all" id="priceAll" hidden={!open}>
      <div aria-label="按厂商筛选" className="live-filters price-filters" role="group">
        <div className="pf-chips">
          <button className={vendor === "featured" ? "lf-chip is-active" : "lf-chip"} data-vend="featured" type="button" onClick={() => setVendor("featured")}>精选</button>
          <button className={vendor === "openai" ? "lf-chip is-active" : "lf-chip"} data-vend="openai" type="button" onClick={() => setVendor("openai")}>
            <ModelGpt />
            OpenAI
          </button>
          <button className={vendor === "anthropic" ? "lf-chip is-active" : "lf-chip"} data-vend="anthropic" type="button" onClick={() => setVendor("anthropic")}>
            <VendorAnthropic />
            Anthropic
          </button>
          <button className={vendor === "google" ? "lf-chip is-active" : "lf-chip"} data-vend="google" type="button" onClick={() => setVendor("google")}>
            <ModelGemini />
            Google
          </button>
          <button className={vendor === "deepseek" ? "lf-chip is-active" : "lf-chip"} data-vend="deepseek" type="button" onClick={() => setVendor("deepseek")}>
            <VendorDeepseek />
            DeepSeek
          </button>
          <button className={vendor === "moonshot" ? "lf-chip is-active" : "lf-chip"} data-vend="moonshot" type="button" onClick={() => setVendor("moonshot")}>
            <VendorMoonshot />
            Moonshot
          </button>
          <button className={vendor === "xai" ? "lf-chip is-active" : "lf-chip"} data-vend="xai" type="button" onClick={() => setVendor("xai")}>
            <VendorXai />
            Xai
          </button>
          <button className={vendor === "typesafe" ? "lf-chip is-active" : "lf-chip"} data-vend="typesafe" type="button" onClick={() => setVendor("typesafe")}>
            <VendorTypeSafe />
            TypeSafe
          </button>
          <button className={vendor === "qwen" ? "lf-chip is-active" : "lf-chip"} data-vend="qwen" type="button" onClick={() => setVendor("qwen")}>
            <VendorQwen />
            Qwen
          </button>
          <button className={vendor === "zhipu" ? "lf-chip is-active" : "lf-chip"} data-vend="zhipu" type="button" onClick={() => setVendor("zhipu")}>
            <VendorGlm />
            GLM
          </button>
          <button className={vendor === "bytedance" ? "lf-chip is-active" : "lf-chip"} data-vend="bytedance" type="button" onClick={() => setVendor("bytedance")}>
            <VendorBytedance />
            Bytedance
          </button>
          <button className={vendor === "midjourney" ? "lf-chip is-active" : "lf-chip"} data-vend="midjourney" type="button" onClick={() => setVendor("midjourney")}>
            <VendorMidjourney />
            Midjourney
          </button>
          <button className={vendor === "minimax" ? "lf-chip is-active" : "lf-chip"} data-vend="minimax" type="button" onClick={() => setVendor("minimax")}>
            <VendorMinimax />
            Minimax
          </button>
          <button className={vendor === "tencent" ? "lf-chip is-active" : "lf-chip"} data-vend="tencent" type="button" onClick={() => setVendor("tencent")}>
            <VendorTencent />
            Tencent
          </button>
          <button className={vendor === "xiaomi" ? "lf-chip is-active" : "lf-chip"} data-vend="xiaomi" type="button" onClick={() => setVendor("xiaomi")}>
            <VendorXiaomi />
            Xiaomi
          </button>
        </div>
        <label className="pf-search">
          <SearchIcon />
          <input aria-label="搜索模型" autoComplete="off" id="priceSearch" placeholder="搜索模型" type="search" value={query} onChange={(e) => setQuery(e.target.value)} />
        </label>
      </div>
      <div className="table-wrap">
        <div className="table-rel">
          <div aria-hidden="true" className={open ? "tr-band in" : "tr-band"}>
            <span className="tr-sheen" />
          </div>
          <p className="pf-empty" hidden={rows.length > 0} id="priceEmpty">没有匹配的模型，换个关键词试试</p>
          <table className="price-table">
            <colgroup>
              <col style={{ width: "12%" }} />
              <col style={{ width: "12%" }} />
              <col style={{ width: "10%" }} />
              <col style={{ width: "10%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "14%" }} />
              <col style={{ width: "9%" }} />
              <col style={{ width: "19%" }} />
            </colgroup>
            <thead>
              <tr>
                <th>模型</th>
                <th>上下文</th>
                <th>输入（官方价）</th>
                <th>输出（官方价）</th>
                <th className="tr">输入（TeamoRouter）</th>
                <th className="tr">输出（TeamoRouter）</th>
                <th>供应商</th>
                <th>可用率（SLA）</th>
              </tr>
            </thead>
            <tbody>
    {rows.map((row) => (
                <PriceTableRow key={row.modelId} row={row} />
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
    <a className="ent-strip" href="/enterprise#enterprise-pricing">
      <span className="ent-strip-q">企业采购</span>
      <span aria-hidden="true" className="ent-strip-q">·</span>
      <span>获取专属报价与定制折扣</span>
      <EntStripArrow />
    </a>
    <div className="price-toggle-row">
      <button aria-controls="priceAll" aria-expanded={open} className="btn btn-ghost btn-lg-ghost" id="priceToggle" type="button" onClick={() => setOpen((v) => !v)}>
        <span aria-hidden="true" className="pt-logos">
          <span className="pl">
            <VendorGoogle />
          </span>
          <span className="pl">
            <ToggleLogoA />
          </span>
          <span className="pl">
            <ToggleLogoB />
          </span>
          <span className="pl">
            <ToggleLogoC />
          </span>
          <span className="pl">
            <ToggleLogoD />
          </span>
        </span>
        <span className="pt-closed">查看全部模型价格</span>
        <span className="pt-open">收起</span>
      </button>
    </div>
    <section aria-label="生产环境数据" className="statbar" id="stats">
      <div className="statbar-in">
        <div className="sb-i">
          <b>1.95T+</b>
          <span>昨日路由 tokens</span>
        </div>
        <div className="sb-i">
          <b>{">"}99%</b>
          <span>提示缓存命中率</span>
        </div>
        <div className="sb-i">
          <b>99.98%</b>
          <span>路由 SLA</span>
        </div>
        <div className="sb-i">
          <b>小时级</b>
          <span>新模型支持速度</span>
        </div>
      </div>
    </section>
    </section>
  )
}

import { RouteCanvas } from './route-canvas'
import {
  BrandLogo,
  Caret,
  NavPanelsIcon,
  NavClapperIcon,
  PelicanIcon,
  BellIcon,
  GlobeIcon,
  CheckIcon,
  BurgerOpen,
  BurgerClose,
  KeyKnobIcon,
  BuildingIcon,
  ProtoCaret,
  CopyIcon,
  CopiedIcon,
  AgentClaudeCode,
  AgentCodex,
  AgentAntigravity,
  RouteArrow,
  HubLogo,
  ModelClaude,
  ModelGpt,
  ModelGemini,
  CapRouting,
  CapCache,
  CapFallback,
  CapOneBill,
  CapTracking,
  CapNoDowngrade,
  TrustPlus
} from '@/components/icons'

export function HeroStage() {
  return (
      <div className="stage">
        <div aria-hidden="true" className="art-bg" />
        <canvas aria-hidden="true" className="hero-ascii" />
        <div aria-hidden="true" className="hero-flow">
          <span className="b b1" />
          <span className="b b2" />
          <span className="b b3" />
        </div>
        <div aria-hidden="true" className="hero-glow" />
        <nav className="nav-pill">
          <a className="brand" href="/">
            <BrandLogo />
            <span className="brand-name">TeamoRouter</span>
          </a>
          <div className="nav-scrim" />
          <div className="links">
            <div className="nav-sheet-head">
              <span aria-hidden="true" className="nav-grip" />
              <div className="nav-user">
                <span aria-hidden="true" className="nav-user-av" />
                <div className="nav-user-tx">
                  <span className="nav-user-id" />
                  <span className="nav-user-sub">未登录</span>
                </div>
              </div>
            </div>
            <a href="#pricing">
              <span>实时价格</span>
            </a>
            <a href="/models">
              <span>模型广场</span>
            </a>
            <div className="nav-create" data-nav-group="">
              <span className="nav-group-label">训练场</span>
              <button aria-controls="home-ai-tools" aria-expanded="false" className="nav-create-trigger" data-nav-trigger="" type="button">
                <span>训练场</span>
                <Caret />
              </button>
              <div className="nav-create-menu" data-nav-panel="" hidden id="home-ai-tools">
                <a href="/playground">
                  <span aria-hidden="true" className="nci">
                    <NavPanelsIcon />
                  </span>
                  <span className="ncb">
                    <b>
                      <span>文本/图像模型</span>
                    </b>
                  </span>
                </a>
                <a href="/video?from=nav-create">
                  <span aria-hidden="true" className="nci">
                    <NavClapperIcon />
                  </span>
                  <span className="ncb">
                    <b>
                      <span>视频生成</span>
                      <span className="nav-new">新</span>
                    </b>
                  </span>
                </a>
              </div>
            </div>
            <a href="/docs/api-integration">
              <span>API 文档</span>
            </a>
            <a className="nav-download" data-nav="download" href="/download">
              <span>下载客户端</span>
              <span className="nav-tag">免安装配置</span>
            </a>
            <a data-nav="enterprise" href="/enterprise">
              <span>企业解决方案</span>
            </a>
            <a href="/dashboard">
              <span>控制台</span>
            </a>
            <a className="nav-account-referral" hidden href="/share">邀请返现</a>
          </div>
          <div className="actions">
            <a aria-label="鹈鹕测智" className="lang-btn" data-labeled="" data-pelican-entry="" data-unread="false" href="/pelican-benchmark" title="鹈鹕测智">
              <PelicanIcon />
              <span aria-hidden="true" className="pelican-entry-text">测智</span>
            </a>
            <button aria-haspopup="dialog" aria-label="公告 / Announcements" className="lang-btn" data-announcement-bell="" data-unread="false" type="button">
              <BellIcon />
            </button>
            <div className="lang-wrap" id="langWrap">
              <button aria-expanded="false" aria-haspopup="listbox" aria-label="语言 / Language" className="lang-btn" id="langBtn" type="button">
                <GlobeIcon />
              </button>
              <div aria-label="Language" className="lang-menu" role="listbox">
                <button className="lang-opt" data-lang="zh" role="option" type="button">
                  简体中文
                  <CheckIcon />
                </button>
                <button className="lang-opt" data-lang="en" role="option" type="button">
                  English
                  <CheckIcon />
                </button>
                <button className="lang-opt" data-lang="ru" role="option" type="button">
                  Русский
                  <CheckIcon />
                </button>
                <button className="lang-opt" data-lang="id" role="option" type="button">
                  Bahasa Indonesia
                  <CheckIcon />
                </button>
              </div>
            </div>
            <a className="nav-download-btn" data-nav="download" href="/download">
              <span>下载客户端</span>
              <span className="nav-tag">免安装配置</span>
            </a>
            <div className="account-wrap">
              <a className="account" href="/">
                <span aria-hidden="true" className="avatar" />
                <span className="email">1152654747@qq.com</span>
              </a>
              <div className="account-menu" id="homeAccountMenu" role="menu">
                <div className="am-id" />
                <a className="am-item" href="/dashboard" role="menuitem">控制台</a>
                <a className="am-item" data-account-referral="" hidden href="/share" role="menuitem">邀请返现</a>
                <button className="am-item am-out" role="menuitem" type="button">退出登录</button>
              </div>
            </div>
          </div>
          <button aria-expanded="false" aria-label="菜单 / Menu" className="nav-burger" type="button">
            <BurgerOpen />
            <BurgerClose />
          </button>
        </nav>
        <header className="hero t-stagger">
          <div className="hero-eyebrow t-stagger-line">
            <span aria-hidden="true" className="he-dot" />
            <span>全球模型直连 · 低至 1 折</span>
          </div>
          <h1 className="t-stagger-line t-stagger-line--2">
            <span className="hero-ch" style={{ ["--hero-d" as string]: "0ms" } as React.CSSProperties}>专</span><span className="hero-ch" style={{ ["--hero-d" as string]: "40ms" } as React.CSSProperties}>用</span><span className="hero-ch" style={{ ["--hero-d" as string]: "80ms" } as React.CSSProperties}>于</span>
            <span className="grad hero-ch" style={{ ["--hero-d" as string]: "120ms" } as React.CSSProperties}>
              生产环境
            </span>
            <span className="hero-ch" style={{ ["--hero-d" as string]: "280ms" } as React.CSSProperties}>
              的
            </span>
            <br />
            <span className="line2"><span className="hero-ch" style={{ ["--hero-d" as string]: "320ms" } as React.CSSProperties}>统</span><span className="hero-ch" style={{ ["--hero-d" as string]: "360ms" } as React.CSSProperties}>一</span><span className="hero-ch" style={{ ["--hero-d" as string]: "400ms" } as React.CSSProperties}>大</span><span className="hero-ch" style={{ ["--hero-d" as string]: "440ms" } as React.CSSProperties}>模</span><span className="hero-ch" style={{ ["--hero-d" as string]: "480ms" } as React.CSSProperties}>型</span><span className="hero-ch" style={{ ["--hero-d" as string]: "520ms" } as React.CSSProperties}>网</span><span className="hero-ch" style={{ ["--hero-d" as string]: "560ms" } as React.CSSProperties}>关</span></span>
          </h1>
          <div className="cta t-stagger-line t-stagger-line--3">
            <a className="btn btn-primary btn-lg" data-get-key="" href="/dashboard?tab=api-keys">
              <span className="knob">
                <KeyKnobIcon />
              </span>
              <span>获取 API Key</span>
            </a>
            <a className="btn btn-ghost btn-lg-ghost" data-hero-enterprise="" href="/enterprise">
              <BuildingIcon />
              <span>企业解决方案</span>
            </a>
          </div>
          <div className="hero-meta t-stagger-line t-stagger-line--4">
            <div className="hero-baseurl" id="heroBaseurl">
              <button aria-expanded="false" aria-haspopup="listbox" className="hb-proto" type="button">
                <span className="hb-proto-tx">OpenAI 协议</span>
                <ProtoCaret />
              </button>
              <code className="hb-url">
                <span className="scheme">https://</span>
                <span className="host">api.teamorouter.com</span>
                <span className="path">/v1</span>
              </code>
              <button aria-label="复制 Base URL / Copy base URL" className="hb-copy" type="button">
                <CopyIcon />
                <CopiedIcon />
              </button>
              <div aria-label="Base URL" className="hb-menu" role="listbox">
                <div className="hb-menu-label">BASE URL</div>
                <button aria-selected="true" className="hb-opt is-on" data-path="/v1" data-protocol="openai" role="option" type="button">
                  <span>OpenAI 协议</span>
                  <CheckIcon />
                </button>
                <button aria-selected="false" className="hb-opt" data-path="" data-protocol="anthropic" role="option" type="button">
                  <span>Anthropic 协议</span>
                  <CheckIcon />
                </button>
                <button aria-selected="false" className="hb-opt" data-path="" data-protocol="gemini" role="option" type="button">
                  <span>Google 协议</span>
                  <CheckIcon />
                </button>
                <button aria-selected="false" className="hb-opt" data-path="/v1/systemone" data-protocol="typesafe" role="option" type="button">
                  <span>TypeSafe 协议（Jev）</span>
                  <CheckIcon />
                </button>
                <button aria-selected="false" className="hb-opt" data-path="" data-protocol="midjourney" role="option" type="button">
                  <span>MJ 任务协议</span>
                  <CheckIcon />
                </button>
              </div>
            </div>
          </div>
        </header>
        <div aria-label="智能路由" className="hero-lower">
          <div className="route-diagram">
          <RouteCanvas />
            <canvas aria-hidden="true" className="route-canvas" />
            <div className="rd-note" style={{ left: "12%", top: "2%" }}>
              <i aria-hidden="true" />
              <span>全球模型直连</span>
            </div>
            <div className="rd-note" style={{ right: "9%", top: "-2.4%" }}>
              <i aria-hidden="true" />
              <span>AGENT 客户端</span>
            </div>
            <div className="route-srcs">
              <div className="route-node src n-claude" style={{ left: "87.9%", top: "18.5%" }}>
                <AgentClaudeCode />
                <span className="nm">Claude Code</span>
              </div>
              <div className="route-node src n-codex" style={{ left: "89.8%", top: "39.5%" }}>
                <AgentCodex />
                <span className="nm">Codex</span>
              </div>
              <div className="route-node src n-ccswitch" style={{ left: "88.6%", top: "60.5%" }}>
                <img alt="" aria-hidden="true" className="lg" decoding="async" loading="lazy" src="/home-baseten/public/cc-switch.webp" />
                <span className="nm">CC Switch</span>
              </div>
              <div className="route-node src n-antigravity" style={{ left: "88.4%", top: "81.5%" }}>
                <AgentAntigravity />
                <span className="nm">Antigravity</span>
              </div>
            </div>
            <div className="agents-cap">
              <span>已支持 10+ Agent / 客户端</span>
            </div>
            <div className="route-arrow">
              <RouteArrow />
            </div>
            <div className="route-node hub" style={{ left: "50%", top: "50%" }}>
              <span className="hub-core">
                <span aria-hidden="true" className="hub-pulse" />
                <HubLogo />
              </span>
              <ul className="hub-caps">
                <li>
                  <i style={{ '--c': '#fd924f' } as React.CSSProperties} />
                  <span>智能调度</span>
                </li>
              </ul>
            </div>
            <div className="route-arrow">
              <RouteArrow />
            </div>
            <div className="route-models">
              <div className="route-node model n-claude" style={{ left: "10.4%", top: "23.5%" }}>
                <ModelClaude />
                <span className="nm">Claude</span>
              </div>
              <div className="route-node model n-gpt" style={{ left: "9.6%", top: "50%" }}>
                <ModelGpt />
                <span className="nm">GPT</span>
              </div>
              <div className="route-node model n-gemini" style={{ left: "10.4%", top: "76.5%" }}>
                <ModelGemini />
                <span className="nm">Gemini</span>
              </div>
            </div>
          </div>
        </div>
        <section aria-label="核心能力与社会证明" className="capstrip">
          <ul className="cap-pills">
            <li>
              <CapRouting />
              <span>智能调度</span>
            </li>
            <li>
              <CapCache />
              <span>提示缓存</span>
            </li>
            <li>
              <CapFallback />
              <span>自动兜底</span>
            </li>
            <li>
              <CapOneBill />
              <span>一张账单</span>
            </li>
            <li>
              <CapTracking />
              <span>消费追踪</span>
            </li>
            <li>
              <CapNoDowngrade />
              <span>绝不降级</span>
            </li>
          </ul>
          <div className="trusted">
            <span aria-hidden="true" className="tr-av">
              <span>
                <img alt="AMA" decoding="async" loading="lazy" src="/home-baseten/public/trust-ama.png" />
              </span>
              <span>
                <img alt="Teamo" decoding="async" loading="lazy" src="/home-baseten/public/trust-teamo.png" />
              </span>
              <span>
                <TrustPlus />
              </span>
            </span>
            <p>
              <span>已有</span>
              <b>100,000+</b>
              <span>开发团队与独立开发者在用</span>
            </p>
          </div>
        </section>
      </div>
  )
}

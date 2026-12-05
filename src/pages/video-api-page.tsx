import {
  BellIcon,
  GlobeIcon,
  SocialX
} from '@/components/icons'

export default function Page() {
  return (
    <div className="min-h-screen">
      <header className="site-navbar-glass fixed inset-x-0 top-0 z-50">
        <div className="top-nav-inner">
          <a className="top-nav-brand" href="/">
            <svg className="top-nav-brand-logo" viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="TeamoRouter">
              <path d="M5.33763 0.29401C2.34677 1.10135 0.255046 3.26649 0.016514 5.78024C-0.0935788 6.97292 0.346789 7.83531 1.33763 8.42245C1.99816 8.80777 2.2367 8.84445 3.6312 8.75274C5.30091 8.64263 5.48441 8.69767 5.81466 9.33988C5.99816 9.68849 5.96145 10.0004 5.53945 11.2298C5.09909 12.5142 5.06238 12.7711 5.26424 13.4133C5.79634 15.1931 8.32845 15.6151 9.57613 14.1289C10.3468 13.2298 10.2367 12.2573 9.11741 9.87199C8.08991 7.7252 7.85138 6.5876 8.21834 5.70685C8.67706 4.62427 10.1083 4.27567 10.8972 5.06467C11.5395 5.70685 11.411 6.25731 10.567 6.67935C9.09909 7.39492 10.0165 8.25731 11.8697 7.9087C13.6679 7.57842 14.5486 6.53256 14.3835 4.9362C14.0165 1.44999 9.55781 -0.843605 5.33763 0.29401ZM7.59449 3.06467L8.36513 3.83531L7.39266 4.86281L6.42016 5.89035L6.03488 5.28485C5.83302 4.95456 5.42934 4.5142 5.11741 4.27567L4.56699 3.87199L5.37431 3.1197C5.81466 2.71602 6.2367 2.18392 6.31009 1.9821C6.43852 1.57842 6.43852 1.57842 6.64038 1.94538C6.75045 2.14724 7.19081 2.66099 7.59449 3.06467ZM4.56699 7.13806L3.92477 7.81695L3.31927 7.15638L2.71377 6.49585L3.31927 5.85363L3.90641 5.1931L4.54863 5.83531L5.19081 6.45913L4.56699 7.13806Z" fill="currentColor" />
            </svg>
            <span className="top-nav-brand-name">TeamoRouter</span>
          </a>
          <nav className="top-nav-links" aria-label="主导航">
            <button type="button" className="top-nav-link">实时价格</button>
            <a className="top-nav-link" href="/models">模型广场</a>
            <div>
              <div className="top-nav-create" data-nav-group="true">
                <button type="button" className="top-nav-link is-active" data-nav-trigger="true" aria-expanded="false" aria-controls="_R_si9n9tb_">
                  训练场
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down h-3.5 w-3.5" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <div id="_R_si9n9tb_" className="top-nav-create-menu" data-nav-panel="true" hidden>
                  <a className="top-nav-create-item" href="/playground?from=nav-create">
                    <span className="top-nav-create-icon" aria-hidden="true">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-panels-top-left">
                        <rect width={18} height={18} x="3" y="3" rx="2" />
                        <path d="M3 9h18" />
                        <path d="M9 21V9" />
                      </svg>
                    </span>
                    <span>
                      <b>文本/图像模型</b>
                    </span>
                  </a>
                  <a className="top-nav-create-item is-current" aria-current="page" href="/video?from=nav-create">
                    <span className="top-nav-create-icon" aria-hidden="true">
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clapperboard">
                        <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
                        <path d="m6.2 5.3 3.1 3.9" />
                        <path d="m12.4 3.4 3.1 4" />
                        <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
                      </svg>
                    </span>
                    <span>
                      <b>
                        视频生成
                        <span className="top-nav-new">新</span>
                      </b>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <a className="top-nav-link" href="/docs/quickstart">API 文档</a>
            <a className="top-nav-link" href="/enterprise">企业解决方案</a>
            <button type="button" className="top-nav-link">控制台</button>
          </nav>
          <div className="top-nav-actions">
            <a className="top-nav-lang" data-pelican-entry="true" data-unread="false" data-labeled="" title="鹈鹕测智" aria-label="鹈鹕测智" href="/pelican-benchmark">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 4C10 5.2 12 4.7 13.6 7.2L23 22.2C19.4 22.5 16.2 20.3 13.1 15.8" />
                  <path d="M15 9.5C14.2 11.5 12.8 12.4 11.4 12.6L13.1 15.8M13 12.1L23 22.2" />
                  <path d="M9.4 17.1C4.3 13.5 4.4 8.3 8 4" />
                </g>
                <circle cx="11.7" cy="9.6" r="0.85" fill="currentColor" />
              </svg>
              <span className="top-nav-pelican-text" aria-hidden="true">测智</span>
            </a>
            <button type="button" className="top-nav-lang announcement-center_bell__4Y26h" data-unread="false" aria-haspopup="dialog" aria-expanded="false" aria-label="公告">
              <BellIcon />
            </button>
            <div className="top-nav-lang-wrap">
              <button type="button" className="top-nav-lang" aria-haspopup="listbox" aria-expanded="false" aria-label="语言 / Language">
                <GlobeIcon />
              </button>
              <div className="top-nav-lang-menu" role="listbox" aria-label="语言">
                <button type="button" role="option" aria-selected="false" className="top-nav-lang-opt">
                  English
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check ck" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </button>
                <button type="button" role="option" aria-selected="true" className="top-nav-lang-opt is-on">
                  简体中文
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check ck" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </button>
                <button type="button" role="option" aria-selected="false" className="top-nav-lang-opt">
                  Русский
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check ck" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </button>
                <button type="button" role="option" aria-selected="false" className="top-nav-lang-opt">
                  Bahasa Indonesia
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check ck" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </button>
              </div>
            </div>
            <button type="button" className="top-nav-menu-button" aria-label="打开菜单">
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu h-[23px] w-[23px] max-[640px]:h-[22px] max-[640px]:w-[22px]">
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
            <a className="top-nav-download relative mr-2 hidden h-9 flex-none items-center justify-center whitespace-nowrap border border-text-primary px-4 text-sm font-medium text-text-primary transition-colors duration-150 hover:bg-hover min-[1241px]:inline-flex" href="/download">
              下载客户端
              <span className="pointer-events-none absolute -right-2 -top-2 whitespace-nowrap bg-text-primary px-1.5 py-0.5 text-[10px] font-semibold leading-[1.4] tracking-[0.02em] text-text-inverse">免安装配置</span>
            </a>
            <span className="top-nav-auth-skeleton hidden min-[1241px]:inline-flex" aria-hidden="true" />
          </div>
        </div>
      </header>
      <main className="pt-[76px] max-[640px]:pt-[60px]">
        <div className="animate-page-enter">
          <div className="video-api-landing_canvas__gb4TA">
            <div className="video-api-landing_gridOverlay__Nnbz7" />
            <div className="video-api-landing_hero__P2f5X">
              <span className="home-hero-eyebrow">
                <span className="home-hero-eyebrow-dot" aria-hidden="true" />
                Seedance 2.5
                <span className="home-hero-eyebrow-sep" aria-hidden="true">·</span>
                MiniMax H3 已上线
              </span>
              <h1>面向企业的</h1>
              <h1 className="video-api-landing_gradient__IKmKq">视频生成 API</h1>
              <p className="mx-auto mt-5 max-w-2xl px-4 text-base leading-7 text-text-secondary md:text-lg">一个 API Key 调用 Seedance 与 MiniMax 视频模型，统一走兼容 OpenAI 的 /v1/videos 接口，按量计费。支持对公转账与增值税专票。</p>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-3 px-4">
                <button className="stateful inline-flex items-center justify-center whitespace-nowrap border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-brand-solid bg-brand-solid text-brand-text h-12 rounded-full px-7" data-loading="false">获取 API Key</button>
                <button className="stateful inline-flex items-center justify-center whitespace-nowrap border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-border-default bg-elevated text-text-primary h-12 rounded-full px-7" data-loading="false">联系销售</button>
                <a className="stateful inline-flex items-center justify-center whitespace-nowrap rounded-md border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-transparent bg-transparent text-text-secondary h-12 px-5" data-loading="false" href="/docs/video-generation-api">查看接口文档 →</a>
              </div>
              <div className="video-api-landing_statsStrip__T1hLz" role="list" aria-label="关键指标">
                <div className="video-api-landing_statItem__JNJ55" role="listitem">
                  <b>
                    8
                    <i>个</i>
                  </b>
                  <span>视频模型系列</span>
                </div>
                <div className="video-api-landing_statItem__JNJ55" role="listitem">
                  <b>
                    30
                    <i>秒</i>
                  </b>
                  <span>单条最长</span>
                </div>
                <div className="video-api-landing_statItem__JNJ55" role="listitem">
                  <b>4K</b>
                  <span>最高分辨率</span>
                </div>
                <div className="video-api-landing_statItem__JNJ55" role="listitem">
                  <b>按量</b>
                  <span>计费 · 支持对公结算</span>
                </div>
              </div>
            </div>
            <section className="relative z-[3] mx-auto mt-14 max-w-6xl px-4 md:px-6">
              <div className="video-api-landing_consoleWindow__UEc8_">
                <div className="video-api-landing_consoleTopbar___Db3y">
                  <span className="video-api-landing_consoleDot__dd7S4" style={{ background: "#ff5f57" }} />
                  <span className="video-api-landing_consoleDot__dd7S4" style={{ background: "#febc2e" }} />
                  <span className="video-api-landing_consoleDot__dd7S4" style={{ background: "#28c840" }} />
                  <span className="video-api-landing_consoleUrl__qiyjw">
                    POST https://
                    api.teamorouter.com
                    /v1/videos
                  </span>
                </div>
                <div className="video-api-landing_consoleBody__JwYwc">
                  <pre className="video-api-landing_consoleCode__4Fcuw">
                    <code>{"{ \"model\": \"seedance-2-5-image-to-video-basic\", \"prompt\": \"图中的产品出现在夜晚城市十字路口高楼转角的弧形裸眼 3D 巨幕上，瓶子从…\", \"seconds\": \"5\", \"size\": \"1080p\", \"aspect_ratio\": \"16:9\" }"}</code>
                  </pre>
                  <div className="video-api-landing_consoleOutput__MyFyi">
                    <div className="video-api-landing_consoleStatus__rvOLP">
                      <div className="inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium transition-colors border-transparent bg-semantic-success-bg text-semantic-success">completed</div>
                      <span>Seedance 2.5 · 5s · 1080p</span>
                    </div>
                    <video className="video-api-landing_consoleVideo__qIn_s" src="https://files.floatai.cn/video/showcase/city-billboard-preview.mp4" poster="https://files.floatai.cn/video/showcase/city-billboard.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="产品上城市巨幕" />
                  </div>
                </div>
              </div>
            </section>
            <section className="relative z-[3] mx-auto mt-20 max-w-6xl px-4 md:px-6">
              <div className="video-api-landing_showcaseHead__IMLkO">
                <span className="video-api-landing_showcaseEyebrow__UWoVi">模型</span>
                <h2>一套接口，调用全部视频模型</h2>
                <p>文生视频、图生视频、参考生视频模型，统一走兼容 OpenAI 的 /v1/videos 接口。</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="surface-card border shadow-soft flex flex-col gap-3 rounded-2xl border-border-default bg-elevated p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="video-api-landing_vendorTile__7SN2h">
                      <svg height={20} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <title>ByteDance</title>
                        <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                        <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                        <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                        <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">
                        Seedance 2.5
                        API
                      </p>
                      <p className="text-xs text-text-tertiary">ByteDance</p>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-text-secondary">文生视频、图生视频、参考生视频 · 4–30s · 1080p</p>
                </div>
                <div className="surface-card border shadow-soft flex flex-col gap-3 rounded-2xl border-border-default bg-elevated p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="video-api-landing_vendorTile__7SN2h">
                      <svg height={20} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <title>ByteDance</title>
                        <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                        <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                        <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                        <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">
                        Seedance 2.5 Flex
                        API
                      </p>
                      <p className="text-xs text-text-tertiary">ByteDance</p>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-text-secondary">文生视频、参考生视频 · 4–30s · 1080p</p>
                </div>
                <div className="surface-card border shadow-soft flex flex-col gap-3 rounded-2xl border-border-default bg-elevated p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="video-api-landing_vendorTile__7SN2h">
                      <svg height={20} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <title>ByteDance</title>
                        <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                        <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                        <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                        <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">
                        Seedance 2.0
                        API
                      </p>
                      <p className="text-xs text-text-tertiary">ByteDance</p>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-text-secondary">文生视频、图生视频、参考生视频 · 4–15s · 4k</p>
                </div>
                <div className="surface-card border shadow-soft flex flex-col gap-3 rounded-2xl border-border-default bg-elevated p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="video-api-landing_vendorTile__7SN2h">
                      <svg height={20} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <title>ByteDance</title>
                        <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                        <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                        <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                        <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">
                        Seedance 2.0 Fast
                        API
                      </p>
                      <p className="text-xs text-text-tertiary">ByteDance</p>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-text-secondary">文生视频、图生视频、参考生视频 · 4–15s · 720p</p>
                </div>
                <div className="surface-card border shadow-soft flex flex-col gap-3 rounded-2xl border-border-default bg-elevated p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="video-api-landing_vendorTile__7SN2h">
                      <svg height={20} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <title>ByteDance</title>
                        <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                        <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                        <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                        <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">
                        Seedance 2.0 Mini
                        API
                      </p>
                      <p className="text-xs text-text-tertiary">ByteDance</p>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-text-secondary">文生视频、图生视频、参考生视频 · 4–15s · 720p</p>
                </div>
                <div className="surface-card border shadow-soft flex flex-col gap-3 rounded-2xl border-border-default bg-elevated p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="video-api-landing_vendorTile__7SN2h">
                      <svg height={20} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <title>Minimax</title>
                        <defs>
                          <linearGradient id="lobe-icons-minimax-_R_lklbsnk9n9tb_" x1="0%" x2="100.182%" y1="50.057%" y2="50.057%">
                            <stop offset="0%" stopColor="#E2167E" />
                            <stop offset="100%" stopColor="#FE603C" />
                          </linearGradient>
                        </defs>
                        <path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z" fill="url(#lobe-icons-minimax-_R_lklbsnk9n9tb_)" fillRule="nonzero" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">
                        MiniMax H3 Max
                        API
                      </p>
                      <p className="text-xs text-text-tertiary">MiniMax</p>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-text-secondary">文生视频、图生视频、参考生视频 · 4–15s · 768p</p>
                </div>
                <div className="surface-card border shadow-soft flex flex-col gap-3 rounded-2xl border-border-default bg-elevated p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="video-api-landing_vendorTile__7SN2h">
                      <svg height={20} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <title>Minimax</title>
                        <defs>
                          <linearGradient id="lobe-icons-minimax-_R_lslbsnk9n9tb_" x1="0%" x2="100.182%" y1="50.057%" y2="50.057%">
                            <stop offset="0%" stopColor="#E2167E" />
                            <stop offset="100%" stopColor="#FE603C" />
                          </linearGradient>
                        </defs>
                        <path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z" fill="url(#lobe-icons-minimax-_R_lslbsnk9n9tb_)" fillRule="nonzero" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">
                        MiniMax H3
                        API
                      </p>
                      <p className="text-xs text-text-tertiary">MiniMax</p>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-text-secondary">文生视频、图生视频、参考生视频 · 4–15s · 2k</p>
                </div>
                <div className="surface-card border shadow-soft flex flex-col gap-3 rounded-2xl border-border-default bg-elevated p-5">
                  <div className="flex items-center gap-2.5">
                    <span className="video-api-landing_vendorTile__7SN2h">
                      <svg height={20} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={20} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                        <title>ByteDance</title>
                        <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                        <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                        <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                        <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                      </svg>
                    </span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">
                        Seedance 2.0 Flex
                        API
                      </p>
                      <p className="text-xs text-text-tertiary">ByteDance</p>
                    </div>
                  </div>
                  <p className="text-sm leading-6 text-text-secondary">文生视频、参考生视频 · 4–15s · 1080p</p>
                </div>
              </div>
            </section>
            <section className="relative z-[3] mx-auto mt-20 max-w-6xl px-4 md:px-6">
              <div className="video-api-landing_showcaseHead__IMLkO">
                <span className="video-api-landing_showcaseEyebrow__UWoVi">价格</span>
                <h2>按量计费，价格透明</h2>
                <p>MiniMax 按生成视频的秒数计费，Seedance 按视频 token 计费（每百万 tokens）。量大可联系销售单独报价。</p>
              </div>
              <div className="surface-card border shadow-soft overflow-hidden rounded-2xl border-border-default bg-elevated p-0">
                <table className="video-api-landing_priceTable__G0dJr">
                  <thead>
                    <tr>
                      <th>模型</th>
                      <th>单条时长</th>
                      <th>分辨率与价格</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr>
                      <td>
                        <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                          <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <title>ByteDance</title>
                            <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                            <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                            <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                            <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                          </svg>
                          Seedance 2.5
                        </span>
                        <div className="inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium transition-colors border-brand-solid bg-brand-solid text-brand-text ml-2">9 折</div>
                      </td>
                      <td>4–30s</td>
                      <td>
                        <span className="flex flex-wrap gap-2">
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>480p</em>
                            $9
                            <span>/ 百万视频 tokens</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>720p</em>
                            $9
                            <span>/ 百万视频 tokens</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>1080p</em>
                            $9.9
                            <span>/ 百万视频 tokens</span>
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                          <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <title>ByteDance</title>
                            <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                            <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                            <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                            <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                          </svg>
                          Seedance 2.5 Flex
                        </span>
                        <div className="inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium transition-colors border-brand-solid bg-brand-solid text-brand-text ml-2">5 折</div>
                      </td>
                      <td>4–30s</td>
                      <td>
                        <span className="flex flex-wrap gap-2">
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>720p</em>
                            $0.108
                            <span>/ 秒</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>1080p</em>
                            $0.2673
                            <span>/ 秒</span>
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                          <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <title>ByteDance</title>
                            <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                            <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                            <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                            <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                          </svg>
                          Seedance 2.0
                        </span>
                        <div className="inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium transition-colors border-brand-solid bg-brand-solid text-brand-text ml-2">9 折</div>
                      </td>
                      <td>4–15s</td>
                      <td>
                        <span className="flex flex-wrap gap-2">
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>480p</em>
                            $5.9143
                            <span>/ 百万视频 tokens</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>720p</em>
                            $5.9143
                            <span>/ 百万视频 tokens</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>1080p</em>
                            $6.5571
                            <span>/ 百万视频 tokens</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>4k</em>
                            $3.3429
                            <span>/ 百万视频 tokens</span>
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                          <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <title>ByteDance</title>
                            <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                            <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                            <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                            <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                          </svg>
                          Seedance 2.0 Fast
                        </span>
                        <div className="inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium transition-colors border-brand-solid bg-brand-solid text-brand-text ml-2">9 折</div>
                      </td>
                      <td>4–15s</td>
                      <td>
                        <span className="flex flex-wrap gap-2">
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>480p</em>
                            $4.7571
                            <span>/ 百万视频 tokens</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>720p</em>
                            $4.7571
                            <span>/ 百万视频 tokens</span>
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                          <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <title>ByteDance</title>
                            <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                            <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                            <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                            <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                          </svg>
                          Seedance 2.0 Mini
                        </span>
                        <div className="inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium transition-colors border-brand-solid bg-brand-solid text-brand-text ml-2">9 折</div>
                      </td>
                      <td>4–15s</td>
                      <td>
                        <span className="flex flex-wrap gap-2">
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>480p</em>
                            $2.9571
                            <span>/ 百万视频 tokens</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>720p</em>
                            $2.9571
                            <span>/ 百万视频 tokens</span>
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                          <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <title>Minimax</title>
                            <defs>
                              <linearGradient id="lobe-icons-minimax-_R_1aqcpbsnk9n9tb_" x1="0%" x2="100.182%" y1="50.057%" y2="50.057%">
                                <stop offset="0%" stopColor="#E2167E" />
                                <stop offset="100%" stopColor="#FE603C" />
                              </linearGradient>
                            </defs>
                            <path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z" fill="url(#lobe-icons-minimax-_R_1aqcpbsnk9n9tb_)" fillRule="nonzero" />
                          </svg>
                          MiniMax H3 Max
                        </span>
                      </td>
                      <td>4–15s</td>
                      <td>
                        <span className="flex flex-wrap gap-2">
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>768p</em>
                            $0.0714
                            <span>/ 秒</span>
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                          <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <title>Minimax</title>
                            <defs>
                              <linearGradient id="lobe-icons-minimax-_R_1aucpbsnk9n9tb_" x1="0%" x2="100.182%" y1="50.057%" y2="50.057%">
                                <stop offset="0%" stopColor="#E2167E" />
                                <stop offset="100%" stopColor="#FE603C" />
                              </linearGradient>
                            </defs>
                            <path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z" fill="url(#lobe-icons-minimax-_R_1aucpbsnk9n9tb_)" fillRule="nonzero" />
                          </svg>
                          MiniMax H3
                        </span>
                      </td>
                      <td>4–15s</td>
                      <td>
                        <span className="flex flex-wrap gap-2">
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>768p</em>
                            $0.0714
                            <span>/ 秒</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>2k</em>
                            $0.1143
                            <span>/ 秒</span>
                          </span>
                        </span>
                      </td>
                    </tr>
                    <tr>
                      <td>
                        <span className="inline-flex items-center gap-2 font-medium text-text-primary">
                          <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <title>ByteDance</title>
                            <path d="M14.944 18.587l-1.704-.445V10.01l1.824-.462c1-.254 1.84-.461 1.88-.453.032 0 .056 2.235.056 4.972v4.973l-.176-.008c-.104 0-.952-.207-1.88-.446z" fill="#00C8D2" fillRule="nonzero" />
                            <path d="M7 16.542c0-2.736.024-4.98.064-4.98.032-.008.872.2 1.88.454l1.816.461-.016 4.05-.024 4.049-1.632.422c-.896.23-1.736.445-1.856.469L7 21.523v-4.98z" fill="#3C8CFF" fillRule="nonzero" />
                            <path d="M19.24 12.477c0-9.03.008-9.515.144-9.475.072.024.784.207 1.576.406.792.207 1.576.405 1.744.445l.296.08-.016 8.56-.024 8.568-1.624.414c-.888.23-1.728.437-1.856.47l-.24.055v-9.523z" fill="#78E6DC" fillRule="nonzero" />
                            <path d="M1 12.509c0-4.678.024-8.505.064-8.505.032 0 .872.207 1.872.454l1.824.461v7.582c0 4.16-.016 7.574-.032 7.574-.024 0-.872.215-1.88.47L1 21.013v-8.505z" fill="#325AB4" />
                          </svg>
                          Seedance 2.0 Flex
                        </span>
                        <div className="inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium transition-colors border-brand-solid bg-brand-solid text-brand-text ml-2">6.1 折</div>
                      </td>
                      <td>4–15s</td>
                      <td>
                        <span className="flex flex-wrap gap-2">
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>720p</em>
                            $0.0866
                            <span>/ 秒</span>
                          </span>
                          <span className="video-api-landing_priceChip__o8t53">
                            <em>1080p</em>
                            $0.216
                            <span>/ 秒</span>
                          </span>
                        </span>
                      </td>
                    </tr>
                  </tbody>
                </table>
                <div className="flex flex-col gap-3 border-t border-border-subtle bg-surface/80 p-4 text-sm text-text-secondary md:flex-row md:items-center md:justify-between md:p-5">
                  <span>以上为线上目录价，按实际生成量计费；月用量较大可申请企业报价，支持对公转账与增值税专票。</span>
                  <button className="stateful inline-flex items-center justify-center whitespace-nowrap rounded-md border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-brand-solid bg-brand-solid text-brand-text h-10 px-4" data-loading="false">获取企业报价</button>
                </div>
              </div>
            </section>
            <section className="relative z-[3] mx-auto mt-20 max-w-6xl px-4 md:px-6">
              <div className="video-api-landing_showcaseHead__IMLkO">
                <span className="video-api-landing_showcaseEyebrow__UWoVi">接入</span>
                <h2>三步接入，几行代码出片</h2>
                <p>兼容 OpenAI Videos 的接口形态。提交任务后轮询状态，完成即可下载 MP4。</p>
              </div>
              <div className="grid gap-4">
                <div className="grid gap-3 md:grid-cols-3">
                  <div className="surface-card border shadow-soft flex gap-4 rounded-2xl border-border-default bg-elevated p-5">
                    <span className="video-api-landing_stepNo__yOJSg">01</span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">提交任务</p>
                      <p className="mt-1 text-sm leading-6 text-text-secondary">POST /v1/videos，传模型、提示词、时长、分辨率，图生视频再带首帧图</p>
                    </div>
                  </div>
                  <div className="surface-card border shadow-soft flex gap-4 rounded-2xl border-border-default bg-elevated p-5">
                    <span className="video-api-landing_stepNo__yOJSg">02</span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">查询状态</p>
                      <p className="mt-1 text-sm leading-6 text-text-secondary">{"GET /v1/videos/{id}，status 变成 completed 即生成完成"}</p>
                    </div>
                  </div>
                  <div className="surface-card border shadow-soft flex gap-4 rounded-2xl border-border-default bg-elevated p-5">
                    <span className="video-api-landing_stepNo__yOJSg">03</span>
                    <div>
                      <p className="text-base font-semibold text-text-primary">下载视频</p>
                      <p className="mt-1 text-sm leading-6 text-text-secondary">{"GET /v1/videos/{id}/content，拿到 MP4 存到你自己的存储"}</p>
                    </div>
                  </div>
                </div>
                <div className="relative min-w-0">
                  <pre className="video-api-landing_codeBlock__9NYbj">
                    <code>
                      {"# 1. 提交任务 curl https://api.teamorouter.com/v1/videos \\ -H \"Authorization: Bearer $TEAMO_API_KEY\" \\ -H \"Content-Type: application/json\" \\ -d '{\"model\":\"seedance-2-5-text-to-video-basic\",\"prompt\":\"城市夜景中的巨幅广告牌\",\"seconds\":\"5\"}' # 2. 轮询到 status 为 completed curl https://api.teamorouter.com/v1/videos/<video_id> -H \"Authorization: Bearer $TEAMO_API_KEY\" # 3. 下载视频 curl -L https://api.teamorouter.com/v1/videos/<video_id>/content -H \"Authorization: Bearer $TEAMO_API_KEY\" -o video.mp4"}
                    </code>
                  </pre>
                  <button type="button" aria-label="复制" className="stateful absolute right-2 top-2 inline-flex h-7 items-center gap-1 border border-border-subtle bg-white/80 px-2 text-[12px] text-text-secondary transition-colors hover:text-text-primary">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy h-3.5 w-3.5" aria-hidden="true">
                      <rect width={14} height={14} x="8" y="8" rx="2" ry="2" />
                      <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                    </svg>
                    <span>复制</span>
                  </button>
                </div>
              </div>
            </section>
            <section className="relative z-[3] mx-auto mt-20 max-w-6xl px-4 md:px-6">
              <div className="video-api-landing_showcaseHead__IMLkO">
                <span className="video-api-landing_showcaseEyebrow__UWoVi">企业采购</span>
                <h2>企业采购流程，一样不少</h2>
                <p>从试用到签约，财务、法务、研发需要的都准备好了。</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <div className="surface-card border shadow-soft flex items-start gap-4 rounded-2xl border-border-default bg-elevated p-5">
                  <span className="video-api-landing_featureIcon__yIom4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-banknote">
                      <rect width={20} height={12} x="2" y="6" rx="2" />
                      <circle cx="12" cy="12" r="2" />
                      <path d="M6 12h.01M18 12h.01" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-base font-semibold text-text-primary">对公转账</p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">企业账户直接打款充值</p>
                  </div>
                </div>
                <div className="surface-card border shadow-soft flex items-start gap-4 rounded-2xl border-border-default bg-elevated p-5">
                  <span className="video-api-landing_featureIcon__yIom4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-receipt-text">
                      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                      <path d="M14 8H8" />
                      <path d="M16 12H8" />
                      <path d="M13 16H8" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-base font-semibold text-text-primary">增值税专票</p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">支持开具增值税专用发票</p>
                  </div>
                </div>
                <div className="surface-card border shadow-soft flex items-start gap-4 rounded-2xl border-border-default bg-elevated p-5">
                  <span className="video-api-landing_featureIcon__yIom4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-pen-line">
                      <path d="m18 5-2.414-2.414A2 2 0 0 0 14.172 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2" />
                      <path d="M21.378 12.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z" />
                      <path d="M8 18h1" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-base font-semibold text-text-primary">企业采购合同</p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">支持签署企业采购合同</p>
                  </div>
                </div>
                <div className="surface-card border shadow-soft flex items-start gap-4 rounded-2xl border-border-default bg-elevated p-5">
                  <span className="video-api-landing_featureIcon__yIom4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wallet-cards">
                      <rect width={18} height={18} x="3" y="3" rx="2" />
                      <path d="M3 9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2" />
                      <path d="M3 11h3c.8 0 1.6.3 2.1.9l1.1.9c1.6 1.6 4.1 1.6 5.7 0l1.1-.9c.5-.5 1.3-.9 2.1-.9H21" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-base font-semibold text-text-primary">人民币 / 美元双币种</p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">按美元计价，人民币或美元结算</p>
                  </div>
                </div>
                <div className="surface-card border shadow-soft flex items-start gap-4 rounded-2xl border-border-default bg-elevated p-5">
                  <span className="video-api-landing_featureIcon__yIom4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-headset">
                      <path d="M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z" />
                      <path d="M21 16v2a4 4 0 0 1-4 4h-5" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-base font-semibold text-text-primary">专属客户经理</p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">一对一对接，协助接入与选型</p>
                  </div>
                </div>
                <div className="surface-card border shadow-soft flex items-start gap-4 rounded-2xl border-border-default bg-elevated p-5">
                  <span className="video-api-landing_featureIcon__yIom4">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                  </span>
                  <div>
                    <p className="text-base font-semibold text-text-primary">成员预算与用量明细</p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">按成员设上限，用量按模型可查</p>
                  </div>
                </div>
              </div>
            </section>
            <section className="relative z-[3] mx-auto mt-20 max-w-6xl px-4 md:px-6">
              <div className="video-api-landing_showcaseHead__IMLkO">
                <span className="video-api-landing_showcaseEyebrow__UWoVi">场景</span>
                <h2>适合这些业务场景</h2>
                <p>样片由 Seedance 与 MiniMax 生成。</p>
              </div>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                <div className="surface-card border shadow-soft overflow-hidden rounded-2xl border-border-default bg-elevated p-0">
                  <video className="video-api-landing_scenarioVideo__dE2QW" src="https://files.floatai.cn/video/showcase/city-billboard-preview.mp4" poster="https://files.floatai.cn/video/showcase/city-billboard.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="产品上城市巨幕" />
                  <div className="p-4">
                    <p className="inline-flex items-center gap-2 text-base font-semibold text-text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-store">
                        <path d="m2 7 4.41-4.41A2 2 0 0 1 7.83 2h8.34a2 2 0 0 1 1.42.59L22 7" />
                        <path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" />
                        <path d="M15 22v-4a2 2 0 0 0-2-2h-2a2 2 0 0 0-2 2v4" />
                        <path d="M2 7h20" />
                        <path d="M22 7v3a2 2 0 0 1-2 2a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 16 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 12 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 8 12a2.7 2.7 0 0 1-1.59-.63.7.7 0 0 0-.82 0A2.7 2.7 0 0 1 4 12a2 2 0 0 1-2-2V7" />
                      </svg>
                      广告与品牌素材
                    </p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">一套脚本批量产出多版本投放素材</p>
                    <p className="mt-2 text-xs text-text-tertiary">
                      Seedance 2.5
                      ·
                      5s
                      ·
                      1080p
                    </p>
                  </div>
                </div>
                <div className="surface-card border shadow-soft overflow-hidden rounded-2xl border-border-default bg-elevated p-0">
                  <video className="video-api-landing_scenarioVideo__dE2QW" src="https://files.floatai.cn/video/showcase/autumn-outfit-preview.mp4" poster="https://files.floatai.cn/video/showcase/autumn-outfit.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="秋冬清冷穿搭变装" />
                  <div className="p-4">
                    <p className="inline-flex items-center gap-2 text-base font-semibold text-text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-images">
                        <path d="M18 22H4a2 2 0 0 1-2-2V6" />
                        <path d="m22 13-1.296-1.296a2.41 2.41 0 0 0-3.408 0L11 18" />
                        <circle cx="12" cy="8" r="2" />
                        <rect width={16} height={16} x="6" y="2" rx="2" />
                      </svg>
                      电商商品视频
                    </p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">商品图直接生成展示视频，上新不用拍</p>
                    <p className="mt-2 text-xs text-text-tertiary">
                      Seedance 2.5
                      ·
                      5s
                      ·
                      1080p
                    </p>
                  </div>
                </div>
                <div className="surface-card border shadow-soft overflow-hidden rounded-2xl border-border-default bg-elevated p-0">
                  <video className="video-api-landing_scenarioVideo__dE2QW" src="https://files.floatai.cn/video/showcase/corgi-ceo-preview.mp4" poster="https://files.floatai.cn/video/showcase/corgi-ceo.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="柯基霸道总裁" />
                  <div className="p-4">
                    <p className="inline-flex items-center gap-2 text-base font-semibold text-text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clapperboard">
                        <path d="M20.2 6 3 11l-.9-2.4c-.3-1.1.3-2.2 1.3-2.5l13.5-4c1.1-.3 2.2.3 2.5 1.3Z" />
                        <path d="m6.2 5.3 3.1 3.9" />
                        <path d="m12.4 3.4 3.1 4" />
                        <path d="M3 11h18v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z" />
                      </svg>
                      AI 短剧 / 漫剧
                    </p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">竖屏 9:16、带配音，按集批量生成</p>
                    <p className="mt-2 text-xs text-text-tertiary">
                      Seedance 2.5
                      ·
                      8s
                      ·
                      1080p
                    </p>
                  </div>
                </div>
                <div className="surface-card border shadow-soft overflow-hidden rounded-2xl border-border-default bg-elevated p-0">
                  <video className="video-api-landing_scenarioVideo__dE2QW" src="https://files.floatai.cn/video/showcase/warehouse-blast-preview.mp4" poster="https://files.floatai.cn/video/showcase/warehouse-blast.jpg" autoPlay muted loop playsInline preload="metadata" aria-label="仓库爆炸" />
                  <div className="p-4">
                    <p className="inline-flex items-center gap-2 text-base font-semibold text-text-primary">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layers">
                        <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                        <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                        <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
                      </svg>
                      影视与游戏预演
                    </p>
                    <p className="mt-1 text-sm leading-6 text-text-secondary">分镜、特效镜头先出样，再定方案</p>
                    <p className="mt-2 text-xs text-text-tertiary">
                      Seedance 2.5
                      ·
                      5s
                      ·
                      1080p
                    </p>
                  </div>
                </div>
              </div>
            </section>
            <section className="relative z-[3] mx-auto mt-20 max-w-6xl px-4 md:px-6">
              <div className="video-api-landing_showcaseHead__IMLkO">
                <span className="video-api-landing_showcaseEyebrow__UWoVi">常见问题</span>
                <h2>采购前常问的几件事</h2>
              </div>
              <div className="surface-card border shadow-soft rounded-2xl border-border-default bg-elevated p-6 md:p-8">
                <dl className="grid gap-6 md:grid-cols-2">
                  <div>
                    <dt className="text-base font-semibold text-text-primary">怎么计费？</dt>
                    <dd className="mt-1.5 text-sm leading-6 text-text-secondary">MiniMax 按生成视频的秒数计费，Seedance 按视频 token 计费（每百万 tokens）。按实际生成量计费，没有月费；支持对公转账和增值税专票，月用量较大可联系销售获取企业报价。实时价格见视频工作台。</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-text-primary">需要海外账号或信用卡吗？</dt>
                    <dd className="mt-1.5 text-sm leading-6 text-text-secondary">不需要。注册 TeamoRouter 即可拿到 API Key，支持支付宝和银行卡充值，企业也可对公转账。</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-text-primary">能开发票、签合同吗？</dt>
                    <dd className="mt-1.5 text-sm leading-6 text-text-secondary">可以。支持增值税专票和企业采购合同，联系销售即可安排。</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-text-primary">接口怎么接？</dt>
                    <dd className="mt-1.5 text-sm leading-6 text-text-secondary">兼容 OpenAI Videos 的接口形态：提交任务、查询状态、下载视频三步完成，Seedance 和 MiniMax 用同一套接口。</dd>
                  </div>
                  <div>
                    <dt className="text-base font-semibold text-text-primary">量大有没有更优惠的方案？</dt>
                    <dd className="mt-1.5 text-sm leading-6 text-text-secondary">有。月用量较大的团队请联系销售，按用量单独报价。</dd>
                  </div>
                </dl>
              </div>
            </section>
            <section className="relative z-[3] mx-auto mt-16 max-w-6xl px-4 md:px-6">
              <div className="video-api-landing_ctaBand__MrmhR">
                <div>
                  <div className="inline-flex items-center rounded-full border px-2 py-1 text-xs font-medium transition-colors border-brand-solid bg-brand-solid text-brand-text">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-building2 mr-1 h-3.5 w-3.5">
                      <path d="M6 22V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v18Z" />
                      <path d="M6 12H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h2" />
                      <path d="M18 9h2a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2h-2" />
                      <path d="M10 6h4" />
                      <path d="M10 10h4" />
                      <path d="M10 14h4" />
                      <path d="M10 18h4" />
                    </svg>
                    企业接入
                  </div>
                  <h2 className="mt-4 text-[clamp(1.75rem,4vw,2.75rem)] font-bold leading-tight tracking-[-0.02em] text-text-primary">把视频生成能力，接进你的产品</h2>
                  <p className="mt-3 max-w-xl text-base leading-7 text-text-secondary">自助注册即可调用；需要对公、开票、签合同或批量报价，销售一对一对接。</p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <button className="stateful inline-flex items-center justify-center whitespace-nowrap border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-brand-solid bg-brand-solid text-brand-text h-12 rounded-full px-7" data-loading="false">获取 API Key</button>
                  <button className="stateful inline-flex items-center justify-center whitespace-nowrap border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-border-default bg-elevated text-text-primary h-12 rounded-full px-7" data-loading="false">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-check mr-1.5 h-4 w-4">
                      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    联系销售
                  </button>
                </div>
              </div>
            </section>
          </div>
          $?
          <template id="B:1" />
          /$
        </div>
      </main>
      <footer className="site-foot site-foot--app" aria-label="页脚">
        <div className="foot-top">
          <div className="fc fc-brand">
            <span className="b">
              <svg viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="TeamoRouter">
                <path d="M5.33763 0.29401C2.34677 1.10135 0.255046 3.26649 0.016514 5.78024C-0.0935788 6.97292 0.346789 7.83531 1.33763 8.42245C1.99816 8.80777 2.2367 8.84445 3.6312 8.75274C5.30091 8.64263 5.48441 8.69767 5.81466 9.33988C5.99816 9.68849 5.96145 10.0004 5.53945 11.2298C5.09909 12.5142 5.06238 12.7711 5.26424 13.4133C5.79634 15.1931 8.32845 15.6151 9.57613 14.1289C10.3468 13.2298 10.2367 12.2573 9.11741 9.87199C8.08991 7.7252 7.85138 6.5876 8.21834 5.70685C8.67706 4.62427 10.1083 4.27567 10.8972 5.06467C11.5395 5.70685 11.411 6.25731 10.567 6.67935C9.09909 7.39492 10.0165 8.25731 11.8697 7.9087C13.6679 7.57842 14.5486 6.53256 14.3835 4.9362C14.0165 1.44999 9.55781 -0.843605 5.33763 0.29401ZM7.59449 3.06467L8.36513 3.83531L7.39266 4.86281L6.42016 5.89035L6.03488 5.28485C5.83302 4.95456 5.42934 4.5142 5.11741 4.27567L4.56699 3.87199L5.37431 3.1197C5.81466 2.71602 6.2367 2.18392 6.31009 1.9821C6.43852 1.57842 6.43852 1.57842 6.64038 1.94538C6.75045 2.14724 7.19081 2.66099 7.59449 3.06467ZM4.56699 7.13806L3.92477 7.81695L3.31927 7.15638L2.71377 6.49585L3.31927 5.85363L3.90641 5.1931L4.54863 5.83531L5.19081 6.45913L4.56699 7.13806Z" fill="currentColor" />
              </svg>
              TeamoRouter
            </span>
            <p className="foot-tag">为企业和专业人士打造的 Agentic LLM 统一网关</p>
            <div className="fc-touch">
              <span className="fc-k">
                <i aria-hidden="true" />
                联系我们
              </span>
              <span className="fc-soc">
                <a href="https://x.com/teamo_agent" target="_blank" rel="noreferrer" aria-label="X">
                  <SocialX />
                </a>
                <a href="https://discord.gg/hCGUu6ZsBg" target="_blank" rel="noreferrer" aria-label="Discord">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.317 4.3698a19.7913 19.7913 0 0 0-4.8851-1.5152.0741.0741 0 0 0-.0785.0371c-.211.3753-.4447.8648-.6083 1.2495-1.8447-.2762-3.68-.2762-5.4868 0-.1636-.3933-.4058-.8742-.6177-1.2495a.077.077 0 0 0-.0785-.037 19.7363 19.7363 0 0 0-4.8852 1.515.0699.0699 0 0 0-.0321.0277C.5334 9.0458-.319 13.5799.0992 18.0578a.0824.0824 0 0 0 .0312.0561c2.0528 1.5076 4.0413 2.4228 5.9929 3.0294a.0777.0777 0 0 0 .0842-.0276c.4616-.6304.8731-1.2952 1.226-1.9942a.076.076 0 0 0-.0416-.1057c-.6528-.2476-1.2743-.5495-1.8722-.8923a.077.077 0 0 1-.0076-.1277c.1258-.0943.2517-.1923.3718-.2914a.0743.0743 0 0 1 .0776-.0105c3.9278 1.7933 8.18 1.7933 12.0614 0a.0739.0739 0 0 1 .0785.0095c.1202.099.246.1981.3728.2924a.077.077 0 0 1-.0066.1276 12.2986 12.2986 0 0 1-1.873.8914.0766.0766 0 0 0-.0407.1067c.3604.698.7719 1.3628 1.225 1.9932a.076.076 0 0 0 .0842.0286c1.961-.6067 3.9495-1.5219 6.0023-3.0294a.077.077 0 0 0 .0313-.0552c.5004-5.177-.8382-9.6739-3.5485-13.6604a.061.061 0 0 0-.0312-.0286zM8.02 15.3312c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9555-2.4189 2.157-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.9555 2.4189-2.1569 2.4189zm7.9748 0c-1.1825 0-2.1569-1.0857-2.1569-2.419 0-1.3332.9554-2.4189 2.1569-2.4189 1.2108 0 2.1757 1.0952 2.1568 2.419 0 1.3332-.946 2.4189-2.1568 2.4189Z" />
                  </svg>
                </a>
                <a href="https://www.linkedin.com/company/teamoteam/posts/?feedView=all" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                  </svg>
                </a>
                <a href="https://www.youtube.com/@Teamo-Agent" target="_blank" rel="noreferrer" aria-label="Youtube">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                  </svg>
                </a>
              </span>
            </div>
          </div>
          <div className="fc fc-links">
            <nav className="foot-cols foot-cols--solutions" aria-label="页脚导航">
              <div className="foot-col">
                <h4>产品</h4>
                <a href="/models">
                  <span>模型广场</span>
                </a>
                <a href="/free-models">
                  <span>免费模型</span>
                </a>
                <a href="/#pricing">
                  <span>定价</span>
                </a>
                <a href="/download">
                  <span>下载客户端</span>
                </a>
                <a href="/rankings">
                  <span>模型排行榜</span>
                </a>
                <a href="/#live">
                  <span>实时折扣</span>
                </a>
                <a href="/dashboard">
                  <span>控制台</span>
                </a>
              </div>
              <div className="foot-col">
                <h4>资源</h4>
                <a href="/docs/install-codex-desktop">
                  <span>接入 Agent</span>
                </a>
                <a href="/docs/api-integration">
                  <span>API 文档</span>
                </a>
                <a href="/facts">
                  <span>常见问题</span>
                </a>
                <a href="/share">
                  <span>邀请返现</span>
                </a>
              </div>
              <div className="foot-col">
                <h4>公司</h4>
                <a href="/about">
                  <span>关于 TeamoRouter</span>
                </a>
                <a href="/blogs">
                  <span>博客</span>
                </a>
                <a href="/enterprise">
                  <span>企业解决方案</span>
                </a>
                <a href="/video-api">
                  <span>视频生成 API</span>
                </a>
                <a href="/privacy">
                  <span>隐私政策</span>
                </a>
              </div>
              <div className="foot-col">
                <h4>企业解决方案</h4>
                <a href="/solutions/short-drama-script">AI 短剧</a>
                <a href="/solutions/product-image">AI 跨境电商</a>
                <a href="/solutions/creative-platform">AI 艺术创作</a>
                <a href="/solutions/comic-production">AI 漫剧</a>
                <a href="/solutions/multi-model-agent">多模型 Agent 接入</a>
                <a href="/solutions/game-narrative">AI 游戏制作</a>
              </div>
            </nav>
            <div className="foot-models">
              <h4>热门模型</h4>
              <a href="/models/gemini-4-neon">Gemini 4 Neon</a>
              <a href="/models/gemini-4-carbon">Gemini 4 Carbon</a>
              <a href="/models/claude-fable-5-2">Claude Fable 5.2</a>
              <a href="/models/claude-opus-5-5">Claude Opus 5.5</a>
              <a href="/models/gpt-6.2-sol">GPT-6.2 Sol</a>
              <a href="/models/gpt-6.2-astra">GPT-6.2 Astra</a>
              <a href="/models/deepseek-flash-1017">DeepSeek V4.1 Flash 1017</a>
            </div>
            <div className="fc-endrow">
              <span className="fc-copy">@2026 Teamo HK Limited. 保留所有权利。</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

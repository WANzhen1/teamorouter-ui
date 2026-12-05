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
                <button type="button" className="top-nav-link" data-nav-trigger="true" aria-expanded="false" aria-controls="_R_si9n9tb_">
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
                  <a className="top-nav-create-item" href="/video?from=nav-create">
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
          <div className="mpz-stage">
            <div className="mpz-page mx-auto max-w-[1560px] px-5 pb-16 pt-8 sm:px-8 sm:pb-24 md:pt-12 lg:px-10 xl:px-14" data-rankings="zh">
              <div className="gap-10 md:px-6 lg:grid lg:grid-cols-[200px_minmax(0,1fr)]">
                <nav aria-label="目录" className="hidden lg:block">
                  <ul className="sticky top-24 space-y-0.5">
                    <li>
                      <a href="#top-models" className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-subtle hover:text-text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chart-column h-4 w-4 shrink-0" aria-hidden="true">
                          <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                          <path d="M18 17V9" />
                          <path d="M13 17V5" />
                          <path d="M8 17v-3" />
                        </svg>
                        热门模型
                      </a>
                    </li>
                    <li>
                      <a href="#by-use" className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-subtle hover:text-text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layers h-4 w-4 shrink-0" aria-hidden="true">
                          <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                          <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                          <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
                        </svg>
                        按接入方式
                      </a>
                    </li>
                    <li>
                      <a href="#market-share" className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-subtle hover:text-text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chart-pie h-4 w-4 shrink-0" aria-hidden="true">
                          <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
                          <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                        </svg>
                        厂商占比
                      </a>
                    </li>
                    <li>
                      <a href="#open-closed" className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-subtle hover:text-text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock-open h-4 w-4 shrink-0" aria-hidden="true">
                          <rect width={18} height={11} x="3" y="11" rx="2" ry="2" />
                          <path d="M7 11V7a5 5 0 0 1 9.9-1" />
                        </svg>
                        开源与闭源占比
                      </a>
                    </li>
                    <li>
                      <a href="#cost" className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-subtle hover:text-text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-receipt h-4 w-4 shrink-0" aria-hidden="true">
                          <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                          <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                          <path d="M12 17.5v-11" />
                        </svg>
                        单次请求成本
                      </a>
                    </li>
                    <li>
                      <a href="#growing" className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-subtle hover:text-text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-4 w-4 shrink-0" aria-hidden="true">
                          <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                          <polyline points="16 7 22 7 22 13" />
                        </svg>
                        用量增长排名
                      </a>
                    </li>
                    <li>
                      <a href="#fastest" className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-subtle hover:text-text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap h-4 w-4 shrink-0" aria-hidden="true">
                          <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                        </svg>
                        响应速度排名
                      </a>
                    </li>
                    <li>
                      <a href="#method" className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-subtle hover:text-text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open h-4 w-4 shrink-0" aria-hidden="true">
                          <path d="M12 7v14" />
                          <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                        </svg>
                        统计口径
                      </a>
                    </li>
                    <li>
                      <a href="#faq" className="flex items-center gap-2.5 px-3 py-2 text-sm text-text-secondary transition-colors duration-150 hover:bg-subtle hover:text-text-primary">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help h-4 w-4 shrink-0" aria-hidden="true">
                          <circle cx="12" cy="12" r="10" />
                          <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                          <path d="M12 17h.01" />
                        </svg>
                        常见问题
                      </a>
                    </li>
                  </ul>
                </nav>
                <div className="min-w-0">
                  <header className="mb-6 flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
                    <div>
                      <h1 className="text-[28px] font-semibold leading-tight tracking-tight text-text-primary md:text-[32px]">大模型调用排行榜</h1>
                      <p className="mt-1.5 text-sm text-text-secondary">
                        TeamoRouter 上各模型的 token 用量排名，每周更新。
                        <span className="text-text-tertiary">
                          本周
                          <time dateTime="2026-11-16T00:00:00+08:00">11月16日 – 11月22日, 2026年</time>
                        </span>
                      </p>
                    </div>
                    <div className="flex shrink-0 flex-wrap items-center gap-2.5">
                      <a className="stateful inline-flex items-center justify-center whitespace-nowrap border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 h-10 rounded-none border-[#222222] bg-[#222222] px-5 text-white hover:bg-[#3a3a3a]" data-loading="false" href="/dashboard?tab=api-keys&from=rankings-zh">获取 API Key</a>
                      <a className="stateful inline-flex items-center justify-center whitespace-nowrap border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-border-default bg-elevated text-text-primary h-10 rounded-none px-5" data-loading="false" href="/zh/models">查看模型广场</a>
                    </div>
                  </header>
                  <div className="min-w-0 space-y-6">
                    <div className="surface-card rounded-2xl border border-border-subtle bg-elevated shadow-soft scroll-mt-24 p-5 md:p-8" id="top-models">
                      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h2 className="flex items-center gap-2 text-xl font-semibold text-text-primary">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chart-column h-5 w-5 shrink-0 text-text-secondary" aria-hidden="true">
                              <path d="M3 3v16a2 2 0 0 0 2 2h16" />
                              <path d="M18 17V9" />
                              <path d="M13 17V5" />
                              <path d="M8 17v-3" />
                            </svg>
                            热门模型
                          </h2>
                          <p className="mt-1 text-sm text-text-secondary">TeamoRouter 上各模型每周的 token 用量。</p>
                        </div>
                      </div>
                      <div>
                        <div className="w-full" style={{ height: "340px" }}>
                          <div className="recharts-responsive-container" style={{ width: "100%", height: "100%", minWidth: "0" }} />
                        </div>
                        <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-xs text-text-secondary sm:grid-cols-3 lg:grid-cols-5">
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#f472b6" }} aria-hidden="true" />
                            <span className="truncate">Deepseek V4.1 Flash 1017</span>
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#3b82f6" }} aria-hidden="true" />
                            <span className="truncate">Claude Opus 5.5</span>
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#22c55e" }} aria-hidden="true" />
                            <span className="truncate">DeepSeek V4.1 Flash</span>
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#f59e0b" }} aria-hidden="true" />
                            <span className="truncate">GPT 6.1 Sol</span>
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#8b5cf6" }} aria-hidden="true" />
                            <span className="truncate">Claude Sonnet 5.5</span>
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#14b8a6" }} aria-hidden="true" />
                            <span className="truncate">DeepSeek V4 Flash</span>
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#f97316" }} aria-hidden="true" />
                            <span className="truncate">GPT 6.2 Sol</span>
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#38bdf8" }} aria-hidden="true" />
                            <span className="truncate">Claude Fable 5.2</span>
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#a3e635" }} aria-hidden="true" />
                            <span className="truncate">Claude Haiku 5.5</span>
                          </li>
                          <li className="flex min-w-0 items-center gap-2">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-[3px]" style={{ backgroundColor: "#fb7185" }} aria-hidden="true" />
                            <span className="truncate">GPT-6 Astra</span>
                          </li>
                        </ul>
                      </div>
                      <div className="mt-8">
                        <div className="group/rk" data-expanded="false">
                          <ol className="grid gap-x-12 md:grid-cols-2">
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-flash-1017" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  1
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Deepseek V4.1 Flash 1017</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    29.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      6.6
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  2
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">DeepSeek V4.1 Flash</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    16.2
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      53.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-opus-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  3
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Opus 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    13.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      9.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/gpt-6.1-sol" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  4
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT 6.1 Sol</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    9.4
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      15.8
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-sonnet-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  5
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Sonnet 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    6.2
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      12.3
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-fable-5-2" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  6
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Fable 5.2</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    4.9
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      65.7
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-v4-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  7
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">DeepSeek V4 Flash</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    3.4
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      24.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-haiku-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  8
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Haiku 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    2.6
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      10.4
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/gpt-6.2-sol" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  9
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT 6.2 Sol</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    2.6
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="text-xs font-semibold text-text-tertiary">新上榜</span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/gpt-6-astra" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  10
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT-6 Astra</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    2.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      25.4
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/claude-sonnet-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  11
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Sonnet 5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.7
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      12.3
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/glm-5.3-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  12
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Zhipu</title>
                                    <path d="M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z" fill="#3859FF" fillRule="nonzero" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GLM-5.3-Flash (Ox Alpha)</span>
                                  <span className="block truncate text-xs text-text-tertiary">GLM</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.5
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      14.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/gpt-6-luna" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  13
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT-6 Luna</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.2
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      84.6
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/deepseek-v4-pro" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  14
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">DeepSeek V4 Pro 正式版</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.8
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      26.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/claude-opus-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  15
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Opus 5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.7
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      7.4
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/gpt-6-sol" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  16
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT-6 Sol</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.6
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      13.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/gpt-5.6-sol" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  17
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT-5.6 Sol</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.6
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      0.1
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/gpt-6.2-astra" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  18
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT 6.2 Astra</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.4
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="text-xs font-semibold text-text-tertiary">新上榜</span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/claude-opus-4-8" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  19
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Opus 4.8</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.4
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      19.3
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/minimax-m3.1-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  20
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <span className="text-xs font-semibold text-text-tertiary">M</span>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">MiniMax M3.1 Flash</span>
                                  <span className="block truncate text-xs text-text-tertiary">MiniMax</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.3
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      28.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/glm-5.3" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  21
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Zhipu</title>
                                    <path d="M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z" fill="#3859FF" fillRule="nonzero" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GLM-5.3</span>
                                  <span className="block truncate text-xs text-text-tertiary">GLM</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.3
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      17.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/gemini-4-hydrogen" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  22
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Google</title>
                                    <path d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z" fill="#4285F4" />
                                    <path d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z" fill="#34A853" />
                                    <path d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z" fill="#FBBC05" />
                                    <path d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z" fill="#EB4335" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Gemini 4 Hydrogen</span>
                                  <span className="block truncate text-xs text-text-tertiary">Google</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.3
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      350.7
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/deepseek-v4-flash-vision-exp" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  23
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">DeepSeek V4 Flash Vision Exp</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.2
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      17.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/gpt-5.6-luna" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  24
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT-5.6 Luna</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.2
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      45.1
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/claude-fable-5-1" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  25
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Fable 5.1</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      73.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/MiniMax-M3" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  26
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <span className="text-xs font-semibold text-text-tertiary">M</span>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">MiniMax M3</span>
                                  <span className="block truncate text-xs text-text-tertiary">MiniMax</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      467.8
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/claude-opus-4-7" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  27
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Opus 4.7</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      22.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/kimi-k3.1-pro" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  28
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <span className="text-xs font-semibold text-text-tertiary">M</span>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Kimi K3.1 Pro</span>
                                  <span className="block truncate text-xs text-text-tertiary">Moonshot</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      52.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/gemini-4-neon" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  29
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Google</title>
                                    <path d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z" fill="#4285F4" />
                                    <path d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z" fill="#34A853" />
                                    <path d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z" fill="#FBBC05" />
                                    <path d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z" fill="#EB4335" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Gemini 4 Neon</span>
                                  <span className="block truncate text-xs text-text-tertiary">Google</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="text-xs font-semibold text-text-tertiary">新上榜</span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle group-data-[expanded=false]/rk:hidden">
                              <a href="/zh/models/qwen4-max" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  30
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <span className="text-xs font-semibold text-text-tertiary">Q</span>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Qwen4 Max</span>
                                  <span className="block truncate text-xs text-text-tertiary">Qwen</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="text-xs font-semibold text-text-tertiary">新上榜</span>
                                  </span>
                                </span>
                              </a>
                            </li>
                          </ol>
                          <div className="mt-4 flex justify-center">
                            <button type="button" className="rounded-full border border-border-default bg-elevated px-5 py-2 text-sm text-text-primary transition-colors duration-150 hover:border-border-strong">查看前 30 名</button>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="surface-card rounded-2xl border border-border-subtle bg-elevated shadow-soft scroll-mt-24 p-5 md:p-8" id="by-use">
                      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h2 className="flex items-center gap-2 text-xl font-semibold text-text-primary">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-layers h-5 w-5 shrink-0 text-text-secondary" aria-hidden="true">
                              <path d="M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z" />
                              <path d="M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12" />
                              <path d="M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17" />
                            </svg>
                            按接入方式
                          </h2>
                          <p className="mt-1 text-sm text-text-secondary">按接入方式分别统计的模型排名。</p>
                        </div>
                      </div>
                      <div>
                        <div className="flex flex-wrap gap-2" role="tablist" aria-label="选择接入方式">
                          <button type="button" role="tab" id="rankings-tab-coding" aria-selected="true" aria-controls="rankings-panel-coding" className="rounded-full border px-4 py-1.5 text-sm transition-colors duration-150 border-text-primary bg-text-primary text-white">编程工具</button>
                          <button type="button" role="tab" id="rankings-tab-desktop" aria-selected="false" aria-controls="rankings-panel-desktop" className="rounded-full border px-4 py-1.5 text-sm transition-colors duration-150 border-border-default bg-elevated text-text-secondary hover:border-border-strong hover:text-text-primary">桌面应用</button>
                          <button type="button" role="tab" id="rankings-tab-code" aria-selected="false" aria-controls="rankings-panel-code" className="rounded-full border px-4 py-1.5 text-sm transition-colors duration-150 border-border-default bg-elevated text-text-secondary hover:border-border-strong hover:text-text-primary">API 调用</button>
                        </div>
                        <div role="tabpanel" id="rankings-panel-coding" aria-labelledby="rankings-tab-coding" className="mt-4">
                          <p className="mb-3 text-sm text-text-tertiary">Claude Code、Codex、OpenCode、Cline 等编程工具。</p>
                          <ol className="grid gap-x-12 md:grid-cols-2">
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-flash-1017" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  1
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Deepseek V4.1 Flash 1017</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    22.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      0.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/gpt-6.1-sol" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  2
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT 6.1 Sol</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    16.5
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      18.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-opus-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  3
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Opus 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    13.7
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      2.7
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  4
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">DeepSeek V4.1 Flash</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    10.3
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      12.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-sonnet-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  5
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Sonnet 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    7.9
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      30.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/gpt-6.2-sol" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  6
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT 6.2 Sol</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    5.6
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="text-xs font-semibold text-text-tertiary">新上榜</span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-fable-5-2" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  7
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Fable 5.2</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    4.6
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      97.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/gpt-6-astra" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  8
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT-6 Astra</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    4.5
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      29.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-haiku-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  9
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Haiku 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.9
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      17.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/glm-5.3-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  10
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Zhipu</title>
                                    <path d="M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z" fill="#3859FF" fillRule="nonzero" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GLM-5.3-Flash (Ox Alpha)</span>
                                  <span className="block truncate text-xs text-text-tertiary">GLM</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.6
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      4.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                          </ol>
                        </div>
                        <div role="tabpanel" id="rankings-panel-desktop" aria-labelledby="rankings-tab-desktop" hidden className="mt-4">
                          <p className="mb-3 text-sm text-text-tertiary">Claude Desktop、WorkBuddy、Cherry Studio 等对话与办公应用。</p>
                          <ol className="grid gap-x-12 md:grid-cols-2">
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-opus-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  1
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Opus 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    37.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      12.1
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-fable-5-2" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  2
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Fable 5.2</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    17.2
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      60.7
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-sonnet-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  3
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Sonnet 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    14.2
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      43.1
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-haiku-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  4
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Haiku 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    8.6
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      4.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-flash-1017" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  5
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Deepseek V4.1 Flash 1017</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    7.8
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      12.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-sonnet-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  6
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Sonnet 5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    6.5
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      10.6
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  7
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">DeepSeek V4.1 Flash</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    3.0
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      13.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-opus-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  8
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Opus 5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    2.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      6.1
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/gpt-6.1-sol" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  9
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT 6.1 Sol</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      42.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/glm-5.3-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  10
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Zhipu</title>
                                    <path d="M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z" fill="#3859FF" fillRule="nonzero" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GLM-5.3-Flash (Ox Alpha)</span>
                                  <span className="block truncate text-xs text-text-tertiary">GLM</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.5
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      24.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                          </ol>
                        </div>
                        <div role="tabpanel" id="rankings-panel-code" aria-labelledby="rankings-tab-code" hidden className="mt-4">
                          <p className="mb-3 text-sm text-text-tertiary">通过 OpenAI、Anthropic、Gemini SDK 或 HTTP 请求直接调用 API。</p>
                          <ol className="grid gap-x-12 md:grid-cols-2">
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-flash-1017" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  1
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Deepseek V4.1 Flash 1017</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    43.0
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      9.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  2
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">DeepSeek V4.1 Flash</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    26.2
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      113.9
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/deepseek-v4-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  3
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>DeepSeek</title>
                                    <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">DeepSeek V4 Flash</span>
                                  <span className="block truncate text-xs text-text-tertiary">DeepSeek</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    6.1
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      39.9
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/gpt-6.1-sol" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  4
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT 6.1 Sol</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    5.8
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      7.6
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-opus-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  5
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Opus 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    4.0
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      26.4
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-sonnet-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  6
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Sonnet 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.9
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      13.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/gpt-6-luna" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  7
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>OpenAI</title>
                                    <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GPT-6 Luna</span>
                                  <span className="block truncate text-xs text-text-tertiary">OpenAI</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.7
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      141.5
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/glm-5.3-flash" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  8
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Zhipu</title>
                                    <path d="M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z" fill="#3859FF" fillRule="nonzero" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">GLM-5.3-Flash (Ox Alpha)</span>
                                  <span className="block truncate text-xs text-text-tertiary">GLM</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.7
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      20.0
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-haiku-5-5" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  9
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Haiku 5.5</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    1.2
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-danger">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-down h-3.5 w-3.5">
                                        <polyline points="22 17 13.5 8.5 8.5 13.5 2 7" />
                                        <polyline points="16 17 22 17 22 11" />
                                      </svg>
                                      13.4
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                            <li className="border-b border-dashed border-border-subtle">
                              <a href="/zh/models/claude-fable-5-2" className="flex items-center gap-3 py-3 transition-colors duration-150 hover:bg-subtle">
                                <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                  10
                                  .
                                </span>
                                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                  <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                    <title>Anthropic</title>
                                    <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                  </svg>
                                </span>
                                <span className="min-w-0 flex-1">
                                  <span className="block truncate text-[15px] font-semibold text-text-primary">Claude Fable 5.2</span>
                                  <span className="block truncate text-xs text-text-tertiary">Anthropic</span>
                                </span>
                                <span className="shrink-0 text-right">
                                  <span className="block text-[15px] font-semibold tabular-nums text-text-primary">
                                    0.8
                                    %
                                  </span>
                                  <span className="block">
                                    <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                        <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                        <polyline points="16 7 22 7 22 13" />
                                      </svg>
                                      3.2
                                      %
                                    </span>
                                  </span>
                                </span>
                              </a>
                            </li>
                          </ol>
                        </div>
                      </div>
                    </div>
                    <div className="surface-card rounded-2xl border border-border-subtle bg-elevated shadow-soft scroll-mt-24 p-5 md:p-8" id="market-share">
                      <div>
                        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h2 className="flex items-center gap-2 text-xl font-semibold text-text-primary">
                              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chart-pie h-5 w-5 shrink-0 text-text-secondary" aria-hidden="true">
                                <path d="M21 12c.552 0 1.005-.449.95-.998a10 10 0 0 0-8.953-8.951c-.55-.055-.998.398-.998.95v8a1 1 0 0 0 1 1z" />
                                <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
                              </svg>
                              厂商占比
                            </h2>
                            <p className="mt-1 text-sm text-text-secondary">TeamoRouter 上各模型厂商的 token 占比，按周统计。</p>
                          </div>
                          <div className="inline-flex shrink-0 border border-border-subtle bg-elevated p-0.5 text-xs" role="group">
                            <button type="button" aria-pressed="false" className="px-3 py-1.5 font-medium transition-colors duration-150 text-text-secondary hover:text-text-primary">用量</button>
                            <button type="button" aria-pressed="true" className="px-3 py-1.5 font-medium transition-colors duration-150 bg-[#222222] text-white">占比</button>
                          </div>
                        </div>
                        <div>
                          <div className="w-full" style={{ height: "320px" }}>
                            <div className="recharts-responsive-container" style={{ width: "100%", height: "100%", minWidth: "0" }} />
                          </div>
                        </div>
                        <ol className="mt-8 grid gap-x-12 md:grid-cols-2">
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              1
                              .
                            </span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>DeepSeek</title>
                                <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                              </svg>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">DeepSeek</span>
                              <span className="block truncate text-xs text-text-tertiary">6 个模型</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: "#f472b6" }} aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              49.7
                              %
                            </span>
                          </li>
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              2
                              .
                            </span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Anthropic</title>
                                <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                              </svg>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">Anthropic</span>
                              <span className="block truncate text-xs text-text-tertiary">11 个模型</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: "#3b82f6" }} aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              30.0
                              %
                            </span>
                          </li>
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              3
                              .
                            </span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>OpenAI</title>
                                <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                              </svg>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">OpenAI</span>
                              <span className="block truncate text-xs text-text-tertiary">18 个模型</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: "#22c55e" }} aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              17.2
                              %
                            </span>
                          </li>
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              4
                              .
                            </span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Zhipu</title>
                                <path d="M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z" fill="#3859FF" fillRule="nonzero" />
                              </svg>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">GLM</span>
                              <span className="block truncate text-xs text-text-tertiary">3 个模型</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: "#8b5cf6" }} aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              1.8
                              %
                            </span>
                          </li>
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              5
                              .
                            </span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                              <span className="text-xs font-semibold text-text-tertiary">M</span>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">MiniMax</span>
                              <span className="block truncate text-xs text-text-tertiary">2 个模型</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: "#f97316" }} aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              0.4
                              %
                            </span>
                          </li>
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              6
                              .
                            </span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Google</title>
                                <path d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z" fill="#4285F4" />
                                <path d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z" fill="#34A853" />
                                <path d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z" fill="#FBBC05" />
                                <path d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z" fill="#EB4335" />
                              </svg>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">Google</span>
                              <span className="block truncate text-xs text-text-tertiary">9 个模型</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: "#f59e0b" }} aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              0.4
                              %
                            </span>
                          </li>
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              7
                              .
                            </span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                              <span className="text-xs font-semibold text-text-tertiary">Q</span>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">Qwen</span>
                              <span className="block truncate text-xs text-text-tertiary">3 个模型</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              0.2
                              %
                            </span>
                          </li>
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              8
                              .
                            </span>
                            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                              <span className="text-xs font-semibold text-text-tertiary">M</span>
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">Moonshot</span>
                              <span className="block truncate text-xs text-text-tertiary">2 个模型</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: "#14b8a6" }} aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              0.1
                              %
                            </span>
                          </li>
                        </ol>
                      </div>
                    </div>
                    <div className="surface-card rounded-2xl border border-border-subtle bg-elevated shadow-soft scroll-mt-24 p-5 md:p-8" id="open-closed">
                      <div>
                        <div className="mb-6 flex flex-wrap items-start justify-between gap-3">
                          <div className="min-w-0">
                            <h2 className="flex items-center gap-2 text-xl font-semibold text-text-primary">
                              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock-open h-5 w-5 shrink-0 text-text-secondary" aria-hidden="true">
                                <rect width={18} height={11} x="3" y="11" rx="2" ry="2" />
                                <path d="M7 11V7a5 5 0 0 1 9.9-1" />
                              </svg>
                              开源与闭源占比
                            </h2>
                            <p className="mt-1 text-sm text-text-secondary">TeamoRouter 上开源与闭源模型的 token 占比，按周统计。</p>
                          </div>
                          <div className="inline-flex shrink-0 border border-border-subtle bg-elevated p-0.5 text-xs" role="group">
                            <button type="button" aria-pressed="false" className="px-3 py-1.5 font-medium transition-colors duration-150 text-text-secondary hover:text-text-primary">用量</button>
                            <button type="button" aria-pressed="true" className="px-3 py-1.5 font-medium transition-colors duration-150 bg-[#222222] text-white">占比</button>
                          </div>
                        </div>
                        <div>
                          <div className="w-full" style={{ height: "320px" }}>
                            <div className="recharts-responsive-container" style={{ width: "100%", height: "100%", minWidth: "0" }} />
                          </div>
                        </div>
                        <ol className="mt-8 grid gap-x-12 md:grid-cols-2">
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              1
                              .
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">开源</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: "#3b82f6" }} aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              52.2
                              %
                            </span>
                          </li>
                          <li className="flex items-center gap-3 border-b border-dashed border-border-subtle py-3">
                            <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                              2
                              .
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[15px] font-semibold text-text-primary">闭源</span>
                            </span>
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ backgroundColor: "#f97316" }} aria-hidden="true" />
                            <span className="w-14 shrink-0 text-right text-[15px] font-semibold tabular-nums text-text-primary">
                              47.8
                              %
                            </span>
                          </li>
                        </ol>
                      </div>
                    </div>
                    <div className="surface-card rounded-2xl border border-border-subtle bg-elevated shadow-soft scroll-mt-24 p-5 md:p-8" id="cost">
                      <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                        <div className="min-w-0">
                          <h2 className="flex items-center gap-2 text-xl font-semibold text-text-primary">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-receipt h-5 w-5 shrink-0 text-text-secondary" aria-hidden="true">
                              <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                              <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                              <path d="M12 17.5v-11" />
                            </svg>
                            单次请求成本
                          </h2>
                          <p className="mt-1 text-sm text-text-secondary">用量前 10 的模型单次请求的平均成本（按官方价计算），按接入方式区分。</p>
                        </div>
                      </div>
                      <div>
                        <ul className="mb-4 flex flex-wrap justify-end gap-x-5 gap-y-1 text-xs text-text-secondary">
                          <li className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#3b82f6" }} aria-hidden="true" />
                            编程工具
                          </li>
                          <li className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#22c55e" }} aria-hidden="true" />
                            桌面应用
                          </li>
                          <li className="flex items-center gap-1.5">
                            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: "#f59e0b" }} aria-hidden="true" />
                            API 调用
                          </li>
                        </ul>
                        <div className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-border-subtle pb-2 text-xs text-text-tertiary md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                          <span className="pl-9">模型</span>
                          <span className="relative h-4">
                            <span className="absolute -translate-x-1/2 tabular-nums" style={{ left: "0%" }}>$0.001</span>
                            <span className="absolute -translate-x-1/2 tabular-nums" style={{ left: "33.33333333333333%" }}>$0.01</span>
                            <span className="absolute -translate-x-1/2 tabular-nums" style={{ left: "66.66666666666666%" }}>$0.1</span>
                            <span className="absolute -translate-x-1/2 tabular-nums" style={{ left: "100%" }}>$1</span>
                          </span>
                        </div>
                        <ol>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/deepseek-flash" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">1</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>DeepSeek</title>
                                  <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">DeepSeek V4.1 Flash</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "14.696969402173924%", width: "2.8906939602040254%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "17.54464257966147%" }} title="编程工具 $0.0034">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "17.58766336237795%" }} title="桌面应用 $0.0034">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "14.696969402173924%" }} title="API 调用 $0.0028">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "16.142316382275936%", color: "var(--text-secondary, #6b6b6b)" }}>$0.0028–0.0034</span>
                            </span>
                          </li>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/deepseek-flash-1017" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">2</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>DeepSeek</title>
                                  <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">Deepseek V4.1 Flash 1017</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "13.14838936087388%", width: "2.755652463114874%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "15.059547850809674%" }} title="编程工具 $0.0028">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "13.14838936087388%" }} title="桌面应用 $0.0025">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "15.904041823988754%" }} title="API 调用 $0.0030">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "14.526215592431317%", color: "var(--text-secondary, #6b6b6b)" }}>$0.0025–0.0030</span>
                            </span>
                          </li>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/deepseek-v4-flash" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">3</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>DeepSeek</title>
                                  <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">DeepSeek V4 Flash</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "22.248431762998464%", width: "5.983412404328998%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "25.621270041587145%" }} title="编程工具 $0.0059">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "28.231844167327463%" }} title="桌面应用 $0.0070">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "22.248431762998464%" }} title="API 调用 $0.0046">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "25.240137965162965%", color: "var(--text-secondary, #6b6b6b)" }}>$0.0046–0.0070</span>
                            </span>
                          </li>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/claude-haiku-5-5" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">4</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>Anthropic</title>
                                  <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">Claude Haiku 5.5</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "9.888839675384364%", width: "35.41370119325774%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "38.27646991449152%" }} title="编程工具 $0.014">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "45.3025408686421%" }} title="桌面应用 $0.023">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "9.888839675384364%" }} title="API 调用 $0.0020">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "9.888839675384364%", color: "#f59e0b" }}>$0.0020</span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "41.789505391566806%", color: "var(--text-secondary, #6b6b6b)" }}>$0.014–0.023</span>
                            </span>
                          </li>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/gpt-6.1-sol" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">5</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>OpenAI</title>
                                  <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">GPT 6.1 Sol</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "50.79154889371882%", width: "6.860775316346846%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "57.652324210065665%" }} title="编程工具 $0.054">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "55.9718413761118%" }} title="桌面应用 $0.048">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "50.79154889371882%" }} title="API 调用 $0.033">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "54.22193655189224%", color: "var(--text-secondary, #6b6b6b)" }}>$0.033–0.054</span>
                            </span>
                          </li>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/claude-sonnet-5-5" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">6</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>Anthropic</title>
                                  <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">Claude Sonnet 5.5</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "58.85810138070148%", width: "4.5963158221064475%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "58.85810138070148%" }} title="编程工具 $0.058">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "61.53219205151612%" }} title="桌面应用 $0.070">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "63.454417202807925%" }} title="API 调用 $0.080">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "61.1562592917547%", color: "var(--text-secondary, #6b6b6b)" }}>$0.058–0.080</span>
                            </span>
                          </li>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/gpt-6.2-sol" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">7</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>OpenAI</title>
                                  <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">GPT 6.2 Sol</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "58.36569948124396%", width: "5.680110366038527%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "64.04580984728248%" }} title="编程工具 $0.083">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "60.21956447759344%" }} title="桌面应用 $0.064">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "58.36569948124396%" }} title="API 调用 $0.056">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "61.205754664263225%", color: "var(--text-secondary, #6b6b6b)" }}>$0.056–0.083</span>
                            </span>
                          </li>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/claude-opus-5-5" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">8</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>Anthropic</title>
                                  <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">Claude Opus 5.5</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "71.4743872696849%", width: "8.657640443622213%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "71.4743872696849%" }} title="编程工具 $0.14">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "72.56144615012462%" }} title="桌面应用 $0.15">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "80.13202771330711%" }} title="API 调用 $0.25">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "72.01791670990477%", color: "var(--text-secondary, #6b6b6b)" }}>$0.14–0.15</span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "80.13202771330711%", color: "#f59e0b" }}>$0.25</span>
                            </span>
                          </li>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/claude-fable-5-2" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">9</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>Anthropic</title>
                                  <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">Claude Fable 5.2</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "77.77888851699055%", width: "3.2445707736345355%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "77.77888851699055%" }} title="编程工具 $0.22">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "80.24409692798797%" }} title="桌面应用 $0.26">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "81.02345929062508%" }} title="API 调用 $0.27">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "79.40117390380782%", color: "var(--text-secondary, #6b6b6b)" }}>$0.22–0.27</span>
                            </span>
                          </li>
                          <li className="grid grid-cols-[minmax(0,14rem)_minmax(0,1fr)] items-center gap-x-6 border-b border-dashed border-border-subtle md:grid-cols-[minmax(0,18rem)_minmax(0,1fr)]">
                            <a href="/zh/models/gpt-6-astra" className="flex min-w-0 items-center gap-3 py-3 hover:underline">
                              <span className="w-5 shrink-0 text-right text-sm tabular-nums text-text-tertiary">10</span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>OpenAI</title>
                                  <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                </svg>
                              </span>
                              <span className="truncate text-[15px] font-semibold text-text-primary">GPT-6 Astra</span>
                            </a>
                            <span className="relative block h-12">
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "0%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "33.33333333333333%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "66.66666666666666%" }} aria-hidden="true" />
                              <span className="absolute inset-y-0 w-px bg-border-subtle" style={{ left: "100%" }} aria-hidden="true" />
                              <span className="absolute top-[30px] h-px bg-text-tertiary/40" style={{ left: "79.30595218427095%", width: "2.6168855961502686%" }} aria-hidden="true" />
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "81.92283778042122%" }} title="编程工具 $0.29">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#3b82f6" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "80.94916553824696%" }} title="桌面应用 $0.27">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#22c55e" }} />
                              </span>
                              <span className="absolute top-[26px] -translate-x-1/2" style={{ left: "79.30595218427095%" }} title="API 调用 $0.24">
                                <span className="block h-2.5 w-2.5 rounded-full ring-2 ring-[var(--surface,white)]" style={{ backgroundColor: "#f59e0b" }} />
                              </span>
                              <span className="absolute top-[6px] -translate-x-1/2 whitespace-nowrap text-[11px] font-medium tabular-nums" style={{ left: "80.61439498234608%", color: "var(--text-secondary, #6b6b6b)" }}>$0.24–0.29</span>
                            </span>
                          </li>
                        </ol>
                      </div>
                    </div>
                    <div className="grid gap-6 xl:grid-cols-2">
                      <div className="surface-card rounded-2xl border border-border-subtle bg-elevated shadow-soft scroll-mt-24 p-5 md:p-8" id="growing">
                        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                          <div className="min-w-0">
                            <h2 className="flex items-center gap-2 text-xl font-semibold text-text-primary">
                              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-5 w-5 shrink-0 text-text-secondary" aria-hidden="true">
                                <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                <polyline points="16 7 22 7 22 13" />
                              </svg>
                              用量增长排名
                            </h2>
                            <p className="mt-1 text-sm text-text-secondary">token 份额周环比增幅最高的模型 · 份额 0.5% 以上</p>
                          </div>
                        </div>
                        <ol className="grid">
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/gpt-6-luna" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                1
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>OpenAI</title>
                                  <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">GPT-6 Luna</span>
                              <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                  <polyline points="16 7 22 7 22 13" />
                                </svg>
                                84.6
                                %
                              </span>
                            </a>
                          </li>
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/claude-fable-5-2" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                2
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>Anthropic</title>
                                  <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">Claude Fable 5.2</span>
                              <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                  <polyline points="16 7 22 7 22 13" />
                                </svg>
                                65.7
                                %
                              </span>
                            </a>
                          </li>
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/deepseek-flash" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                3
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>DeepSeek</title>
                                  <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">DeepSeek V4.1 Flash</span>
                              <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                  <polyline points="16 7 22 7 22 13" />
                                </svg>
                                53.2
                                %
                              </span>
                            </a>
                          </li>
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/deepseek-v4-flash" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                4
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>DeepSeek</title>
                                  <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">DeepSeek V4 Flash</span>
                              <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                  <polyline points="16 7 22 7 22 13" />
                                </svg>
                                24.2
                                %
                              </span>
                            </a>
                          </li>
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/claude-opus-5" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                5
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>Anthropic</title>
                                  <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">Claude Opus 5</span>
                              <span className="inline-flex items-center gap-0.5 text-xs font-semibold tabular-nums text-semantic-success">
                                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up h-3.5 w-3.5">
                                  <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                                  <polyline points="16 7 22 7 22 13" />
                                </svg>
                                7.4
                                %
                              </span>
                            </a>
                          </li>
                        </ol>
                      </div>
                      <div className="surface-card rounded-2xl border border-border-subtle bg-elevated shadow-soft scroll-mt-24 p-5 md:p-8" id="fastest">
                        <div className="mb-5 flex flex-wrap items-end justify-between gap-3">
                          <div className="min-w-0">
                            <h2 className="flex items-center gap-2 text-xl font-semibold text-text-primary">
                              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap h-5 w-5 shrink-0 text-text-secondary" aria-hidden="true">
                                <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                              </svg>
                              响应速度排名
                            </h2>
                            <p className="mt-1 text-sm text-text-secondary">流式请求的平均首 token 延迟，由低到高 · 份额 0.5% 以上</p>
                          </div>
                        </div>
                        <ol className="grid">
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/claude-sonnet-5" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                1
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>Anthropic</title>
                                  <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">Claude Sonnet 5</span>
                              <span className="text-[15px] font-semibold tabular-nums text-text-primary">2.1s</span>
                            </a>
                          </li>
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/deepseek-v4-flash" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                2
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>DeepSeek</title>
                                  <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">DeepSeek V4 Flash</span>
                              <span className="text-[15px] font-semibold tabular-nums text-text-primary">2.2s</span>
                            </a>
                          </li>
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/deepseek-v4-pro" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                3
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>DeepSeek</title>
                                  <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">DeepSeek V4 Pro 正式版</span>
                              <span className="text-[15px] font-semibold tabular-nums text-text-primary">2.9s</span>
                            </a>
                          </li>
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/claude-haiku-5-5" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                4
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>Anthropic</title>
                                  <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">Claude Haiku 5.5</span>
                              <span className="text-[15px] font-semibold tabular-nums text-text-primary">3.2s</span>
                            </a>
                          </li>
                          <li className="border-b border-dashed border-border-subtle last:border-b-0">
                            <a href="/zh/models/deepseek-flash-1017" className="flex items-center gap-3 py-3 hover:bg-subtle">
                              <span className="w-6 shrink-0 text-right text-sm tabular-nums text-text-tertiary">
                                5
                                .
                              </span>
                              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded border border-border-subtle bg-elevated" aria-hidden="true">
                                <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                  <title>DeepSeek</title>
                                  <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                                </svg>
                              </span>
                              <span className="min-w-0 flex-1 truncate text-[15px] font-semibold text-text-primary">Deepseek V4.1 Flash 1017</span>
                              <span className="text-[15px] font-semibold tabular-nums text-text-primary">3.2s</span>
                            </a>
                          </li>
                        </ol>
                      </div>
                    </div>
                    <div className="grid gap-6 xl:grid-cols-2">
                      <div className="surface-card rounded-2xl border border-border-subtle bg-elevated shadow-soft scroll-mt-24 p-5 md:p-8" id="method">
                        <h2 className="flex items-center gap-2 text-lg font-semibold text-text-primary">
                          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open h-5 w-5 text-text-secondary" aria-hidden="true">
                            <path d="M12 7v14" />
                            <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                          </svg>
                          统计口径
                        </h2>
                        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-text-secondary">
                          <li>token 指统计区间内到达 TeamoRouter 的每次请求的输入加输出（含缓存）token，按调用方请求的模型 ID 归类。</li>
                          <li>免费模型不进榜；单个账号贡献超过该模型一周 token 一半的模型也不进榜，避免一个批量任务把某个模型顶上榜首。</li>
                          <li>首 token 延迟指成功的流式请求从发出到收到第一段内容的平均耗时。</li>
                          <li>开源指公开发布模型权重的厂商：DeepSeek、GLM、MiniMax、Kimi，以及 Qwen 的开源系列；单次请求成本按官方价计算。</li>
                          <li>不使用、不展示任何账号、提示词和输出内容，只用每个模型的汇总数。</li>
                        </ul>
                        <p className="mt-3 text-sm text-text-tertiary">本周未进榜：3 个免费模型，23 个主要由单个账号贡献用量的模型。</p>
                      </div>
                      <div className="surface-card rounded-2xl border border-border-subtle bg-elevated shadow-soft scroll-mt-24 p-5 md:p-8" id="faq">
                        <h2 className="flex items-center gap-2 text-lg font-semibold text-text-primary">
                          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help h-5 w-5 text-text-secondary" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <path d="M12 17h.01" />
                          </svg>
                          常见问题
                        </h2>
                        <dl className="mt-3 space-y-4">
                          <div>
                            <dt className="text-[15px] font-semibold text-text-primary">这周调用最多的大模型 API 是哪个？</dt>
                            <dd className="mt-1 text-sm leading-relaxed text-text-secondary">近 7 天在 TeamoRouter 上 token 占比最高的是 Deepseek V4.1 Flash 1017。</dd>
                          </div>
                          <div>
                            <dt className="text-[15px] font-semibold text-text-primary">排行榜多久更新一次？</dt>
                            <dd className="mt-1 text-sm leading-relaxed text-text-secondary">每周一次，页面顶部的日期是这份榜单覆盖的 7 天。</dd>
                          </div>
                          <div>
                            <dt className="text-[15px] font-semibold text-text-primary">榜上的模型能用一个 API Key 调用吗？</dt>
                            <dd className="mt-1 text-sm leading-relaxed text-text-secondary">可以。榜上每个模型都能用同一个 TeamoRouter API Key 调用，兼容 OpenAI 和 Anthropic 接口。</dd>
                          </div>
                        </dl>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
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

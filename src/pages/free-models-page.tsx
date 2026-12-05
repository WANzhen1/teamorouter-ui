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
            <div className="mpz-page mx-auto max-w-[1560px] px-5 pb-16 pt-10 sm:px-8 sm:pb-24 md:pt-28 lg:px-10 lg:pt-32 xl:px-14">
              <header className="flex flex-col gap-4 pb-8 sm:gap-6 sm:pb-12 md:flex-row md:items-end md:justify-between md:px-6 md:pb-14">
                <h1 className="mpz-in max-w-[560px] text-[28px] font-semibold leading-[1.16] tracking-tight text-text-primary sm:text-4xl sm:leading-[1.12] md:text-5xl md:leading-[1.16]">
                  <span className="inline-block">一个 Key，全部模型，</span>
                  <span className="inline-block">可用于生产环境</span>
                </h1>
                <div className="mpz-in mpz-in-2 flex max-w-[480px] flex-col gap-4 sm:gap-5 md:items-end">
                  <p className="text-[15px] leading-relaxed text-text-secondary sm:text-base md:text-right">
                    <span className="inline-block">比较全球先进 AI 模型供应商的</span>
                    <span className="inline-block">价格、时延、可用性等</span>
                    <span className="inline-block">全方位指标。</span>
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 md:justify-end">
                    <a className="stateful inline-flex items-center justify-center whitespace-nowrap border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 h-10 rounded-none border-[#222222] bg-[#222222] px-5 text-white hover:bg-[#3a3a3a]" data-loading="false" href="/dashboard?tab=api-keys">获取 API Key</a>
                    <a className="stateful inline-flex items-center justify-center whitespace-nowrap border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-border-default bg-elevated text-text-primary h-10 rounded-none px-5" data-loading="false" href="/docs/api-integration">查看 API 文档</a>
                  </div>
                </div>
              </header>
              <section id="model-plaza" className="space-y-5">
                <div className="mpz-card mobile-flush-card overflow-clip mpz-armed">
                  <div className="mpz-in mpz-in-3 mpz-toolbar flex-col gap-2.5 py-2.5 sm:gap-3 sm:px-6 sm:py-3.5 lg:flex-row lg:items-center hidden">
                    <div className="relative w-full lg:w-[260px] lg:shrink-0">
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search pointer-events-none absolute left-3 top-1/2 z-10 h-4 w-4 -translate-y-1/2 text-text-tertiary" aria-hidden="true">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                      </svg>
                      <input type="text" placeholder="搜索模型…" aria-label="搜索模型" className="h-9 w-full border border-border-default bg-white pl-9 pr-3 text-sm sm:h-10 sm:pr-4 text-text-primary placeholder:text-text-tertiary focus:outline-none focus-visible:ring-2 focus-visible:ring-border-focus" value="" />
                    </div>
                    <div className="flex items-center gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-2.5 lg:flex-1 lg:justify-between lg:overflow-visible lg:pl-4">
                      <div className="flex shrink-0 items-center gap-2">
                        <div className="relative shrink-0">
                          <button type="button" aria-haspopup="listbox" aria-expanded="false" className="stateful inline-flex h-9 items-center gap-1.5 whitespace-nowrap border px-2.5 text-sm sm:h-10 sm:px-3 transition-colors focus:outline-none focus-visible:border-border-focus border-border-default bg-white text-text-primary hover:bg-hover/60">
                            <span className="font-medium">模型厂商</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down h-4 w-4 text-text-secondary transition-transform" aria-hidden="true">
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </button>
                        </div>
                        <div className="relative shrink-0">
                          <button type="button" aria-haspopup="listbox" aria-expanded="false" className="stateful inline-flex h-9 items-center gap-1.5 whitespace-nowrap border px-2.5 text-sm sm:h-10 sm:px-3 transition-colors focus:outline-none focus-visible:border-border-focus border-border-default bg-white text-text-primary hover:bg-hover/60">
                            <span className="font-medium">模态</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down h-4 w-4 text-text-secondary transition-transform" aria-hidden="true">
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </button>
                        </div>
                        <div className="relative shrink-0">
                          <button type="button" aria-haspopup="listbox" aria-expanded="false" className="stateful inline-flex h-9 items-center gap-1.5 whitespace-nowrap border px-2.5 text-sm sm:h-10 sm:px-3 transition-colors focus:outline-none focus-visible:border-border-focus border-border-strong bg-white text-text-primary">
                            <span className="font-medium">属性</span>
                            <span className="inline-flex h-5 min-w-5 items-center justify-center bg-text-primary px-1.5 font-mono text-[11px] font-bold leading-none text-text-inverse">1</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down h-4 w-4 text-text-secondary transition-transform" aria-hidden="true">
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </button>
                        </div>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <div className="relative shrink-0">
                          <button type="button" aria-haspopup="listbox" aria-expanded="false" className="stateful inline-flex h-9 items-center gap-1.5 whitespace-nowrap border px-2.5 text-sm sm:h-10 sm:px-3 transition-colors focus:outline-none focus-visible:border-border-focus border-border-default bg-white text-text-primary hover:bg-hover/60">
                            <span className="font-medium">默认排序</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up-down h-4 w-4 text-text-secondary" aria-hidden="true">
                              <path d="m21 16-4 4-4-4" />
                              <path d="M17 20V4" />
                              <path d="m3 8 4-4 4 4" />
                              <path d="M7 4v16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="relative">
                    <div className="mpz-scroll overflow-x-auto">
                      <table aria-label="模型广场" className="mpz-table w-full min-w-[1240px] border-collapse text-sm">
                        <thead>
                          <tr className="text-left text-[13px] font-normal text-text-secondary [&>th]:whitespace-nowrap">
                            <th scope="col" className="px-5 py-4 font-normal">模型名称</th>
                            <th scope="col" className="px-3 py-4 font-normal">上下文 / 时长</th>
                            <th scope="col" className="px-3 py-4 font-normal">输入价格</th>
                            <th scope="col" className="px-3 py-4 font-normal">输出价格</th>
                            <th scope="col" className="px-3 py-4 font-normal">缓存价格</th>
                            <th scope="col" className="p-0 font-normal">
                              <span className="flex h-full w-full items-center gap-1 px-3 py-4">
                                <span className="inline-flex items-center gap-1">
                                  首字时延（TTFT）
                                  <button type="button" aria-label="首字时延（TTFT）" className="stateful -m-1.5 inline-flex shrink-0 p-1.5 text-text-tertiary transition-colors hover:text-text-secondary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help h-3.5 w-3.5" aria-hidden="true">
                                      <circle cx="12" cy="12" r="10" />
                                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                                      <path d="M12 17h.01" />
                                    </svg>
                                  </button>
                                </span>
                              </span>
                            </th>
                            <th scope="col" className="p-0 font-normal">
                              <span className="flex h-full w-full items-center gap-1 px-3 py-4">
                                <span className="inline-flex items-center gap-1">
                                  输出速度（TPS）
                                  <button type="button" aria-label="输出速度（TPS）" className="stateful -m-1.5 inline-flex shrink-0 p-1.5 text-text-tertiary transition-colors hover:text-text-secondary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help h-3.5 w-3.5" aria-hidden="true">
                                      <circle cx="12" cy="12" r="10" />
                                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                                      <path d="M12 17h.01" />
                                    </svg>
                                  </button>
                                </span>
                              </span>
                            </th>
                            <th scope="col" className="px-3 py-4 font-normal">供应商</th>
                            <th scope="col" className="p-0 font-normal">
                              <span className="flex w-full items-center px-3 py-4">
                                <span className="inline-flex items-center gap-1">
                                  可用率（SLA）
                                  <span className="sla-hit" role="button" aria-label="数值表示近24小时的请求成功率；色柱为近 24 小时逐时成功率，>95% 正常、90–95% 波动、70–90% 异常、<70% 受损。" aria-expanded="false" tabIndex={0}>
                                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help h-3.5 w-3.5 shrink-0 text-text-tertiary" aria-hidden="true">
                                      <circle cx="12" cy="12" r="10" />
                                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                                      <path d="M12 17h.01" />
                                    </svg>
                                  </span>
                                </span>
                              </span>
                            </th>
                            <th scope="col" className="p-0 font-normal">
                              <span className="flex h-full w-full items-center gap-1 px-3 py-4">
                                <span className="inline-flex items-center gap-1">
                                  数据安全
                                  <button type="button" aria-label="数据安全" className="stateful -m-1.5 inline-flex shrink-0 p-1.5 text-text-tertiary transition-colors hover:text-text-secondary">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help h-3.5 w-3.5" aria-hidden="true">
                                      <circle cx="12" cy="12" r="10" />
                                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                                      <path d="M12 17h.01" />
                                    </svg>
                                  </button>
                                </span>
                              </span>
                            </th>
                            <th scope="col" className="px-3 py-4 font-normal">发布时间</th>
                          </tr>
                        </thead>
                        <tbody>
                          <tr className="mpz-row cursor-pointer transition-colors" tabIndex={0} aria-label="Gemini 4 Hydrogen福利版 — 查看模型详情">
                            <th scope="row" className="px-5 py-5 text-left font-normal">
                              <span className="flex flex-col gap-1.5">
                                <span className="flex flex-wrap items-center gap-2">
                                  <a className="text-[15px] font-semibold text-text-primary underline-offset-4 transition-colors hover:underline" href="/models/gemini-4-hydrogen-free">Gemini 4 Hydrogen福利版</a>
                                  <span className="inline-flex h-5 shrink-0 items-center whitespace-nowrap bg-[#222222] px-[7px] font-mono text-[11px] font-bold text-white">0.01 折</span>
                                </span>
                                <span className="text-xs text-text-tertiary">Google</span>
                              </span>
                            </th>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">1M</td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$1.5</span>
                                <span className="text-[15px] font-semibold text-text-primary">$0.0015</span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$7.5</span>
                                <span className="text-[15px] font-semibold text-text-primary">$0.0075</span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$0.075</span>
                                <span className="text-text-primary">$0.0001</span>
                              </span>
                            </td>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">—</td>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">—</td>
                            <td className="px-3 py-5">
                              <span className="pmc-rts inline-flex items-center">
                                <span role="img" aria-label="Google Vertex" tabIndex={0} className="pmc-rt" style={{ marginLeft: "0", zIndex: "1" }}>
                                  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                                    <use href="/brand/route-icons.svg#route-icons__route-vertex" />
                                  </svg>
                                  <span className="pmc-rt-tip" aria-hidden="true">Vertex</span>
                                </span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-1">
                                <span className="font-semibold tabular-nums text-text-tertiary">—</span>
                                <span role="img" aria-label="近 24 小时可用性" className="pmc-sla-strip">
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                </span>
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-3 py-5">
                              <span className="inline-flex items-center gap-1.5 text-text-secondary">
                                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-4 w-4 shrink-0" aria-hidden="true">
                                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                                  <path d="m9 12 2 2 4-4" />
                                </svg>
                                不用于训练
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-3 py-5 tabular-nums text-text-secondary">2026年11月13日</td>
                          </tr>
                          <tr className="mpz-row cursor-pointer transition-colors" tabIndex={0} aria-label="DeepSeek V4.1 Flash福利版 — 查看模型详情">
                            <th scope="row" className="px-5 py-5 text-left font-normal">
                              <span className="flex flex-col gap-1.5">
                                <span className="flex flex-wrap items-center gap-2">
                                  <a className="text-[15px] font-semibold text-text-primary underline-offset-4 transition-colors hover:underline" href="/models/deepseek-flash-free">DeepSeek V4.1 Flash福利版</a>
                                  <span className="inline-flex h-5 shrink-0 items-center whitespace-nowrap bg-[#222222] px-[7px] font-mono text-[11px] font-bold text-white">0.01 折</span>
                                </span>
                                <span className="text-xs text-text-tertiary">DeepSeek</span>
                              </span>
                            </th>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">1M</td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$0.15</span>
                                <span className="text-[15px] font-semibold text-text-primary">$0.0001</span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$0.6</span>
                                <span className="text-[15px] font-semibold text-text-primary">$0.0006</span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$0.003</span>
                                <span className="text-text-primary">$0</span>
                              </span>
                            </td>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">—</td>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">—</td>
                            <td className="px-3 py-5">
                              <span className="pmc-rts inline-flex items-center">
                                <span role="img" aria-label="DeepSeek" tabIndex={0} className="pmc-rt" style={{ marginLeft: "0", zIndex: "3" }}>
                                  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                                    <use href="/brand/route-icons.svg#route-icons__route-deepseek" />
                                  </svg>
                                  <span className="pmc-rt-tip" aria-hidden="true">DeepSeek</span>
                                </span>
                                <span role="img" aria-label="火山引擎" tabIndex={0} className="pmc-rt" style={{ marginLeft: "-8px", zIndex: "2" }}>
                                  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                                    <use href="/brand/route-icons.svg#route-icons__route-volcengine" />
                                  </svg>
                                  <span className="pmc-rt-tip" aria-hidden="true">火山引擎</span>
                                </span>
                                <span role="img" aria-label="腾讯云" tabIndex={0} className="pmc-rt" style={{ marginLeft: "-8px", zIndex: "1" }}>
                                  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                                    <use href="/brand/route-icons.svg#route-icons__route-tencent" />
                                  </svg>
                                  <span className="pmc-rt-tip" aria-hidden="true">腾讯云</span>
                                </span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-1">
                                <span className="font-semibold tabular-nums text-text-tertiary">—</span>
                                <span role="img" aria-label="近 24 小时可用性" className="pmc-sla-strip">
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                </span>
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-3 py-5">
                              <span className="inline-flex items-center gap-1.5 text-text-secondary">
                                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-4 w-4 shrink-0" aria-hidden="true">
                                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                                  <path d="m9 12 2 2 4-4" />
                                </svg>
                                不用于训练
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-3 py-5 tabular-nums text-text-secondary">2026年9月10日</td>
                          </tr>
                          <tr className="mpz-row cursor-pointer transition-colors" tabIndex={0} aria-label="DeepSeek V4 Flash福利版 — 查看模型详情">
                            <th scope="row" className="px-5 py-5 text-left font-normal">
                              <span className="flex flex-col gap-1.5">
                                <span className="flex flex-wrap items-center gap-2">
                                  <a className="text-[15px] font-semibold text-text-primary underline-offset-4 transition-colors hover:underline" href="/models/deepseek-v4-flash-free">DeepSeek V4 Flash福利版</a>
                                  <span className="inline-flex h-5 shrink-0 items-center whitespace-nowrap bg-[#222222] px-[7px] font-mono text-[11px] font-bold text-white">0.01 折</span>
                                </span>
                                <span className="text-xs text-text-tertiary">DeepSeek</span>
                              </span>
                            </th>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">1M</td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$0.44</span>
                                <span className="text-[15px] font-semibold text-text-primary">$0.0004</span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$1.32</span>
                                <span className="text-[15px] font-semibold text-text-primary">$0.0013</span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$0.014</span>
                                <span className="text-text-primary">$0</span>
                              </span>
                            </td>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">—</td>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">—</td>
                            <td className="px-3 py-5">
                              <span className="pmc-rts inline-flex items-center">
                                <span role="img" aria-label="DeepSeek" tabIndex={0} className="pmc-rt" style={{ marginLeft: "0", zIndex: "4" }}>
                                  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                                    <use href="/brand/route-icons.svg#route-icons__route-deepseek" />
                                  </svg>
                                  <span className="pmc-rt-tip" aria-hidden="true">DeepSeek</span>
                                </span>
                                <span role="img" aria-label="百度智能云" tabIndex={0} className="pmc-rt" style={{ marginLeft: "-8px", zIndex: "3" }}>
                                  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                                    <use href="/brand/route-icons.svg#route-icons__route-baidu" />
                                  </svg>
                                  <span className="pmc-rt-tip" aria-hidden="true">百度云</span>
                                </span>
                                <span role="img" aria-label="火山引擎" tabIndex={0} className="pmc-rt" style={{ marginLeft: "-8px", zIndex: "2" }}>
                                  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                                    <use href="/brand/route-icons.svg#route-icons__route-volcengine" />
                                  </svg>
                                  <span className="pmc-rt-tip" aria-hidden="true">火山引擎</span>
                                </span>
                                <span role="img" aria-label="腾讯云" tabIndex={0} className="pmc-rt" style={{ marginLeft: "-8px", zIndex: "1" }}>
                                  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                                    <use href="/brand/route-icons.svg#route-icons__route-tencent" />
                                  </svg>
                                  <span className="pmc-rt-tip" aria-hidden="true">腾讯云</span>
                                </span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-1">
                                <span className="font-semibold tabular-nums text-text-tertiary">—</span>
                                <span role="img" aria-label="近 24 小时可用性" className="pmc-sla-strip">
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                </span>
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-3 py-5">
                              <span className="inline-flex items-center gap-1.5 text-text-secondary">
                                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-4 w-4 shrink-0" aria-hidden="true">
                                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                                  <path d="m9 12 2 2 4-4" />
                                </svg>
                                不用于训练
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-3 py-5 tabular-nums text-text-secondary">2026年4月24日</td>
                          </tr>
                          <tr className="mpz-row cursor-pointer transition-colors" tabIndex={0} aria-label="GLM 5.3 Flash福利版 — 查看模型详情">
                            <th scope="row" className="px-5 py-5 text-left font-normal">
                              <span className="flex flex-col gap-1.5">
                                <span className="flex flex-wrap items-center gap-2">
                                  <a className="text-[15px] font-semibold text-text-primary underline-offset-4 transition-colors hover:underline" href="/models/glm-5.3-flash-free">GLM 5.3 Flash福利版</a>
                                  <span className="inline-flex h-5 shrink-0 items-center whitespace-nowrap bg-[#222222] px-[7px] font-mono text-[11px] font-bold text-white">0.01 折</span>
                                </span>
                                <span className="text-xs text-text-tertiary">GLM</span>
                              </span>
                            </th>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">1M</td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$0.114</span>
                                <span className="text-[15px] font-semibold text-text-primary">$0.0001</span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$0.4</span>
                                <span className="text-[15px] font-semibold text-text-primary">$0.0004</span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-0.5 tabular-nums">
                                <span className="text-xs leading-4 text-text-tertiary line-through decoration-1">$0.03</span>
                                <span className="text-text-primary">$0</span>
                              </span>
                            </td>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">—</td>
                            <td className="px-3 py-5 tabular-nums text-text-secondary">—</td>
                            <td className="px-3 py-5">
                              <span className="pmc-rts inline-flex items-center">
                                <span role="img" aria-label="Z.AI" tabIndex={0} className="pmc-rt" style={{ marginLeft: "0", zIndex: "1" }}>
                                  <svg width={13} height={13} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                                    <use href="/brand/route-icons.svg#route-icons__route-zhipu" />
                                  </svg>
                                  <span className="pmc-rt-tip" aria-hidden="true">Z.AI</span>
                                </span>
                              </span>
                            </td>
                            <td className="px-3 py-5">
                              <span className="inline-flex flex-col items-start gap-1">
                                <span className="font-semibold tabular-nums text-text-tertiary">—</span>
                                <span role="img" aria-label="近 24 小时可用性" className="pmc-sla-strip">
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                  <span className="pmc-sla-bucket pmc-sla-empty" title="100.00%" />
                                </span>
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-3 py-5">
                              <span className="inline-flex items-center gap-1.5 text-text-secondary">
                                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check h-4 w-4 shrink-0" aria-hidden="true">
                                  <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                                  <path d="m9 12 2 2 4-4" />
                                </svg>
                                不用于训练
                              </span>
                            </td>
                            <td className="whitespace-nowrap px-3 py-5 tabular-nums text-text-secondary">2026年8月26日</td>
                          </tr>
                        </tbody>
                      </table>
                    </div>
                    <div aria-hidden="true" className="mpz-scroll-hint pointer-events-none absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-[#fffefb] to-transparent md:hidden" />
                  </div>
                  <div className="px-4 py-3 text-xs text-text-tertiary">共 4 个模型 · 美元计价；视频已折算成每秒价格</div>
                </div>
              </section>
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

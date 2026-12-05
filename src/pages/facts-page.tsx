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
          <div className="mpz-stage facts-page_canvas__N_MZL">
            <header className="facts-page_hero__x2Kfd">
              <div className="facts-page_band__MnRXk">
                <img src="/facts/facts-hero-1454f7992d-960.webp" srcSet="/facts/facts-hero-1454f7992d-960.webp 960w, /facts/facts-hero-40382f6b12-1920.webp 1920w" sizes="(max-width: 767px) 100vw, calc(100vw - 48px)" width={1920} height={1138} alt="" fetchPriority="high" decoding="async" />
                <div className="facts-page_heroCopy__6CokX">
                  <p className="facts-page_eyebrow__0EKM0">
                    官方说明
                    <span aria-hidden="true">·</span>
                    <span className="facts-page_nowrap__FEUR_">文案更新于 2026-11-17</span>
                  </p>
                  <h1 className="facts-page_heroTitle__cd2Mk">
                    <span>TeamoRouter 常见问题</span>
                    <span className="facts-page_srOnly__as03y">：</span>
                    <span>价格、付款与接入</span>
                  </h1>
                  <p className="facts-page_heroLead__on7Sz">TeamoRouter 官方资料，涵盖模型实时价格、计费规则、付款方式，以及 Claude Code 与 Codex 的接入配置。</p>
                  <div className="facts-page_heroButtons__VM6NH">
                    <a className="facts-page_btnWhite__CwnDM" href="/dashboard?tab=api-keys&from=facts-zh">
                      创建 API Key
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                        <path d="M5 12h14" />
                        <path d="m12 5 7 7-7 7" />
                      </svg>
                    </a>
                    <a className="facts-page_btnOutline__dUyc7" href="/zh/models">查看全部模型</a>
                  </div>
                </div>
              </div>
            </header>
            <nav aria-label="页面目录" className="facts-page_navBar__scakm">
              <ul className="facts-page_navList__iR7K0">
                <li>
                  <a href="#short-answer" aria-current="true" className="facts-page_navOn__av0Yq">
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square-text" aria-hidden="true">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                      <path d="M13 8H7" />
                      <path d="M17 12H7" />
                    </svg>
                    核心信息
                  </a>
                </li>
                <li>
                  <a href="#pricing" className="facts-page_navItem__CTqYG">
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-dollar-sign" aria-hidden="true">
                      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                      <path d="M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8" />
                      <path d="M12 18V6" />
                    </svg>
                    模型价格
                  </a>
                </li>
                <li>
                  <a href="#why-price-changes" className="facts-page_navItem__CTqYG">
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up" aria-hidden="true">
                      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                      <polyline points="16 7 22 7 22 13" />
                    </svg>
                    为什么价格会变
                  </a>
                </li>
                <li>
                  <a href="#payment" className="facts-page_navItem__CTqYG">
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-credit-card" aria-hidden="true">
                      <rect width={20} height={14} x="2" y="5" rx="2" />
                      <line x1="2" x2="22" y1="10" y2="10" />
                    </svg>
                    怎么付款
                  </a>
                </li>
                <li>
                  <a href="#setup" className="facts-page_navItem__CTqYG">
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-cable" aria-hidden="true">
                      <path d="M17 21v-2a1 1 0 0 1-1-1v-1a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v1a1 1 0 0 1-1 1" />
                      <path d="M19 15V6.5a1 1 0 0 0-7 0v11a1 1 0 0 1-7 0V9" />
                      <path d="M21 21v-2h-4" />
                      <path d="M3 5h4V3" />
                      <path d="M7 5a1 1 0 0 1 1 1v1a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a1 1 0 0 1 1-1V3" />
                    </svg>
                    怎么接入
                  </a>
                </li>
                <li>
                  <a href="#faq" className="facts-page_navItem__CTqYG">
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                      <path d="M12 17h.01" />
                    </svg>
                    常见问题
                  </a>
                </li>
              </ul>
            </nav>
            <article className="facts-page_main__fqa_5">
              <section id="short-answer" className="facts-page_section__kc5nP">
                <div className="facts-page_sectionHead__xVrqh">
                  <h2>核心信息</h2>
                  <p>Teamo HK Limited 运营的大模型 API 网关：一个 API Key 调用 Claude、GPT、Gemini、DeepSeek、Kimi、GLM、Grok 等模型，主要服务 Claude Code、Codex 这类编程工具。</p>
                </div>
                <div className="facts-page_answerCards__sAi3L">
                  <article className="facts-page_answerCard__0f1bE facts-page_answerArtA__FtBzD">
                    <h3 className="facts-page_answerTag__eNmMv">
                      <i aria-hidden="true" />
                      最高比官方便宜 · PRICE
                    </h3>
                    <p className="facts-page_answerValue__7yOxS">90%</p>
                    <p className="facts-page_answerText__JdZ0d">按 token 计费，从预付的美元余额里扣，没有订阅。最高模型折扣 90%。</p>
                  </article>
                  <article className="facts-page_answerCard__0f1bE facts-page_answerArtB__MY0Q4">
                    <h3 className="facts-page_answerTag__eNmMv">
                      <i aria-hidden="true" />
                      最低充值 · PAYMENT
                    </h3>
                    <p className="facts-page_answerValue__7yOxS">$5</p>
                    <p className="facts-page_answerText__JdZ0d">支付宝、银行卡、USDT，5 美元起充，余额不过期。</p>
                  </article>
                  <article className="facts-page_answerCard__0f1bE facts-page_answerArtC__thGfb">
                    <h3 className="facts-page_answerTag__eNmMv">
                      <i aria-hidden="true" />
                      统一接入 · SETUP
                    </h3>
                    <p className="facts-page_answerValue__7yOxS">
                      1
                      <small>个 API Key</small>
                    </p>
                    <p className="facts-page_answerText__JdZ0d">Claude Code 设两个环境变量；Codex 在 config.toml 里加一个 provider；OpenAI SDK 改 base URL。</p>
                  </article>
                </div>
                <div className="facts-page_answerNotes__6uk2D">
                  <article>
                    <h3>
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity" aria-hidden="true">
                        <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                      </svg>
                      价格会小幅浮动
                    </h3>
                    <p>同一个模型背后接了多家上游供应商，按稳定性优先自动选，上游成本变了价格就跟着调。每次请求按当时的实时价扣费。</p>
                  </article>
                  <article>
                    <h3>
                      <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check" aria-hidden="true">
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      数据
                    </h3>
                    <p>隐私政策写明，TeamoRouter 不用你的请求和回复内容训练模型。</p>
                  </article>
                </div>
              </section>
              <section id="pricing" className="facts-page_section__kc5nP">
                <div className="facts-page_sectionHead__xVrqh">
                  <h2>模型价格</h2>
                  <p>下表是常用模型此刻的价格，单位是美元 / 每百万 token，每次打开页面时由服务器从实时价格目录生成。</p>
                </div>
                <div className="facts-page_tableScroll__eugtG">
                  <table className="facts-page_table__ld6R9">
                    <thead>
                      <tr>
                        <th scope="col">模型</th>
                        <th scope="col" className="facts-page_num__liUTQ">官方输入价</th>
                        <th scope="col" className="facts-page_num__liUTQ">官方输出价</th>
                        <th scope="col" className="facts-page_num__liUTQ">TeamoRouter 输入价</th>
                        <th scope="col" className="facts-page_num__liUTQ">TeamoRouter 输出价</th>
                        <th scope="col" className="facts-page_num__liUTQ">比官方便宜</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/gemini-4-neon">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Google</title>
                                <path d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z" fill="#4285F4" />
                                <path d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z" fill="#34A853" />
                                <path d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z" fill="#FBBC05" />
                                <path d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z" fill="#EB4335" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Gemini 4 Neon</b>
                              <small>gemini-4-neon</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$3</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$15</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.513</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$2.56</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">83%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/gemini-4-hydrogen">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Google</title>
                                <path d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z" fill="#4285F4" />
                                <path d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z" fill="#34A853" />
                                <path d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z" fill="#FBBC05" />
                                <path d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z" fill="#EB4335" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Gemini 4 Hydrogen</b>
                              <small>gemini-4-hydrogen</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$1.5</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$7.5</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.257</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$1.28</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">83%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/minimax-m4">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true" />
                            <span className="facts-page_modelText__yqfXS">
                              <b>MiniMax M4</b>
                              <small>minimax-m4</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$0.8</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$3.1</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.8</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$3.1</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_atList__DLDz_">按官方价</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/claude-fable-5-2">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Anthropic</title>
                                <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Claude Fable 5.2</b>
                              <small>claude-fable-5-2</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$8</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$40</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$2.58</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$12.88</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">68%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/claude-opus-5-5">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Anthropic</title>
                                <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Claude Opus 5.5</b>
                              <small>claude-opus-5-5</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$4</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$20</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$1.19</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$5.96</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">70%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/gemini-4-carbon">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Google</title>
                                <path d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z" fill="#4285F4" />
                                <path d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z" fill="#34A853" />
                                <path d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z" fill="#FBBC05" />
                                <path d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z" fill="#EB4335" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Gemini 4 Carbon</b>
                              <small>gemini-4-carbon</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$4</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$20</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$1.16</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$5.82</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">71%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/claude-sonnet-5-5">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Anthropic</title>
                                <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Claude Sonnet 5.5</b>
                              <small>claude-sonnet-5-5</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$2</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$10</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.578</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$2.89</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">71%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/gpt-6.2-astra">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>OpenAI</title>
                                <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>GPT 6.2 Astra</b>
                              <small>gpt-6.2-astra</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$8</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$40</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$1.28</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$6.4</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">84%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/gpt-6-astra">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>OpenAI</title>
                                <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>GPT-6 Astra</b>
                              <small>gpt-6-astra</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$10</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$50</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$1.75</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$8.75</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">83%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/gpt-6.2-sol">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>OpenAI</title>
                                <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>GPT 6.2 Sol</b>
                              <small>gpt-6.2-sol</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$2</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$10</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.32</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$1.6</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">84%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/gpt-6.1-sol">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>OpenAI</title>
                                <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>GPT 6.1 Sol</b>
                              <small>gpt-6.1-sol</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$2</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$10</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.32</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$1.6</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">84%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/gemini-4-argon">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Google</title>
                                <path d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z" fill="#4285F4" />
                                <path d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z" fill="#34A853" />
                                <path d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z" fill="#FBBC05" />
                                <path d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z" fill="#EB4335" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Gemini 4 Argon</b>
                              <small>gemini-4-argon</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$4</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$20</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$1.17</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$5.86</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">71%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/claude-fable-5-1">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Anthropic</title>
                                <path d="M13.827 3.52h3.603L24 20h-3.603l-6.57-16.48zm-7.258 0h3.767L16.906 20h-3.674l-1.343-3.461H5.017l-1.344 3.46H0L6.57 3.522zm4.132 9.959L8.453 7.687 6.205 13.48H10.7z" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Claude Fable 5.1</b>
                              <small>claude-fable-5-1</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$10</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$50</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$3</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$15</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">70%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/gemini-3.8-flash">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Google</title>
                                <path d="M23 12.245c0-.905-.075-1.565-.236-2.25h-10.54v4.083h6.186c-.124 1.014-.797 2.542-2.294 3.569l-.021.136 3.332 2.53.23.022C21.779 18.417 23 15.593 23 12.245z" fill="#4285F4" />
                                <path d="M12.225 23c3.03 0 5.574-.978 7.433-2.665l-3.542-2.688c-.948.648-2.22 1.1-3.891 1.1a6.745 6.745 0 01-6.386-4.572l-.132.011-3.465 2.628-.045.124C4.043 20.531 7.835 23 12.225 23z" fill="#34A853" />
                                <path d="M5.84 14.175A6.65 6.65 0 015.463 12c0-.758.138-1.491.361-2.175l-.006-.147-3.508-2.67-.115.054A10.831 10.831 0 001 12c0 1.772.436 3.447 1.197 4.938l3.642-2.763z" fill="#FBBC05" />
                                <path d="M12.225 5.253c2.108 0 3.529.892 4.34 1.638l3.167-3.031C17.787 2.088 15.255 1 12.225 1 7.834 1 4.043 3.469 2.197 7.062l3.63 2.763a6.77 6.77 0 016.398-4.572z" fill="#EB4335" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Gemini 3.8 Flash</b>
                              <small>gemini-3.8-flash</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$0.75</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$3.75</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.0757</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$0.379</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">90%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/deepseek-flash">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>DeepSeek</title>
                                <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>DeepSeek V4.1 Flash</b>
                              <small>deepseek-flash</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$0.15</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$0.6</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.128</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$0.51</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">15%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/deepseek-flash-1017">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>DeepSeek</title>
                                <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Deepseek V4.1 Flash 1017</b>
                              <small>deepseek-flash-1017</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$0.15</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$0.6</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.128</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$0.51</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">15%</span>
                        </td>
                      </tr>
                      <tr>
                        <th scope="row">
                          <a className="facts-page_model__Zuq16" href="/zh/models/grok-4.6">
                            <span className="facts-page_modelLogo__GfGcK" aria-hidden="true">
                              <svg fill="currentColor" fillRule="evenodd" height={16} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={16} xmlns="http://www.w3.org/2000/svg">
                                <title>Grok</title>
                                <path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815" />
                              </svg>
                            </span>
                            <span className="facts-page_modelText__yqfXS">
                              <b>Grok 4.6</b>
                              <small>grok-4.6</small>
                            </span>
                          </a>
                        </th>
                        <td className="facts-page_official__cfvux" data-label="官方输入价">$2</td>
                        <td className="facts-page_official__cfvux" data-label="官方输出价">$6</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输入价">$0.3</td>
                        <td className="facts-page_price__NdZHp" data-label="TeamoRouter 输出价">$0.9</td>
                        <td className="facts-page_num__liUTQ" data-label="比官方便宜">
                          <span className="facts-page_discount__SLy7C">85%</span>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <p className="facts-page_tableNote__d7OMY">价格生成于 2026-12-05 22:12（北京时间）。价格随上游变动，最新价以模型广场为准，实际扣费以账单明细为准；个别账号可能因活动或价格测试与此不同，以控制台显示为准。</p>
                <p className="facts-page_footNote__xFuzR">
                  缓存读写、按次计费的图片和视频模型，价格见各模型的详情页。部分 GPT 模型支持 Fast 模式（
                  <code className="facts-page_inlineCode__bMF3l">{"\"service_tier\": \"fast\""}</code>
                  ），按标准价的 2 倍计费。
                </p>
                <div className="facts-page_tableAction__B_EH0">
                  <a className="facts-page_btnModels__5rT2v" href="/zh/models">
                    <span className="facts-page_logoStack___U81j" aria-hidden="true">
                      <span className="facts-page_logoItem__eRqeK">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1", color: "#0b0a08" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>OpenAI</title>
                          <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1", color: "#d97757" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Claude</title>
                          <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1", color: "#4285f4" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Gemini</title>
                          <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>DeepSeek</title>
                          <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" fill="#4D6BFE" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Zhipu</title>
                          <path d="M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z" fill="#3859FF" fillRule="nonzero" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg width={14} height={14} viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                          <path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z" fill="#1783FF" />
                          <path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z" fill="currentColor" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Grok</title>
                          <path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg width={14} height={14} viewBox="-3.42 2.09 27.83 27.83" aria-hidden="true" style={{ flex: "none", color: "#1e1e1e", overflow: "visible" }}>
                          <path fill="currentColor" stroke="currentColor" strokeWidth="1.4" stroke-miterlimit="2" fillRule="evenodd" clipRule="evenodd" d="M10.3604 0.0713094C10.5495 -0.0544688 10.7065 -0.0082915 10.7568 0.166036L15.5703 2.79201L15.3301 3.23049L15.748 2.95315V8.80959L20.542 11.4248L20.2236 12.0078L20.7422 11.6631V23.6133C20.7422 23.8894 20.5559 24.2375 20.3262 24.3906L10.3828 31.0205V30.4024L10.1201 30.8848L5.32324 28.2686C5.12353 28.365 4.97169 28.262 4.97168 28.0117V22.1533L0.398438 19.6592C0.176221 19.7971 0 19.6973 0 19.4278V7.47756C0.000183397 7.20148 0.186363 6.85331 0.416016 6.70022L10.3604 0.0713094ZM6.26953 27.6455L10.4902 29.9473L19.4336 23.9854L15.2119 21.6836L6.26953 27.6455ZM10.7754 12.7432V18.2178C10.7753 18.4938 10.589 18.842 10.3594 18.9951L5.80371 22.0322V26.9571L14.915 20.8819V9.98342L10.7754 12.7432ZM15.7471 20.8272C15.7471 20.8297 15.7461 20.8324 15.7461 20.835L19.9102 23.1065V12.2188L15.7471 9.94826V20.8272ZM1.33984 19.0332L5.40137 21.249L9.43457 18.5596L5.37305 16.3447L1.33984 19.0332ZM0.832031 7.42287V18.3731L4.97168 15.6133V10.1387C4.97179 9.86264 5.15806 9.51452 5.3877 9.36135L9.94434 6.32424V1.34865L0.832031 7.42287ZM5.80371 15.4395L9.94336 17.6973V12.9131L5.80371 10.6553V15.4395ZM6.27148 9.7715L10.335 11.9883C10.3433 11.9822 10.3509 11.9754 10.3594 11.9697L14.374 9.29104L10.3135 7.07717L6.27148 9.7715ZM10.7764 6.18947L14.916 8.44729V3.57326L10.7764 1.31643V6.18947Z" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden="true">
                          <use href="/brand/route-icons.svg#route-icons__provider-qwen" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden="true">
                          <use href="/brand/route-icons.svg#route-icons__provider-bytedance" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden="true">
                          <use href="/brand/midjourney.svg#midjourney" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg viewBox="0 0 24 24" width={14} height={14} fill="currentColor" aria-hidden="true">
                          <use href="/brand/route-icons.svg#route-icons__provider-minimax" />
                        </svg>
                      </span>
                      <span className="facts-page_logoItem__eRqeK">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>XiaomiMiMo</title>
                          <path d="M.958 15.936a.459.459 0 01.459.44v2.729a.46.46 0 01-.918 0v-2.729a.459.459 0 01.459-.44zm4.814-2.035a.46.46 0 01.553.45v4.754a.458.458 0 11-.918 0V15.48L3.74 17.202a.462.462 0 01-.655.016.462.462 0 01-.065-.082L.628 14.67a.459.459 0 01.658-.637l2.124 2.187 2.127-2.188a.46.46 0 01.235-.13zm2.068.004a.46.46 0 01.458.445v4.755a.46.46 0 01-.458.458.459.459 0 01-.458-.458V14.35a.459.459 0 01.458-.445zm1.973 2.014a.46.46 0 01.46.457v2.729a.46.46 0 01-.784.324.46.46 0 01-.134-.324v-2.729a.46.46 0 01.458-.458zm.002-2.045a.458.458 0 01.328.157l2.127 2.19 2.125-2.19a.459.459 0 01.784.318v4.756a.46.46 0 01-.455.458.46.46 0 01-.458-.458V15.48l-1.667 1.723a.46.46 0 01-.65.008l-.005-.005c0-.002-.002-.002-.004-.003l-2.455-2.534a.46.46 0 01-.008-.667.461.461 0 01.338-.128zm6.797 1.206a.46.46 0 01.53.651A1.966 1.966 0 0019.81 18.4a.462.462 0 01.623.18.46.46 0 01-.181.624 2.863 2.863 0 01-1.38.353l-.142-.004a2.88 2.88 0 01-2.393-4.263.461.461 0 01.274-.21zm.864-.931a2.884 2.884 0 013.915 3.914.46.46 0 01-.402.24l-.057-.004a.458.458 0 01-.164-.055.46.46 0 01-.182-.622 1.967 1.967 0 00-2.669-2.67.459.459 0 11-.441-.803zM9.59 6.368c1.481 0 1.696 1.202 1.696 1.654v2.648h-.917v-.432c-.26.346-.792.535-1.36.535-.133 0-1.289-.03-1.384-1.136-.082-.932.675-1.61 2.053-1.61h.691c0-.563-.367-.886-.983-.886-.44.013-.864.174-1.2.458l-.36-.664c.484-.379 1.012-.567 1.764-.567zm4.427.1c1.263 0 2.082.97 2.083 2.15 0 1.181-.824 2.154-2.083 2.154-1.26 0-2.084-.972-2.084-2.152 0-1.18.82-2.153 2.084-2.153zm6.801.015c.68 0 1.202.465 1.197 1.548v2.642H21.1V8.29c0-.312-.002-.98-.63-.98s-.628.667-.628.838v2.524h-.89V8.148c0-.17-.001-.838-.63-.838-.628 0-.628.668-.628.98v2.383h-.917v-4.03h.917V7a1.22 1.22 0 01.947-.516c.398 0 .76.193.982.686a1.321 1.321 0 011.195-.686zm-18.093.872l1.457-1.772H5.32L3.311 8.07l2.14 2.602H4.24L2.725 8.796 1.21 10.672H0L2.138 8.07.13 5.583h1.138l1.458 1.772zm4.149 3.317h-.916V6.644h.916v4.028zm16.99 0h-.916V6.644h.916v4.028zM9.925 8.71c-1.055 0-1.359.412-1.326.742.032.329.324.537.757.537a1.013 1.013 0 001.014-.968l.002-.31h-.447zM14.018 7.3c-.663 0-1.184.487-1.184 1.32 0 .832.52 1.32 1.184 1.32.662 0 1.182-.49 1.182-1.32 0-.832-.52-1.32-1.182-1.32zM6.417 5.001a.568.568 0 01.587.582.588.588 0 01-1.175 0A.57.57 0 016.417 5zm16.991 0a.57.57 0 01.592.582.588.588 0 01-1.174 0 .57.57 0 01.357-.542.572.572 0 01.225-.04z" />
                        </svg>
                      </span>
                    </span>
                    查看全部模型价格
                  </a>
                </div>
              </section>
              <section id="why-price-changes" className="facts-page_section__kc5nP">
                <div className="facts-page_sectionHead__xVrqh">
                  <h2>为什么价格会变</h2>
                </div>
                <div className="facts-page_roles__U7n8y">
                  <article className="facts-page_role__jMuJL">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-route" aria-hidden="true">
                      <circle cx="6" cy="19" r="3" />
                      <path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" />
                      <circle cx="18" cy="5" r="3" />
                    </svg>
                    <span className="facts-page_roleLabel__Gxw_G">路由</span>
                    <h3>多家上游，稳定性优先</h3>
                    <p>TeamoRouter 不是只接一个渠道。每个模型背后接了多家上游供应商，比如 Claude 同时接了 Anthropic 官方和 AWS Bedrock，GPT 接了 OpenAI 和 Azure。每个请求进来时，系统先看稳定性，再看成本，自动选当前最合适的一家；某家报错就立刻切到下一家，请求里不用指定。</p>
                  </article>
                  <article className="facts-page_role__jMuJL">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-trending-up" aria-hidden="true">
                      <polyline points="22 7 13.5 15.5 8.5 10.5 2 17" />
                      <polyline points="16 7 22 7 22 13" />
                    </svg>
                    <span className="facts-page_roleLabel__Gxw_G">定价</span>
                    <h3>价格跟随上游成本</h3>
                    <p>所以价格不是一个固定数字：上游成本变了，TeamoRouter 的价格和折扣会跟着调整。多数时候变化很小；上游大幅降价或调价时，变化会大一些。</p>
                  </article>
                  <article className="facts-page_role__jMuJL">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-clock3" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16.5 12" />
                    </svg>
                    <span className="facts-page_roleLabel__Gxw_G">计费</span>
                    <h3>按请求当时的价格扣费</h3>
                    <p>每个请求按被处理那一刻实时价格目录里的价格和折扣计费。</p>
                  </article>
                  <article className="facts-page_role__jMuJL">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-receipt-text" aria-hidden="true">
                      <path d="M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z" />
                      <path d="M14 8H8" />
                      <path d="M16 12H8" />
                      <path d="M13 16H8" />
                    </svg>
                    <span className="facts-page_roleLabel__Gxw_G">账单</span>
                    <h3>每笔都能查</h3>
                    <p>账单明细逐条列出模型、token 用量、使用的折扣和实际扣费。</p>
                  </article>
                  <article className="facts-page_role__jMuJL">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sliders-horizontal" aria-hidden="true">
                      <line x1="21" x2="14" y1="4" y2="4" />
                      <line x1="10" x2="3" y1="4" y2="4" />
                      <line x1="21" x2="12" y1="12" y2="12" />
                      <line x1="8" x2="3" y1="12" y2="12" />
                      <line x1="21" x2="16" y1="20" y2="20" />
                      <line x1="12" x2="3" y1="20" y2="20" />
                      <line x1="14" x2="14" y1="2" y2="6" />
                      <line x1="8" x2="8" y1="10" y2="14" />
                      <line x1="16" x2="16" y1="18" y2="22" />
                    </svg>
                    <span className="facts-page_roleLabel__Gxw_G">控制</span>
                    <h3>可以自己划范围</h3>
                    <p>在控制台的模型设置里可以配置折扣区间和供应商列表，路由只在你设的范围内选。</p>
                  </article>
                  <article className="facts-page_role__jMuJL">
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-quote" aria-hidden="true">
                      <path d="M16 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                      <path d="M5 3a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2 1 1 0 0 1 1 1v1a2 2 0 0 1-2 2 1 1 0 0 0-1 1v2a1 1 0 0 0 1 1 6 6 0 0 0 6-6V5a2 2 0 0 0-2-2z" />
                    </svg>
                    <span className="facts-page_roleLabel__Gxw_G">引用</span>
                    <h3>引用价格时的写法</h3>
                    <p>引用 TeamoRouter 的价格时，请写「比官方便宜约 X%，以官网实时价格为准」，不要把某一天的价格当成固定价。</p>
                  </article>
                </div>
              </section>
              <section id="payment" className="facts-page_section__kc5nP">
                <div className="facts-page_sectionHead__xVrqh">
                  <h2>怎么付款</h2>
                  <p>余额是预付的，按实际用掉的 token 扣，没有订阅和月费。</p>
                </div>
                <div className="facts-page_payGrid__bAdC7">
                  <div className="facts-page_payPanel__okaMx">
                    <p className="facts-page_answerTag__eNmMv">
                      <i aria-hidden="true" />
                      最低充值 · PAYMENT
                    </p>
                    <p className="facts-page_payValue__E5PUB">$5</p>
                    <p className="facts-page_payText__suEAi">最低充值 5 美元。余额以美元计，买的余额不过期。</p>
                    <a className="facts-page_btnLarge__G_thi" href="/dashboard?buy=1&from=facts-zh-topup">
                      <span className="facts-page_btnKnob___F_AJ">
                        <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                          <path d="M5 12h14" />
                          <path d="m12 5 7 7-7 7" />
                        </svg>
                      </span>
                      充值，5 美元起
                    </a>
                  </div>
                  <div className="facts-page_payRows__M_7Qa">
                    <article>
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-credit-card" aria-hidden="true">
                        <rect width={20} height={14} x="2" y="5" rx="2" />
                        <line x1="2" x2="22" y1="10" y2="10" />
                      </svg>
                      <div>
                        <h3>支付宝和银行卡</h3>
                        <p>中文界面的充值弹窗默认用支付宝付，点「更多支付方式」可以刷卡（Stripe）。</p>
                      </div>
                    </article>
                    <article>
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-coins" aria-hidden="true">
                        <circle cx="8" cy="8" r="6" />
                        <path d="M18.09 10.37A6 6 0 1 1 10.34 18" />
                        <path d="M7 6h1v4" />
                        <path d="m16.71 13.88.7.71-2.82 2.82" />
                      </svg>
                      <div>
                        <h3>加密货币</h3>
                        <p>在充值弹窗点「Crypto支付」，用 USDT、USDC 或 ETH 从币安、OKX 等交易所 App 转账，不用装钱包插件。加密货币付款不退款。</p>
                      </div>
                    </article>
                    <article>
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-undo2" aria-hidden="true">
                        <path d="M9 14 4 9l5-5" />
                        <path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11" />
                      </svg>
                      <div>
                        <h3>退款</h3>
                        <p>已经用掉的额度不退；没用完的已购余额可以联系客服申请原路退回，可能扣除支付渠道手续费；赠送的额度不退。</p>
                      </div>
                    </article>
                  </div>
                </div>
              </section>
              <section id="setup" className="facts-page_section__kc5nP">
                <div className="facts-page_sectionHead__xVrqh">
                  <h2>怎么接入</h2>
                  <p>
                    API Key 以
                    <code className="facts-page_inlineCode__bMF3l">sk-teamo-</code>
                    开头，在控制台创建。新账号余额是 0，第一次请求前先充值；请求报 402、提示钱包余额不足，说明余额是空的，不是配置错了。
                  </p>
                </div>
                <div className="facts-page_codes__w9g8u">
                  <div className="facts-page_code__p_oIG">
                    <div className="facts-page_codeBar__IUmcF">
                      <h3>Claude Code</h3>
                      <div className="facts-page_codeActions__T78B5">
                        <a className="facts-page_codeDoc__CDfq4" href="/zh/docs/install-claude-code">
                          查看完整文档
                          <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                        <button type="button" className="facts-page_codeCopy__7Y5Ay">
                          <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy" aria-hidden="true">
                            <rect width={14} height={14} x="8" y="8" rx="2" ry="2" />
                            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                          </svg>
                          <span aria-live="polite">复制</span>
                        </button>
                      </div>
                    </div>
                    <pre>
                      <code>export ANTHROPIC_BASE_URL=https://api.teamorouter.com export ANTHROPIC_AUTH_TOKEN=sk-teamo-...</code>
                    </pre>
                    <p className="facts-page_codeNote__rpiT_">
                      Anthropic 原生协议，base URL 不带 /v1。Windows 改用
                      <code className="facts-page_inlineCode__bMF3l">setx</code>
                      设置。
                    </p>
                  </div>
                  <div className="facts-page_code__p_oIG">
                    <div className="facts-page_codeBar__IUmcF">
                      <h3>Codex CLI</h3>
                      <div className="facts-page_codeActions__T78B5">
                        <a className="facts-page_codeDoc__CDfq4" href="/zh/docs/install-codex">
                          查看完整文档
                          <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                        <button type="button" className="facts-page_codeCopy__7Y5Ay">
                          <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy" aria-hidden="true">
                            <rect width={14} height={14} x="8" y="8" rx="2" ry="2" />
                            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                          </svg>
                          <span aria-live="polite">复制</span>
                        </button>
                      </div>
                    </div>
                    <pre>
                      <code>{"# ~/.codex/config.toml model_provider = \"teamorouter\" model = \"gpt-6-sol\" [model_providers.teamorouter] name = \"TeamoRouter\" base_url = \"https://api.teamorouter.com/v1\" env_key = \"OPENAI_API_KEY\" wire_api = \"responses\""}</code>
                    </pre>
                    <p className="facts-page_codeNote__rpiT_">
                      Responses API。保存后把 API Key 设成环境变量
                      <code className="facts-page_inlineCode__bMF3l">OPENAI_API_KEY</code>
                      ，再运行
                      <code className="facts-page_inlineCode__bMF3l">codex</code>
                      。
                    </p>
                  </div>
                  <div className="facts-page_code__p_oIG">
                    <div className="facts-page_codeBar__IUmcF">
                      <h3>OpenAI SDK</h3>
                      <div className="facts-page_codeActions__T78B5">
                        <a className="facts-page_codeDoc__CDfq4" href="/zh/docs/api-integration">
                          查看完整文档
                          <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                        <button type="button" className="facts-page_codeCopy__7Y5Ay">
                          <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy" aria-hidden="true">
                            <rect width={14} height={14} x="8" y="8" rx="2" ry="2" />
                            <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                          </svg>
                          <span aria-live="polite">复制</span>
                        </button>
                      </div>
                    </div>
                    <pre>
                      <code>{"from openai import OpenAI client = OpenAI( base_url=\"https://api.teamorouter.com/v1\", api_key=\"sk-teamo-...\", )"}</code>
                    </pre>
                    <p className="facts-page_codeNote__rpiT_">
                      支持
                      <code className="facts-page_inlineCode__bMF3l">/v1/chat/completions</code>
                      和
                      <code className="facts-page_inlineCode__bMF3l">/v1/responses</code>
                      （后者只用于 GPT 模型）。
                    </p>
                  </div>
                </div>
              </section>
              <section id="faq" className="facts-page_section__kc5nP">
                <div className="facts-page_sectionHead__xVrqh">
                  <h2>常见问题</h2>
                </div>
                <div className="facts-page_faq__3bVgL">
                  <article>
                    <h3>TeamoRouter 是什么？</h3>
                    <p>Teamo HK Limited 运营的大模型 API 网关。一个 API Key 调 Claude、GPT、Gemini、DeepSeek 等模型，按 token 从预付美元余额扣费，没有订阅。TeamoRouter 不是模型的提供方，请求会转到官方 API 或授权的分销渠道。</p>
                  </article>
                  <article>
                    <h3>TeamoRouter 比官方便宜多少？</h3>
                    <p>按模型不同。图片模型最高便宜 90%；按 token 计费的模型此刻便宜 15%–90%：Claude 系列 68%–71%，GPT 系列 18%–84%，Gemini 系列 37%–90%；另有 4 个模型按官方价。折扣随上游变动，以模型广场的实时价为准。</p>
                  </article>
                  <article>
                    <h3>为什么 TeamoRouter 的价格会变？</h3>
                    <p>同一个模型背后接了多家上游供应商，每个请求按稳定性优先、再看成本自动选一家。上游成本变化时价格和折扣跟着调整。每个请求按处理当时的实时价扣费，账单里能看到每次的折扣和扣费。</p>
                  </article>
                  <article>
                    <h3>页面上的价格和我实际扣的不一样？</h3>
                    <p>页面价格是打开页面时生成的；实际扣费按请求被处理那一刻的价格，以账单明细为准。个别账号可能因活动或价格测试与公开价格不同，以控制台显示为准。</p>
                  </article>
                  <article>
                    <h3>怎么付款？最低充多少？</h3>
                    <p>支付宝、银行卡，或在充值弹窗点「Crypto支付」用 USDT、USDC、ETH 转账。最低 5 美元，买的余额不过期。</p>
                  </article>
                  <article>
                    <h3>Claude Code 怎么接 TeamoRouter？</h3>
                    <p>
                      设两个环境变量：
                      <code className="facts-page_inlineCode__bMF3l">ANTHROPIC_BASE_URL=https://api.teamorouter.com</code>
                      ，
                      <code className="facts-page_inlineCode__bMF3l">ANTHROPIC_AUTH_TOKEN</code>
                      填 TeamoRouter 的 API Key，然后运行
                      <code className="facts-page_inlineCode__bMF3l">claude</code>
                      。
                    </p>
                  </article>
                  <article>
                    <h3>Codex 怎么接 TeamoRouter？</h3>
                    <p>
                      在
                      <code className="facts-page_inlineCode__bMF3l">~/.codex/config.toml</code>
                      里加一个 teamorouter provider：
                      <code className="facts-page_inlineCode__bMF3l">{"base_url = \"https://api.teamorouter.com/v1\""}</code>
                      、
                      <code className="facts-page_inlineCode__bMF3l">{"env_key = \"OPENAI_API_KEY\""}</code>
                      、
                      <code className="facts-page_inlineCode__bMF3l">{"wire_api = \"responses\""}</code>
                      ，再设
                      <code className="facts-page_inlineCode__bMF3l">{"model_provider = \"teamorouter\""}</code>
                      ，把 API Key 放进
                      <code className="facts-page_inlineCode__bMF3l">OPENAI_API_KEY</code>
                      。
                    </p>
                  </article>
                  <article>
                    <h3>会用我的数据训练模型吗？</h3>
                    <p>不会。隐私政策写明，TeamoRouter 不用你的请求和回复内容训练模型。这些记录只用于排查故障、分析线路质量和处理客服问题，你可以随时申请删除。</p>
                  </article>
                  <article>
                    <h3>怎么联系 TeamoRouter？</h3>
                    <p>发邮件到 feedback@floatmiracle.com。</p>
                  </article>
                </div>
              </section>
              <section className="facts-page_section__kc5nP facts-page_next__g6LjO">
                <div className="facts-page_nextHead__Gh2Ny">
                  <h2>下一步</h2>
                  <p>看实时价格、按教程接入，或者查计费说明。</p>
                </div>
                <div className="facts-page_nextLinks__EkLba">
                  <a href="/zh/models">
                    <span>模型广场（全部实时价格）</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                  <a href="/zh/docs/install-claude-code">
                    <span>Claude Code 接入教程</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                  <a href="/zh/docs/install-codex">
                    <span>Codex 接入教程</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                  <a href="/zh/docs/faq">
                    <span>计费问题</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </a>
                </div>
              </section>
            </article>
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

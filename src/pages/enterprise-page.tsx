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
            <a aria-current="page" className="top-nav-link is-active" href="/enterprise">企业解决方案</a>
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
          <div className="enterprise-landing-light_canvas__ufcVq">
            <div className="enterprise-landing-light_ruleX__AU78T" />
            <section className="enterprise-landing-light_hero__LKmK4">
              <div className="enterprise-landing-light_heroBand__lTagw">
                <div className="enterprise-landing-light_artwork__SDTlG enterprise-landing-light_heroArt__EN1mt" data-artwork="hero">
                  <img src="/enterprise/artwork/hero.webp" alt="" aria-hidden="true" loading="eager" />
                  <div className="enterprise-landing-light_bandInner__llQ25">
                    <div className="enterprise-landing-light_heroCopy__dc8q_">
                      <h1 className="enterprise-landing-light_heroTitle__OZaaw">
                        <span className="enterprise-landing-light_titleLine___2K1o">
                          <span style={{ '--i': "2" } as React.CSSProperties}>企业级生产环境</span>
                        </span>
                        <span className="enterprise-landing-light_titleLine___2K1o">
                          <span style={{ '--i': "3" } as React.CSSProperties}>统一大模型网关</span>
                        </span>
                      </h1>
                      <p className="enterprise-landing-light_heroLead__Ga9o8 enterprise-landing-light_rise__j4hPQ" style={{ '--i': "4" } as React.CSSProperties}>
                        <span>企业用户可享受额外折扣，</span>
                        <span>联系销售获取企业专属报价。</span>
                      </p>
                      <div className="enterprise-landing-light_heroButtons__bAe_H enterprise-landing-light_rise__j4hPQ" style={{ '--i': "5" } as React.CSSProperties}>
                        <button type="button" className="enterprise-landing-light_btn__ZxY4b enterprise-landing-light_btnSolid__WT_gi">
                          查看企业报价
                          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-down" aria-hidden="true">
                            <path d="M12 5v14" />
                            <path d="m19 12-7 7-7-7" />
                          </svg>
                        </button>
                        <button type="button" className="enterprise-landing-light_btn__ZxY4b enterprise-landing-light_btnGhost__mEODA">联系销售</button>
                      </div>
                    </div>
                    <div className="enterprise-landing-light_rise__j4hPQ" style={{ '--i': "6" } as React.CSSProperties}>
                      <div className="enterprise-quote-sheet_card__RmkDE">
                        <header className="enterprise-quote-sheet_head__ah3sL">
                          <h2 className="enterprise-quote-sheet_title__bVKfO">企业报价速览</h2>
                          <span>输入 / 输出 · USD / 1M Tokens</span>
                        </header>
                        <div className="enterprise-quote-sheet_rows__Vu9qy">
                          <button type="button" className="enterprise-quote-sheet_row__j8fbL" style={{ '--r': "0" } as React.CSSProperties} title="标准">
                            <span className="enterprise-quote-sheet_name__ql2iy">GPT 6.1 Sol</span>
                            <span className="enterprise-quote-sheet_discount__LGkLc">2.2折</span>
                            <span className="enterprise-quote-sheet_price__ITkzi">$0.4 / $2.2</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right enterprise-quote-sheet_go__Za2u_" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </button>
                          <button type="button" className="enterprise-quote-sheet_row__j8fbL" style={{ '--r': "1" } as React.CSSProperties} title="标准">
                            <span className="enterprise-quote-sheet_name__ql2iy">GPT-6 Astra</span>
                            <span className="enterprise-quote-sheet_discount__LGkLc">2.2折</span>
                            <span className="enterprise-quote-sheet_price__ITkzi">$2.2 / $11.1</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right enterprise-quote-sheet_go__Za2u_" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </button>
                          <button type="button" className="enterprise-quote-sheet_row__j8fbL" style={{ '--r': "2" } as React.CSSProperties} title="标准">
                            <span className="enterprise-quote-sheet_name__ql2iy">Claude Opus 5.5</span>
                            <span className="enterprise-quote-sheet_discount__LGkLc">3.1折</span>
                            <span className="enterprise-quote-sheet_price__ITkzi">$1.2 / $6.1</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right enterprise-quote-sheet_go__Za2u_" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </button>
                          <button type="button" className="enterprise-quote-sheet_row__j8fbL" style={{ '--r': "3" } as React.CSSProperties} title="标准">
                            <span className="enterprise-quote-sheet_name__ql2iy">Claude Fable 5.2</span>
                            <span className="enterprise-quote-sheet_discount__LGkLc">3.2折</span>
                            <span className="enterprise-quote-sheet_price__ITkzi">$2.5 / $12.7</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right enterprise-quote-sheet_go__Za2u_" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </button>
                          <button type="button" className="enterprise-quote-sheet_row__j8fbL" style={{ '--r': "4" } as React.CSSProperties} title="标准">
                            <span className="enterprise-quote-sheet_name__ql2iy">Claude Sonnet 5.5</span>
                            <span className="enterprise-quote-sheet_discount__LGkLc">3.1折</span>
                            <span className="enterprise-quote-sheet_price__ITkzi">$0.6 / $3.1</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right enterprise-quote-sheet_go__Za2u_" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </button>
                          <button type="button" className="enterprise-quote-sheet_row__j8fbL" style={{ '--r': "5" } as React.CSSProperties} title="标准">
                            <span className="enterprise-quote-sheet_name__ql2iy">Gemini 4 Carbon</span>
                            <span className="enterprise-quote-sheet_discount__LGkLc">3.1折</span>
                            <span className="enterprise-quote-sheet_price__ITkzi">$0.6 / $3.1</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right enterprise-quote-sheet_go__Za2u_" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </button>
                          <button type="button" className="enterprise-quote-sheet_row__j8fbL" style={{ '--r': "6" } as React.CSSProperties} title="火山">
                            <span className="enterprise-quote-sheet_name__ql2iy">Deepseek V4.1 Flash 1017</span>
                            <span className="enterprise-quote-sheet_discount__LGkLc">9.0折</span>
                            <span className="enterprise-quote-sheet_price__ITkzi">峰时 $0.3 / $1.1</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right enterprise-quote-sheet_go__Za2u_" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </button>
                          <button type="button" className="enterprise-quote-sheet_row__j8fbL" style={{ '--r': "7" } as React.CSSProperties} title="标准">
                            <span className="enterprise-quote-sheet_name__ql2iy">GPT Image 2.6 Sunburst</span>
                            <span className="enterprise-quote-sheet_discount__LGkLc">1.1折</span>
                            <span className="enterprise-quote-sheet_price__ITkzi">$0.0 / 张起</span>
                            <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right enterprise-quote-sheet_go__Za2u_" aria-hidden="true">
                              <path d="M5 12h14" />
                              <path d="m12 5 7 7-7 7" />
                            </svg>
                          </button>
                        </div>
                        <button type="button" className="enterprise-quote-sheet_viewAll__NFl_i">
                          查看全部 120+ 款模型报价
                          <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-down" aria-hidden="true">
                            <path d="M12 5v14" />
                            <path d="m19 12-7 7-7-7" />
                          </svg>
                        </button>
                      </div>
                    </div>
                    <div className="enterprise-landing-light_stats__WQZ_x" role="list" aria-label="关键指标">
                      <div className="enterprise-landing-light_stat__1YzMx enterprise-landing-light_rise__j4hPQ" style={{ '--i': "7" } as React.CSSProperties} role="listitem">
                        <b>99.98%</b>
                        <span>服务可用性 SLA</span>
                      </div>
                      <div className="enterprise-landing-light_stat__1YzMx enterprise-landing-light_rise__j4hPQ" style={{ '--i': "8" } as React.CSSProperties} role="listitem">
                        <b>5,000 QPM</b>
                        <span>单客户并发峰值</span>
                      </div>
                      <div className="enterprise-landing-light_stat__1YzMx enterprise-landing-light_rise__j4hPQ" style={{ '--i': "9" } as React.CSSProperties} role="listitem">
                        <b>95%+</b>
                        <span>Cache 命中保障</span>
                      </div>
                      <div className="enterprise-landing-light_stat__1YzMx enterprise-landing-light_rise__j4hPQ" style={{ '--i': "10" } as React.CSSProperties} role="listitem">
                        <b>10,000+</b>
                        <span>企业入驻</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
            <section className="enterprise-landing-light_section__79nOx enterprise-landing-light_wide__OcKQB" id="enterprise-pricing">
              <div className="enterprise-landing-light_sectionHeadCenter__Dy6ad enterprise-landing-light_reveal__hzCWj" data-reveal="true">
                <h2>企业报价</h2>
                <p>价格单位：USD / 1M Tokens。开通 Azure、AWS、Vertex 资源请联系销售。</p>
              </div>
              <div className="enterprise-landing-light_reveal__hzCWj" data-reveal="true" style={{ '--i': "1" } as React.CSSProperties}>
                <div className="enterprise-quote-table_root__A1Nn4 enterprise-quote-table_rootCloudInline__Ic6ax">
                  <div className="enterprise-quote-table_sentinel__VihjY" aria-hidden="true" />
                  <div className="enterprise-quote-table_toolbar___qbnz">
                    <div className="enterprise-quote-table_tabs__Q4HmC" role="tablist" aria-label="厂商">
                      <i className="enterprise-quote-table_indicator__CJ0_T" style={{ opacity: "0" }} aria-hidden="true" />
                      <button type="button" role="tab" data-tab="精选" aria-selected="true" className="enterprise-quote-table_tabOn__bqgSs">
                        <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles" aria-hidden="true">
                          <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                          <path d="M20 3v4" />
                          <path d="M22 5h-4" />
                          <path d="M4 17v2" />
                          <path d="M5 18H3" />
                        </svg>
                        精选
                        <small>8</small>
                      </button>
                      <button type="button" role="tab" data-tab="OpenAI" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>OpenAI</title>
                          <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                        </svg>
                        OpenAI
                        <small>19</small>
                      </button>
                      <button type="button" role="tab" data-tab="Anthropic" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Claude</title>
                          <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" />
                        </svg>
                        Anthropic
                        <small>13</small>
                      </button>
                      <button type="button" role="tab" data-tab="Google" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Gemini</title>
                          <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" />
                        </svg>
                        Google
                        <small>10</small>
                      </button>
                      <button type="button" role="tab" data-tab="DeepSeek" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>DeepSeek</title>
                          <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" />
                        </svg>
                        DeepSeek
                        <small>6</small>
                      </button>
                      <button type="button" role="tab" data-tab="GLM" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Zhipu</title>
                          <path d="M11.991 23.503a.24.24 0 00-.244.248.24.24 0 00.244.249.24.24 0 00.245-.249.24.24 0 00-.22-.247l-.025-.001zM9.671 5.365a1.697 1.697 0 011.099 2.132l-.071.172-.016.04-.018.054c-.07.16-.104.32-.104.498-.035.71.47 1.279 1.186 1.314h.366c1.309.053 2.338 1.173 2.286 2.523-.052 1.332-1.152 2.38-2.478 2.327h-.174c-.715.018-1.274.64-1.239 1.368 0 .124.018.23.053.337.209.373.54.658.96.8.75.23 1.517-.125 1.9-.782l.018-.035c.402-.64 1.17-.96 1.92-.711.854.284 1.378 1.226 1.099 2.167a1.661 1.661 0 01-2.077 1.102 1.711 1.711 0 01-.907-.711l-.017-.035c-.2-.323-.463-.58-.851-.711l-.056-.018a1.646 1.646 0 00-1.954.746 1.66 1.66 0 01-1.065.764 1.677 1.677 0 01-1.989-1.279c-.209-.906.332-1.83 1.257-2.043a1.51 1.51 0 01.296-.035h.018c.68-.071 1.151-.622 1.116-1.333a1.307 1.307 0 00-.227-.693 2.515 2.515 0 01-.366-1.403 2.39 2.39 0 01.366-1.208c.14-.195.21-.444.227-.693.018-.71-.506-1.261-1.186-1.332l-.07-.018a1.43 1.43 0 01-.299-.07l-.05-.019a1.7 1.7 0 01-1.047-2.114 1.68 1.68 0 012.094-1.101zm-5.575 10.11c.26-.264.639-.367.994-.27.355.096.633.379.728.74.095.362-.007.748-.267 1.013-.402.41-1.053.41-1.455 0a1.062 1.062 0 010-1.482zm14.845-.294c.359-.09.738.024.992.297.254.274.344.665.237 1.025-.107.36-.396.634-.756.718-.551.128-1.1-.22-1.23-.781a1.05 1.05 0 01.757-1.26zm-.064-4.39c.314.32.49.753.49 1.206 0 .452-.176.886-.49 1.206-.315.32-.74.5-1.185.5-.444 0-.87-.18-1.184-.5a1.727 1.727 0 010-2.412 1.654 1.654 0 012.369 0zm-11.243.163c.364.484.447 1.128.218 1.691a1.665 1.665 0 01-2.188.923c-.855-.36-1.26-1.358-.907-2.228a1.68 1.68 0 011.33-1.038c.593-.08 1.183.169 1.547.652zm11.545-4.221c.368 0 .708.2.892.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.892.524c-.568 0-1.03-.47-1.03-1.048 0-.579.462-1.048 1.03-1.048zm-14.358 0c.368 0 .707.2.891.524.184.324.184.724 0 1.048a1.026 1.026 0 01-.891.524c-.569 0-1.03-.47-1.03-1.048 0-.579.461-1.048 1.03-1.048zm10.031-1.475c.925 0 1.675.764 1.675 1.706s-.75 1.705-1.675 1.705-1.674-.763-1.674-1.705c0-.942.75-1.706 1.674-1.706zm-2.626-.684c.362-.082.653-.356.761-.718a1.062 1.062 0 00-.238-1.028 1.017 1.017 0 00-.996-.294c-.547.14-.881.7-.752 1.257.13.558.675.907 1.225.783zm0 16.876c.359-.087.644-.36.75-.72a1.062 1.062 0 00-.237-1.019 1.018 1.018 0 00-.985-.301 1.037 1.037 0 00-.762.717c-.108.361-.017.754.239 1.028.245.263.606.377.953.305l.043-.01zM17.19 3.5a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64a.631.631 0 00-.628.64c0 .355.28.64.628.64zm-10.38 0a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64a.631.631 0 00-.628.64c0 .355.279.64.628.64zm-5.182 7.852a.631.631 0 00-.628.64c0 .354.28.639.628.639a.63.63 0 00.627-.606l.001-.034a.62.62 0 00-.628-.64zm5.182 9.13a.631.631 0 00-.628.64c0 .355.279.64.628.64a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm10.38.018a.631.631 0 00-.628.64c0 .355.28.64.628.64a.631.631 0 00.628-.64c0-.355-.279-.64-.628-.64zm5.182-9.148a.631.631 0 00-.628.64c0 .354.279.639.628.639a.631.631 0 00.628-.64c0-.355-.28-.64-.628-.64zm-.384-4.992a.24.24 0 00.244-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249c0 .142.122.249.244.249zM11.991.497a.24.24 0 00.245-.248A.24.24 0 0011.99 0a.24.24 0 00-.244.249c0 .133.108.236.223.247l.021.001zM2.011 6.36a.24.24 0 00.245-.249.24.24 0 00-.244-.249.24.24 0 00-.244.249.24.24 0 00.244.249zm0 11.263a.24.24 0 00-.243.248.24.24 0 00.244.249.24.24 0 00.244-.249.252.252 0 00-.244-.248zm19.995-.018a.24.24 0 00-.245.248.24.24 0 00.245.25.24.24 0 00.244-.25.252.252 0 00-.244-.248z" />
                        </svg>
                        GLM
                        <small>3</small>
                      </button>
                      <button type="button" role="tab" data-tab="Typesafe" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg width={14} height={14} viewBox="-3.42 2.09 27.83 27.83" aria-hidden="true" style={{ flex: "none", color: "#1e1e1e", overflow: "visible" }}>
                          <path fill="currentColor" stroke="currentColor" strokeWidth="1.4" stroke-miterlimit="2" fillRule="evenodd" clipRule="evenodd" d="M10.3604 0.0713094C10.5495 -0.0544688 10.7065 -0.0082915 10.7568 0.166036L15.5703 2.79201L15.3301 3.23049L15.748 2.95315V8.80959L20.542 11.4248L20.2236 12.0078L20.7422 11.6631V23.6133C20.7422 23.8894 20.5559 24.2375 20.3262 24.3906L10.3828 31.0205V30.4024L10.1201 30.8848L5.32324 28.2686C5.12353 28.365 4.97169 28.262 4.97168 28.0117V22.1533L0.398438 19.6592C0.176221 19.7971 0 19.6973 0 19.4278V7.47756C0.000183397 7.20148 0.186363 6.85331 0.416016 6.70022L10.3604 0.0713094ZM6.26953 27.6455L10.4902 29.9473L19.4336 23.9854L15.2119 21.6836L6.26953 27.6455ZM10.7754 12.7432V18.2178C10.7753 18.4938 10.589 18.842 10.3594 18.9951L5.80371 22.0322V26.9571L14.915 20.8819V9.98342L10.7754 12.7432ZM15.7471 20.8272C15.7471 20.8297 15.7461 20.8324 15.7461 20.835L19.9102 23.1065V12.2188L15.7471 9.94826V20.8272ZM1.33984 19.0332L5.40137 21.249L9.43457 18.5596L5.37305 16.3447L1.33984 19.0332ZM0.832031 7.42287V18.3731L4.97168 15.6133V10.1387C4.97179 9.86264 5.15806 9.51452 5.3877 9.36135L9.94434 6.32424V1.34865L0.832031 7.42287ZM5.80371 15.4395L9.94336 17.6973V12.9131L5.80371 10.6553V15.4395ZM6.27148 9.7715L10.335 11.9883C10.3433 11.9822 10.3509 11.9754 10.3594 11.9697L14.374 9.29104L10.3135 7.07717L6.27148 9.7715ZM10.7764 6.18947L14.916 8.44729V3.57326L10.7764 1.31643V6.18947Z" />
                        </svg>
                        Typesafe
                        <small>2</small>
                      </button>
                      <button type="button" role="tab" data-tab="Grok" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Grok</title>
                          <path d="M9.27 15.29l7.978-5.897c.391-.29.95-.177 1.137.272.98 2.369.542 5.215-1.41 7.169-1.951 1.954-4.667 2.382-7.149 1.406l-2.711 1.257c3.889 2.661 8.611 2.003 11.562-.953 2.341-2.344 3.066-5.539 2.388-8.42l.006.007c-.983-4.232.242-5.924 2.75-9.383.06-.082.12-.164.179-.248l-3.301 3.305v-.01L9.267 15.292M7.623 16.723c-2.792-2.67-2.31-6.801.071-9.184 1.761-1.763 4.647-2.483 7.166-1.425l2.705-1.25a7.808 7.808 0 00-1.829-1A8.975 8.975 0 005.984 5.83c-2.533 2.536-3.33 6.436-1.962 9.764 1.022 2.487-.653 4.246-2.34 6.022-.599.63-1.199 1.259-1.682 1.925l7.62-6.815" />
                        </svg>
                        Grok
                        <small>2</small>
                      </button>
                      <button type="button" role="tab" data-tab="Qwen" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Qwen</title>
                          <path d="M12.604 1.34c.393.69.784 1.382 1.174 2.075a.18.18 0 00.157.091h5.552c.174 0 .322.11.446.327l1.454 2.57c.19.337.24.478.024.837-.26.43-.513.864-.76 1.3l-.367.658c-.106.196-.223.28-.04.512l2.652 4.637c.172.301.111.494-.043.77-.437.785-.882 1.564-1.335 2.34-.159.272-.352.375-.68.37-.777-.016-1.552-.01-2.327.016a.099.099 0 00-.081.05 575.097 575.097 0 01-2.705 4.74c-.169.293-.38.363-.725.364-.997.003-2.002.004-3.017.002a.537.537 0 01-.465-.271l-1.335-2.323a.09.09 0 00-.083-.049H4.982c-.285.03-.553-.001-.805-.092l-1.603-2.77a.543.543 0 01-.002-.54l1.207-2.12a.198.198 0 000-.197 550.951 550.951 0 01-1.875-3.272l-.79-1.395c-.16-.31-.173-.496.095-.965.465-.813.927-1.625 1.387-2.436.132-.234.304-.334.584-.335a338.3 338.3 0 012.589-.001.124.124 0 00.107-.063l2.806-4.895a.488.488 0 01.422-.246c.524-.001 1.053 0 1.583-.006L11.704 1c.341-.003.724.032.9.34zm-3.432.403a.06.06 0 00-.052.03L6.254 6.788a.157.157 0 01-.135.078H3.253c-.056 0-.07.025-.041.074l5.81 10.156c.025.042.013.062-.034.063l-2.795.015a.218.218 0 00-.2.116l-1.32 2.31c-.044.078-.021.118.068.118l5.716.008c.046 0 .08.02.104.061l1.403 2.454c.046.081.092.082.139 0l5.006-8.76.783-1.382a.055.055 0 01.096 0l1.424 2.53a.122.122 0 00.107.062l2.763-.02a.04.04 0 00.035-.02.041.041 0 000-.04l-2.9-5.086a.108.108 0 010-.113l.293-.507 1.12-1.977c.024-.041.012-.062-.035-.062H9.2c-.059 0-.073-.026-.043-.077l1.434-2.505a.107.107 0 000-.114L9.225 1.774a.06.06 0 00-.053-.031zm6.29 8.02c.046 0 .058.02.034.06l-.832 1.465-2.613 4.585a.056.056 0 01-.05.029.058.058 0 01-.05-.029L8.498 9.841c-.02-.034-.01-.052.028-.054l.216-.012 6.722-.012z" />
                        </svg>
                        Qwen
                        <small>4</small>
                      </button>
                      <button type="button" role="tab" data-tab="豆包" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Doubao</title>
                          <path d="M5.31 15.756c.172-3.75 1.883-5.999 2.549-6.739-3.26 2.058-5.425 5.658-6.358 8.308v1.12C1.501 21.513 4.226 24 7.59 24a6.59 6.59 0 002.2-.375c.353-.12.7-.248 1.039-.378.913-.899 1.65-1.91 2.243-2.992-4.877 2.431-7.974.072-7.763-4.5l.002.001z" fillOpacity=".5" />
                          <path d="M22.57 10.283c-1.212-.901-4.109-2.404-7.397-2.8.295 3.792.093 8.766-2.1 12.773a12.782 12.782 0 01-2.244 2.992c3.764-1.448 6.746-3.457 8.596-5.219 2.82-2.683 3.353-5.178 3.361-6.66a2.737 2.737 0 00-.216-1.084v-.002zM14.303 1.867C12.955.7 11.248 0 9.39 0 7.532 0 5.883.677 4.545 1.807 2.791 3.29 1.627 5.557 1.5 8.125v9.201c.932-2.65 3.097-6.25 6.357-8.307.5-.318 1.025-.595 1.569-.829 1.883-.801 3.878-.932 5.746-.706-.222-2.83-.718-5.002-.87-5.617h.001z" />
                          <path d="M17.305 4.961a199.47 199.47 0 01-1.08-1.094c-.202-.213-.398-.419-.586-.622l-1.333-1.378c.151.615.648 2.786.869 5.617 3.288.395 6.185 1.898 7.396 2.8-1.306-1.275-3.475-3.487-5.266-5.323z" fillOpacity=".5" />
                        </svg>
                        豆包
                        <small>3</small>
                      </button>
                      <button type="button" role="tab" data-tab="MiniMax" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Minimax</title>
                          <path d="M16.278 2c1.156 0 2.093.927 2.093 2.07v12.501a.74.74 0 00.744.709.74.74 0 00.743-.709V9.099a2.06 2.06 0 012.071-2.049A2.06 2.06 0 0124 9.1v6.561a.649.649 0 01-.652.645.649.649 0 01-.653-.645V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v7.472a2.037 2.037 0 01-2.048 2.026 2.037 2.037 0 01-2.048-2.026v-12.5a.785.785 0 00-.788-.753.785.785 0 00-.789.752l-.001 15.904A2.037 2.037 0 0113.441 22a2.037 2.037 0 01-2.048-2.026V18.04c0-.356.292-.645.652-.645.36 0 .652.289.652.645v1.934c0 .263.142.506.372.638.23.131.514.131.744 0a.734.734 0 00.372-.638V4.07c0-1.143.937-2.07 2.093-2.07zm-5.674 0c1.156 0 2.093.927 2.093 2.07v11.523a.648.648 0 01-.652.645.648.648 0 01-.652-.645V4.07a.785.785 0 00-.789-.78.785.785 0 00-.789.78v14.013a2.06 2.06 0 01-2.07 2.048 2.06 2.06 0 01-2.071-2.048V9.1a.762.762 0 00-.766-.758.762.762 0 00-.766.758v3.8a2.06 2.06 0 01-2.071 2.049A2.06 2.06 0 010 12.9v-1.378c0-.357.292-.646.652-.646.36 0 .653.29.653.646V12.9c0 .418.343.757.766.757s.766-.339.766-.757V9.099a2.06 2.06 0 012.07-2.048 2.06 2.06 0 012.071 2.048v8.984c0 .419.343.758.767.758.423 0 .766-.339.766-.758V4.07c0-1.143.937-2.07 2.093-2.07z" />
                        </svg>
                        MiniMax
                        <small>2</small>
                      </button>
                      <button type="button" role="tab" data-tab="Kimi" aria-selected="false" className="enterprise-quote-table_tab__Mz6nk">
                        <svg fill="currentColor" fillRule="evenodd" height={14} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={14} xmlns="http://www.w3.org/2000/svg">
                          <title>Kimi</title>
                          <path d="M21.846 0a1.923 1.923 0 110 3.846H20.15a.226.226 0 01-.227-.226V1.923C19.923.861 20.784 0 21.846 0z" />
                          <path d="M11.065 11.199l7.257-7.2c.137-.136.06-.41-.116-.41H14.3a.164.164 0 00-.117.051l-7.82 7.756c-.122.12-.302.013-.302-.179V3.82c0-.127-.083-.23-.185-.23H3.186c-.103 0-.186.103-.186.23V19.77c0 .128.083.23.186.23h2.69c.103 0 .186-.102.186-.23v-3.25c0-.069.025-.135.069-.178l2.424-2.406a.158.158 0 01.205-.023l6.484 4.772a7.677 7.677 0 003.453 1.283c.108.012.2-.095.2-.23v-3.06c0-.117-.07-.212-.164-.227a5.028 5.028 0 01-2.027-.807l-5.613-4.064c-.117-.078-.132-.279-.028-.381z" />
                        </svg>
                        Kimi
                        <small>2</small>
                      </button>
                    </div>
                    <label className="enterprise-quote-table_search__iqSWA" title="搜索模型">
                      <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search" aria-hidden="true">
                        <circle cx="11" cy="11" r="8" />
                        <path d="m21 21-4.3-4.3" />
                      </svg>
                      <input placeholder="搜索模型" aria-label="搜索模型" value="" />
                    </label>
                  </div>
                  <div className="enterprise-quote-table_list__CrY5T">
                    <div className="enterprise-quote-table_head__rwVu0" aria-hidden="true">
                      <span>模型</span>
                      <span className="enterprise-quote-table_headLine___P1oZ">
                        <i>资源类型 · 折扣</i>
                        <i>官方价 输入 / 输出 / 缓存</i>
                        <span className="enterprise-quote-table_headVals__pi8RT">
                          <i>输入</i>
                          <i>输出</i>
                          <i>缓存</i>
                        </span>
                        <i />
                      </span>
                    </div>
                    <section className="enterprise-quote-table_group__8wxuH" data-vendor="精选">
                      <div className="enterprise-quote-table_row__CviNd" data-model="GPT 6.1 Sol">
                        <div className="enterprise-quote-table_model__2u1c5">
                          <span className="enterprise-quote-table_modelLogo__x38Mz" aria-hidden="true">
                            <svg fill="currentColor" fillRule="evenodd" height={18} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={18} xmlns="http://www.w3.org/2000/svg">
                              <title>OpenAI</title>
                              <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                            </svg>
                          </span>
                          <b>GPT 6.1 Sol</b>
                          <small>1M 上下文</small>
                          <small>
                            <span className="enterprise-quote-table_tip__LliiE" tabIndex={0} data-tip="输入超过 272K tokens 时，输入 ×2、输出 ×1.5">
                              <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-info" aria-hidden="true">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 16v-4" />
                                <path d="M12 8h.01" />
                              </svg>
                              上下文阶梯价
                            </span>
                          </small>
                        </div>
                        <div className="enterprise-quote-table_lines__BWJ5j">
                          <div className="enterprise-quote-table_line__ib3fI">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceStd__Hjdot" title="标准">标准</span>
                              <span className="enterprise-quote-table_discount__JtQUR">2.2折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $2.0 / $10.0 / $0.1">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$2.0 / $10.0 / $0.1</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.4</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$2.2</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.0</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY">
                                <span>试用</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <div className="enterprise-quote-table_line__ib3fI enterprise-quote-table_lineCloud__JXd21">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceCloud__MXaaA" title="Azure">Azure</span>
                              <span className="enterprise-quote-table_discount__JtQUR">9.0折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $2.0 / $10.0 / $0.1">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$2.0 / $10.0 / $0.1</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$1.8</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$9.0</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.1</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX">
                                <span>联系销售获取底价</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                              <span className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX enterprise-quote-table_actionPending__iBCh_" aria-hidden="true">
                                <span>企业认证立即使用</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-quote-table_row__CviNd" data-model="GPT-6 Astra">
                        <div className="enterprise-quote-table_model__2u1c5">
                          <span className="enterprise-quote-table_modelLogo__x38Mz" aria-hidden="true">
                            <svg fill="currentColor" fillRule="evenodd" height={18} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={18} xmlns="http://www.w3.org/2000/svg">
                              <title>OpenAI</title>
                              <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                            </svg>
                          </span>
                          <b>GPT-6 Astra</b>
                          <small>1M 上下文</small>
                          <small>
                            <span className="enterprise-quote-table_tip__LliiE" tabIndex={0} data-tip="输入超过 272K tokens 时，输入 ×2、输出 ×1.5">
                              <svg xmlns="http://www.w3.org/2000/svg" width={12} height={12} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-info" aria-hidden="true">
                                <circle cx="12" cy="12" r="10" />
                                <path d="M12 16v-4" />
                                <path d="M12 8h.01" />
                              </svg>
                              上下文阶梯价
                            </span>
                          </small>
                        </div>
                        <div className="enterprise-quote-table_lines__BWJ5j">
                          <div className="enterprise-quote-table_line__ib3fI">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceStd__Hjdot" title="标准">标准</span>
                              <span className="enterprise-quote-table_discount__JtQUR">2.2折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $10.0 / $50.0 / $1.0">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$10.0 / $50.0 / $1.0</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$2.2</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$11.1</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.2</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY">
                                <span>试用</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <div className="enterprise-quote-table_line__ib3fI enterprise-quote-table_lineCloud__JXd21">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceCloud__MXaaA" title="Azure">Azure</span>
                              <span className="enterprise-quote-table_discount__JtQUR">9.0折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $10.0 / $50.0 / $1.0">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$10.0 / $50.0 / $1.0</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$9.0</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$45.0</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.9</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX">
                                <span>联系销售获取底价</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                              <span className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX enterprise-quote-table_actionPending__iBCh_" aria-hidden="true">
                                <span>企业认证立即使用</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-quote-table_row__CviNd" data-model="Claude Opus 5.5">
                        <div className="enterprise-quote-table_model__2u1c5">
                          <span className="enterprise-quote-table_modelLogo__x38Mz" aria-hidden="true">
                            <svg fill="currentColor" fillRule="evenodd" height={18} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={18} xmlns="http://www.w3.org/2000/svg">
                              <title>Claude</title>
                              <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" />
                            </svg>
                          </span>
                          <b>Claude Opus 5.5</b>
                          <small>1M 上下文</small>
                        </div>
                        <div className="enterprise-quote-table_lines__BWJ5j">
                          <div className="enterprise-quote-table_line__ib3fI">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceStd__Hjdot" title="标准">标准</span>
                              <span className="enterprise-quote-table_discount__JtQUR">3.1折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $4.0 / $20.0 / $0.2">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$4.0 / $20.0 / $0.2</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$1.2</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$6.1</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.1</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY">
                                <span>试用</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <div className="enterprise-quote-table_line__ib3fI enterprise-quote-table_lineCloud__JXd21">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceCloud__MXaaA" title="AWS">AWS</span>
                              <span className="enterprise-quote-table_discount__JtQUR">9.0折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $4.0 / $20.0 / $0.2">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$4.0 / $20.0 / $0.2</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$3.6</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$18.0</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.2</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX">
                                <span>联系销售获取底价</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                              <span className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX enterprise-quote-table_actionPending__iBCh_" aria-hidden="true">
                                <span>企业认证立即使用</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-quote-table_row__CviNd" data-model="Claude Fable 5.2">
                        <div className="enterprise-quote-table_model__2u1c5">
                          <span className="enterprise-quote-table_modelLogo__x38Mz" aria-hidden="true">
                            <svg fill="currentColor" fillRule="evenodd" height={18} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={18} xmlns="http://www.w3.org/2000/svg">
                              <title>Claude</title>
                              <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" />
                            </svg>
                          </span>
                          <b>Claude Fable 5.2</b>
                          <small>1M 上下文</small>
                        </div>
                        <div className="enterprise-quote-table_lines__BWJ5j">
                          <div className="enterprise-quote-table_line__ib3fI">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceStd__Hjdot" title="标准">标准</span>
                              <span className="enterprise-quote-table_discount__JtQUR">3.2折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $8.0 / $40.0 / $0.2">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$8.0 / $40.0 / $0.2</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$2.5</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$12.7</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.1</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY">
                                <span>试用</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <div className="enterprise-quote-table_line__ib3fI enterprise-quote-table_lineCloud__JXd21">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceCloud__MXaaA" title="AWS">AWS</span>
                              <span className="enterprise-quote-table_discount__JtQUR">9.0折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $8.0 / $40.0 / $0.2">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$8.0 / $40.0 / $0.2</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$7.2</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$36.0</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.2</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX">
                                <span>联系销售获取底价</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                              <span className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX enterprise-quote-table_actionPending__iBCh_" aria-hidden="true">
                                <span>企业认证立即使用</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-quote-table_row__CviNd" data-model="Claude Sonnet 5.5">
                        <div className="enterprise-quote-table_model__2u1c5">
                          <span className="enterprise-quote-table_modelLogo__x38Mz" aria-hidden="true">
                            <svg fill="currentColor" fillRule="evenodd" height={18} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={18} xmlns="http://www.w3.org/2000/svg">
                              <title>Claude</title>
                              <path d="M4.709 15.955l4.72-2.647.08-.23-.08-.128H9.2l-.79-.048-2.698-.073-2.339-.097-2.266-.122-.571-.121L0 11.784l.055-.352.48-.321.686.06 1.52.103 2.278.158 1.652.097 2.449.255h.389l.055-.157-.134-.098-.103-.097-2.358-1.596-2.552-1.688-1.336-.972-.724-.491-.364-.462-.158-1.008.656-.722.881.06.225.061.893.686 1.908 1.476 2.491 1.833.365.304.145-.103.019-.073-.164-.274-1.355-2.446-1.446-2.49-.644-1.032-.17-.619a2.97 2.97 0 01-.104-.729L6.283.134 6.696 0l.996.134.42.364.62 1.414 1.002 2.229 1.555 3.03.456.898.243.832.091.255h.158V9.01l.128-1.706.237-2.095.23-2.695.08-.76.376-.91.747-.492.584.28.48.685-.067.444-.286 1.851-.559 2.903-.364 1.942h.212l.243-.242.985-1.306 1.652-2.064.73-.82.85-.904.547-.431h1.033l.76 1.129-.34 1.166-1.064 1.347-.881 1.142-1.264 1.7-.79 1.36.073.11.188-.02 2.856-.606 1.543-.28 1.841-.315.833.388.091.395-.328.807-1.969.486-2.309.462-3.439.813-.042.03.049.061 1.549.146.662.036h1.622l3.02.225.79.522.474.638-.079.485-1.215.62-1.64-.389-3.829-.91-1.312-.329h-.182v.11l1.093 1.068 2.006 1.81 2.509 2.33.127.578-.322.455-.34-.049-2.205-1.657-.851-.747-1.926-1.62h-.128v.17l.444.649 2.345 3.521.122 1.08-.17.353-.608.213-.668-.122-1.374-1.925-1.415-2.167-1.143-1.943-.14.08-.674 7.254-.316.37-.729.28-.607-.461-.322-.747.322-1.476.389-1.924.315-1.53.286-1.9.17-.632-.012-.042-.14.018-1.434 1.967-2.18 2.945-1.726 1.845-.414.164-.717-.37.067-.662.401-.589 2.388-3.036 1.44-1.882.93-1.086-.006-.158h-.055L4.132 18.56l-1.13.146-.487-.456.061-.746.231-.243 1.908-1.312-.006.006z" />
                            </svg>
                          </span>
                          <b>Claude Sonnet 5.5</b>
                          <small>1M 上下文</small>
                        </div>
                        <div className="enterprise-quote-table_lines__BWJ5j">
                          <div className="enterprise-quote-table_line__ib3fI">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceStd__Hjdot" title="标准">标准</span>
                              <span className="enterprise-quote-table_discount__JtQUR">3.1折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $2.0 / $10.0 / $0.1">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$2.0 / $10.0 / $0.1</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.6</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$3.1</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.0</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY">
                                <span>试用</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <div className="enterprise-quote-table_line__ib3fI enterprise-quote-table_lineCloud__JXd21">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceCloud__MXaaA" title="AWS">AWS</span>
                              <span className="enterprise-quote-table_discount__JtQUR">9.0折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $2.0 / $10.0 / $0.1">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$2.0 / $10.0 / $0.1</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$1.8</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$9.0</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.1</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX">
                                <span>联系销售获取底价</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                              <span className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX enterprise-quote-table_actionPending__iBCh_" aria-hidden="true">
                                <span>企业认证立即使用</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-quote-table_row__CviNd" data-model="Gemini 4 Carbon">
                        <div className="enterprise-quote-table_model__2u1c5">
                          <span className="enterprise-quote-table_modelLogo__x38Mz" aria-hidden="true">
                            <svg fill="currentColor" fillRule="evenodd" height={18} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={18} xmlns="http://www.w3.org/2000/svg">
                              <title>Gemini</title>
                              <path d="M20.616 10.835a14.147 14.147 0 01-4.45-3.001 14.111 14.111 0 01-3.678-6.452.503.503 0 00-.975 0 14.134 14.134 0 01-3.679 6.452 14.155 14.155 0 01-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 000 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 014.45 3.001 14.112 14.112 0 013.679 6.453.502.502 0 00.975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 013.001-4.45 14.113 14.113 0 016.453-3.678.503.503 0 000-.975 13.245 13.245 0 01-2.003-.678z" />
                            </svg>
                          </span>
                          <b>Gemini 4 Carbon</b>
                          <small>1M 上下文</small>
                        </div>
                        <div className="enterprise-quote-table_lines__BWJ5j">
                          <div className="enterprise-quote-table_line__ib3fI">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceStd__Hjdot" title="标准">标准</span>
                              <span className="enterprise-quote-table_discount__JtQUR">3.1折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $2.0 / $10.0 / $0.1">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$2.0 / $10.0 / $0.1</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.6</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$3.1</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.0</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY">
                                <span>试用</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <div className="enterprise-quote-table_line__ib3fI enterprise-quote-table_lineCloud__JXd21">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceCloud__MXaaA" title="Vertex">Vertex</span>
                              <span className="enterprise-quote-table_discount__JtQUR">9.0折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 $2.0 / $10.0 / $0.1">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">$2.0 / $10.0 / $0.1</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$1.8</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">$9.0</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">$0.1</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX">
                                <span>联系销售获取底价</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                              <span className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX enterprise-quote-table_actionPending__iBCh_" aria-hidden="true">
                                <span>企业认证立即使用</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-quote-table_row__CviNd" data-model="Deepseek V4.1 Flash 1017">
                        <div className="enterprise-quote-table_model__2u1c5">
                          <span className="enterprise-quote-table_modelLogo__x38Mz" aria-hidden="true">
                            <svg fill="currentColor" fillRule="evenodd" height={18} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={18} xmlns="http://www.w3.org/2000/svg">
                              <title>DeepSeek</title>
                              <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" />
                            </svg>
                          </span>
                          <b>Deepseek V4.1 Flash 1017</b>
                          <small>1M 上下文</small>
                        </div>
                        <div className="enterprise-quote-table_lines__BWJ5j">
                          <div className="enterprise-quote-table_line__ib3fI">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceStd__Hjdot" title="火山">火山</span>
                              <span className="enterprise-quote-table_discount__JtQUR">9.0折</span>
                            </div>
                            <s className="enterprise-quote-table_official__dnQSM" title="官方价 峰时 $0.3 / $1.2 / $0.0；谷时 $0.2 / $0.6 / $0.0">
                              <span className="enterprise-quote-table_officialLabel__Tfptu">官方价</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">峰时 $0.3 / $1.2 / $0.0</span>
                              <span className="enterprise-quote-table_valLine__NYrwE">谷时 $0.2 / $0.6 / $0.0</span>
                            </s>
                            <dl className="enterprise-quote-table_vals__5Vgop">
                              <div>
                                <dt>输入</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">峰时 $0.3</span>
                                  <span className="enterprise-quote-table_valLine__NYrwE">谷时 $0.1</span>
                                </dd>
                              </div>
                              <div>
                                <dt>输出</dt>
                                <dd>
                                  <span className="enterprise-quote-table_valLine__NYrwE">峰时 $1.1</span>
                                  <span className="enterprise-quote-table_valLine__NYrwE">谷时 $0.5</span>
                                </dd>
                              </div>
                              <div>
                                <dt>缓存</dt>
                                <dd className="enterprise-quote-table_light__w1Gr_">
                                  <span className="enterprise-quote-table_valLine__NYrwE">峰时 $0.0</span>
                                  <span className="enterprise-quote-table_valLine__NYrwE">谷时 $0.0</span>
                                </dd>
                              </div>
                            </dl>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY">
                                <span>试用</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-quote-table_row__CviNd" data-model="GPT Image 2.6 Sunburst">
                        <div className="enterprise-quote-table_model__2u1c5">
                          <span className="enterprise-quote-table_modelLogo__x38Mz" aria-hidden="true">
                            <svg fill="currentColor" fillRule="evenodd" height={18} style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width={18} xmlns="http://www.w3.org/2000/svg">
                              <title>OpenAI</title>
                              <path d="M9.205 8.658v-2.26c0-.19.072-.333.238-.428l4.543-2.616c.619-.357 1.356-.523 2.117-.523 2.854 0 4.662 2.212 4.662 4.566 0 .167 0 .357-.024.547l-4.71-2.759a.797.797 0 00-.856 0l-5.97 3.473zm10.609 8.8V12.06c0-.333-.143-.57-.429-.737l-5.97-3.473 1.95-1.118a.433.433 0 01.476 0l4.543 2.617c1.309.76 2.189 2.378 2.189 3.948 0 1.808-1.07 3.473-2.76 4.163zM7.802 12.703l-1.95-1.142c-.167-.095-.239-.238-.239-.428V5.899c0-2.545 1.95-4.472 4.591-4.472 1 0 1.927.333 2.712.928L8.23 5.067c-.285.166-.428.404-.428.737v6.898zM12 15.128l-2.795-1.57v-3.33L12 8.658l2.795 1.57v3.33L12 15.128zm1.796 7.23c-1 0-1.927-.332-2.712-.927l4.686-2.712c.285-.166.428-.404.428-.737v-6.898l1.974 1.142c.167.095.238.238.238.428v5.233c0 2.545-1.974 4.472-4.614 4.472zm-5.637-5.303l-4.544-2.617c-1.308-.761-2.188-2.378-2.188-3.948A4.482 4.482 0 014.21 6.327v5.423c0 .333.143.571.428.738l5.947 3.449-1.95 1.118a.432.432 0 01-.476 0zm-.262 3.9c-2.688 0-4.662-2.021-4.662-4.519 0-.19.024-.38.047-.57l4.686 2.71c.286.167.571.167.856 0l5.97-3.448v2.26c0 .19-.07.333-.237.428l-4.543 2.616c-.619.357-1.356.523-2.117.523zm5.899 2.83a5.947 5.947 0 005.827-4.756C22.287 18.339 24 15.84 24 13.296c0-1.665-.713-3.282-1.998-4.448.119-.5.19-.999.19-1.498 0-3.401-2.759-5.947-5.946-5.947-.642 0-1.26.095-1.88.31A5.962 5.962 0 0010.205 0a5.947 5.947 0 00-5.827 4.757C1.713 5.447 0 7.945 0 10.49c0 1.666.713 3.283 1.998 4.448-.119.5-.19 1-.19 1.499 0 3.401 2.759 5.946 5.946 5.946.642 0 1.26-.095 1.88-.309a5.96 5.96 0 004.162 1.713z" />
                            </svg>
                          </span>
                          <b>GPT Image 2.6 Sunburst</b>
                          <small>生图模型</small>
                        </div>
                        <div className="enterprise-quote-table_lines__BWJ5j">
                          <div className="enterprise-quote-table_line__ib3fI enterprise-quote-table_imageLine__YJPBp">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceStd__Hjdot" title="标准">标准</span>
                              <span className="enterprise-quote-table_billing__XIEIw">按张（USD / 张）</span>
                            </div>
                            <ul className="enterprise-quote-table_tiers__PnvRr">
                              <li>
                                <span className="enterprise-quote-table_tierLabel__r2F5Y">1K</span>
                                <s className="enterprise-quote-table_tierOfficial__EN_1t">$0.2</s>
                                <b>$0.0</b>
                                <span className="enterprise-quote-table_tierDiscount__K68Yi">1.1折</span>
                              </li>
                              <li>
                                <span className="enterprise-quote-table_tierLabel__r2F5Y">2K</span>
                                <s className="enterprise-quote-table_tierOfficial__EN_1t">$0.2</s>
                                <b>$0.0</b>
                                <span className="enterprise-quote-table_tierDiscount__K68Yi">1.1折</span>
                              </li>
                              <li>
                                <span className="enterprise-quote-table_tierLabel__r2F5Y">4K</span>
                                <s className="enterprise-quote-table_tierOfficial__EN_1t">$0.2</s>
                                <b>$0.1</b>
                                <span className="enterprise-quote-table_tierDiscount__K68Yi">3.1折</span>
                              </li>
                            </ul>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY">
                                <span>试用</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                            </div>
                          </div>
                          <div className="enterprise-quote-table_line__ib3fI enterprise-quote-table_imageLine__YJPBp enterprise-quote-table_lineCloud__JXd21">
                            <div className="enterprise-quote-table_lineRes___MqgC">
                              <span className="enterprise-quote-table_resource__L9KGW enterprise-quote-table_resourceCloud__MXaaA" title="Azure">Azure</span>
                              <span className="enterprise-quote-table_billing__XIEIw">按 Token（USD / 1M Tokens）</span>
                            </div>
                            <ul className="enterprise-quote-table_tiers__PnvRr">
                              <li>
                                <span className="enterprise-quote-table_tierLabel__r2F5Y">文本输入</span>
                                <s className="enterprise-quote-table_tierOfficial__EN_1t">$5.0</s>
                                <b>$4.5</b>
                                <span className="enterprise-quote-table_tierDiscount__K68Yi">9.0折</span>
                              </li>
                              <li>
                                <span className="enterprise-quote-table_tierLabel__r2F5Y">图片输入</span>
                                <s className="enterprise-quote-table_tierOfficial__EN_1t">$8.0</s>
                                <b>$7.2</b>
                                <span className="enterprise-quote-table_tierDiscount__K68Yi">9.0折</span>
                              </li>
                              <li>
                                <span className="enterprise-quote-table_tierLabel__r2F5Y">输出</span>
                                <s className="enterprise-quote-table_tierOfficial__EN_1t">$30.0</s>
                                <b>$27.0</b>
                                <span className="enterprise-quote-table_tierDiscount__K68Yi">9.0折</span>
                              </li>
                              <li>
                                <span className="enterprise-quote-table_tierLabel__r2F5Y">文本缓存读</span>
                                <s className="enterprise-quote-table_tierOfficial__EN_1t">$1.3</s>
                                <b>$1.1</b>
                                <span className="enterprise-quote-table_tierDiscount__K68Yi">9.0折</span>
                              </li>
                              <li>
                                <span className="enterprise-quote-table_tierLabel__r2F5Y">图片缓存读</span>
                                <s className="enterprise-quote-table_tierOfficial__EN_1t">$2.0</s>
                                <b>$1.8</b>
                                <span className="enterprise-quote-table_tierDiscount__K68Yi">9.0折</span>
                              </li>
                            </ul>
                            <div className="enterprise-quote-table_lineAct__eighP">
                              <button type="button" className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX">
                                <span>联系销售获取底价</span>
                                <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                  <path d="M5 12h14" />
                                  <path d="m12 5 7 7-7 7" />
                                </svg>
                              </button>
                              <span className="enterprise-quote-table_action__x9_LY enterprise-quote-table_actionSolid__YwdJX enterprise-quote-table_actionPending__iBCh_" aria-hidden="true">
                                <span>企业认证立即使用</span>
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </section>
                  </div>
                  <p className="enterprise-quote-table_sheetNote__hIiZD">更新时间：2026-11-16（北京时间）。价格单位：USD / 1M Tokens。折扣 = TeamoRouter 价 ÷ 官方价，以「折」表示。价格按资源类型固定，不随上游成本波动；DeepSeek 按官方峰时 / 谷时价格分别报价。Azure、AWS、Vertex 资源开通请联系商务。</p>
                </div>
              </div>
              <div className="enterprise-landing-light_artwork__SDTlG enterprise-landing-light_banner__0fmsO enterprise-landing-light_reveal__hzCWj" data-artwork="banner" data-reveal="">
                <img src="/enterprise/artwork/banner-green.webp" alt="" aria-hidden="true" loading="lazy" />
                <div className="enterprise-landing-light_bannerText__WNDrq">
                  <h3>用量越大，价格越低</h3>
                  <p>以上为企业标准报价。企业用户根据用量享受额外折扣，联系销售获取企业专属报价。</p>
                </div>
                <div className="enterprise-landing-light_bannerCta__kXeNh">
                  <button type="button" className="enterprise-landing-light_btn__ZxY4b enterprise-landing-light_btnSolid__WT_gi">
                    获取企业专属报价
                    <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                      <path d="M5 12h14" />
                      <path d="m12 5 7 7-7 7" />
                    </svg>
                  </button>
                </div>
              </div>
            </section>
            <div id="enterprise-capabilities" className="enterprise-overview_overview__pdD9f">
              <section className="enterprise-overview_scaleSection__ooK4v" aria-labelledby="enterprise-scale-title">
                <div className="enterprise-overview_scale__k39SC">
                  <h2 id="enterprise-scale-title">面向企业的大模型网关</h2>
                  <div className="enterprise-overview_metrics__tToZe">
                    <div className="enterprise-overview_metric__k5psn">
                      <strong>30T+</strong>
                      <span>Monthly Tokens</span>
                    </div>
                    <div className="enterprise-overview_metric__k5psn">
                      <strong>100K+</strong>
                      <span>Global Users</span>
                    </div>
                    <div className="enterprise-overview_metric__k5psn">
                      <strong>120+</strong>
                      <span>Models</span>
                    </div>
                    <div className="enterprise-overview_metric__k5psn">
                      <strong>10K+</strong>
                      <span>Enterprises</span>
                    </div>
                  </div>
                </div>
              </section>
              <section className="enterprise-overview_roleSection__kjshC" aria-labelledby="enterprise-roles-title">
                <header className="enterprise-overview_roleIntro__O6npN enterprise-overview_reveal__R7Ngn" data-reveal="true">
                  <h2 id="enterprise-roles-title">一个平台，连接多种企业角色</h2>
                  <p>让管理者、财务和研发围绕同一套企业平台协作，管理预算与消耗。</p>
                </header>
                <div className="enterprise-overview_roles__8VC78">
                  <article className="enterprise-overview_role__5xBv9 enterprise-overview_reveal__R7Ngn" data-reveal="true" style={{ '--i': "1" } as React.CSSProperties}>
                    <div className="enterprise-overview_roleHead__S0upJ">
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-code-xml" aria-hidden="true">
                        <path d="m18 16 4-4-4-4" />
                        <path d="m6 8-4 4 4 4" />
                        <path d="m14.5 4-5 16" />
                      </svg>
                      <span className="enterprise-overview_roleLabel__FUeAa">开发与工程</span>
                      <h3>一个 Key 接入多模型</h3>
                    </div>
                    <div className="enterprise-overview_roleDetails___AwUx">
                      <ul>
                        <li>统一 API 与 120+ 模型</li>
                        <li>路由配置与 API Keys</li>
                        <li>桌面客户端接入</li>
                      </ul>
                    </div>
                  </article>
                  <article className="enterprise-overview_role__5xBv9 enterprise-overview_reveal__R7Ngn" data-reveal="true" style={{ '--i': "2" } as React.CSSProperties}>
                    <div className="enterprise-overview_roleHead__S0upJ">
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-landmark" aria-hidden="true">
                        <line x1="3" x2="21" y1="22" y2="22" />
                        <line x1="6" x2="6" y1="18" y2="11" />
                        <line x1="10" x2="10" y1="18" y2="11" />
                        <line x1="14" x2="14" y1="18" y2="11" />
                        <line x1="18" x2="18" y1="18" y2="11" />
                        <polygon points="12 2 20 7 4 7" />
                      </svg>
                      <span className="enterprise-overview_roleLabel__FUeAa">财务与运营</span>
                      <h3>每笔用量有据可查</h3>
                    </div>
                    <div className="enterprise-overview_roleDetails___AwUx">
                      <ul>
                        <li>组织消耗与成员用量</li>
                        <li>成员预算上限调控</li>
                        <li>按模型查看费用</li>
                      </ul>
                    </div>
                  </article>
                  <article className="enterprise-overview_role__5xBv9 enterprise-overview_reveal__R7Ngn" data-reveal="true" style={{ '--i': "3" } as React.CSSProperties}>
                    <div className="enterprise-overview_roleHead__S0upJ">
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check" aria-hidden="true">
                        <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                        <path d="m9 12 2 2 4-4" />
                      </svg>
                      <span className="enterprise-overview_roleLabel__FUeAa">安全与风控</span>
                      <h3>组织权限与额度</h3>
                    </div>
                    <div className="enterprise-overview_roleDetails___AwUx">
                      <ul>
                        <li>组织成员管理</li>
                        <li>Key 预算与有效期</li>
                        <li>隐私政策与数据处理说明</li>
                      </ul>
                    </div>
                  </article>
                  <article className="enterprise-overview_role__5xBv9 enterprise-overview_reveal__R7Ngn" data-reveal="true" style={{ '--i': "4" } as React.CSSProperties}>
                    <div className="enterprise-overview_roleHead__S0upJ">
                      <svg xmlns="http://www.w3.org/2000/svg" width={20} height={20} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-check2" aria-hidden="true">
                        <path d="M4 22h14a2 2 0 0 0 2-2V7l-5-5H6a2 2 0 0 0-2 2v4" />
                        <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                        <path d="m3 15 2 2 4-4" />
                      </svg>
                      <span className="enterprise-overview_roleLabel__FUeAa">采购与法务</span>
                      <h3>商务合作更简单</h3>
                    </div>
                    <div className="enterprise-overview_roleDetails___AwUx">
                      <ul>
                        <li>企业认证流程</li>
                        <li>联系销售</li>
                        <li>多种支付方式</li>
                      </ul>
                    </div>
                  </article>
                </div>
              </section>
              <section aria-labelledby="enterprise-demonstrations-title" className="enterprise-overview_demoSection__htfQp">
                <h2 id="enterprise-demonstrations-title" className="enterprise-overview_demoTitle__vLJLX">120+ 模型，总有一款适合你的业务</h2>
                <div className="enterprise-demo-stage_blocks__RCxMY">
                  <section className="enterprise-demo-stage_card__f2arZ" aria-labelledby="enterprise-model-title">
                    <div className="enterprise-demo-stage_stage__o8vml" data-art="0" aria-label="能力演示">
                      <div className="enterprise-demo-stage_scene__5aBub">
                        <div className="enterprise-demo-stage_proto__I7Plf" data-phase="0">
                          <div className="enterprise-demo-stage_protoHead__f4Rig">
                            <span className="enterprise-demo-stage_protoFile__1_ecL">选择模型</span>
                            <div className="enterprise-demo-stage_seg__Ecozd" role="tablist" aria-label="代码语言">
                              <button type="button" role="tab" aria-selected="true" aria-controls="enterprise-code-content" id="enterprise-code-python" data-target="tab-python" className="enterprise-demo-stage_segOn__aIFpk">Python</button>
                              <button type="button" role="tab" aria-selected="false" aria-controls="enterprise-code-content" id="enterprise-code-typescript" data-target="tab-typescript">TypeScript</button>
                            </div>
                          </div>
                          <div className="enterprise-demo-stage_orbit__LlR6k" role="tabpanel" id="enterprise-code-content" aria-labelledby="enterprise-code-python" tabIndex={0}>
                            <span className="enterprise-demo-stage_srOnly__nWtkf">
                              {"from openai import OpenAI client = OpenAI( base_url=\"https://api.teamorouter.com/v1\", # 只改这一行 api_key=\"<TEAMOROUTER_API_KEY>\", ) response = client.chat.completions.create( model=\"claude-falbe-5-2\", messages=[{\"role\": \"user\", \"content\": \"Hello\"}], ) print(response.choices[0].message.content)"}
                            </span>
                            <svg className="enterprise-demo-stage_orbitSvg__RV8E_" viewBox="0 0 416 200" aria-hidden="true">
                              <path className="enterprise-demo-stage_orbitArc__V68x_" d="M 14.08 90.15 A 400 400 0 0 1 401.92 90.15" />
                            </svg>
                            <span className="enterprise-demo-stage_coin__bxwxE" style={{ left: "3.38%", top: "45.08%", transitionDelay: "0ms" }} data-target="coin-0" aria-hidden="true">
                              <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="Claude" />
                              <i className="enterprise-demo-stage_coinTip__cZo7_">Anthropic · Claude</i>
                            </span>
                            <span className="enterprise-demo-stage_coin__bxwxE" style={{ left: "13.12%", top: "35.3%", transitionDelay: "0ms" }} data-target="coin-1" aria-hidden="true">
                              <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="OpenAI" />
                              <i className="enterprise-demo-stage_coinTip__cZo7_">OpenAI · GPT</i>
                            </span>
                            <span className="enterprise-demo-stage_coin__bxwxE" style={{ left: "23.32%", top: "27.86%", transitionDelay: "0ms" }} data-target="coin-2" aria-hidden="true">
                              <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="Google" />
                              <i className="enterprise-demo-stage_coinTip__cZo7_">Google · Gemini</i>
                            </span>
                            <span className="enterprise-demo-stage_coin__bxwxE" style={{ left: "33.85%", top: "22.84%", transitionDelay: "0ms" }} data-target="coin-3" aria-hidden="true">
                              <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="DeepSeek" />
                              <i className="enterprise-demo-stage_coinTip__cZo7_">深度求索 · DeepSeek</i>
                            </span>
                            <span className="enterprise-demo-stage_coin__bxwxE" style={{ left: "44.6%", top: "20.32%", transitionDelay: "0ms" }} data-target="coin-4" aria-hidden="true">
                              <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="Kimi" />
                              <i className="enterprise-demo-stage_coinTip__cZo7_">月之暗面 · Kimi</i>
                            </span>
                            <span className="enterprise-demo-stage_coin__bxwxE" style={{ left: "55.4%", top: "20.32%", transitionDelay: "0ms" }} data-target="coin-5" aria-hidden="true">
                              <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="Zhipu" />
                              <i className="enterprise-demo-stage_coinTip__cZo7_">智谱 · GLM</i>
                            </span>
                            <span className="enterprise-demo-stage_coin__bxwxE" style={{ left: "66.15%", top: "22.84%", transitionDelay: "0ms" }} data-target="coin-6" aria-hidden="true">
                              <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="Qwen" />
                              <i className="enterprise-demo-stage_coinTip__cZo7_">阿里 · 通义千问</i>
                            </span>
                            <span className="enterprise-demo-stage_coin__bxwxE" style={{ left: "76.68%", top: "27.86%", transitionDelay: "0ms" }} data-target="coin-7" aria-hidden="true">
                              <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="MiniMax" />
                              <i className="enterprise-demo-stage_coinTip__cZo7_">MiniMax</i>
                            </span>
                            <span className="enterprise-demo-stage_coin__bxwxE" style={{ left: "86.88%", top: "35.3%", transitionDelay: "0ms" }} data-target="coin-8" aria-hidden="true">
                              <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="Grok" />
                              <i className="enterprise-demo-stage_coinTip__cZo7_">xAI · Grok</i>
                            </span>
                            <span className="enterprise-demo-stage_coin__bxwxE enterprise-demo-stage_coinMore__pr9i7" style={{ left: "96.62%", top: "45.08%", transitionDelay: "0ms" }} data-target="coin-9" aria-hidden="true">
                              120+
                              <i className="enterprise-demo-stage_coinTip__cZo7_">共 120+ 个模型</i>
                            </span>
                            <img className="enterprise-demo-stage_hub__uKnTM" src="/enterprise/teamo-mark.svg" width={44} height={44} alt="" aria-hidden="true" data-target="hub" style={{ left: "50%", top: "82%" }} />
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-demo-stage_cursor__rdndI" aria-hidden="true">
                        <span className="enterprise-demo-stage_ring__NtIOI" />
                        <img src="/enterprise/demo-cursor.svg" width={29} height={31} alt="" />
                      </div>
                    </div>
                    <div className="enterprise-demo-stage_copy__rzSSr enterprise-demo-stage_reveal__6Om_E" data-reveal="true">
                      <h3 id="enterprise-model-title" className="enterprise-demo-stage_title__bCQ_c">接入一次，探索 120+ 模型</h3>
                      <p className="enterprise-demo-stage_bodyText__VRi5z">统一 API、模型目录和配置入口。根据业务场景选择模型。</p>
                      <div className="enterprise-demo-stage_links___pa2z">
                        <a className="enterprise-overview_textLink__Vnm4f" href="#enterprise-pricing">
                          查看报价
                          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </section>
                  <section className="enterprise-demo-stage_card__f2arZ enterprise-demo-stage_cardFlip__jIq_X" aria-labelledby="enterprise-cost-title">
                    <div className="enterprise-demo-stage_stage__o8vml" data-art="1" aria-label="能力演示">
                      <div className="enterprise-demo-stage_scene__5aBub">
                        <div className="enterprise-demo-stage_proto__I7Plf" data-phase="0">
                          <div className="enterprise-demo-stage_protoHead__f4Rig">
                            <h4 className="enterprise-demo-stage_protoTitle__FQcz1">Token 用量</h4>
                            <div className="enterprise-demo-stage_seg__Ecozd" aria-hidden="true">
                              <button type="button" className="enterprise-demo-stage_segOn__aIFpk" tabIndex={-1}>本月</button>
                              <button type="button" data-target="view-model" tabIndex={-1}>按模型</button>
                              <button type="button" tabIndex={-1}>按成员</button>
                            </div>
                          </div>
                          <div className="enterprise-demo-stage_views__DK2iY">
                            <div className="enterprise-demo-stage_view__qy5DS enterprise-demo-stage_viewOn__U_SPQ">
                              <div className="enterprise-demo-stage_budget__GOOoH">
                                <span>组织预算</span>
                                <div className="enterprise-demo-stage_track__jJYaS">
                                  <i style={{ width: "62%" }} />
                                </div>
                                <em>62%</em>
                              </div>
                              <div className="enterprise-demo-stage_budget__GOOoH">
                                <span>成员预算</span>
                                <div className="enterprise-demo-stage_track__jJYaS">
                                  <i style={{ width: "78%" }} />
                                </div>
                                <em>78%</em>
                              </div>
                              <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "58%" }} aria-hidden="true" />
                              <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "40%" }} aria-hidden="true" />
                            </div>
                            <div className="enterprise-demo-stage_view__qy5DS" aria-hidden="true">
                              <div className="enterprise-demo-stage_hbar__TDRZw">
                                <span className="enterprise-demo-stage_hbarLabel__RfXza">
                                  <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="Claude" />
                                  Claude
                                </span>
                                <div className="enterprise-demo-stage_tr__MJUo7" data-target="bar-0">
                                  <i style={{ width: "0" }} />
                                </div>
                                <span className="enterprise-demo-stage_num__ahlHR">
                                  ¥
                                  5,120
                                </span>
                                <div className="enterprise-demo-stage_tip__6TkR8">
                                  Claude
                                  · 27% · 388K
                                  次
                                </div>
                              </div>
                              <div className="enterprise-demo-stage_hbar__TDRZw">
                                <span className="enterprise-demo-stage_hbarLabel__RfXza">
                                  <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="GPT" />
                                  GPT
                                </span>
                                <div className="enterprise-demo-stage_tr__MJUo7" data-target="bar-1">
                                  <i style={{ width: "0" }} />
                                </div>
                                <span className="enterprise-demo-stage_num__ahlHR">
                                  ¥
                                  3,420
                                </span>
                                <div className="enterprise-demo-stage_tip__6TkR8">
                                  GPT
                                  · 27% · 388K
                                  次
                                </div>
                              </div>
                              <div className="enterprise-demo-stage_hbar__TDRZw">
                                <span className="enterprise-demo-stage_hbarLabel__RfXza">
                                  <span className="enterprise-demo-stage_vendorIcon__Tw_PE" style={{ width: "18px", height: "18px" }} title="Gemini" />
                                  Gemini
                                </span>
                                <div className="enterprise-demo-stage_tr__MJUo7" data-target="bar-2">
                                  <i className="enterprise-demo-stage_trG__eQAFx" style={{ width: "0" }} />
                                </div>
                                <span className="enterprise-demo-stage_num__ahlHR">
                                  ¥
                                  2,060
                                </span>
                                <div className="enterprise-demo-stage_tip__6TkR8">
                                  Gemini
                                  · 27% · 388K
                                  次
                                </div>
                              </div>
                              <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "36%" }} aria-hidden="true" />
                            </div>
                            <div className="enterprise-demo-stage_view__qy5DS" aria-hidden="true">
                              <div className="enterprise-demo-stage_hbar__TDRZw">
                                <span>研发组</span>
                                <div className="enterprise-demo-stage_tr__MJUo7">
                                  <i style={{ width: "72%" }} />
                                </div>
                                <span className="enterprise-demo-stage_num__ahlHR">
                                  ¥
                                  6,210
                                </span>
                              </div>
                              <div className="enterprise-demo-stage_hbar__TDRZw">
                                <span>数据组</span>
                                <div className="enterprise-demo-stage_tr__MJUo7">
                                  <i style={{ width: "44%" }} />
                                </div>
                                <span className="enterprise-demo-stage_num__ahlHR">
                                  ¥
                                  3,860
                                </span>
                              </div>
                              <div className="enterprise-demo-stage_hbar__TDRZw">
                                <span>运营组</span>
                                <div className="enterprise-demo-stage_tr__MJUo7">
                                  <i style={{ width: "28%" }} />
                                </div>
                                <span className="enterprise-demo-stage_num__ahlHR">
                                  ¥
                                  2,410
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-demo-stage_cursor__rdndI" aria-hidden="true">
                        <span className="enterprise-demo-stage_ring__NtIOI" />
                        <img src="/enterprise/demo-cursor.svg" width={29} height={31} alt="" />
                      </div>
                    </div>
                    <div className="enterprise-demo-stage_copy__rzSSr enterprise-demo-stage_reveal__6Om_E" data-reveal="true">
                      <h3 id="enterprise-cost-title" className="enterprise-demo-stage_title__bCQ_c">知道每笔支出流向，减少意外账单</h3>
                      <p className="enterprise-demo-stage_bodyText__VRi5z">以组织用量、成员消耗与预算设置为中心，让研发、财务与管理者围绕同一套数据协作。</p>
                      <div className="enterprise-demo-stage_links___pa2z">
                        <a className="enterprise-overview_textLink__Vnm4f" href="/dashboard?tab=budgets">
                          设置预算
                          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </section>
                  <section className="enterprise-demo-stage_card__f2arZ" aria-labelledby="enterprise-team-title">
                    <div className="enterprise-demo-stage_stage__o8vml" data-art="2" aria-label="能力演示">
                      <div className="enterprise-demo-stage_scene__5aBub">
                        <div className="enterprise-demo-stage_proto__I7Plf" data-phase="0">
                          <div className="enterprise-demo-stage_protoHead__f4Rig">
                            <h4 className="enterprise-demo-stage_protoTitle__FQcz1">成员管理</h4>
                            <span className="enterprise-demo-stage_btnS__aLTzk" data-target="invite">
                              <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-plus" aria-hidden="true">
                                <path d="M5 12h14" />
                                <path d="M12 5v14" />
                              </svg>
                              邀请成员
                            </span>
                          </div>
                          <div className="enterprise-demo-stage_members__w6gvR">
                            <div className="enterprise-demo-stage_member__fuiTr enterprise-demo-stage_memberNew__Qu5L1">
                              <i className="enterprise-demo-stage_av__NH8iL">沈</i>
                              <span>沈一诺</span>
                              <span className="enterprise-demo-stage_tag__cA6Xh enterprise-demo-stage_tagWait__3bOle">待接受</span>
                            </div>
                            <div className="enterprise-demo-stage_member__fuiTr">
                              <i className="enterprise-demo-stage_av__NH8iL enterprise-demo-stage_avSk__D0J3j" />
                              <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "52%" }} aria-hidden="true" />
                              <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "18%" }} aria-hidden="true" />
                            </div>
                            <div className="enterprise-demo-stage_member__fuiTr">
                              <i className="enterprise-demo-stage_av__NH8iL enterprise-demo-stage_avSk__D0J3j" />
                              <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "40%" }} aria-hidden="true" />
                              <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "18%" }} aria-hidden="true" />
                            </div>
                            <div className="enterprise-demo-stage_member__fuiTr">
                              <i className="enterprise-demo-stage_av__NH8iL enterprise-demo-stage_avSk__D0J3j" />
                              <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "60%" }} aria-hidden="true" />
                              <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "18%" }} aria-hidden="true" />
                            </div>
                          </div>
                          <div className="enterprise-demo-stage_pop__EdROC">
                            <h5>邀请成员</h5>
                            <label>邮箱</label>
                            <div className="enterprise-demo-stage_input__rBwfc" data-target="email">
                              <span />
                            </div>
                            <div className="enterprise-demo-stage_popActions__2oJ2s">
                              <span className="enterprise-demo-stage_btnO__Ye_N_">取消</span>
                              <span className="enterprise-demo-stage_btnS__aLTzk" data-target="send">发送邀请</span>
                            </div>
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-demo-stage_cursor__rdndI" aria-hidden="true">
                        <span className="enterprise-demo-stage_ring__NtIOI" />
                        <img src="/enterprise/demo-cursor.svg" width={29} height={31} alt="" />
                      </div>
                    </div>
                    <div className="enterprise-demo-stage_copy__rzSSr enterprise-demo-stage_reveal__6Om_E" data-reveal="true">
                      <h3 id="enterprise-team-title" className="enterprise-demo-stage_title__bCQ_c">为团队使用而设计</h3>
                      <p className="enterprise-demo-stage_bodyText__VRi5z">在一个企业工作台中管理成员、API Key、预算与用量，让研发、财务与管理者围绕同一套数据协作。</p>
                      <div className="enterprise-demo-stage_links___pa2z">
                        <a className="enterprise-overview_textLink__Vnm4f" href="/dashboard?tab=members">
                          查看企业控制台
                          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </section>
                  <section className="enterprise-demo-stage_card__f2arZ enterprise-demo-stage_cardFlip__jIq_X" id="enterprise-privacy" aria-labelledby="enterprise-privacy-title">
                    <div className="enterprise-demo-stage_stage__o8vml" data-art="3" aria-label="能力演示">
                      <div className="enterprise-demo-stage_scene__5aBub">
                        <div className="enterprise-demo-stage_proto__I7Plf" data-phase="0">
                          <div className="enterprise-demo-stage_protoHead__f4Rig">
                            <h4 className="enterprise-demo-stage_protoTitle__FQcz1">数据与隐私</h4>
                            <span className="enterprise-demo-stage_chip__xiqoM" data-target="privacy-link" aria-hidden="true">
                              查看完整隐私政策
                              <svg xmlns="http://www.w3.org/2000/svg" width={14} height={14} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                                <path d="M5 12h14" />
                                <path d="m12 5 7 7-7 7" />
                              </svg>
                            </span>
                          </div>
                          <dl className="enterprise-demo-stage_policies__NM0JS">
                            <div data-target="policy-0">
                              <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-shield-check" aria-hidden="true">
                                <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
                                <path d="m9 12 2 2 4-4" />
                              </svg>
                              <dt>模型训练</dt>
                              <dd>TeamoRouter 不用于模型训练</dd>
                              <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check enterprise-demo-stage_ck__Ks1dh" aria-hidden="true">
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div data-target="policy-1">
                              <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-lock-keyhole" aria-hidden="true">
                                <circle cx="12" cy="16" r="1" />
                                <rect x="3" y="10" width={18} height={12} rx="2" />
                                <path d="M7 10V7a5 5 0 0 1 10 0v3" />
                              </svg>
                              <dt>加密传输</dt>
                              <dd>使用 TLS 加密传输数据</dd>
                              <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check enterprise-demo-stage_ck__Ks1dh" aria-hidden="true">
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                            <div data-target="policy-2">
                              <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-database" aria-hidden="true">
                                <ellipse cx="12" cy="5" rx="9" ry="3" />
                                <path d="M3 5V19A9 3 0 0 0 21 19V5" />
                                <path d="M3 12A9 3 0 0 0 21 12" />
                              </svg>
                              <dt>数据处理</dt>
                              <dd>遵循安全隐私政策</dd>
                              <svg xmlns="http://www.w3.org/2000/svg" width={18} height={18} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check enterprise-demo-stage_ck__Ks1dh" aria-hidden="true">
                                <path d="M20 6 9 17l-5-5" />
                              </svg>
                            </div>
                          </dl>
                          <div className="enterprise-demo-stage_protoCode__mJhpW" aria-hidden="true">
                            <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "52%" }} aria-hidden="true" />
                            <i className="enterprise-demo-stage_sk__vQtGv" style={{ width: "36%" }} aria-hidden="true" />
                          </div>
                        </div>
                      </div>
                      <div className="enterprise-demo-stage_cursor__rdndI" aria-hidden="true">
                        <span className="enterprise-demo-stage_ring__NtIOI" />
                        <img src="/enterprise/demo-cursor.svg" width={29} height={31} alt="" />
                      </div>
                    </div>
                    <div className="enterprise-demo-stage_copy__rzSSr enterprise-demo-stage_reveal__6Om_E" data-reveal="true">
                      <h3 id="enterprise-privacy-title" className="enterprise-demo-stage_title__bCQ_c">请求与访问安全合规</h3>
                      <p className="enterprise-demo-stage_bodyText__VRi5z">了解数据处理方式与供应商政策。TeamoRouter 不使用您的请求与回复内容训练模型；请求会转发至所选上游供应商，按其政策与条件处理。</p>
                      <div className="enterprise-demo-stage_links___pa2z">
                        <a className="enterprise-overview_textLink__Vnm4f" href="/privacy">
                          查看完整隐私政策
                          <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                            <path d="M5 12h14" />
                            <path d="m12 5 7 7-7 7" />
                          </svg>
                        </a>
                      </div>
                    </div>
                  </section>
                </div>
              </section>
            </div>
            <div className="enterprise-overview_overviewEnd__u8TOr">
              <section className="enterprise-overview_contact__r9AKI enterprise-overview_reveal__R7Ngn" data-reveal="true" aria-labelledby="enterprise-contact-title">
                <h2 id="enterprise-contact-title">为你的团队选择合适的模型</h2>
                <p>告诉我们你的需求，获取企业专属方案</p>
                <button className="stateful inline-flex items-center justify-center whitespace-nowrap rounded-md border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-brand-solid bg-brand-solid text-brand-text h-10 px-4 enterprise-overview_contactButton__I_yjy" data-loading="false" type="button">
                  联系销售
                  <svg xmlns="http://www.w3.org/2000/svg" width={16} height={16} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right" aria-hidden="true">
                    <path d="M5 12h14" />
                    <path d="m12 5 7 7-7 7" />
                  </svg>
                </button>
              </section>
            </div>
            <section className="enterprise-landing-light_section__79nOx enterprise-landing-light_faq__Zn7ES" id="enterprise-faq">
              <div className="enterprise-landing-light_sectionHeadCenter__Dy6ad">
                <h2>企业常见问题</h2>
              </div>
              <dl className="enterprise-landing-light_faqList__aHiC_">
                <div className="enterprise-landing-light_faqItem__nLdZU">
                  <dt>公司能用一个 API 同时调用 Claude、GPT、Gemini 吗？</dt>
                  <dd>可以。一个 TeamoRouter API Key 即可调用 Claude、GPT、Gemini、DeepSeek、GLM、Qwen 等 120 多个模型，兼容 OpenAI 和 Anthropic 接口。团队原有的 SDK 和工具不用换，只改接口地址和 Key。</dd>
                </div>
                <div className="enterprise-landing-light_faqItem__nLdZU">
                  <dt>企业客户有额外折扣吗？</dt>
                  <dd>有。上方表格是企业标准报价（每 100 万 token）。用量稳定的团队在此基础上还有额外折扣，联系销售按用量出企业专属报价。</dd>
                </div>
                <div className="enterprise-landing-light_faqItem__nLdZU">
                  <dt>能统一管理成员和预算吗？</dt>
                  <dd>能。企业账号共用一个钱包，支持成员管理和按成员分配预算，每个人、每个项目花了多少一目了然。</dd>
                </div>
                <div className="enterprise-landing-light_faqItem__nLdZU">
                  <dt>能支撑多大的并发？</dt>
                  <dd>单个企业客户峰值可达每分钟 5,000 次请求。把预计用量告诉销售，需要时可开通 AWS、Azure、Vertex 资源。</dd>
                </div>
                <div className="enterprise-landing-light_faqItem__nLdZU">
                  <dt>支持签合同、对公付款吗？</dt>
                  <dd>支持对公充值。合同主体和开票方式按企业情况确定，留下联系方式，客户经理会把合同和付款方式发给你。</dd>
                </div>
              </dl>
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

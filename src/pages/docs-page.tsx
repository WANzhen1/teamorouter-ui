import {
  BellIcon,
  GlobeIcon,
  KeyKnobIcon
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
            <a className="top-nav-link is-active" href="/docs/quickstart">API 文档</a>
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
          <div className="docs-new-ui">
            <nav className="doc-zone-tabs" aria-label="文档分区">
              <div className="doc-zone-tabs-links">
                <a aria-current="page" className="doc-zone-tab-link is-active" href="/zh/docs/quickstart">
                  <span className="ico" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-book-open">
                      <path d="M12 7v14" />
                      <path d="M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z" />
                    </svg>
                  </span>
                  <span>文档</span>
                </a>
                <a className="doc-zone-tab-link" href="/zh/docs/api-overview">
                  <span className="ico" aria-hidden="true">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-braces">
                      <path d="M8 3H7a2 2 0 0 0-2 2v5a2 2 0 0 1-2 2 2 2 0 0 1 2 2v5c0 1.1.9 2 2 2h1" />
                      <path d="M16 21h1a2 2 0 0 0 2-2v-5c0-1.1.9-2 2-2a2 2 0 0 1-2-2V5a2 2 0 0 0-2-2h-1" />
                    </svg>
                  </span>
                  <span>API 参考</span>
                </a>
              </div>
              <div className="doc-zone-search">
                <div className="doc-search-wrap" aria-busy="false">
                  <label className="doc-search">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search doc-search-ic" aria-hidden="true">
                      <circle cx="11" cy="11" r="8" />
                      <path d="m21 21-4.3-4.3" />
                    </svg>
                    <input type="search" placeholder="搜索文档与章节…" aria-label="搜索文档" value="" />
                  </label>
                </div>
              </div>
            </nav>
            <div className="doc-shell">
              <aside className="doc-aside">
                <nav className="doc-toc" aria-label="文档目录">
                  <div className="doc-rail-bar">
                    <button type="button" className="doc-rail-toggle" aria-expanded="true" aria-label="收起导航">
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-panel-left-close" aria-hidden="true">
                        <rect width={18} height={18} x="3" y="3" rx="2" />
                        <path d="M9 3v18" />
                        <path d="m16 15-3-3 3-3" />
                      </svg>
                    </button>
                  </div>
                  <div className="doc-nav-groups">
                    <div className="doc-nav-group">
                      <div className="doc-toc-title">概览</div>
                      <div className="doc-nav-group-items">
                        <a aria-current="page" className="stateful is-active" href="/zh/docs/quickstart">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-rocket">
                              <path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z" />
                              <path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z" />
                              <path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0" />
                              <path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5" />
                            </svg>
                          </span>
                          <span className="doc-link-label">快速开始</span>
                        </a>
                        <a className="stateful" href="/zh/docs/api-integration">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-compass">
                              <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
                              <circle cx="12" cy="12" r="10" />
                            </svg>
                          </span>
                          <span className="doc-link-label">模型与协议</span>
                        </a>
                      </div>
                    </div>
                    <div className="doc-nav-group has-rule">
                      <div className="doc-toc-title">编码 CLI 与桌面端</div>
                      <div className="doc-nav-group-items">
                        <a className="stateful" href="/zh/docs/install-claude-code">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path clipRule="evenodd" d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Claude Code 命令行</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-codex-desktop">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path clipRule="evenodd" d="M8.086.457a6.105 6.105 0 0 1 3.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 0 0 .107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 0 1-.18 1.631.167.167 0 0 0 .04.155 5.982 5.982 0 0 1 1.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 0 1-2.934 1.851.162.162 0 0 0-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 0 0-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 0 1-2.595-.622 6.058 6.058 0 0 1-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 0 1-.495-1.283 6.11 6.11 0 0 1-.017-3.064.166.166 0 0 0 .008-.074.115.115 0 0 0-.037-.064 5.958 5.958 0 0 1-1.38-2.202 5.196 5.196 0 0 1-.333-1.589 6.915 6.915 0 0 1 .188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 0 0 .087-.087A6.016 6.016 0 0 1 5.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 0 0-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 0 0 1.46.864l1.94-3.272a.849.849 0 0 0 .007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 0 0 0 1.695h4.848a.849.849 0 0 0 0-1.696h-4.848z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Codex 客户端</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-codex">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path clipRule="evenodd" d="M8.086.457a6.105 6.105 0 0 1 3.046-.415c1.333.153 2.521.72 3.564 1.7a.117.117 0 0 0 .107.029c1.408-.346 2.762-.224 4.061.366l.063.03.154.076c1.357.703 2.33 1.77 2.918 3.198.278.679.418 1.388.421 2.126a5.655 5.655 0 0 1-.18 1.631.167.167 0 0 0 .04.155 5.982 5.982 0 0 1 1.578 2.891c.385 1.901-.01 3.615-1.183 5.14l-.182.22a6.063 6.063 0 0 1-2.934 1.851.162.162 0 0 0-.108.102c-.255.736-.511 1.364-.987 1.992-1.199 1.582-2.962 2.462-4.948 2.451-1.583-.008-2.986-.587-4.21-1.736a.145.145 0 0 0-.14-.032c-.518.167-1.04.191-1.604.185a5.924 5.924 0 0 1-2.595-.622 6.058 6.058 0 0 1-2.146-1.781c-.203-.269-.404-.522-.551-.821a7.74 7.74 0 0 1-.495-1.283 6.11 6.11 0 0 1-.017-3.064.166.166 0 0 0 .008-.074.115.115 0 0 0-.037-.064 5.958 5.958 0 0 1-1.38-2.202 5.196 5.196 0 0 1-.333-1.589 6.915 6.915 0 0 1 .188-2.132c.45-1.484 1.309-2.648 2.577-3.493.282-.188.55-.334.802-.438.286-.12.573-.22.861-.304a.129.129 0 0 0 .087-.087A6.016 6.016 0 0 1 5.635 2.31C6.315 1.464 7.132.846 8.086.457zm-.804 7.85a.848.848 0 0 0-1.473.842l1.694 2.965-1.688 2.848a.849.849 0 0 0 1.46.864l1.94-3.272a.849.849 0 0 0 .007-.854l-1.94-3.393zm5.446 6.24a.849.849 0 0 0 0 1.695h4.848a.849.849 0 0 0 0-1.696h-4.848z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Codex 命令行</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-claude-desktop">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path clipRule="evenodd" d="M20.998 10.949H24v3.102h-3v3.028h-1.487V20H18v-2.921h-1.487V20H15v-2.921H9V20H7.488v-2.921H6V20H4.487v-2.921H3V14.05H0V10.95h3V5h17.998v5.949zM6 10.949h1.488V8.102H6v2.847zm10.51 0H18V8.102h-1.49v2.847z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Claude 客户端</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-gemini-cli">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path d="M20.616 10.835a14.147 14.147 0 0 1-4.45-3.001 14.111 14.111 0 0 1-3.678-6.452.503.503 0 0 0-.975 0 14.134 14.134 0 0 1-3.679 6.452 14.155 14.155 0 0 1-4.45 3.001c-.65.28-1.318.505-2.002.678a.502.502 0 0 0 0 .975c.684.172 1.35.397 2.002.677a14.147 14.147 0 0 1 4.45 3.001 14.112 14.112 0 0 1 3.679 6.453.502.502 0 0 0 .975 0c.172-.685.397-1.351.677-2.003a14.145 14.145 0 0 1 3.001-4.45 14.113 14.113 0 0 1 6.453-3.678.503.503 0 0 0 0-.975 13.245 13.245 0 0 1-2.003-.678z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Gemini CLI</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-opencode">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path d="M16 6H8v12h8V6zm4 16H4V2h16v20z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">OpenCode</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-cc-switch">
                          <span className="ico ico-mask" style={{ '--icon-mask': "url('/docs-images/logo-ccswitch.png')" } as React.CSSProperties} aria-hidden="true" />
                          <span className="doc-link-label">CC Switch</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-magpie">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles">
                              <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                              <path d="M20 3v4" />
                              <path d="M22 5h-4" />
                              <path d="M4 17v2" />
                              <path d="M5 18H3" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Magpie</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-deepseek-harness">
                          <span className="ico" aria-hidden="true">
                            <svg fill="currentColor" fillRule="evenodd" height="1em" style={{ flex: "none", lineHeight: "1" }} viewBox="0 0 24 24" width="1em" xmlns="http://www.w3.org/2000/svg">
                              <title>DeepSeek</title>
                              <path d="M23.748 4.482c-.254-.124-.364.113-.512.234-.051.039-.094.09-.137.136-.372.397-.806.657-1.373.626-.829-.046-1.537.214-2.163.848-.133-.782-.575-1.248-1.247-1.548-.352-.156-.708-.311-.955-.65-.172-.241-.219-.51-.305-.774-.055-.16-.11-.323-.293-.35-.2-.031-.278.136-.356.276-.313.572-.434 1.202-.422 1.84.027 1.436.633 2.58 1.838 3.393.137.093.172.187.129.323-.082.28-.18.552-.266.833-.055.179-.137.217-.329.14a5.526 5.526 0 01-1.736-1.18c-.857-.828-1.631-1.742-2.597-2.458a11.365 11.365 0 00-.689-.471c-.985-.957.13-1.743.388-1.836.27-.098.093-.432-.779-.428-.872.004-1.67.295-2.687.684a3.055 3.055 0 01-.465.137 9.597 9.597 0 00-2.883-.102c-1.885.21-3.39 1.102-4.497 2.623C.082 8.606-.231 10.684.152 12.85c.403 2.284 1.569 4.175 3.36 5.653 1.858 1.533 3.997 2.284 6.438 2.14 1.482-.085 3.133-.284 4.994-1.86.47.234.962.327 1.78.397.63.059 1.236-.03 1.705-.128.735-.156.684-.837.419-.961-2.155-1.004-1.682-.595-2.113-.926 1.096-1.296 2.746-2.642 3.392-7.003.05-.347.007-.565 0-.845-.004-.17.035-.237.23-.256a4.173 4.173 0 001.545-.475c1.396-.763 1.96-2.015 2.093-3.517.02-.23-.004-.467-.247-.588zM11.581 18c-2.089-1.642-3.102-2.183-3.52-2.16-.392.024-.321.471-.235.763.09.288.207.486.371.739.114.167.192.416-.113.603-.673.416-1.842-.14-1.897-.167-1.361-.802-2.5-1.86-3.301-3.307-.774-1.393-1.224-2.887-1.298-4.482-.02-.386.093-.522.477-.592a4.696 4.696 0 011.529-.039c2.132.312 3.946 1.265 5.468 2.774.868.86 1.525 1.887 2.202 2.891.72 1.066 1.494 2.082 2.48 2.914.348.292.625.514.891.677-.802.09-2.14.11-3.054-.614zm1-6.44a.306.306 0 01.415-.287.302.302 0 01.2.288.306.306 0 01-.31.307.303.303 0 01-.304-.308zm3.11 1.596c-.2.081-.399.151-.59.16a1.245 1.245 0 01-.798-.254c-.274-.23-.47-.358-.552-.758a1.73 1.73 0 01.016-.588c.07-.327-.008-.537-.239-.727-.187-.156-.426-.199-.688-.199a.559.559 0 01-.254-.078c-.11-.054-.2-.19-.114-.358.028-.054.16-.186.192-.21.356-.202.767-.136 1.146.016.352.144.618.408 1.001.782.391.451.462.576.685.914.176.265.336.537.445.848.067.195-.019.354-.25.452z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">DeepSeek Harness</span>
                        </a>
                      </div>
                    </div>
                    <div className="doc-nav-group has-rule">
                      <div className="doc-toc-title">IDE 与编辑器插件</div>
                      <div className="doc-nav-group-items">
                        <a className="stateful" href="/zh/docs/install-cursor">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path d="M22.106 5.68 12.5.135a.998.998 0 0 0-.998 0L1.893 5.68a.84.84 0 0 0-.419.726v11.186c0 .3.16.577.42.727l9.607 5.547a.999.999 0 0 0 .998 0l9.608-5.547a.84.84 0 0 0 .42-.727V6.407a.84.84 0 0 0-.42-.726zm-.603 1.176L12.228 22.92c-.063.108-.228.064-.228-.061V12.34a.59.59 0 0 0-.295-.51l-9.11-5.26c-.107-.062-.063-.228.062-.228h18.55c.264 0 .428.286.296.514z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Cursor</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-vscode-cline">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path d="M17.035 3.991c2.75 0 4.98 2.24 4.98 5.003v1.667l1.45 2.896a1.01 1.01 0 0 1-.002.909l-1.448 2.864v1.668c0 2.762-2.23 5.002-4.98 5.002H7.074c-2.751 0-4.98-2.24-4.98-5.002V17.33l-1.48-2.855a1.01 1.01 0 0 1-.003-.927l1.482-2.887V8.994c0-2.763 2.23-5.003 4.98-5.003h9.962zM8.265 9.6a2.274 2.274 0 0 0-2.274 2.274v4.042a2.274 2.274 0 0 0 4.547 0v-4.042A2.274 2.274 0 0 0 8.265 9.6zm7.326 0a2.274 2.274 0 0 0-2.274 2.274v4.042a2.274 2.274 0 1 0 4.548 0v-4.042A2.274 2.274 0 0 0 15.59 9.6z" />
                              <path d="M12.054 5.558a2.779 2.779 0 1 0 0-5.558 2.779 2.779 0 0 0 0 5.558z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">VSCode + Cline</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-vscode-copilot">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-terminal">
                              <polyline points="4 17 10 11 4 5" />
                              <line x1="12" x2="20" y1="19" y2="19" />
                            </svg>
                          </span>
                          <span className="doc-link-label">VS Code + Copilot Chat</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-kilo-code">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-terminal">
                              <polyline points="4 17 10 11 4 5" />
                              <line x1="12" x2="20" y1="19" y2="19" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Kilo Code</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-trae">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path d="M24 20.541H3.428v-3.426H0V3.4h24V20.54zM3.428 17.115h17.144V6.827H3.428v10.288zm8.573-5.196-2.425 2.424-2.424-2.424 2.424-2.424 2.425 2.424zm6.857-.001-2.424 2.423-2.425-2.423 2.425-2.425 2.424 2.425z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Trae</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-workbuddy">
                          <span className="ico ico-mask" style={{ '--icon-mask': "url('/docs-images/logo-codebuddy-mono.svg')" } as React.CSSProperties} aria-hidden="true" />
                          <span className="doc-link-label">WorkBuddy</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-antigravity">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sparkles">
                              <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
                              <path d="M20 3v4" />
                              <path d="M22 5h-4" />
                              <path d="M4 17v2" />
                              <path d="M5 18H3" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Antigravity</span>
                        </a>
                      </div>
                    </div>
                    <div className="doc-nav-group has-rule">
                      <div className="doc-toc-title">对话客户端</div>
                      <div className="doc-nav-group-items">
                        <a className="stateful" href="/zh/docs/install-cherry-studio">
                          <span className="ico" aria-hidden="true">
                            <svg viewBox="0 0 24 24" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                              <path d="M6.513 18.419c-1.6 0-3.107-.64-4.247-1.802A6.146 6.146 0 0 1 .5 12.287c0-1.63.626-3.168 1.766-4.33 1.14-1.162 2.647-1.802 4.247-1.802s3.132.655 4.25 1.795c.835.849.835 2.23 0 3.078a2.11 2.11 0 0 1-3.02 0 1.737 1.737 0 0 0-1.234-.521c-.945 0-1.744.813-1.744 1.776 0 .964.799 1.777 1.744 1.777.46 0 .907-.19 1.234-.522a2.11 2.11 0 0 1 3.02 0c.835.85.835 2.23 0 3.079a5.997 5.997 0 0 1-4.25 1.794v.008z" />
                              <path d="M12.026 24c-1.6 0-3.107-.64-4.247-1.802a6.146 6.146 0 0 1-1.766-4.33c0-1.63.644-3.193 1.762-4.337a2.11 2.11 0 0 1 3.021 0c.834.849.834 2.23 0 3.078-.324.331-.51.788-.51 1.255 0 .964.798 1.777 1.744 1.777.945 0 1.744-.813 1.744-1.777 0-.341-.083-.83-.475-1.233a6.255 6.255 0 0 1-1.77-4.348c0-1.615.627-3.168 1.767-4.33s2.646-1.802 4.247-1.802c1.6 0 3.107.64 4.247 1.802a6.146 6.146 0 0 1 1.766 4.33c0 1.63-.644 3.194-1.762 4.337a2.11 2.11 0 0 1-3.021 0 2.206 2.206 0 0 1 0-3.078c.323-.331.51-.788.51-1.255 0-.964-.798-1.777-1.744-1.777s-1.744.813-1.744 1.777c0 .47.19.935.521 1.27 1.115 1.136 1.727 2.667 1.727 4.311a6.122 6.122 0 0 1-1.766 4.33C15.137 23.36 13.63 24 12.03 24h-.004z" />
                              <path d="M12.026 6.867 8.53 3.587a1.336 1.336 0 1 1 1.827-1.949l1.4 1.313L13.744.495a1.336 1.336 0 0 1 2.075 1.68l-3.798 4.692h.004z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Cherry Studio</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-chatbox">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle">
                              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Chatbox</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-lobechat">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-messages-square">
                              <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
                              <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
                            </svg>
                          </span>
                          <span className="doc-link-label">LobeChat</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-nextchat">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-circle">
                              <path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">NextChat</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-librechat">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-messages-square">
                              <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
                              <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
                            </svg>
                          </span>
                          <span className="doc-link-label">LibreChat</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-sillytavern">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square-reply">
                              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                              <path d="m10 7-3 3 3 3" />
                              <path d="M17 13v-1a2 2 0 0 0-2-2H7" />
                            </svg>
                          </span>
                          <span className="doc-link-label">SillyTavern</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-open-webui">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-messages-square">
                              <path d="M14 9a2 2 0 0 1-2 2H6l-4 4V4a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2z" />
                              <path d="M18 9h2a2 2 0 0 1 2 2v11l-4-4h-6a2 2 0 0 1-2-2v-1" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Open WebUI</span>
                        </a>
                      </div>
                    </div>
                    <div className="doc-nav-group has-rule">
                      <button type="button" className="doc-group-toggle" aria-expanded="false">
                        <span className="doc-group-toggle-label">Agent 框架与机器人</span>
                        <span className="doc-group-count">8</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-right doc-group-chev" aria-hidden="true">
                          <path d="m9 18 6-6-6-6" />
                        </svg>
                      </button>
                    </div>
                    <div className="doc-nav-group has-rule">
                      <div className="doc-toc-title">SDK 与开发框架</div>
                      <div className="doc-nav-group-items">
                        <a className="stateful" href="/zh/docs/sdk-quickstart">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-package">
                              <path d="M11 21.73a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73z" />
                              <path d="M12 22V12" />
                              <path d="m3.3 7 7.703 4.734a2 2 0 0 0 1.994 0L20.7 7" />
                              <path d="m7.5 4.27 9 5.15" />
                            </svg>
                          </span>
                          <span className="doc-link-label">SDK 快速接入</span>
                        </a>
                        <a className="stateful" href="/zh/docs/install-vercel-ai-sdk">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-boxes">
                              <path d="M2.97 12.92A2 2 0 0 0 2 14.63v3.24a2 2 0 0 0 .97 1.71l3 1.8a2 2 0 0 0 2.06 0L12 19v-5.5l-5-3-4.03 2.42Z" />
                              <path d="m7 16.5-4.74-2.85" />
                              <path d="m7 16.5 5-3" />
                              <path d="M7 16.5v5.17" />
                              <path d="M12 13.5V19l3.97 2.38a2 2 0 0 0 2.06 0l3-1.8a2 2 0 0 0 .97-1.71v-3.24a2 2 0 0 0-.97-1.71L17 10.5l-5 3Z" />
                              <path d="m17 16.5-5-3" />
                              <path d="m17 16.5 4.74-2.85" />
                              <path d="M17 16.5v5.17" />
                              <path d="M7.97 4.42A2 2 0 0 0 7 6.13v4.37l5 3 5-3V6.13a2 2 0 0 0-.97-1.71l-3-1.8a2 2 0 0 0-2.06 0l-3 1.8Z" />
                              <path d="M12 8 7.26 5.15" />
                              <path d="m12 8 4.74-2.85" />
                              <path d="M12 13.5V8" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Vercel AI SDK</span>
                        </a>
                        <a className="stateful" href="/zh/docs/migrate-from-openrouter">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-right-left">
                              <path d="m16 3 4 4-4 4" />
                              <path d="M20 7H4" />
                              <path d="m8 21-4-4 4-4" />
                              <path d="M4 17h16" />
                            </svg>
                          </span>
                          <span className="doc-link-label">从 OpenRouter 迁移</span>
                        </a>
                      </div>
                    </div>
                    <div className="doc-nav-group has-rule">
                      <div className="doc-toc-title">核心能力指南</div>
                      <div className="doc-nav-group-items">
                        <a className="stateful" href="/zh/docs/prompt-caching">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-database-zap">
                              <ellipse cx="12" cy="5" rx="9" ry="3" />
                              <path d="M3 5V19A9 3 0 0 0 15 21.84" />
                              <path d="M21 5V8" />
                              <path d="M21 12L18 17H22L19 22" />
                              <path d="M3 12A9 3 0 0 0 14.59 14.87" />
                            </svg>
                          </span>
                          <span className="doc-link-label">Prompt 缓存</span>
                        </a>
                        <a className="stateful" href="/zh/docs/reasoning">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-brain">
                              <path d="M12 5a3 3 0 1 0-5.997.125 4 4 0 0 0-2.526 5.77 4 4 0 0 0 .556 6.588A4 4 0 1 0 12 18Z" />
                              <path d="M12 5a3 3 0 1 1 5.997.125 4 4 0 0 1 2.526 5.77 4 4 0 0 1-.556 6.588A4 4 0 1 1 12 18Z" />
                              <path d="M15 13a4.5 4.5 0 0 1-3-4 4.5 4.5 0 0 1-3 4" />
                              <path d="M17.599 6.5a3 3 0 0 0 .399-1.375" />
                              <path d="M6.003 5.125A3 3 0 0 0 6.401 6.5" />
                              <path d="M3.477 10.896a4 4 0 0 1 .585-.396" />
                              <path d="M19.938 10.5a4 4 0 0 1 .585.396" />
                              <path d="M6 18a4 4 0 0 1-1.967-.516" />
                              <path d="M19.967 17.484A4 4 0 0 1 18 18" />
                            </svg>
                          </span>
                          <span className="doc-link-label">深度思考</span>
                        </a>
                        <a className="stateful" href="/zh/docs/tool-calling">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wrench">
                              <path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">工具调用</span>
                        </a>
                        <a className="stateful" href="/zh/docs/structured-outputs">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-file-json">
                              <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
                              <path d="M14 2v4a2 2 0 0 0 2 2h4" />
                              <path d="M10 12a1 1 0 0 0-1 1v1a1 1 0 0 1-1 1 1 1 0 0 1 1 1v1a1 1 0 0 0 1 1" />
                              <path d="M14 18a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1 1 1 0 0 1-1-1v-1a1 1 0 0 0-1-1" />
                            </svg>
                          </span>
                          <span className="doc-link-label">结构化输出</span>
                        </a>
                        <a className="stateful" href="/zh/docs/vision">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-eye">
                              <path d="M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0" />
                              <circle cx="12" cy="12" r="3" />
                            </svg>
                          </span>
                          <span className="doc-link-label">图像输入</span>
                        </a>
                        <a className="stateful" href="/zh/docs/fast-mode">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-zap">
                              <path d="M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z" />
                            </svg>
                          </span>
                          <span className="doc-link-label">快速模式</span>
                        </a>
                        <a className="stateful" href="/zh/docs/long-context">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-scroll-text">
                              <path d="M15 12h-5" />
                              <path d="M15 8h-5" />
                              <path d="M19 17V5a2 2 0 0 0-2-2H4" />
                              <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
                            </svg>
                          </span>
                          <span className="doc-link-label">长上下文 1M</span>
                        </a>
                      </div>
                    </div>
                    <div className="doc-nav-group has-rule">
                      <div className="doc-toc-title">计费、限流与排障</div>
                      <div className="doc-nav-group-items">
                        <a className="stateful" href="/zh/docs/rate-limits">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-gauge">
                              <path d="m12 14 4-4" />
                              <path d="M3.34 19a10 10 0 1 1 17.32 0" />
                            </svg>
                          </span>
                          <span className="doc-link-label">速率限制</span>
                        </a>
                        <a className="stateful" href="/zh/docs/faq">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help">
                              <circle cx="12" cy="12" r="10" />
                              <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                              <path d="M12 17h.01" />
                            </svg>
                          </span>
                          <span className="doc-link-label">计费与扣费 FAQ</span>
                        </a>
                        <a className="stateful" href="/zh/docs/errors">
                          <span className="ico ico-line" aria-hidden="true">
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-triangle-alert">
                              <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3" />
                              <path d="M12 9v4" />
                              <path d="M12 17h.01" />
                            </svg>
                          </span>
                          <span className="doc-link-label">错误码</span>
                        </a>
                      </div>
                    </div>
                  </div>
                </nav>
              </aside>
              <main className="doc-main">
                <div className="doc-topbar">
                  <div className="doc-nav-m doc-mobile-tree">
                    <button type="button" className="doc-mobile-trigger" aria-expanded="false" aria-label="移动文档目录">
                      <span className="doc-mobile-trigger-left">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu doc-mobile-trigger-ico">
                          <line x1="4" x2="20" y1="12" y2="12" />
                          <line x1="4" x2="20" y1="6" y2="6" />
                          <line x1="4" x2="20" y1="18" y2="18" />
                        </svg>
                        <span className="doc-mobile-trigger-kicker">目录</span>
                        <span className="doc-mobile-trigger-sep" aria-hidden="true">/</span>
                        <span className="doc-mobile-trigger-current">快速开始</span>
                      </span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down doc-mobile-trigger-chev">
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </button>
                  </div>
                  <div className="doc-search-bar">
                    <div className="doc-search-wrap" aria-busy="false">
                      <label className="doc-search">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-search doc-search-ic" aria-hidden="true">
                          <circle cx="11" cy="11" r="8" />
                          <path d="m21 21-4.3-4.3" />
                        </svg>
                        <input type="search" placeholder="搜索文档与章节…" aria-label="搜索文档" value="" />
                      </label>
                    </div>
                  </div>
                </div>
                <div className="doc-article-transition">
                  <div className="doc-article-content" lang="zh-CN">
                    <div id="tiView" className="doc-sec">
                      <div className="docs-body ti-panel">
                        <div className="ti-head">
                          <h1>快速开始</h1>
                        </div>
                        <div className="contents">
                          <p>通过 TeamoRouter，一个 API Key 即可调用 Claude、GPT、Gemini、DeepSeek、GLM 等主流模型，兼容 Anthropic、OpenAI 与 Gemini 官方协议。</p>
                          <h2 id="创建-api-key">创建 API Key</h2>
                          <p>
                            前往
                            <a href="/dashboard?tab=api-keys&from=docs-quickstart" target="_blank" rel="noopener noreferrer">控制台 · API 密钥</a>
                            创建新的 API Key（以
                            <code>sk-teamo-</code>
                            开头）。Key 仅在创建时完整显示一次，请妥善保存在环境变量中，不要提交到公开代码仓库。
                          </p>
                          <div className="code">
                            <div className="code-bar">
                              <span className="code-lang">bash</span>
                              <button className="code-copy" type="button">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                                  <rect x="9" y="9" width={13} height={13} rx="2" />
                                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                                </svg>
                                <span className="cc-t" aria-live="polite">复制</span>
                              </button>
                            </div>
                            <pre>
                              <code className="hljs language-bash">
                                <span className="hljs-built_in">export</span>
                                TEAMOROUTER_API_KEY=
                                <span className="hljs-string">{"\"sk-teamo-xxxxxx\""}</span>
                              </code>
                            </pre>
                          </div>
                          <h2 id="发送第一个请求">发送第一个请求</h2>
                          <p>选择协议与开发语言，复制下方示例并运行。</p>
                        </div>
                        <div className="doc-qs-code-card">
                          <div className="doc-qs-code-bar">
                            <div className="doc-qs-tabs" role="tablist" aria-label="接口协议">
                              <button type="button" role="tab" aria-selected="true" className="doc-qs-tab is-active">
                                <span>Anthropic 原生</span>
                                <span className="doc-qs-tab-sub">Claude</span>
                              </button>
                              <button type="button" role="tab" aria-selected="false" className="doc-qs-tab">
                                <span>OpenAI 兼容</span>
                                <span className="doc-qs-tab-sub">GPT / DeepSeek</span>
                              </button>
                              <button type="button" role="tab" aria-selected="false" className="doc-qs-tab">
                                <span>Gemini 原生</span>
                                <span className="doc-qs-tab-sub">Gemini</span>
                              </button>
                            </div>
                            <div className="doc-qs-langs" role="tablist" aria-label="编程语言">
                              <button type="button" role="tab" aria-selected="true" className="doc-qs-lang is-active">cURL</button>
                              <button type="button" role="tab" aria-selected="false" className="doc-qs-lang">Python</button>
                              <button type="button" role="tab" aria-selected="false" className="doc-qs-lang">TypeScript</button>
                            </div>
                          </div>
                          <div className="doc-qs-code-meta">
                            <code>POST https://api.teamorouter.com/v1/messages</code>
                            <button type="button" className="doc-qs-copy-btn">
                              <svg xmlns="http://www.w3.org/2000/svg" width={13} height={13} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-copy">
                                <rect width={14} height={14} x="8" y="8" rx="2" ry="2" />
                                <path d="M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2" />
                              </svg>
                              <span>复制代码</span>
                            </button>
                          </div>
                          <pre className="doc-qs-code-pre">
                            <code>{"curl https://api.teamorouter.com/v1/messages \\ -H \"x-api-key: $TEAMOROUTER_API_KEY\" \\ -H \"anthropic-version: 2023-06-01\" \\ -H \"content-type: application/json\" \\ -d '{ \"model\": \"claude-sonnet-5-5\", \"max_tokens\": 1024, \"messages\": [ {\"role\": \"user\", \"content\": \"用一句话介绍你自己\"} ] }'"}</code>
                          </pre>
                        </div>
                        <div className="contents">
                          <h2 id="使用官方-sdk">使用官方 SDK</h2>
                          <p>无需引入专有 SDK，直接复用各厂商官方 SDK，替换 Base URL 与 API Key 即可：</p>
                          <div className="ti-table-wrap">
                            <table className="ti-table">
                              <thead>
                                <tr>
                                  <th>协议</th>
                                  <th>Base URL</th>
                                  <th>适用模型</th>
                                  <th>详细文档</th>
                                </tr>
                              </thead>
                              <tbody>
                                <tr>
                                  <td>Anthropic 原生</td>
                                  <td>
                                    <code>https://api.teamorouter.com</code>
                                    （
                                    <strong>
                                      不带
                                      <code>/v1</code>
                                    </strong>
                                    ）
                                  </td>
                                  <td>Claude 全系列</td>
                                  <td>
                                    <a href="/docs/messages" target="_blank" rel="noopener noreferrer">创建消息</a>
                                  </td>
                                </tr>
                                <tr>
                                  <td>OpenAI 兼容</td>
                                  <td>
                                    <code>https://api.teamorouter.com/v1</code>
                                  </td>
                                  <td>GPT、DeepSeek、GLM、Kimi、Grok 等</td>
                                  <td>
                                    <a href="/docs/chat-completions" target="_blank" rel="noopener noreferrer">Chat Completions</a>
                                    /
                                    <a href="/docs/responses" target="_blank" rel="noopener noreferrer">Responses</a>
                                  </td>
                                </tr>
                                <tr>
                                  <td>Gemini 原生</td>
                                  <td>
                                    <code>https://api.teamorouter.com</code>
                                    （
                                    <strong>
                                      不带
                                      <code>/v1</code>
                                    </strong>
                                    ）
                                  </td>
                                  <td>Gemini 全系列</td>
                                  <td>
                                    <a href="/docs/gemini-generate" target="_blank" rel="noopener noreferrer">生成内容</a>
                                  </td>
                                </tr>
                              </tbody>
                            </table>
                          </div>
                          <p>
                            更多 OpenAI SDK、Anthropic SDK、LiteLLM、LangChain 与 Vercel AI SDK 示例见
                            <a href="/docs/sdk-quickstart" target="_blank" rel="noopener noreferrer">SDK 快速接入</a>
                            。
                          </p>
                          <h2 id="后续步骤">后续步骤</h2>
                          <ul>
                            <li>
                              <strong>接入 AI 编程工具</strong>
                              ：按你的工具查看
                              <a href="/docs/install-claude-code" target="_blank" rel="noopener noreferrer">Claude Code CLI</a>
                              、
                              <a href="/docs/install-codex-desktop" target="_blank" rel="noopener noreferrer">Codex 客户端</a>
                              、
                              <a href="/docs/install-cursor" target="_blank" rel="noopener noreferrer">Cursor</a>
                              、
                              <a href="/docs/install-opencode" target="_blank" rel="noopener noreferrer">OpenCode</a>
                              或
                              <a href="/docs/install-magpie" target="_blank" rel="noopener noreferrer">Magpie</a>
                              接入指南。
                            </li>
                            <li>
                              <strong>接入对话客户端</strong>
                              ：查看
                              <a href="/docs/install-cherry-studio" target="_blank" rel="noopener noreferrer">Cherry Studio</a>
                              、
                              <a href="/docs/install-chatbox" target="_blank" rel="noopener noreferrer">ChatBox</a>
                              、
                              <a href="/docs/install-lobechat" target="_blank" rel="noopener noreferrer">LobeChat</a>
                              等桌面/Web 客户端配置。
                            </li>
                            <li>
                              <strong>浏览接口与能力</strong>
                              ：切换到顶部「API 参考」查看每个端点的请求体与响应字段，或查看
                              <a href="/docs/prompt-caching" target="_blank" rel="noopener noreferrer">Prompt 缓存</a>
                              、
                              <a href="/docs/reasoning" target="_blank" rel="noopener noreferrer">深度思考</a>
                              、
                              <a href="/docs/faq" target="_blank" rel="noopener noreferrer">计费与扣费 FAQ</a>
                              与
                              <a href="/docs/errors" target="_blank" rel="noopener noreferrer">错误码</a>
                              。
                            </li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                  <div className="doc-bottom-row">
                    <div className="doc-end">
                      <div className="doc-end-t">
                        <b>准备好了？三步即可开始</b>
                        <span>登录控制台 · 购买额度 · 创建 API Key</span>
                      </div>
                      <div className="doc-end-row">
                        <a className="btn btn-primary" href="/dashboard?tab=api-keys" target="_blank" rel="noopener noreferrer">
                          <span className="knob">
                            <KeyKnobIcon />
                          </span>
                          <span>获取 API Key</span>
                        </a>
                        <a className="btn btn-ghost" href="/models" target="_blank" rel="noopener noreferrer">查看定价</a>
                      </div>
                    </div>
                    <div className="doc-support-qr doc-support-discord">
                      <div className="doc-discord-head">
                        <div className="doc-discord-logo">
                          <svg viewBox="0 -28.5 256 256" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                            <path d="M216.856339 16.5966031C200.285002 8.84328665 182.566144 3.2084988 164.041564 0C161.766523 4.11318106 159.108624 9.64549908 157.276099 14.0464379C137.583995 11.0849896 118.072967 11.0849896 98.7430163 14.0464379C96.9108417 9.64549908 94.1925838 4.11318106 91.8971895 0C73.3526068 3.2084988 55.6133949 8.86399117 39.0420583 16.6376612C5.61752293 67.146514 -3.4433191 116.400813 1.08711069 164.955721C23.2560196 181.510915 44.7403634 191.567697 65.8621325 198.148576C71.0772151 190.971126 75.7283628 183.341335 79.7352139 175.300261C72.104019 172.400575 64.7949724 168.822202 57.8887866 164.667963C59.7209612 163.310589 61.5131304 161.891452 63.2445898 160.431257C105.36741 180.133187 151.134928 180.133187 192.754523 160.431257C194.506336 161.891452 196.298154 163.310589 198.110326 164.667963C191.183787 168.842556 183.854737 172.420929 176.223542 175.320965C180.230393 183.341335 184.861538 190.991831 190.096624 198.16893C211.238746 191.588051 232.743023 181.531619 254.911949 164.955721C260.227747 108.668201 245.831087 59.8662432 216.856339 16.5966031ZM85.4738752 135.09489C72.8290281 135.09489 62.4592217 123.290155 62.4592217 108.914901C62.4592217 94.5396472 72.607595 82.7145587 85.4738752 82.7145587C98.3405064 82.7145587 108.709962 94.5189427 108.488529 108.914901C108.508531 123.290155 98.3405064 135.09489 85.4738752 135.09489ZM170.525237 135.09489C157.88039 135.09489 147.510584 123.290155 147.510584 108.914901C147.510584 94.5396472 157.658606 82.7145587 170.525237 82.7145587C183.391518 82.7145587 193.761324 94.5189427 193.539891 108.914901C193.539891 123.290155 183.391518 135.09489 170.525237 135.09489Z" fill="currentColor" />
                          </svg>
                        </div>
                        <div className="doc-discord-copy">
                          <b>Discord</b>
                          <span>Get community help instantly</span>
                        </div>
                      </div>
                      <div className="doc-discord-action">
                        <a href="https://discord.gg/hCGUu6ZsBg" target="_blank" rel="noreferrer">Join Discord</a>
                      </div>
                    </div>
                  </div>
                  <nav className="doc-pager" aria-label="文档翻页">
                    <span className="doc-pager-spacer" aria-hidden="true" />
                    <a className="doc-pager-card is-next" href="/docs/api-integration">
                      <span className="doc-pager-kicker">下一篇</span>
                      <span className="doc-pager-title">模型与协议</span>
                    </a>
                  </nav>
                </div>
                $?
                <template id="B:1" />
                /$
              </main>
              <aside className="doc-outline-aside" />
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

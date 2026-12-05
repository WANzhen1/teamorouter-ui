import {
  BellIcon,
  GlobeIcon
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
            <button type="button" className="top-nav-link is-active">控制台</button>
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
            <button type="button" className="top-nav-lang announcement-center_bell__4Y26h" data-unread="true" aria-haspopup="dialog" aria-expanded="false" aria-label="公告，有未读">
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
            <div className="relative hidden min-[1241px]:block">
              <button type="button" className="top-nav-account" aria-haspopup="menu" aria-expanded="false" aria-label="账户：1152654747@qq.com">
                <span className="top-nav-account-avatar" aria-hidden="true">1</span>
                <span className="top-nav-account-email">1152654747@qq.com</span>
              </button>
            </div>
          </div>
        </div>
      </header>
      <main className="pt-[76px] max-[640px]:pt-[60px]">
        <div className="animate-page-enter">
          $
          /$
          <div className="dashboard-new-ui">
            <div className="dashboard-mobile-org-switch">
              <div className="dashboard-org-switch can-rename">
                <div className="dashboard-org-switch-row">
                  <button type="button" className="dashboard-org-switch-button" aria-expanded="false">
                    <span className="dashboard-org-switch-name" title="1152654747@qq.com的组织">1152654747@qq.com的组织</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevrons-up-down dashboard-org-switch-chevron">
                      <path d="m7 15 5 5 5-5" />
                      <path d="m7 9 5-5 5 5" />
                    </svg>
                  </button>
                  <button type="button" className="dashboard-org-rename-button" aria-label="修改组织名称" title="修改组织名称">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pen-line">
                      <path d="M12 20h9" />
                      <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                    </svg>
                  </button>
                </div>
              </div>
            </div>
            <div className="dashboard-mobile-tabs">
              <button type="button" className="dashboard-mobile-tab is-active">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wallet h-4 w-4 shrink-0">
                  <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                  <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                </svg>
                <span className="inline-flex items-center gap-1.5">钱包</span>
              </button>
              <button type="button" className="dashboard-mobile-tab">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-scroll-text h-4 w-4 shrink-0">
                  <path d="M15 12h-5" />
                  <path d="M15 8h-5" />
                  <path d="M19 17V5a2 2 0 0 0-2-2H4" />
                  <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
                </svg>
                <span className="inline-flex items-center gap-1.5">
                  请求日志
                  <span className="inline-flex h-[16px] shrink-0 items-center justify-center rounded-[3px] border border-border-default bg-subtle px-1.5 text-[10px] font-medium leading-none text-text-secondary">新</span>
                </span>
              </button>
              <button type="button" className="dashboard-mobile-tab">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sliders-horizontal h-4 w-4 shrink-0">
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
                <span className="inline-flex items-center gap-1.5">路由配置</span>
              </button>
              <button type="button" className="dashboard-mobile-tab">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-key-round h-4 w-4 shrink-0">
                  <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
                  <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
                </svg>
                <span className="inline-flex items-center gap-1.5">API Keys</span>
              </button>
              <button type="button" className="dashboard-mobile-tab">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity h-4 w-4 shrink-0">
                  <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                </svg>
                <span className="inline-flex items-center gap-1.5">Token 用量</span>
              </button>
              <button type="button" className="dashboard-mobile-tab">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chart-no-axes-column h-4 w-4 shrink-0">
                  <line x1="18" x2="18" y1="20" y2="10" />
                  <line x1="12" x2="12" y1="20" y2="4" />
                  <line x1="6" x2="6" y1="20" y2="14" />
                </svg>
                <span className="inline-flex items-center gap-1.5">消费统计</span>
              </button>
              <button type="button" className="dashboard-mobile-tab">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-4 w-4 shrink-0">
                  <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                  <circle cx="9" cy="7" r="4" />
                  <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                  <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span className="inline-flex items-center gap-1.5">成员管理</span>
              </button>
              <button type="button" className="dashboard-mobile-tab">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-percent h-4 w-4 shrink-0">
                  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                  <path d="m15 9-6 6" />
                  <path d="M9 9h.01" />
                  <path d="M15 15h.01" />
                </svg>
                <span className="inline-flex items-center gap-1.5">团队预算</span>
              </button>
              <button type="button" className="dashboard-mobile-tab">
                <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-check h-4 w-4 shrink-0">
                  <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span className="inline-flex items-center gap-1.5">企业认证</span>
              </button>
            </div>
            <div className="dashboard-shell">
              <nav className="dashboard-sidebar" aria-label="账户导航">
                <div className="dashboard-org-switch can-rename">
                  <div className="dashboard-org-switch-row">
                    <button type="button" className="dashboard-org-switch-button" aria-expanded="false">
                      <span className="dashboard-org-switch-name" title="1152654747@qq.com的组织">1152654747@qq.com的组织</span>
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevrons-up-down dashboard-org-switch-chevron">
                        <path d="m7 15 5 5 5-5" />
                        <path d="m7 9 5-5 5 5" />
                      </svg>
                    </button>
                    <button type="button" className="dashboard-org-rename-button" aria-label="修改组织名称" title="修改组织名称">
                      <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-pen-line">
                        <path d="M12 20h9" />
                        <path d="M16.376 3.622a1 1 0 0 1 3.002 3.002L7.368 18.635a2 2 0 0 1-.855.506l-2.872.838a.5.5 0 0 1-.62-.62l.838-2.872a2 2 0 0 1 .506-.854z" />
                      </svg>
                    </button>
                  </div>
                </div>
                <div className="dashboard-menu has-indicator" style={{ '--dashboard-menu-indicator-y': "0px", '--dashboard-menu-indicator-h': "39px" } as React.CSSProperties}>
                  <span className="dashboard-menu-indicator" aria-hidden="true" />
                  <button type="button" className="dashboard-menu-item is-active">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-wallet h-[18px] w-[18px] shrink-0">
                      <path d="M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1" />
                      <path d="M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4" />
                    </svg>
                    <span className="inline-flex items-center gap-1.5">钱包</span>
                  </button>
                  <button type="button" className="dashboard-menu-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-scroll-text h-[18px] w-[18px] shrink-0">
                      <path d="M15 12h-5" />
                      <path d="M15 8h-5" />
                      <path d="M19 17V5a2 2 0 0 0-2-2H4" />
                      <path d="M8 21h12a2 2 0 0 0 2-2v-1a1 1 0 0 0-1-1H11a1 1 0 0 0-1 1v1a2 2 0 1 1-4 0V5a2 2 0 1 0-4 0v2a1 1 0 0 0 1 1h3" />
                    </svg>
                    <span className="inline-flex items-center gap-1.5">
                      请求日志
                      <span className="inline-flex h-[18px] shrink-0 items-center justify-center rounded-[3px] border border-border-default bg-subtle px-1.5 text-[10px] font-medium leading-none text-text-secondary">新</span>
                    </span>
                  </button>
                  <button type="button" className="dashboard-menu-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-sliders-horizontal h-[18px] w-[18px] shrink-0">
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
                    <span className="inline-flex items-center gap-1.5">路由配置</span>
                  </button>
                  <button type="button" className="dashboard-menu-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-key-round h-[18px] w-[18px] shrink-0">
                      <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
                      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
                    </svg>
                    <span className="inline-flex items-center gap-1.5">API Keys</span>
                  </button>
                  <button type="button" className="dashboard-menu-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-activity h-[18px] w-[18px] shrink-0">
                      <path d="M22 12h-2.48a2 2 0 0 0-1.93 1.46l-2.35 8.36a.25.25 0 0 1-.48 0L9.24 2.18a.25.25 0 0 0-.48 0l-2.35 8.36A2 2 0 0 1 4.49 12H2" />
                    </svg>
                    <span className="inline-flex items-center gap-1.5">Token 用量</span>
                  </button>
                  <button type="button" className="dashboard-menu-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chart-no-axes-column h-[18px] w-[18px] shrink-0">
                      <line x1="18" x2="18" y1="20" y2="10" />
                      <line x1="12" x2="12" y1="20" y2="4" />
                      <line x1="6" x2="6" y1="20" y2="14" />
                    </svg>
                    <span className="inline-flex items-center gap-1.5">消费统计</span>
                  </button>
                  <button type="button" className="dashboard-menu-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-users h-[18px] w-[18px] shrink-0">
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <span className="inline-flex items-center gap-1.5">成员管理</span>
                  </button>
                  <button type="button" className="dashboard-menu-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-percent h-[18px] w-[18px] shrink-0">
                      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                      <path d="m15 9-6 6" />
                      <path d="M9 9h.01" />
                      <path d="M15 15h.01" />
                    </svg>
                    <span className="inline-flex items-center gap-1.5">团队预算</span>
                  </button>
                  <button type="button" className="dashboard-menu-item">
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-badge-check h-[18px] w-[18px] shrink-0">
                      <path d="M3.85 8.62a4 4 0 0 1 4.78-4.77 4 4 0 0 1 6.74 0 4 4 0 0 1 4.78 4.78 4 4 0 0 1 0 6.74 4 4 0 0 1-4.77 4.78 4 4 0 0 1-6.75 0 4 4 0 0 1-4.78-4.77 4 4 0 0 1 0-6.76Z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span className="inline-flex items-center gap-1.5">企业认证</span>
                  </button>
                </div>
              </nav>
              <section className="dashboard-content" aria-label="钱包">
                <div className="dashboard-panel-stage">
                  <div data-open="true" data-dashboard-tab="billing" className="dashboard-panel-shell is-active" aria-hidden="false">
                    <div className="dashboard-panel dashboard-billing-panel">
                      <div className="dashboard-pc-only dashboard-billing-numbers">
                        <div className="dashboard-toolbar">
                          <div className="dashboard-billing-headline">
                            <h2 className="dashboard-billing-title">钱包</h2>
                          </div>
                          <div className="dashboard-view-toggle" role="group" aria-label="视图切换">
                            <span className="dashboard-tabs-pill" aria-hidden="true" />
                            <button type="button" title="平铺" aria-label="平铺" className="dashboard-view-button is-on">
                              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width={18} height={18} x="3" y="3" rx="2" />
                                <path d="M3 9h18" />
                                <path d="M3 15h18" />
                              </svg>
                            </button>
                            <button type="button" title="便当盒" aria-label="便当盒" className="dashboard-view-button">
                              <svg aria-hidden="true" className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <rect width={7} height={7} x="3" y="3" rx="1" />
                                <rect width={7} height={7} x="14" y="3" rx="1" />
                                <rect width={7} height={7} x="14" y="14" rx="1" />
                                <rect width={7} height={7} x="3" y="14" rx="1" />
                              </svg>
                            </button>
                          </div>
                        </div>
                        <div className="dashboard-billing-wrap mode-flat">
                          <div className="dashboard-bento-kpis">
                            <div className="dashboard-bento-kpi">
                              <span className="k">钱包余额</span>
                              <span className="v">
                                <span className="dashboard-digit-group" aria-label="$0.00">
                                  <span className="dashboard-digit" aria-hidden="true">$</span>
                                  <span className="dashboard-digit" aria-hidden="true">0</span>
                                  <span className="dashboard-digit" aria-hidden="true">.</span>
                                  <span className="dashboard-digit" data-stagger="1" aria-hidden="true">0</span>
                                  <span className="dashboard-digit" data-stagger="2" aria-hidden="true">0</span>
                                </span>
                              </span>
                            </div>
                            <div className="dashboard-bento-kpi">
                              <span className="k">本月消费</span>
                              <span className="v">
                                <span className="dashboard-digit-group" aria-label="$0.00">
                                  <span className="dashboard-digit" aria-hidden="true">$</span>
                                  <span className="dashboard-digit" aria-hidden="true">0</span>
                                  <span className="dashboard-digit" aria-hidden="true">.</span>
                                  <span className="dashboard-digit" data-stagger="1" aria-hidden="true">0</span>
                                  <span className="dashboard-digit" data-stagger="2" aria-hidden="true">0</span>
                                </span>
                              </span>
                            </div>
                            <div className="dashboard-bento-kpi">
                              <span className="k">累计节省</span>
                              <span className="v">
                                <span className="dashboard-digit-group" aria-label="$0.00">
                                  <span className="dashboard-digit" aria-hidden="true">$</span>
                                  <span className="dashboard-digit" aria-hidden="true">0</span>
                                  <span className="dashboard-digit" aria-hidden="true">.</span>
                                  <span className="dashboard-digit" data-stagger="1" aria-hidden="true">0</span>
                                  <span className="dashboard-digit" data-stagger="2" aria-hidden="true">0</span>
                                </span>
                              </span>
                            </div>
                            <div className="dashboard-bento-kpi">
                              <span className="k">邀请返现</span>
                              <span className="v">$0.00</span>
                            </div>
                          </div>
                          <div className="dashboard-billing-section dashboard-wallet-section">
                            <div className="dashboard-wallet-card">
                              <h2 className="dashboard-wallet-heading">钱包余额</h2>
                              <div className="dashboard-wallet-top flex flex-wrap items-center gap-4">
                                <p className="dashboard-wallet-value font-bold tabular-nums">
                                  <span>
                                    <span className="dashboard-digit-group" aria-label="$0.00">
                                      <span className="dashboard-digit" aria-hidden="true">$</span>
                                      <span className="dashboard-digit" aria-hidden="true">0</span>
                                      <span className="dashboard-digit" aria-hidden="true">.</span>
                                      <span className="dashboard-digit" data-stagger="1" aria-hidden="true">0</span>
                                      <span className="dashboard-digit" data-stagger="2" aria-hidden="true">0</span>
                                    </span>
                                  </span>
                                </p>
                                <div className="dashboard-wallet-actions ml-auto">
                                  <button className="stateful inline-flex items-center justify-center whitespace-nowrap rounded-md border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-border-default bg-elevated text-text-primary h-8 px-3 dashboard-corporate-transfer-button" data-loading="false">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-landmark h-4 w-4">
                                      <line x1="3" x2="21" y1="22" y2="22" />
                                      <line x1="6" x2="6" y1="18" y2="11" />
                                      <line x1="10" x2="10" y1="18" y2="11" />
                                      <line x1="14" x2="14" y1="18" y2="11" />
                                      <line x1="18" x2="18" y1="18" y2="11" />
                                      <polygon points="12 2 20 7 4 7" />
                                    </svg>
                                    公对公转账
                                  </button>
                                  <button className="stateful inline-flex items-center justify-center whitespace-nowrap rounded-md border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-brand-solid bg-brand-solid text-brand-text h-8 px-3 relative" data-loading="false">
                                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-credit-card h-4 w-4">
                                      <rect width={20} height={14} x="2" y="5" rx="2" />
                                      <line x1="2" x2="22" y1="10" y2="10" />
                                    </svg>
                                    充值
                                  </button>
                                </div>
                              </div>
                              <div className="balance-alert-settings-row mt-2.5 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 pt-4">
                                <p className="dashboard-wallet-desc text-sm text-text-secondary">余额以美元计价、长期有效，人民币结算固定汇率 1 USD = 6.9 CNY；调用时自动按折后价扣费。</p>
                                <button type="button" className="balance-alert-entry">
                                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bell-ring" aria-hidden="true">
                                    <path d="M10.268 21a2 2 0 0 0 3.464 0" />
                                    <path d="M22 8c0-2.3-.8-4.3-2-6" />
                                    <path d="M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326" />
                                    <path d="M4 2C2.8 3.7 2 5.7 2 8" />
                                  </svg>
                                  <span>设置余额预警</span>
                                </button>
                              </div>
                              <a className="dashboard-referral-strip" data-campaign="crypto_bonus_2026" href="/promo/crypto-bonus">
                                <span className="dashboard-referral-icon">
                                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-bitcoin h-4 w-4">
                                    <path d="M11.767 19.089c4.924.868 6.14-6.025 1.216-6.894m-1.216 6.894L5.86 18.047m5.908 1.042-.347 1.97m1.563-8.864c4.924.869 6.14-6.025 1.215-6.893m-1.215 6.893-3.94-.694m5.155-6.2L8.29 4.26m5.908 1.042.348-1.97M7.48 20.364l3.126-17.727" />
                                  </svg>
                                </span>
                                <span className="dashboard-referral-copy">
                                  <span className="dashboard-referral-title">加密货币充值，多送 6% 额度</span>
                                  <span className="dashboard-referral-desc">每笔充值按金额赠送 6% 额度，长期有效，全模型通用</span>
                                </span>
                                <span className="dashboard-referral-spacer" aria-hidden="true" />
                                <span className="dashboard-referral-cta">查看活动</span>
                              </a>
                              <a className="dashboard-referral-strip" href="/share">
                                <span className="dashboard-referral-icon">
                                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-gift h-4 w-4">
                                    <rect x="3" y="8" width={18} height={4} rx="1" />
                                    <path d="M12 8v13" />
                                    <path d="M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7" />
                                    <path d="M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5" />
                                  </svg>
                                </span>
                                <span className="dashboard-referral-copy">
                                  <span className="dashboard-referral-title">邀请好友，笔笔返现</span>
                                  <span className="dashboard-referral-desc">邀请一位新注册用户首笔返现10%，后续每笔5%，邀请越多，返现越多</span>
                                </span>
                                <span className="dashboard-referral-spacer" aria-hidden="true" />
                                <span className="dashboard-referral-cta">可提现 $0.00</span>
                              </a>
                            </div>
                          </div>
                          <div className="dashboard-billing-section dashboard-section-card dashboard-purchase-card rounded-2xl border border-border-subtle bg-elevated p-6">
                            <div className="dashboard-section-head">
                              <h3 className="text-lg font-semibold">购买记录</h3>
                            </div>
                            <div className="dashboard-table-wrap mt-4 overflow-x-auto">
                              <table className="dashboard-table dashboard-purchase-table w-full border-collapse text-sm">
                                <colgroup>
                                  <col className="dashboard-purchase-date-col" />
                                  <col className="dashboard-purchase-source-col" />
                                  <col className="dashboard-purchase-status-col" />
                                  <col className="dashboard-purchase-amount-col" />
                                  <col className="dashboard-purchase-invoice-col" />
                                </colgroup>
                                <thead>
                                  <tr className="border-b border-border-subtle text-left text-xs font-semibold uppercase tracking-wider text-text-secondary">
                                    <th className="py-3 pr-6 font-medium">日期</th>
                                    <th className="py-3 pr-6 font-medium">来源</th>
                                    <th className="py-3 pr-6 font-medium">状态</th>
                                    <th className="py-3 pr-6 text-right font-medium">金额</th>
                                    <th className="py-3 text-right font-medium">发票</th>
                                  </tr>
                                </thead>
                                <tbody>
                                  <tr>
                                    <td colSpan={5} className="py-6 text-center text-text-tertiary">还没有购买记录</td>
                                  </tr>
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

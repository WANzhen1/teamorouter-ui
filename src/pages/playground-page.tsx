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
                <button type="button" className="top-nav-link is-active" data-nav-trigger="true" aria-expanded="false" aria-controls="_R_si9n9tb_">
                  训练场
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down h-3.5 w-3.5" aria-hidden="true">
                    <path d="m6 9 6 6 6-6" />
                  </svg>
                </button>
                <div id="_R_si9n9tb_" className="top-nav-create-menu" data-nav-panel="true" hidden>
                  <a className="top-nav-create-item is-current" aria-current="page" href="/playground?from=nav-create">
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
          <div className="playground_tokens__nsrZ7 playground_shell__xulqE">
            <div className="playground_inner__0pFPY">
              <div className="playground_main__tEaQ0 playground_mainEmpty__TVXoG">
                <div className="playground_conversation__mZHc8">
                  <div className="playground_empty__39eOm">
                    <div className="playground_aura__ptrZi" aria-hidden="true" />
                    <svg className="playground_heroMark___9Lih" viewBox="0 0 64 67" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
                      <path d="M31.4433 0.035696C47.5057 -0.615435 62.8587 7.67113 63.955 22.4576C64.9587 35.9979 48.8688 36.1257 46.0752 35.3638C43.2817 34.6019 41.3912 30.6796 46.3623 29.9146C51.334 29.1497 50.6515 23.5315 47.7011 21.6607C45.1528 20.0448 38.7135 19.7806 36.4189 25.5171C34.1247 31.2536 37.4527 38.0165 42.6562 48.1119C46.9411 56.4251 44.641 61.1116 41.6025 63.9361C38.5639 66.7606 32.9299 67.3247 28.7558 65.8287C24.5821 64.3325 21.4831 58.531 23.2793 52.9429C25.0756 47.3548 27.5737 44.6309 25.6601 40.8033C24.0211 37.5253 19.5925 38.711 16.3418 39.2847C13.0911 39.8584 -1.25032 39.4757 0.0878577 25.5171C1.42638 11.5583 15.3811 0.686992 31.4433 0.035696ZM17.4345 22.3892C16.2716 25.1499 14.1527 27.3996 11.4668 28.7261C14.1527 30.0527 16.2716 32.3023 17.4345 35.063L17.5302 35.2916L17.6269 35.063C18.7898 32.3024 20.9079 30.0527 23.5937 28.7261C20.9079 27.3995 18.7898 25.1498 17.6269 22.3892L17.5302 22.1607L17.4345 22.3892ZM28.7373 7.52886C26.9883 11.6806 23.8029 15.0642 19.7636 17.0591C23.8028 19.0541 26.9883 22.4368 28.7373 26.5884L28.8828 26.9322L29.0273 26.5884C30.7763 22.4366 33.9626 19.0541 38.0019 17.0591C33.9626 15.0641 30.7763 11.6807 29.0273 7.52886L28.8828 7.18511L28.7373 7.52886Z" fill="currentColor" />
                    </svg>
                    <h1 className="playground_emptyTitle__6Efwn">TeamoRouter</h1>
                    <p className="playground_emptyBody__zfbYF">每次调用都连接最优通道</p>
                  </div>
                  <div />
                </div>
                <div className="playground_dock__EBMjN">
                  <div className="playground_toolbar__c4zno">
                    <div className="playground_seg__RSQAr" role="group" aria-label="生成模式" data-mode="chat">
                      <span className="playground_segThumb__5pifh" aria-hidden="true" />
                      <button type="button" className="playground_segItem__c5m06" aria-pressed="true">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-message-square playground_icon14__zvMUF" aria-hidden="true">
                          <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                        </svg>
                        对话
                      </button>
                      <button type="button" className="playground_segItem__c5m06" aria-pressed="false">
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-image playground_icon14__zvMUF" aria-hidden="true">
                          <rect width={18} height={18} x="3" y="3" rx="2" ry="2" />
                          <circle cx="9" cy="9" r="2" />
                          <path d="m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21" />
                        </svg>
                        图片
                      </button>
                    </div>
                    <div className="playground_paramBar__Fgeu4">
                      <button type="button" className="playground_paramChip__0_CaS" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-_r_3_" data-state="closed">
                        参数
                        <span className="playground_paramVal__3cKSg">默认</span>
                        <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down playground_icon14__zvMUF" aria-hidden="true">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </button>
                    </div>
                  </div>
                  <form className="playground_composer__xU6K0">
                    <textarea className="stateful w-full rounded-md border border-border-default bg-canvas px-3 py-2 text-sm text-text-primary placeholder:text-text-tertiary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus disabled:opacity-40 playground_prompt__UdAUu" rows={2} aria-label="提示词" autoComplete="off" autoCorrect="off" spellCheck="false" placeholder="询问任何问题" style={{ height: "56px" }} />
                    <div className="playground_composerFooter__LCDDx">
                      <div className="playground_composerLeft__SqfYD">
                        <input multiple className="playground_srOnly__zVUOM" tabIndex={-1} aria-label="上传附件" type="file" />
                        <button type="button" className="playground_iconKey__G8im3" aria-label="添加附件" title="添加图片或文件（也可直接粘贴 / 拖入）">
                          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-paperclip playground_icon16__6FHFj" aria-hidden="true">
                            <path d="M13.234 20.252 21 12.3" />
                            <path d="m16 6-8.414 8.586a2 2 0 0 0 0 2.828 2 2 0 0 0 2.828 0l8.414-8.586a4 4 0 0 0 0-5.656 4 4 0 0 0-5.656 0l-8.415 8.585a6 6 0 1 0 8.486 8.486" />
                          </svg>
                        </button>
                        <span className="playground_anchor__sZjjL">
                          <button className="stateful inline-flex items-center justify-center whitespace-nowrap rounded-md border text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-border-focus focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-40 border-transparent bg-transparent text-text-secondary h-10 px-4 playground_modelKey__4TbeG" data-loading="false" type="button" id="pw-model-trigger" aria-label="切换模型" aria-haspopup="dialog" aria-expanded="false" aria-controls="radix-_r_7_" data-state="closed">
                            <svg width={16} height={16} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
                              <use href="/brand/route-icons.svg#route-icons__provider-minimax" />
                            </svg>
                            <b>minimax-m4</b>
                            <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-chevron-down playground_icon14__zvMUF" aria-hidden="true">
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </button>
                        </span>
                      </div>
                      <div className="playground_composerRight__H9fEF">
                        <button type="submit" className="playground_send__tjZwH" disabled aria-label="发送" title="发送">
                          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-arrow-up playground_icon16__6FHFj" aria-hidden="true">
                            <path d="m5 12 7-7 7 7" />
                            <path d="M12 19V5" />
                          </svg>
                        </button>
                      </div>
                    </div>
                  </form>
                  <p className="playground_specLine__Tfkyr" aria-label="当前模型规格">
                    <span data-cell="ctx">
                      上下文
                      <b>1M</b>
                    </span>
                    <span data-cell="in">
                      输入
                      <b>$0.8</b>
                    </span>
                    <span data-cell="out">
                      输出
                      <b>
                        $3.1
                        <small>/ 1M</small>
                      </b>
                    </span>
                    <span data-cell="sla">
                      可用率
                      <b>100.0%</b>
                    </span>
                    <span className="playground_specLinks__GMQRS">
                      <a className="playground_noteLink__9knf4" href="/#pricing-model-minimax-m4">价格表</a>
                      <i aria-hidden="true">·</i>
                      <a className="playground_noteLink__9knf4" href="/docs/api-integration">接入文档</a>
                    </span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

import { BrandLogo, BellIcon, BurgerClose, BurgerOpen, Caret, CheckIcon, GlobeIcon, NavClapperIcon, NavPanelsIcon, PelicanIcon } from '@/components/icons'

export function SiteHeader() {
  return (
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
  )
}

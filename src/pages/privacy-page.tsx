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
          <main className="container max-w-3xl py-12 sm:py-16">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-6">
              <span className="text-xs font-semibold uppercase tracking-[0.18em] text-text-tertiary">法律条款</span>
            </div>
            <div className="docs-body mt-3" lang="zh-CN">
              <h1>TeamoRouter 隐私政策</h1>
              <p>生效日期：2026 年 7 月 14 日</p>
              <p>本隐私政策说明，在您使用 teamorouter.com、api.teamorouter.com 以及 Teamo 桌面客户端（统称“服务”）时，Teamo HK Limited（“Teamo”或“我们”）如何处理个人信息。</p>
              <h2>1. 我们收集的信息</h2>
              <p>账户信息。电子邮箱地址，和/或手机号码（当您使用短信验证码登录时）；第三方登录服务商提供的登录标识（例如您的 Google 账户邮箱和个人资料名称）；以及语言等偏好设置。</p>
              <p>企业认证信息。如果您创建企业组织，我们会收集您提交的组织资料和认证文件（例如企业名称和商业登记信息），以及企业转账所需的付款和开票信息。</p>
              <p>支付信息。付款由 Stripe 处理。我们会收到交易元数据，包括金额、币种、支付方式类型、状态及支付处理方的参考编号，但不会接收或存储完整银行卡号。</p>
              <p>API 使用记录。对于每一次 API 请求，我们会记录为其路由、计量和计费所必需的元数据：所请求的模型、请求时间戳、Token 数量、延迟、HTTP 状态和错误信息、使用的上游渠道、重试链路、您的 API Key 标识，以及调用方的 IP 地址和客户端标识。</p>
              <p>请求与回复内容。您的提示词和模型回复会经过我们的系统，以便我们将其路由至选定的上游服务商。此外，我们的请求追踪系统会将请求和回复内容与上述使用元数据一并记录。我们使用这些记录排查故障、分析路由和渠道质量，并协助处理您的支持请求；我们不会使用您的内容训练模型，且仅允许为运营服务而需要访问这些内容的人员访问。</p>
              <p>这些记录将在实现上述目的所合理必要的期限内保留；您可以随时申请删除您的内容记录（见第 7 节）。</p>
              <p>网站与产品分析。我们在网站上使用 Cookie 和类似技术，包括 Microsoft Advertising（UET）、Google（Google Ads 和 Google Analytics）以及百度统计。我们还会收集有关产品使用情况的第一方遥测事件，例如页面浏览、按钮点击和结账流程事件，以及设备和浏览器信息。您可以随时控制或选择退出广告 Cookie 和基于兴趣的广告，详见第 8 节“Cookie 与广告选择”。</p>
              <h2>2. 我们如何使用信息</h2>
              <p>我们使用上述信息来：提供服务、进行请求路由、使用量计量和计费；监测和改进渠道质量与可靠性；防止欺诈和滥用；提供客户支持；了解产品使用情况并改进服务；衡量营销活动效果；以及遵守法律义务。</p>
              <h2>3. 我们如何共享信息</h2>
              <p>上游模型服务商及授权渠道。为处理您的请求，我们会将请求内容和必要元数据转发给由路由系统选定的模型服务商或授权分发渠道。其对这些数据的处理受其自身条款和隐私政策约束。</p>
              <p>支付处理方。Stripe 作为您的支付数据的独立控制者处理付款。</p>
              <p>基础设施服务商。我们将服务托管在云基础设施服务商（包括腾讯云）上，这些服务商代表我们处理数据。</p>
              <p>分析与广告合作伙伴。详见第 1 节。</p>
              <p>法律要求。在法律要求，或为保护服务的权利、安全和完整性而有必要时，我们可能披露信息。</p>
              <p>我们不会出售个人信息。</p>
              <h2>4. 跨境数据传输</h2>
              <p>我们的主要服务器和数据存储（包括请求追踪归档）位于香港的云基础设施上。内容分发边缘节点分布在全球各地，包括中国大陆和美国。支付处理在 Stripe 运营所在地（美国）进行。当个人信息跨境传输时，我们会按照适用法律采取适当的保障措施。</p>
              <h2>5. 数据保留</h2>
              <p>账户信息：在您的账户有效期间保留，并在此后遵守法律义务所需的期限内保留。</p>
              <p>账单和交易记录：按税务及会计法律要求保留。</p>
              <p>API 使用记录（元数据和内容，见第 1 节）：在处理计费争议、防止滥用、开展可靠性分析及提供支持所合理必要的期限内保留；在核实您的删除请求后提前删除。</p>
              <p>分析数据：按相应分析服务商的保留设置保存。</p>
              <h2>6. 安全</h2>
              <p>我们使用 TLS 保护传输中的数据，按知悉必要性限制内部访问，并监测异常访问。获准访问您的数据的内部人员已签署保密协议，并承担相应的保密义务。没有任何系统能够做到绝对安全；如果我们发现影响您个人信息的数据泄露事件，将按法律要求通知您。</p>
              <h2>7. 您的权利</h2>
              <p>
                根据您居住的地区，您可能有权访问、更正、删除或导出您的个人信息，反对或限制某些处理，以及撤回同意。您可以直接在控制台（账户设置、API Key 管理）中行使其中大部分权利，或通过
                <a href="mailto:feedback@floatmiracle.com">feedback@floatmiracle.com</a>
                联系我们。我们会在适用数据保护法律要求的期限内回复。您也可以向当地监管机构提出投诉。
              </p>
              <h2>8. Cookie 与广告选择</h2>
              <p>第 1 节所述的部分 Cookie 和类似技术由第三方广告及分析合作伙伴使用，包括 Microsoft Advertising（UET）、Google（Google Ads 和 Google Analytics）及百度统计，用于衡量广告效果、归因转化，以及在某些情况下，在其自有和第三方平台向您展示个性化（基于兴趣的）广告。您可以随时选择退出个性化广告及此类追踪：</p>
              <p>Cookie 与浏览器控制。通过浏览器设置管理或拒绝非必要 Cookie。大多数浏览器也允许您屏蔽或删除 Cookie，并支持全球隐私控制（GPC）和“请勿追踪”（Do Not Track）信号。</p>
              <p>Microsoft Advertising：通过以下广告设置页面调整广告偏好。</p>
              <p>Google：通过以下 My Ad Center 页面管理广告个性化，并使用浏览器插件选择退出 Google Analytics。</p>
              <p>百度统计。通过浏览器设置管理 Cookie，以阻止百度统计追踪。</p>
              <p>行业退出工具。通过 DAA，或在欧洲通过 Your Online Choices，选择退出多家广告商的个性化广告。</p>
              <p>选择退出会停止个性化广告，但不会移除所有广告，您仍可能看到非个性化广告。由于这些控制基于 Cookie 或设备，如果您清除 Cookie 或使用其他浏览器或设备，需要重新设置您的选择。</p>
              <p>
                <a href="https://account.microsoft.com/privacy/ad-settings">Microsoft 广告设置</a>
              </p>
              <p>
                <a href="https://myadcenter.google.com/">Google 广告中心</a>
              </p>
              <p>
                <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics 退出插件</a>
              </p>
              <p>
                <a href="https://optout.aboutads.info/">DAA 退出工具</a>
              </p>
              <p>
                <a href="https://www.youronlinechoices.eu/">欧洲广告选择</a>
              </p>
              <h2>9. 未成年人</h2>
              <p>本服务不面向未成年人，未满 18 周岁的人士不得使用本服务。</p>
              <h2>10. 本政策的变更</h2>
              <p>我们可能不时更新本政策。重大变更将在生效前通过网站或电子邮件公布。上方的“生效日期”反映最新修订日期。</p>
              <h2>11. 联系我们</h2>
              <p>Teamo HK Limited</p>
              <p>地址：香港九龙上海街 80 号海洋大厦 10 楼 1005 室（Unit 1005, 10th Floor, Ocean Building, No. 80 Shanghai Street, Kowloon, Hong Kong）</p>
              <p>
                邮箱：
                <a href="mailto:feedback@floatmiracle.com">feedback@floatmiracle.com</a>
              </p>
            </div>
          </main>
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

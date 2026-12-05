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
          <div className="about-new-ui">
            <header className="about-hero">
              <span className="about-kicker">关于 TEAMOROUTER</span>
              <h1>关于 TeamoRouter</h1>
              <p className="about-lead">TeamoRouter 是一个为企业和专业人士打造的 Agentic LLM 统一网关。用户无需订阅，即可使用 Claude Code、Codex 等热门 AI Agent 产品，并享受低至 1 折的 API 折扣。</p>
              <div className="about-stats" role="list" aria-label="关键指标">
                <div className="about-stat" role="listitem">
                  <b>百亿级</b>
                  <span>Tokens / 日处理</span>
                </div>
                <div className="about-stat" role="listitem">
                  <b>5000+</b>
                  <span>QPM 峰值</span>
                </div>
                <div className="about-stat" role="listitem">
                  <b>99.98%</b>
                  <span>SLA</span>
                </div>
                <div className="about-stat" role="listitem">
                  <b>~100%</b>
                  <span>Cache 率保障</span>
                </div>
              </div>
            </header>
            <main className="about-body">
              <section className="about-section">
                <div className="about-section-head">
                  <h2>TeamoRouter 是什么？</h2>
                </div>
                <p>平台汇集了包括 GPT、Claude、Gemini 等模型在内的数百家 LLM 原厂和 AWS Bedrock 等高质量第三方供应商，每家供应商均完美适配 Claude Code、Codex 等智能体产品。平台已对供应商进行 Agent 协议 100% 兼容性检测、Cache 率检测和溯源验证。TeamoRouter 在保障渠道品控的同时，依托品牌影响力和用量优势，还提供了有竞争力的 API 折扣。</p>
                <p>TeamoRouter 为追求效率的企业和专业人士打造，已服务全球数千家企业和 OPC 超级个体。例如，TeamoRouter 正在为数百万用户的 AskManyAI 产品每日处理百亿级的 Tokens，QPM 峰值达到 5000+，SLA 高达 99.98%。</p>
                <p>借助庞大的供应商网络，TeamoRouter 可为单客户提供高达 5000 QPM、千万级 TPM 的并发量，毫秒级对齐原厂 TTFT 和 99.98% 的 SLA，以及近乎 100% 的 Cache 率保障。免去用户原厂开户、挑选中转商、溯源验证的烦恼，以及自建高并发高容灾 Agentic LLM 网关系统的复杂性，真正帮用户做到省钱又省心。</p>
              </section>
              <section className="about-section">
                <div className="about-section-head">
                  <h2>企业版套餐</h2>
                </div>
                <ul className="about-list">
                  <li>
                    <b>省心采购</b>
                    <span>完善的企业采购合同、公对公转账与增值税专票支持，支持 RMB 和 USD 双币种。</span>
                  </li>
                  <li>
                    <b>灵活付款</b>
                    <span>按量预充值，$5 起，无月费；支持银行卡、支付宝和加密货币（USDT、USDC）。运营主体为 Teamo HK Limited（香港）。</span>
                  </li>
                  <li>
                    <b>无忧售后</b>
                    <span>专属客户经理和技术支持对接。可选购 7x24 飞书/电话 oncall 服务（预充或月消耗量达到 $50K 可赠送）。</span>
                  </li>
                  <li>
                    <b>管理便捷</b>
                    <span>内置免费的企业管理与可视化后台，可配置部门、人员进行多级预算控制、权限管理、模型和折扣控制，并进行预算消耗、Tokens 用量等多维度数据审计。</span>
                  </li>
                  <li>
                    <b>VIP 通道</b>
                    <span>用量高峰期，企业用户有更高概率路由至低价折扣资源，优先保障企业用户供应，为企业节省每一分预算。</span>
                  </li>
                  <li>
                    <b>专属折扣</b>
                    <span>企业用户可享 95 折的额外折扣。</span>
                  </li>
                </ul>
              </section>
              <section className="about-section">
                <div className="about-section-head">
                  <h2>TeamoRouter 与中转站有什么区别？</h2>
                </div>
                <p>市面上的中转站，往往为了追求暴利，使用逆解等技术手段将官方订阅套餐转成低价 API 进行二次售卖，甚至使用其他模型掺水售卖，普通用户难以分辨，导致实际使用感受模型智能水平低下、延迟忽高忽低、频繁报错等问题，甚至经常因官方增强风控，导致中转站源头断供，只能关站跑路。</p>
                <p>此外，中转站往往基于号池轮转的机制实现，这在 Agent 使用过程中会导致 Prompting Cache 机制几乎不可用，而 cache 命中能降低约 90% 的 input tokens 消耗。因此，哪怕中转站给到 1 折折扣，在极差的 cache 命中率表现下，其实际使用成本可能跟官方原价的 API Key 相差无几。</p>
                <p>TeamoRouter 则通过自建品控体系，屏蔽掉那些背后基于号池轮转的灰色供应商，在源头层层把关的基础上，通过全球供应商网络优化和用量优势，拿到大额折扣，保障每一个 Token 的渠道来源可控可追溯，并实现极致性价比。</p>
                <div className="not-prose mt-6 space-y-5">
                  <div className="md:hidden overflow-hidden rounded-xl border border-border-subtle">
                    <div className="grid grid-cols-[80px_1fr_1fr]">
                      <div className="border-b border-border-subtle bg-canvas" />
                      <div className="border-b border-[#e8d5be] bg-[#fbeede] px-2.5 py-2 dark:border-[#3d2920]/60 dark:bg-[#221612]/85">
                        <span className="inline-flex items-center gap-1">
                          <span className="text-xs font-bold text-text-primary dark:text-[#fbeede]">TeamoRouter</span>
                          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-crown h-3 w-3 text-[#d0240f] dark:text-[#ff9b7c]" aria-label="首选">
                            <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
                            <path d="M5 21h14" />
                          </svg>
                        </span>
                      </div>
                      <div className="border-b border-border-subtle bg-white px-2.5 py-2 text-[11px] font-medium text-text-tertiary dark:bg-[#181614]">普通中转站</div>
                    </div>
                    <div className="grid grid-cols-[80px_1fr_1fr]">
                      <div className="bg-canvas px-2.5 py-2 text-[11px] font-semibold leading-snug text-text-primary border-b border-border-subtle">Cache 率</div>
                      <div className="bg-[#fbeede] px-2.5 py-2 text-xs font-semibold leading-snug text-text-primary dark:bg-[#221612]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>高</span>
                        <span className="ml-1 text-[11px] font-medium text-[#9a3b25]/85 dark:text-[#ff9b7c]/85">
                          （
                          {">99%"}
                          ）
                        </span>
                        <span className="group/help relative ml-1 inline-flex align-middle">
                          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help h-3 w-3 cursor-help text-[#9a3b25]/65 dark:text-[#ff9b7c]/65">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <path d="M12 17h.01" />
                          </svg>
                          <span className="pointer-events-none absolute right-0 top-[calc(100%+6px)] z-30 w-56 rounded-lg border border-border-subtle bg-elevated p-2.5 text-[11px] leading-[18px] font-normal text-text-secondary opacity-0 shadow-soft transition-opacity group-hover/help:opacity-100">测试取自压力测试实验数据集，真实场景会因 cache 过期、存储块过小被跳过等实际使用因素导致 cache 率统计降低，属正常现象。</span>
                        </span>
                      </div>
                      <div className="bg-white px-2.5 py-2 text-xs leading-snug text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>低</span>
                        <span className="ml-1 text-[11px] text-text-tertiary/75">
                          （
                          {"大部分 <90%，甚至为 0"}
                          ）
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-[80px_1fr_1fr]">
                      <div className="bg-canvas px-2.5 py-2 text-[11px] font-semibold leading-snug text-text-primary border-b border-border-subtle">稳定性（SLA）</div>
                      <div className="bg-[#fbeede] px-2.5 py-2 text-xs font-semibold leading-snug text-text-primary dark:bg-[#221612]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>高</span>
                        <span className="ml-1 text-[11px] font-medium text-[#9a3b25]/85 dark:text-[#ff9b7c]/85">
                          （
                          高性能闭源框架 + 多级容灾，99.98%
                          ）
                        </span>
                      </div>
                      <div className="bg-white px-2.5 py-2 text-xs leading-snug text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>低</span>
                        <span className="ml-1 text-[11px] text-text-tertiary/75">
                          （
                          大部分小于 95%
                          ）
                        </span>
                      </div>
                    </div>
                    <div className="grid grid-cols-[80px_1fr_1fr]">
                      <div className="bg-canvas px-2.5 py-2 text-[11px] font-semibold leading-snug text-text-primary border-b border-border-subtle">品控</div>
                      <div className="bg-[#fbeede] px-2.5 py-2 text-xs font-semibold leading-snug text-text-primary dark:bg-[#221612]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>仅采购正规渠道，企业客户一对一溯源验证</span>
                      </div>
                      <div className="bg-white px-2.5 py-2 text-xs leading-snug text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>真假难辨</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-[80px_1fr_1fr]">
                      <div className="bg-canvas px-2.5 py-2 text-[11px] font-semibold leading-snug text-text-primary border-b border-border-subtle">首字延迟</div>
                      <div className="bg-[#fbeede] px-2.5 py-2 text-xs font-semibold leading-snug text-text-primary dark:bg-[#221612]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>多地精品 IP 路由，与直采毫秒级差距</span>
                      </div>
                      <div className="bg-white px-2.5 py-2 text-xs leading-snug text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>高</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-[80px_1fr_1fr]">
                      <div className="bg-canvas px-2.5 py-2 text-[11px] font-semibold leading-snug text-text-primary border-b border-border-subtle">Agent 协议支持</div>
                      <div className="bg-[#fbeede] px-2.5 py-2 text-xs font-semibold leading-snug text-text-primary dark:bg-[#221612]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>完整</span>
                        <span className="ml-1 text-[11px] font-medium text-[#9a3b25]/85 dark:text-[#ff9b7c]/85">
                          （
                          1:1 兼容官方工具和 Beta Features
                          ）
                        </span>
                      </div>
                      <div className="bg-white px-2.5 py-2 text-xs leading-snug text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>不完整</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-[80px_1fr_1fr]">
                      <div className="bg-canvas px-2.5 py-2 text-[11px] font-semibold leading-snug text-text-primary border-b border-border-subtle">新模型上架速度</div>
                      <div className="bg-[#fbeede] px-2.5 py-2 text-xs font-semibold leading-snug text-text-primary dark:bg-[#221612]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>小时级</span>
                        <span className="ml-1 text-[11px] font-medium text-[#9a3b25]/85 dark:text-[#ff9b7c]/85">
                          （
                          GPT / Claude / Gemini 等原厂 KA 级支持
                          ）
                        </span>
                      </div>
                      <div className="bg-white px-2.5 py-2 text-xs leading-snug text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>慢</span>
                      </div>
                    </div>
                    <div className="grid grid-cols-[80px_1fr_1fr]">
                      <div className="bg-canvas px-2.5 py-2 text-[11px] font-semibold leading-snug text-text-primary">实际花销</div>
                      <div className="bg-[#fbeede] px-2.5 py-2 text-xs font-semibold leading-snug text-text-primary dark:bg-[#221612]/85">
                        <span>低</span>
                      </div>
                      <div className="bg-white px-2.5 py-2 text-xs leading-snug text-text-secondary dark:bg-[#181614]">
                        <span>高</span>
                        <span className="ml-1 text-[11px] text-text-tertiary/75">
                          （
                          Cache 率和稳定性差会大幅增加 Tokens 消耗
                          ）
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="hidden md:block">
                    <div className="grid grid-cols-[160px_12px_1fr_12px_1fr]">
                      <div className="border-b border-border-subtle px-5 py-4" />
                      <div className="border-b border-border-subtle" />
                      <div className="rounded-t-2xl border-b border-[#e8d5be] bg-[#fbeede] px-5 py-4 text-sm dark:border-[#3d2920]/60 dark:bg-[#221612]/85">
                        <span className="inline-flex items-center gap-2">
                          <span className="text-base font-bold tracking-tight text-text-primary dark:text-[#fbeede]">TeamoRouter</span>
                          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-crown h-4 w-4 text-[#d0240f] dark:text-[#ff9b7c]" aria-label="首选">
                            <path d="M11.562 3.266a.5.5 0 0 1 .876 0L15.39 8.87a1 1 0 0 0 1.516.294L21.183 5.5a.5.5 0 0 1 .798.519l-2.834 10.246a1 1 0 0 1-.956.734H5.81a1 1 0 0 1-.957-.734L2.02 6.02a.5.5 0 0 1 .798-.519l4.276 3.664a1 1 0 0 0 1.516-.294z" />
                            <path d="M5 21h14" />
                          </svg>
                        </span>
                      </div>
                      <div className="border-b border-[#e8d5be] dark:border-[#3d2920]/60" />
                      <div className="rounded-t-2xl border-b border-border-subtle bg-white px-5 py-4 text-sm font-medium text-text-tertiary dark:bg-[#181614]">普通中转站</div>
                    </div>
                    <div className="group grid grid-cols-[160px_12px_1fr_12px_1fr]">
                      <div className="px-5 py-4 text-sm font-semibold text-text-primary border-b border-border-subtle">Cache 率</div>
                      <div className="border-b border-border-subtle" />
                      <div className="bg-[#fbeede] px-5 py-4 text-sm font-semibold leading-6 text-text-primary transition-colors duration-200 group-hover:bg-[#f7e4cc] dark:bg-[#221612]/85 dark:group-hover:bg-[#2e1d17]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>高</span>
                        <span className="ml-1 text-xs font-medium text-[#9a3b25]/85 transition-colors duration-200 group-hover:text-[#9a3b25] dark:text-[#ff9b7c]/85 dark:group-hover:text-[#ff9b7c]">
                          （
                          {">99%"}
                          ）
                        </span>
                        <span className="group/help relative ml-1.5 inline-flex align-middle">
                          <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-circle-help h-3.5 w-3.5 cursor-help text-[#9a3b25]/65 dark:text-[#ff9b7c]/65">
                            <circle cx="12" cy="12" r="10" />
                            <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
                            <path d="M12 17h.01" />
                          </svg>
                          <span className="pointer-events-none absolute left-1/2 top-[calc(100%+8px)] z-30 w-72 -translate-x-1/2 rounded-lg border border-border-subtle bg-elevated p-3 text-xs leading-5 font-normal text-text-secondary opacity-0 shadow-soft transition-opacity group-hover/help:opacity-100">测试取自压力测试实验数据集，真实场景会因 cache 过期、存储块过小被跳过等实际使用因素导致 cache 率统计降低，属正常现象。</span>
                        </span>
                      </div>
                      <div className="border-b border-[#e8d5be] dark:border-[#3d2920]/60" />
                      <div className="bg-white px-5 py-4 text-sm leading-6 text-text-tertiary transition-colors duration-200 group-hover:bg-[#fafafa] group-hover:text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>低</span>
                        <span className="ml-1 text-xs text-text-tertiary/75 transition-colors duration-200 group-hover:text-text-tertiary">
                          （
                          {"大部分 <90%，甚至为 0"}
                          ）
                        </span>
                      </div>
                    </div>
                    <div className="group grid grid-cols-[160px_12px_1fr_12px_1fr]">
                      <div className="px-5 py-4 text-sm font-semibold text-text-primary border-b border-border-subtle">稳定性（SLA）</div>
                      <div className="border-b border-border-subtle" />
                      <div className="bg-[#fbeede] px-5 py-4 text-sm font-semibold leading-6 text-text-primary transition-colors duration-200 group-hover:bg-[#f7e4cc] dark:bg-[#221612]/85 dark:group-hover:bg-[#2e1d17]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>高</span>
                        <span className="ml-1 text-xs font-medium text-[#9a3b25]/85 transition-colors duration-200 group-hover:text-[#9a3b25] dark:text-[#ff9b7c]/85 dark:group-hover:text-[#ff9b7c]">
                          （
                          高性能闭源框架 + 多级容灾，99.98%
                          ）
                        </span>
                      </div>
                      <div className="border-b border-[#e8d5be] dark:border-[#3d2920]/60" />
                      <div className="bg-white px-5 py-4 text-sm leading-6 text-text-tertiary transition-colors duration-200 group-hover:bg-[#fafafa] group-hover:text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>低</span>
                        <span className="ml-1 text-xs text-text-tertiary/75 transition-colors duration-200 group-hover:text-text-tertiary">
                          （
                          大部分小于 95%
                          ）
                        </span>
                      </div>
                    </div>
                    <div className="group grid grid-cols-[160px_12px_1fr_12px_1fr]">
                      <div className="px-5 py-4 text-sm font-semibold text-text-primary border-b border-border-subtle">品控</div>
                      <div className="border-b border-border-subtle" />
                      <div className="bg-[#fbeede] px-5 py-4 text-sm font-semibold leading-6 text-text-primary transition-colors duration-200 group-hover:bg-[#f7e4cc] dark:bg-[#221612]/85 dark:group-hover:bg-[#2e1d17]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>仅采购正规渠道，企业客户一对一溯源验证</span>
                      </div>
                      <div className="border-b border-[#e8d5be] dark:border-[#3d2920]/60" />
                      <div className="bg-white px-5 py-4 text-sm leading-6 text-text-tertiary transition-colors duration-200 group-hover:bg-[#fafafa] group-hover:text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>真假难辨</span>
                      </div>
                    </div>
                    <div className="group grid grid-cols-[160px_12px_1fr_12px_1fr]">
                      <div className="px-5 py-4 text-sm font-semibold text-text-primary border-b border-border-subtle">首字延迟</div>
                      <div className="border-b border-border-subtle" />
                      <div className="bg-[#fbeede] px-5 py-4 text-sm font-semibold leading-6 text-text-primary transition-colors duration-200 group-hover:bg-[#f7e4cc] dark:bg-[#221612]/85 dark:group-hover:bg-[#2e1d17]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>多地精品 IP 路由，与直采毫秒级差距</span>
                      </div>
                      <div className="border-b border-[#e8d5be] dark:border-[#3d2920]/60" />
                      <div className="bg-white px-5 py-4 text-sm leading-6 text-text-tertiary transition-colors duration-200 group-hover:bg-[#fafafa] group-hover:text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>高</span>
                      </div>
                    </div>
                    <div className="group grid grid-cols-[160px_12px_1fr_12px_1fr]">
                      <div className="px-5 py-4 text-sm font-semibold text-text-primary border-b border-border-subtle">Agent 协议支持</div>
                      <div className="border-b border-border-subtle" />
                      <div className="bg-[#fbeede] px-5 py-4 text-sm font-semibold leading-6 text-text-primary transition-colors duration-200 group-hover:bg-[#f7e4cc] dark:bg-[#221612]/85 dark:group-hover:bg-[#2e1d17]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>完整</span>
                        <span className="ml-1 text-xs font-medium text-[#9a3b25]/85 transition-colors duration-200 group-hover:text-[#9a3b25] dark:text-[#ff9b7c]/85 dark:group-hover:text-[#ff9b7c]">
                          （
                          1:1 兼容官方工具和 Beta Features
                          ）
                        </span>
                      </div>
                      <div className="border-b border-[#e8d5be] dark:border-[#3d2920]/60" />
                      <div className="bg-white px-5 py-4 text-sm leading-6 text-text-tertiary transition-colors duration-200 group-hover:bg-[#fafafa] group-hover:text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>不完整</span>
                      </div>
                    </div>
                    <div className="group grid grid-cols-[160px_12px_1fr_12px_1fr]">
                      <div className="px-5 py-4 text-sm font-semibold text-text-primary border-b border-border-subtle">新模型上架速度</div>
                      <div className="border-b border-border-subtle" />
                      <div className="bg-[#fbeede] px-5 py-4 text-sm font-semibold leading-6 text-text-primary transition-colors duration-200 group-hover:bg-[#f7e4cc] dark:bg-[#221612]/85 dark:group-hover:bg-[#2e1d17]/85 border-b border-[#e8d5be] dark:border-[#3d2920]/60">
                        <span>小时级</span>
                        <span className="ml-1 text-xs font-medium text-[#9a3b25]/85 transition-colors duration-200 group-hover:text-[#9a3b25] dark:text-[#ff9b7c]/85 dark:group-hover:text-[#ff9b7c]">
                          （
                          GPT / Claude / Gemini 等原厂 KA 级支持
                          ）
                        </span>
                      </div>
                      <div className="border-b border-[#e8d5be] dark:border-[#3d2920]/60" />
                      <div className="bg-white px-5 py-4 text-sm leading-6 text-text-tertiary transition-colors duration-200 group-hover:bg-[#fafafa] group-hover:text-text-secondary dark:bg-[#181614] border-b border-border-subtle">
                        <span>慢</span>
                      </div>
                    </div>
                    <div className="group grid grid-cols-[160px_12px_1fr_12px_1fr]">
                      <div className="px-5 py-4 text-sm font-semibold text-text-primary">实际花销</div>
                      <div className="" />
                      <div className="bg-[#fbeede] px-5 py-4 text-sm font-semibold leading-6 text-text-primary transition-colors duration-200 group-hover:bg-[#f7e4cc] dark:bg-[#221612]/85 dark:group-hover:bg-[#2e1d17]/85 rounded-b-2xl">
                        <span>低</span>
                      </div>
                      <div className="" />
                      <div className="bg-white px-5 py-4 text-sm leading-6 text-text-tertiary transition-colors duration-200 group-hover:bg-[#fafafa] group-hover:text-text-secondary dark:bg-[#181614] rounded-b-2xl">
                        <span>高</span>
                        <span className="ml-1 text-xs text-text-tertiary/75 transition-colors duration-200 group-hover:text-text-tertiary">
                          （
                          Cache 率和稳定性差会大幅增加 Tokens 消耗
                          ）
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </main>
            <section className="about-cta">
              <h2>三步接入，立即开始</h2>
              <div className="about-cta-row">
                <a className="about-primary" href="/dashboard?tab=api-keys">
                  <span>
                    <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-key-round h-4 w-4">
                      <path d="M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z" />
                      <circle cx="16.5" cy="7.5" r=".5" fill="currentColor" />
                    </svg>
                  </span>
                  获取 API Key
                </a>
                <a className="about-secondary" href="/models">查看定价</a>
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

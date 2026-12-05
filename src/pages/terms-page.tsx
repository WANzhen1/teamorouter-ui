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
          <nav className="top-nav-links" aria-label="Primary navigation">
            <button type="button" className="top-nav-link">Pricing</button>
            <a className="top-nav-link" href="/models">Models</a>
            <div>
              <div className="top-nav-create" data-nav-group="true">
                <button type="button" className="top-nav-link" data-nav-trigger="true" aria-expanded="false" aria-controls="_R_si9n9tb_">
                  Playground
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
                      <b>Text & image</b>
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
                        Video
                        <span className="top-nav-new">New</span>
                      </b>
                    </span>
                  </a>
                </div>
              </div>
            </div>
            <a className="top-nav-link" href="/docs/quickstart">API docs</a>
            <a className="top-nav-link" href="/enterprise">Enterprise</a>
            <button type="button" className="top-nav-link">Dashboard</button>
          </nav>
          <div className="top-nav-actions">
            <a className="top-nav-lang" data-pelican-entry="true" data-unread="false" title="Pelican benchmark" aria-label="Pelican benchmark" href="/pelican-benchmark">
              <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <g stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M8 4C10 5.2 12 4.7 13.6 7.2L23 22.2C19.4 22.5 16.2 20.3 13.1 15.8" />
                  <path d="M15 9.5C14.2 11.5 12.8 12.4 11.4 12.6L13.1 15.8M13 12.1L23 22.2" />
                  <path d="M9.4 17.1C4.3 13.5 4.4 8.3 8 4" />
                </g>
                <circle cx="11.7" cy="9.6" r="0.85" fill="currentColor" />
              </svg>
            </a>
            <button type="button" className="top-nav-lang announcement-center_bell__4Y26h" data-unread="false" aria-haspopup="dialog" aria-expanded="false" aria-label="Announcements">
              <BellIcon />
            </button>
            <div className="top-nav-lang-wrap">
              <button type="button" className="top-nav-lang" aria-haspopup="listbox" aria-expanded="false" aria-label="Language">
                <GlobeIcon />
              </button>
              <div className="top-nav-lang-menu" role="listbox" aria-label="Language">
                <button type="button" role="option" aria-selected="true" className="top-nav-lang-opt is-on">
                  English
                  <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-check ck" aria-hidden="true">
                    <path d="M20 6 9 17l-5-5" />
                  </svg>
                </button>
                <button type="button" role="option" aria-selected="false" className="top-nav-lang-opt">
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
            <button type="button" className="top-nav-menu-button" aria-label="Open menu">
              <svg xmlns="http://www.w3.org/2000/svg" width={24} height={24} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="lucide lucide-menu h-[23px] w-[23px] max-[640px]:h-[22px] max-[640px]:w-[22px]">
                <line x1="4" x2="20" y1="12" y2="12" />
                <line x1="4" x2="20" y1="6" y2="6" />
                <line x1="4" x2="20" y1="18" y2="18" />
              </svg>
            </button>
            <a className="top-nav-download relative mr-2 hidden h-9 flex-none items-center justify-center whitespace-nowrap border border-text-primary px-4 text-sm font-medium text-text-primary transition-colors duration-150 hover:bg-hover min-[1241px]:inline-flex" href="/download">
              Download Teamo
              <span className="pointer-events-none absolute -right-2 -top-2 whitespace-nowrap bg-text-primary px-1.5 py-0.5 text-[10px] font-semibold leading-[1.4] tracking-[0.02em] text-text-inverse">One-click setup</span>
            </a>
            <span className="top-nav-auth-skeleton hidden min-[1241px]:inline-flex" aria-hidden="true" />
          </div>
        </div>
      </header>
      <main className="pt-[76px] max-[640px]:pt-[60px]">
        <div className="animate-page-enter">
          <main className="container max-w-3xl py-16">
            <span className="text-xs font-semibold uppercase tracking-[0.18em] text-text-tertiary">Legal</span>
            <div className="docs-body mt-3">
              <h1>TeamoRouter Terms of Service</h1>
              <p>
                <strong>Effective date: July 14, 2026</strong>
              </p>
              <p>
                <strong>Last updated: November 25, 2026</strong>
              </p>
              <p>
                {"These Terms of Service (\"Terms\") are a binding agreement between you and"}
                <strong>Teamo HK Limited</strong>
                {"(\"Teamo\", \"we\", \"us\"), the operator of teamorouter.com, api.teamorouter.com, and the Teamo desktop client (together, the \"Service\"). By creating an account or using the Service, you agree to these Terms."}
              </p>
              <h2>1. Eligibility and accounts</h2>
              <p>{"You must be at least 18 years old (or the age of majority where you live) to use the Service. If you use the Service on behalf of a company or other organization, you represent that you are authorized to bind that organization, and \"you\" refers to it."}</p>
              <p>You are responsible for the accuracy of your account information and for keeping your login credentials and API keys confidential. All usage that occurs under your account or API keys is attributed to you. If you believe a key has been compromised, revoke it in the dashboard and contact us immediately. We may suspend keys or accounts when we detect suspected abuse or compromise.</p>
              <h2>2. The Service</h2>
              <p>TeamoRouter is a routing, metering, and billing layer for large language models operated by third parties (including Anthropic, OpenAI, Google, DeepSeek, and Zhipu, among others). We route your API requests to official provider APIs or authorized distribution channels, monitor channel quality, and bill your usage against your prepaid balance.</p>
              <p>
                We are
                <strong>not</strong>
                the provider of the underlying models. Model availability, capabilities, context limits, pricing, and discounts depend on upstream providers and market conditions and
                <strong>may change at any time without notice</strong>
                . The price and discount applied to a request are those in effect at the time the request is processed, as shown in the live pricing catalog.
              </p>
              <p>Enterprise plans, SLAs, and invoicing terms may be governed by a separate written agreement, which prevails over these Terms to the extent of any conflict.</p>
              <h2>3. Credits, payments, and refunds</h2>
              <p>
                The Service is prepaid. Your wallet balance is denominated in
                <strong>US dollars (USD)</strong>
                . You can purchase credits through the payment methods shown in the product. Payments may be collected on our behalf by our affiliated companies, so the entity named on your payment receipt may differ from us. We do not store full payment card numbers. Where a payment page displays a local-currency price, that is a presentment convenience; your wallet is credited with the USD amount shown at purchase.
              </p>
              <p>
                Minimum purchase amounts are shown in the product. Purchased credits do not expire.
                <strong>Promotional or bonus credits</strong>
                (for example first-purchase bonuses or referral rewards) have no cash value, are non-refundable, may be subject to additional campaign rules, and may expire or be withdrawn if obtained in violation of campaign rules.
              </p>
              <p>
                <strong>Referral program.</strong>
                If you take part in our referral program, you must promote the Service in your own name. You may not present yourself as official TeamoRouter; use the TeamoRouter name or logo as a website title, domain, store name, or account name; build websites or landing pages that imitate our official site; buy ads on TeamoRouter brand terms in search engines, app stores, or social platforms; or publish prices, discounts, bonuses, or features that differ from our official site. If you break these rules, we may freeze or cancel the related referral rewards, reject withdrawal requests, remove you from the referral program, and recover rewards already paid out.
              </p>
              <p>
                Credits consumed by completed API requests are non-refundable. If you would like a refund of unused purchased credits, contact us at
                <a href="mailto:feedback@floatmiracle.com">feedback@floatmiracle.com</a>
                ; approved refunds are issued to the original payment method and may be reduced by non-refundable payment-processing fees. Cryptocurrency payments are never refundable. You are responsible for any taxes applicable to your purchases.
              </p>
              <h2>4. Acceptable use</h2>
              <p>You agree to:</p>
              <ul>
                <li>use the Service only in compliance with applicable laws, including export-control and sanctions laws;</li>
                <li>comply with the usage policies of the upstream model providers whose models you access through the Service (including the Anthropic Usage Policy, OpenAI Usage Policies, and Google's Generative AI Prohibited Use Policy);</li>
                <li>not attempt to probe, disrupt, or circumvent the Service's security, rate limits, metering, or billing;</li>
                <li>not resell, sublicense, or provide the Service to third parties as a competing offering without our prior written consent (internal use within your organization, including via enterprise orgs and shared API keys you control, is permitted);</li>
                <li>not use the Service to infringe the rights of others or to develop, train, or improve a competing foundation model where prohibited by the upstream provider's terms.</li>
              </ul>
              <p>We may throttle, suspend, or terminate access that violates this section.</p>
              <h2>5. Model outputs</h2>
              <p>Outputs are generated by third-party models. We do not review them and make no guarantee that they are accurate, complete, or fit for any purpose. You are responsible for evaluating outputs before relying on them. Your rights in inputs and outputs are governed by the applicable upstream provider's terms. We do not use your API inputs or outputs to train models.</p>
              <h2>6. Availability, suspension, and termination</h2>
              <p>We aim to keep the Service highly available and route around degraded channels, but the Service is provided without a general uptime guarantee (enterprise SLAs are agreed separately). We may modify or discontinue features with reasonable notice where practicable.</p>
              <p>We may suspend or terminate your access for material breach of these Terms, fraud or abuse, non-payment, or where required by law. You may stop using the Service and close your account at any time. On termination without cause by us, we will refund your unused purchased credits; on termination for fraud or material breach, unused promotional credits are forfeited and refunds of purchased credits are at our reasonable discretion.</p>
              <h2>7. Disclaimers</h2>
              <p>{"The Service is provided \"as is\" and \"as available\". To the maximum extent permitted by law, we disclaim all warranties, express or implied, including merchantability, fitness for a particular purpose, and non-infringement. We do not warrant that the Service or any model will be uninterrupted, error-free, or continue to be available."}</p>
              <h2>8. Limitation of liability</h2>
              <p>To the maximum extent permitted by law, neither party is liable for indirect, incidental, special, consequential, or punitive damages, or loss of profits, data, or goodwill. Our total aggregate liability arising out of or relating to the Service is limited to the amounts you paid us in the 12 months before the event giving rise to liability. Nothing in these Terms limits liability that cannot be limited by law.</p>
              <h2>9. Indemnification</h2>
              <p>You will defend and indemnify us against third-party claims arising from your content, your use of the Service in violation of these Terms or upstream provider policies, or your violation of law.</p>
              <h2>10. Changes to these Terms</h2>
              <p>We may update these Terms from time to time. Material changes will be announced on the website or by email before they take effect. Continued use of the Service after the effective date constitutes acceptance.</p>
              <h2>11. Miscellaneous</h2>
              <p>If any provision is unenforceable, the remainder stays in effect. Our failure to enforce a provision is not a waiver. You may not assign these Terms without our consent; we may assign them to an affiliate or in connection with a merger or sale. These Terms and any separate enterprise agreement are the entire agreement between us regarding the Service.</p>
              <h2>12. Contact</h2>
              <p>
                Teamo HK Limited
                <br />
                Unit 1005, 10th Floor, Ocean Building, No. 80 Shanghai Street, Kowloon, Hong Kong
                <br />
                Email:
                <a href="mailto:feedback@floatmiracle.com">feedback@floatmiracle.com</a>
              </p>
            </div>
          </main>
          $?
          <template id="B:1" />
          /$
        </div>
      </main>
      <footer className="site-foot site-foot--app" aria-label="Footer">
        <div className="foot-top">
          <div className="fc fc-brand">
            <span className="b">
              <svg viewBox="0 0 15 16" fill="none" xmlns="http://www.w3.org/2000/svg" aria-label="TeamoRouter">
                <path d="M5.33763 0.29401C2.34677 1.10135 0.255046 3.26649 0.016514 5.78024C-0.0935788 6.97292 0.346789 7.83531 1.33763 8.42245C1.99816 8.80777 2.2367 8.84445 3.6312 8.75274C5.30091 8.64263 5.48441 8.69767 5.81466 9.33988C5.99816 9.68849 5.96145 10.0004 5.53945 11.2298C5.09909 12.5142 5.06238 12.7711 5.26424 13.4133C5.79634 15.1931 8.32845 15.6151 9.57613 14.1289C10.3468 13.2298 10.2367 12.2573 9.11741 9.87199C8.08991 7.7252 7.85138 6.5876 8.21834 5.70685C8.67706 4.62427 10.1083 4.27567 10.8972 5.06467C11.5395 5.70685 11.411 6.25731 10.567 6.67935C9.09909 7.39492 10.0165 8.25731 11.8697 7.9087C13.6679 7.57842 14.5486 6.53256 14.3835 4.9362C14.0165 1.44999 9.55781 -0.843605 5.33763 0.29401ZM7.59449 3.06467L8.36513 3.83531L7.39266 4.86281L6.42016 5.89035L6.03488 5.28485C5.83302 4.95456 5.42934 4.5142 5.11741 4.27567L4.56699 3.87199L5.37431 3.1197C5.81466 2.71602 6.2367 2.18392 6.31009 1.9821C6.43852 1.57842 6.43852 1.57842 6.64038 1.94538C6.75045 2.14724 7.19081 2.66099 7.59449 3.06467ZM4.56699 7.13806L3.92477 7.81695L3.31927 7.15638L2.71377 6.49585L3.31927 5.85363L3.90641 5.1931L4.54863 5.83531L5.19081 6.45913L4.56699 7.13806Z" fill="currentColor" />
              </svg>
              TeamoRouter
            </span>
            <p className="foot-tag">The native billing and routing layer built for developers.</p>
            <div className="fc-touch">
              <span className="fc-k">
                <i aria-hidden="true" />
                STAY IN TOUCH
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
            <nav className="foot-cols" aria-label="Footer navigation">
              <div className="foot-col">
                <h4>Product</h4>
                <a href="/models">
                  <span>Models</span>
                </a>
                <a href="/free-models">
                  <span>Free models</span>
                </a>
                <a href="/#pricing">
                  <span>Pricing</span>
                </a>
                <a href="/download">
                  <span>Download</span>
                </a>
                <a href="/rankings">
                  <span>Leaderboard</span>
                </a>
                <a href="/#en-live-discounts">
                  <span>Live discounts</span>
                </a>
                <a href="/dashboard">
                  <span>Dashboard</span>
                </a>
              </div>
              <div className="foot-col">
                <h4>Resources</h4>
                <a href="/docs/install-codex-desktop">
                  <span>Connect Harness</span>
                </a>
                <a href="/docs/api-integration">
                  <span>API docs</span>
                </a>
                <a href="/facts">
                  <span>FAQ</span>
                </a>
              </div>
              <div className="foot-col">
                <h4>Company</h4>
                <a href="/about">
                  <span>About</span>
                </a>
                <a href="/blogs">
                  <span>Blog</span>
                </a>
                <a href="/enterprise">
                  <span>Enterprise</span>
                </a>
                <a href="/privacy">
                  <span>Privacy</span>
                </a>
                <a href="/terms">
                  <span>Terms of service</span>
                </a>
              </div>
            </nav>
            <div className="foot-models">
              <h4>Popular models</h4>
              <a href="/models/gemini-4-neon">Gemini 4 Neon</a>
              <a href="/models/gemini-4-carbon">Gemini 4 Carbon</a>
              <a href="/models/claude-fable-5-2">Claude Fable 5.2</a>
              <a href="/models/claude-opus-5-5">Claude Opus 5.5</a>
              <a href="/models/gpt-6.2-sol">GPT-6.2 Sol</a>
              <a href="/models/gpt-6.2-astra">GPT-6.2 Astra</a>
              <a href="/models/deepseek-flash-1017">DeepSeek V4.1 Flash 1017</a>
            </div>
            <div className="fc-endrow">
              <span className="fc-copy">© 2026 Teamo HK Limited. All rights reserved.</span>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}

import { useState } from 'react'
import { CodeLines, codeFor, LANG_FILE, type Lang } from './quickstart-code'
import {
  QsxDocsIcon,
  QsxArrowA,
  QsxDownloadIcon,
  QsxArrowB,
  ModelSelCaret,
  ModelOptCheck,
  CodeCopyIcon,
  CodeCopiedIcon,
  QsxLinkOpenClaw,
  QsxLinkArrow,
  QsxLinkWorkBuddy
} from '@/components/icons'

export function Quickstart() {
  const [qs, setQs] = useState('api')
  const [lang, setLang] = useState<Lang>('python')
  const [model, setModel] = useState('gpt-6.2-astra')
  const [modelLabel, setModelLabel] = useState('GPT-5.6 Sol')
  const [modelOpen, setModelOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  const lines = codeFor(lang, model)

  async function copy() {
    try {
      await navigator.clipboard.writeText(
        lines.map((t) => t.map((x) => x.v).join('')).join('\n'),
      )
      setCopied(true)
      setTimeout(() => setCopied(false), 1600)
    } catch {
      setCopied(false)
    }
  }

  return (
      <section aria-label="快速开始" className="agents" id="quickstart">
        <div className="sec-head">
          <h2 className="sec-title">
            <span>快速开始</span>
          </h2>
          <p className="sec-sub">
            <span>100% 协议兼容，只改一行 Base URL，即可接入生产环境；</span>
            <br />
            <span>只需下载 Teamo 客户端，即可一键接入 Codex/CC。</span>
          </p>
        </div>
        <div className="qsx">
          <aside className="qsx-side">
            <p className="qsx-also">同样适用于 Codex、Claude Desktop、OpenClaw、CC-Switch，以及任何兼容 OpenAI 协议的客户端。</p>
            <a className="qsx-card" href="/docs/api-integration">
              <span aria-hidden="true" className="qsx-ico">
                <QsxDocsIcon />
              </span>
              <span className="qsx-tx">
                <b>查看 API 文档</b>
                <small>接入生产环境或 Agent Harness</small>
              </span>
              <span aria-hidden="true" className="qsx-act">
                <QsxArrowA />
              </span>
            </a>
            <a className="qsx-card" href="/download">
              <span aria-hidden="true" className="qsx-ico">
                <QsxDownloadIcon />
              </span>
              <span className="qsx-tx">
                <b className="qsx-dl-title">
                  <span>免 Key，一键接入</span>
                  <span className="qsx-agent-word" id="qsxAgentWord">Codex</span>
                </b>
                <small>下载 Teamo 客户端，自动完成配置（新手推荐）</small>
              </span>
              <span aria-hidden="true" className="qsx-act">
                <QsxArrowB />
              </span>
            </a>
          </aside>
          <div className="qsx-main">
            <div aria-label="接入方式" className="qsx-tabs" role="tablist">
              <button aria-selected={qs === "api"} className={qs === "api" ? "qsx-tab is-active" : "qsx-tab"} data-qs="api" role="tab" type="button" onClick={() => setQs("api")}>
                <span>API</span>
              </button>
              <button aria-selected={qs === "codex"} className={qs === "codex" ? "qsx-tab is-active" : "qsx-tab"} data-qs="codex" role="tab" type="button" onClick={() => setQs("codex")}>
                <span>Codex 客户端</span>
              </button>
              <button aria-selected={qs === "claude"} className={qs === "claude" ? "qsx-tab is-active" : "qsx-tab"} data-qs="claude" role="tab" type="button" onClick={() => setQs("claude")}>
                <span>Claude 客户端</span>
              </button>
              <button aria-selected={qs === "cli"} className={qs === "cli" ? "qsx-tab is-active" : "qsx-tab"} data-qs="cli" role="tab" type="button" onClick={() => setQs("cli")}>
                <span>命令行</span>
              </button>
              <button aria-selected={qs === "other"} className={qs === "other" ? "qsx-tab is-active" : "qsx-tab"} data-qs="other" role="tab" type="button" onClick={() => setQs("other")}>
                <span>其他</span>
              </button>
            </div>
            <div className="qsx-bar">
              <div className="qsx-langs" id="qsxLangs">
                <button className={lang === "python" ? "qsx-lang is-active" : "qsx-lang"} data-lang="python" type="button" onClick={() => setLang("python")}>Python</button>
                <button className={lang === "typescript" ? "qsx-lang is-active" : "qsx-lang"} data-lang="typescript" type="button" onClick={() => setLang("typescript")}>TypeScript</button>
                <button className={lang === "curl" ? "qsx-lang is-active" : "qsx-lang"} data-lang="curl" type="button" onClick={() => setLang("curl")}>curl</button>
                <button className={lang === "go" ? "qsx-lang is-active" : "qsx-lang"} data-lang="go" type="button" onClick={() => setLang("go")}>Go</button>
                <button className={lang === "java" ? "qsx-lang is-active" : "qsx-lang"} data-lang="java" type="button" onClick={() => setLang("java")}>Java</button>
                <button className={lang === "rust" ? "qsx-lang is-active" : "qsx-lang"} data-lang="rust" type="button" onClick={() => setLang("rust")}>Rust</button>
                <button className={lang === "php" ? "qsx-lang is-active" : "qsx-lang"} data-lang="php" type="button" onClick={() => setLang("php")}>PHP</button>
                <button className={lang === "ruby" ? "qsx-lang is-active" : "qsx-lang"} data-lang="ruby" type="button" onClick={() => setLang("ruby")}>Ruby</button>
              </div>
              <a className="qsx-docs-link" href="/docs/api-integration" id="qsxDocsLink">
                <span>查看 API 文档</span>
                <span aria-hidden="true" className="dl-arrow">↗</span>
              </a>
            </div>
            <div aria-label="命令行工具" className="qsx-subs" hidden id="qsxSubs" role="tablist">
              <button aria-selected="true" className="qsx-sub is-active" data-sub="claude-code" role="tab" type="button">Claude Code</button>
              <button aria-selected="false" className="qsx-sub" data-sub="codex-cli" role="tab" type="button">Codex CLI</button>
            </div>
            <div className="qsx-code" id="qsxCodeWrap">
              <header className="qsx-code-hd">
                <span aria-hidden="true" className="qsx-dots">
                  <i />
                  <i />
                  <i />
                </span>
                <span className="qsx-file" id="qsxFile">{LANG_FILE[lang]}</span>
                <span className="qsx-plats" hidden id="qsxPlats">
                  <button aria-pressed="true" className="qsx-plat is-active" data-plat="unix" type="button">macOS / Linux</button>
                  <button aria-pressed="false" className="qsx-plat" data-plat="win" type="button">Windows</button>
                </span>
                <div className="qsx-model" id="qsxModelWrap">
                  <button aria-expanded={modelOpen} aria-haspopup="listbox" className="qsx-msel" id="qsxModelBtn" type="button" onClick={() => setModelOpen((v) => !v)}>
                    <i className="m-dot" style={{ '--c': "#0b0a08" } as React.CSSProperties} />
                    <span className="m-cur">{modelLabel}</span>
                    <ModelSelCaret />
                  </button>
                  <div aria-label="选择模型" className="qsx-mpop" hidden={!modelOpen} id="qsxModelPop" role="listbox">
                    <button aria-selected={model === "gpt-5.6-sol"} className={model === "gpt-5.6-sol" ? "qsx-mopt is-active" : "qsx-mopt"} data-label="GPT-5.6 Sol" data-v="gpt-5.6-sol" role="option" type="button" onClick={() => { setModel("gpt-5.6-sol"); setModelLabel("GPT-5.6 Sol"); setModelOpen(false) }}>
                      <i className="m-dot" style={{ '--c': "#0b0a08" } as React.CSSProperties} />
                      <span className="m-n">GPT-5.6 Sol</span>
                      <small className="m-p">OpenAI</small>
                      <ModelOptCheck />
                    </button>
                    <button aria-selected={model === "claude-opus-5"} className={model === "claude-opus-5" ? "qsx-mopt is-active" : "qsx-mopt"} data-label="Claude Opus 5" data-v="claude-opus-5" role="option" type="button" onClick={() => { setModel("claude-opus-5"); setModelLabel("Claude Opus 5"); setModelOpen(false) }}>
                      <i className="m-dot" style={{ '--c': "#d97757" } as React.CSSProperties} />
                      <span className="m-n">Claude Opus 5</span>
                      <small className="m-p">Anthropic</small>
                      <ModelOptCheck />
                    </button>
                    <button aria-selected={model === "claude-sonnet-5"} className={model === "claude-sonnet-5" ? "qsx-mopt is-active" : "qsx-mopt"} data-label="Claude Sonnet 5" data-v="claude-sonnet-5" role="option" type="button" onClick={() => { setModel("claude-sonnet-5"); setModelLabel("Claude Sonnet 5"); setModelOpen(false) }}>
                      <i className="m-dot" style={{ '--c': "#d97757" } as React.CSSProperties} />
                      <span className="m-n">Claude Sonnet 5</span>
                      <small className="m-p">Anthropic</small>
                      <ModelOptCheck />
                    </button>
                    <button aria-selected={model === "gemini-3.1-pro"} className={model === "gemini-3.1-pro" ? "qsx-mopt is-active" : "qsx-mopt"} data-label="Gemini 3.1 Pro" data-v="gemini-3.1-pro" role="option" type="button" onClick={() => { setModel("gemini-3.1-pro"); setModelLabel("Gemini 3.1 Pro"); setModelOpen(false) }}>
                      <i className="m-dot" style={{ '--c': "#4285f4" } as React.CSSProperties} />
                      <span className="m-n">Gemini 3.1 Pro</span>
                      <small className="m-p">Google</small>
                      <ModelOptCheck />
                    </button>
                  </div>
                </div>
                <button className={copied ? "qsx-copy is-done" : "qsx-copy"} id="qsxCopy" type="button" onClick={copy}>
                  <span aria-hidden="true" className="c-i">
                    <CodeCopyIcon />
                  </span>
                  <span aria-hidden="true" className="c-k">
                    <CodeCopiedIcon />
                  </span>
                  <span className="c-t">复制</span>
                  <span className="c-d">已复制</span>
                </button>
              </header>
              <div className="qsx-body">
                <CodeLines lines={lines} />
              </div>
            </div>
            <div className="qsx-app" hidden id="qsxApp">
              <div className="qsx-app-tx">
                <h3 className="qsx-app-t" id="qsxAppT" />
                <p className="qsx-app-d" id="qsxAppD" />
                <a className="qsx-app-btn" href="/download">
                  <span>下载客户端</span>
                </a>
                <p className="qsx-app-pc">客户端仅支持桌面系统，请在 PC 端打开本页下载。</p>
              </div>
              <div className="qsx-app-shot">
                <img alt="Teamo 客户端" decoding="async" height={1360} id="qsxAppImg" loading="lazy" src="/home-baseten/public/qs-app-shot.compact.webp" width={1432} />
              </div>
            </div>
            <div className="qsx-links" hidden id="qsxLinks">
              <a className="qsx-link" href="/docs/install-openclaw">
                <span aria-hidden="true" className="qsx-link-ico">
                  <QsxLinkOpenClaw />
                </span>
                <span className="qsx-link-tx">
                  <b>OpenClaw</b>
                  <small>逐步接入教程</small>
                </span>
                <span aria-hidden="true" className="qsx-link-act">
                  <QsxLinkArrow />
                </span>
              </a>
              <a className="qsx-link" href="/docs/install-cc-switch">
                <span aria-hidden="true" className="qsx-link-ico">
                  <img alt="" decoding="async" loading="lazy" src="/home-baseten/public/cc-switch.webp" />
                </span>
                <span className="qsx-link-tx">
                  <b>CC-Switch</b>
                  <small>逐步接入教程</small>
                </span>
                <span aria-hidden="true" className="qsx-link-act">
                  <QsxLinkArrow />
                </span>
              </a>
              <a className="qsx-link" href="/docs/install-workbuddy">
                <span aria-hidden="true" className="qsx-link-ico">
                  <QsxLinkWorkBuddy />
                </span>
                <span className="qsx-link-tx">
                  <b>WorkBuddy</b>
                  <small>逐步接入教程</small>
                </span>
                <span aria-hidden="true" className="qsx-link-act">
                  <QsxLinkArrow />
                </span>
              </a>
            </div>
            <p className="qsx-foot" id="qsxFoot">把 Base URL 指向 TeamoRouter、填入你的 API Key，其余代码保持不变。</p>
          </div>
        </div>
      </section>
  )
}

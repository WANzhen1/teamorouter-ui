import {
  FootLogo,
  SocialX,
  SocialDiscord,
  SocialLinkedIn,
  SocialYoutube
} from '@/components/icons'

export function SiteFooter() {
  return (
      <footer aria-label="页脚" className="site-foot">
        <div className="foot-top">
          <div className="fc fc-brand">
            <span className="b">
              <FootLogo />
               TeamoRouter 
            </span>
            <p className="foot-tag">为企业和专业人士打造的 Agentic LLM 统一网关</p>
            <div className="fc-touch">
              <span className="fc-k">
                <i aria-hidden="true" />
                <span>联系我们</span>
              </span>
              <span className="fc-soc">
                <a aria-label="X" href="https://x.com/teamo_agent" rel="noreferrer" target="_blank">
                  <SocialX />
                </a>
                <a aria-label="Discord" href="https://discord.gg/hCGUu6ZsBg" rel="noreferrer" target="_blank">
                  <SocialDiscord />
                </a>
                <a aria-label="LinkedIn" href="https://www.linkedin.com/company/teamoteam/posts/?feedView=all" rel="noreferrer" target="_blank">
                  <SocialLinkedIn />
                </a>
                <a aria-label="Youtube" href="https://www.youtube.com/@Teamo-Agent" rel="noreferrer" target="_blank">
                  <SocialYoutube />
                </a>
              </span>
            </div>
          </div>
          <div className="fc fc-links">
            <nav aria-label="页脚导航" className="foot-cols foot-cols--solutions">
              <div className="foot-col">
                <h4>产品</h4>
                <a href="#pricing">
                  <span>定价</span>
                </a>
                <a href="/download">
                  <span>下载客户端</span>
                </a>
                <a href="/rankings">
                  <span>模型排行榜</span>
                </a>
                <a href="/free-models">
                  <span>免费模型</span>
                </a>
                <a href="#live">
                  <span>实时折扣</span>
                </a>
                <a href="/playground">
                  <span>训练场</span>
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
  )
}

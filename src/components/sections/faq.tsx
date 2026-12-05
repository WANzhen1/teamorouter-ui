import { useState } from 'react'

const ITEMS = [
  {
    q: 'TeamoRouter 是做什么的？',
    a: 'TeamoRouter 是统一的多模型 API 平台。可以提供 Claude、GPT、Gemini 等主流对话、生图与视频模型服务，自动完成多渠道路由调度与统一结算，无需逐家注册和重复充值。',
  },
  {
    q: '兼容哪些主流模型协议？',
    a: '同时兼容 OpenAI、Anthropic 及 Google 等原生协议，可直接配合官方 SDK、Claude Code、Codex、OpenCode 等主流开发工具使用，无需改动业务代码。',
  },
  {
    q: '价格比官方低这么多，模型效果会打折吗？',
    a: '不会。TeamoRouter 提供与官方一致的原版模型能力，绝不降级替换，您可随时通过「鹈鹕测智」查看各模型实测表现。价格优势源于规模化资源采购与智能调度带来的综合成本下降，各模型折扣随上游成本实时更新，具体以上方价格表为准。',
  },
  {
    q: '我的数据会被拿去训练模型吗？',
    a: 'TeamoRouter 平台本身绝不将用户数据用于模型训练或对外出售。上游推理环节遵循您所选模型厂商各自的 API 隐私政策（部分厂商可能存在不同约定）；如业务对数据零留存有严格合规要求，欢迎联系我们获取企业级专属方案。',
  },
  {
    q: '额度会过期吗？',
    a: '不会过期。采用按量付费模式，无需订阅套餐，余额长期有效，随用随充。',
  },
]

export function Faq() {
  const [open, setOpen] = useState<number | null>(0)

  return (
    <section aria-label="常见问题" className="faq" id="faq">
      <div className="sec-head">
        <h2 className="sec-title">
          <span>常见问题</span>
        </h2>
      </div>

      <div className="faq-list">
        {ITEMS.map((item, i) => {
          const isOpen = open === i
          return (
            <div className={isOpen ? 'faq-item is-open' : 'faq-item'} key={item.q}>
              <button
                aria-controls={`faqA${i + 1}`}
                aria-expanded={isOpen}
                className="faq-q"
                type="button"
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m6 9 6 6 6-6" />
                </svg>
              </button>
              <div className="faq-a" id={`faqA${i + 1}`} role="region">
                <p>{item.a}</p>
              </div>
            </div>
          )
        })}
      </div>
    </section>
  )
}

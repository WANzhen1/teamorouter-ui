import {
  DuoIntegrity,
  DuoPrivacy,
  DuoTracking,
  DuoBidding,
  DuoScale,
  DuoSubsidy
} from '@/components/icons'

export function Duo() {
  return (
      <section aria-label="可信赖的路由层与低价来源" className="duo">
        <div className="duo-col">
          <header className="duo-head">
            <h2>为什么选 TeamoRouter？</h2>
            <p>可低成本稳定运行 Agent Harness 任务，模型表现与成本控制稳定、可审计。</p>
          </header>
          <article className="duo-card">
            <span aria-hidden="true" className="duo-ico">
              <DuoIntegrity />
            </span>
            <span className="duo-tx">
              <b>模型不降级</b>
              <span>模型请求直达已验证上游，绝不静默替换或降级，支持请求级真伪验证。</span>
            </span>
          </article>
          <article className="duo-card">
            <span aria-hidden="true" className="duo-ico">
              <DuoPrivacy />
            </span>
            <span className="duo-tx">
              <b>数据隐私</b>
              <span>Prompt 与结果只用于路由、计量、计费与技术支持，绝不训练、绝不出售。</span>
            </span>
          </article>
          <article className="duo-card">
            <span aria-hidden="true" className="duo-ico">
              <DuoTracking />
            </span>
            <span className="duo-tx">
              <b>消费可追踪</b>
              <span>可控制团队预算与路由策略，账单逐条可查，企业客户 1 对 1 服务。</span>
            </span>
          </article>
        </div>
        <div className="duo-col">
          <header className="duo-head">
            <h2>这个价格是怎么做到的？</h2>
            <p>一个账户，一张账单。上游供应商由我们逐家验。</p>
          </header>
          <article className="duo-card">
            <span aria-hidden="true" className="duo-ico">
              <DuoBidding />
            </span>
            <span className="duo-tx">
              <b>供应商竞价网络</b>
              <span>海量模型供应商入驻，平台严苛把关质量，帮您打掉信息差。</span>
            </span>
          </article>
          <article className="duo-card">
            <span aria-hidden="true" className="duo-ico">
              <DuoScale />
            </span>
            <span className="duo-tx">
              <b>规模化采购</b>
              <span>与已验证的供应商签企业级用量承诺，确保拿到市场最低价。</span>
            </span>
          </article>
          <article className="duo-card">
            <span aria-hidden="true" className="duo-ico">
              <DuoSubsidy />
            </span>
            <span className="duo-tx">
              <b>TeamoRouter平台补贴</b>
              <span>多家头部基金押注，回馈用户，大额补贴进行中。</span>
            </span>
          </article>
        </div>
      </section>
  )
}

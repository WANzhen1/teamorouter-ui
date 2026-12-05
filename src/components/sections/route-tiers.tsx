import { RouteDecision } from './route-decision'

export function RouteTiers() {
  return (
      <section aria-label="路由方案" className="route-tiers">
        <div className="tier">
          <div className="tier-media">
            <img alt="" decoding="async" height={642} loading="lazy" src="/home-baseten/public/tiers/bg-curated.compact.webp" width={963} />
            <span aria-hidden="true" className="tier-ico">
              <img alt="" decoding="async" loading="lazy" src="/home-baseten/public/tiers/ico-curated.webp" />
            </span>
          </div>
          <div className="tier-body">
            <h3 className="tier-t">生产级路由算法</h3>
            <p className="tier-d">严格保障效率，通过多级容灾和效率敏感的路由策略优先保障服务质量，响应稳稳接住、始终丝滑，价格随上游成本波动，实际费用以请求时的计费结果为准。</p>
            <ul className="tier-specs">
              <li>
                <span className="ts-k">价格</span>
                <span className="ts-v">低至官方原价1折</span>
              </li>
              <li>
                <span className="ts-k">延迟</span>
                <span className="ts-v">始终丝滑，媲美原厂直连</span>
              </li>
              <li>
                <span className="ts-k">适用</span>
                <span className="ts-v">效率敏感的场景，如生产环境/在线业务、企业办公/产品研发团队使用等</span>
              </li>
              <li>
                <span className="ts-k">保障</span>
                <span className="ts-v">多级容灾，最大化使用效率</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="tier-graph" id="route-decision-graph">
        <RouteDecision />
      </div>
      </section>
  )
}

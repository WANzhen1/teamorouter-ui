
export function Features() {
  return (
      <section aria-label="核心能力" className="features" id="features">
        <div className="sec-head">
          <h2 className="sec-title">
            <span>一个敢用于生产环境的路由层</span>
          </h2>
          <p className="sec-sub">三项核心指标均来自生产环境实测，与首页实时数据同源可查证。</p>
        </div>
        <div className="metric-cards">
          <article className="mc-card mc-a">
            <span aria-hidden="true" className="mc-ico">
              <img alt="" decoding="async" loading="lazy" src="/home-baseten/public/slices/key.webp" />
            </span>
            <span className="mc-tag">
              <i aria-hidden="true" />
              <span>价格 · PRICE</span>
            </span>
            <span className="mc-num">
              <span>1</span>
              <small>折</small>
            </span>
            <p className="mc-attr">2000+ 供应商实时竞价 & 质量监控，让每次请求打出极致折扣——全模型实时竞价数据首页透明可见。</p>
          </article>
          <article className="mc-card mc-b">
            <span aria-hidden="true" className="mc-ico">
              <img alt="" decoding="async" loading="lazy" src="/home-baseten/public/slices/router.webp" />
            </span>
            <span className="mc-tag">
              <i aria-hidden="true" />
              <span>延迟 · FIRST TOKEN</span>
            </span>
            <span className="mc-num">
              2.4
              <small>s</small>
            </span>
            <p className="mc-attr">请求延迟、推理速度打平官方——来自全网生产流量实测，慢速渠道分钟级封禁，实时数据首页可见。</p>
          </article>
          <article className="mc-card mc-c">
            <span aria-hidden="true" className="mc-ico">
              <img alt="" decoding="async" loading="lazy" src="/home-baseten/public/slices/shield-check.webp" />
            </span>
            <span className="mc-tag">
              <i aria-hidden="true" />
              <span>可用性 · UPTIME</span>
            </span>
            <span className="mc-num">
              99.98
              <small>%</small>
            </span>
            <p className="mc-attr">独家 Harness Routing 技术，生产级 SLA + Cache 率保障：多通道故障自动切换、7x24 服务不中断。</p>
          </article>
        </div>
      </section>
  )
}

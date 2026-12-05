import { BuyKnobIcon } from '@/components/icons'

function BuyHook() {
  return (
      <section aria-label="按量付费" className="buy buy-hook" id="buyhook">
        <div className="buy-inner">
          <h2 className="buy-title">
            <span>按量付费，</span>
            <span className="grad">用多少付多少</span>
          </h2>
          <p className="buy-sub">你的账户统一按美元计费，按模型自动计价，无月费、无订阅。</p>
          <div className="buy-actions">
            <a className="btn btn-primary btn-lg" data-buy-modal="" href="/dashboard?tab=balance&topup=1">
              <span className="knob">
                <BuyKnobIcon />
              </span>
              <span>购买额度</span>
            </a>
            <a className="btn btn-ghost btn-lg-ghost" href="#quickstart">
              <span>快速接入</span>
            </a>
          </div>
          <p className="buy-trust">美元计费 · 无最低消费 · 随时充值 · 支持支付宝 · USDT 付款</p>
        </div>
      </section>
  )
}

function BuyCta() {
  return (
      <section aria-label="购买" className="buy">
        <div className="buy-inner">
          <h2 className="buy-title">
            <span>每一份 token 都</span>
            <span className="grad">更划算</span>
          </h2>
          <p className="buy-sub">现在充值，让每一次调用都跑在更低的成本上。美元余额持续保留在你的账户中，随用随扣。</p>
          <div className="buy-actions">
            <a className="btn btn-primary btn-lg" data-buy-modal="" href="/dashboard?tab=balance&topup=1">
              <span className="knob">
                <BuyKnobIcon />
              </span>
              <span>购买</span>
            </a>
          </div>
          <p className="buy-trust">美元计费 · 无最低消费 · 随时充值 · 支持支付宝 · USDT 付款</p>
        </div>
      </section>
  )
}

export { BuyHook, BuyCta }

import { useState } from 'react'
import { VendorDeepseek } from '@/components/icons'

const SCENES = [
  {
    key: 'availability',
    label: '可用性',
    question: '上游是否正在经历故障？',
    icon: (
      <path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z" />
    ),
  },
  {
    key: 'cost',
    label: '成本',
    question: '哪条线路的实时折扣最低？',
    icon: (
      <path d="M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z" />
    ),
  },
  {
    key: 'latency',
    label: '延迟',
    question: '哪条线路的首字延迟最短？',
    icon: (
      <>
        <path d="m12 14 4-4" />
        <path d="M3.34 19a10 10 0 1 1 17.32 0" />
      </>
    ),
  },
]

export function RouteDecision() {
  const [scene, setScene] = useState(0)
  const s = SCENES[scene]

  return (
    <div className="rdg" data-phase="connecting" data-peek="none">
      <div className="rdg-box">
        <div className="rdg-tabs" role="tablist" aria-label="路由决策场景">
          {SCENES.map((item, i) => (
            <button
              key={item.key}
              type="button"
              role="tab"
              aria-selected={i === scene}
              className="rdg-tab"
              onClick={() => setScene(i)}
            >
              <svg
                className="rdg-tab-ico"
                viewBox="0 0 24 24"
                width="24"
                height="24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                {item.icon}
              </svg>
              {item.label}
              <span className="rdg-tab-progress" data-run={i === scene} aria-hidden="true" />
            </button>
          ))}
        </div>

        <div className="rdg-canvas" role="tabpanel" aria-live="polite">
          <div className="rdg-app" aria-hidden="true">
            <span className="rdg-app-dots">
              <i />
              <i />
              <i />
            </span>
            <span className="rdg-app-title">App</span>
            <span className="rdg-bar rdg-bar-m" />
            <span className="rdg-bar rdg-bar-s" />
            <span className="rdg-bar rdg-bar-block" />
            <span className="rdg-bar rdg-bar-m" />
            <span className="rdg-bar rdg-bar-s" />
          </div>

          <div className="rdg-flow">
            <span className="rdg-link" aria-hidden="true" />
            <p className="rdg-question">{s.question}</p>

            <svg
              className="rdg-edge"
              viewBox="0 0 190 208"
              preserveAspectRatio="xMidYMid meet"
              fill="none"
              aria-hidden="true"
            >
              <defs>
                <linearGradient id="rdg-g-live" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#14110f" stopOpacity="0.3" />
                  <stop offset="0.55" stopColor="#14110f" stopOpacity="0.85" />
                  <stop offset="1" stopColor="#14110f" />
                </linearGradient>
                <linearGradient id="rdg-g-dim" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0" stopColor="#14110f" stopOpacity="0.45" />
                  <stop offset="1" stopColor="#14110f" stopOpacity="0.6" />
                </linearGradient>
              </defs>
              <path className="rdg-edge-dim" d="M0 104 C64 104 56 36 124 36 H190" />
              <path className="rdg-edge-live rdg-edge-draw" d="M0 104 C64 104 56 172 124 172 H190" />
            </svg>

            <svg className="rdg-fan" viewBox="0 0 320 64" preserveAspectRatio="none" fill="none" aria-hidden="true">
              <path className="rdg-fan-dim" d="M160 0 C160 36 104 30 80 64" />
              <path className="rdg-fan-live rdg-fan-draw" pathLength="100" d="M160 0 C160 36 216 30 240 64" />
            </svg>

            <div className="rdg-cards" data-chosen-top="false">
              <div className="rdg-row">
                <span className="rdg-tag rdg-tag-off">首选</span>
                <div className="rdg-card rdg-card-off" tabIndex={0}>
                  <span className="rdg-mark" aria-hidden="true" style={{ width: 22, height: 22 }}>
                    <VendorDeepseek />
                  </span>
                  <span className="rdg-id">
                    <span className="rdg-model">DeepSeek V4 Pro</span>
                    <span className="rdg-via">
                      <span className="rdg-mark" aria-hidden="true" style={{ width: 13, height: 13 }}>
                        <VendorDeepseek />
                      </span>
                      深度求索
                    </span>
                  </span>
                  <span className="rdg-metric rdg-metric-warn">故障</span>
                  <span className="rdg-sr">（未采用的通道）</span>
                </div>
              </div>
              <div className="rdg-row">
                <span className="rdg-tag rdg-tag-off">容灾切换</span>
                <div className="rdg-card rdg-card-off" tabIndex={0}>
                  <span className="rdg-mark" aria-hidden="true" style={{ width: 22, height: 22 }}>
                    <VendorDeepseek />
                  </span>
                  <span className="rdg-id">
                    <span className="rdg-model">DeepSeek V4 Pro</span>
                    <span className="rdg-via">
                      <span className="rdg-mark" aria-hidden="true" style={{ width: 13, height: 13 }}>
                        <VendorDeepseek />
                      </span>
                      百度云
                    </span>
                  </span>
                  <span className="rdg-metric rdg-metric-warn">已接管</span>
                  <span className="rdg-sr">（实际成交的通道）</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

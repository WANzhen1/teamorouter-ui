/**
 * The original draws the hero's connecting curves on a <canvas>. We render the
 * same geometry as an SVG so it stays crisp at any width: a 1320x340 box that
 * matches `.route-diagram`'s aspect-ratio, with one soft bezier per endpoint.
 */
const LEFT = [
  { x: 137, y: 80 },
  { x: 127, y: 170 },
  { x: 137, y: 260 },
]
const RIGHT = [
  { x: 1160, y: 63 },
  { x: 1185, y: 134 },
  { x: 1170, y: 206 },
  { x: 1167, y: 277 },
]
const HUB = { x: 660, y: 170 }

const LEFT_COLORS = ['#e5a24a', '#c9b07a', '#7fa6e8']
const RIGHT_COLORS = ['#d9a05b', '#8f9df0', '#e0b45f', '#7fa6e8']

export function RouteCanvas() {
  return (
    <svg
      className="route-canvas-svg"
      viewBox="0 0 1320 340"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      <defs>
        {LEFT_COLORS.map((c, i) => (
          <linearGradient key={`l${i}`} id={`rc-l${i}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={c} stopOpacity="0.15" />
            <stop offset="0.55" stopColor={c} stopOpacity="0.6" />
            <stop offset="1" stopColor={c} stopOpacity="0.15" />
          </linearGradient>
        ))}
        {RIGHT_COLORS.map((c, i) => (
          <linearGradient key={`r${i}`} id={`rc-r${i}`} x1="0" y1="0" x2="1" y2="0">
            <stop offset="0" stopColor={c} stopOpacity="0.15" />
            <stop offset="0.5" stopColor={c} stopOpacity="0.6" />
            <stop offset="1" stopColor={c} stopOpacity="0.12" />
          </linearGradient>
        ))}
      </defs>

      {LEFT.map((p, i) => (
        <path
          key={`lp${i}`}
          d={`M ${p.x + 62} ${p.y} C ${p.x + 260} ${p.y}, ${HUB.x - 220} ${HUB.y}, ${HUB.x - 34} ${HUB.y}`}
          fill="none"
          stroke={`url(#rc-l${i})`}
          strokeWidth="1.3"
        />
      ))}

      {RIGHT.map((p, i) => (
        <path
          key={`rp${i}`}
          d={`M ${HUB.x + 34} ${HUB.y} C ${HUB.x + 220} ${HUB.y}, ${p.x - 240} ${p.y}, ${p.x - 66} ${p.y}`}
          fill="none"
          stroke={`url(#rc-r${i})`}
          strokeWidth="1.3"
        />
      ))}

      <circle cx={HUB.x} cy={HUB.y} r="30" fill="url(#rc-hub)" />
      <defs>
        <radialGradient id="rc-hub">
          <stop offset="0" stopColor="#ffd9a8" stopOpacity="0.5" />
          <stop offset="1" stopColor="#ffd9a8" stopOpacity="0" />
        </radialGradient>
      </defs>
    </svg>
  )
}

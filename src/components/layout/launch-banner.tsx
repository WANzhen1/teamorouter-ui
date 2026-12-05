import { useState } from 'react'
import { ModelGemini, VendorMinimax } from '@/components/icons'

/**
 * The fixed dark promo strip at the top of the original page. Its markup mirrors
 * the live DOM (`is-stars is-multi`, a track with one current slide, and a close
 * button) so the vendored stylesheet lays it out identically.
 */
type Slide = {
  href: string
  logo: typeof ModelGemini
  model: string
  copy: string
  emph: string
}

const SLIDES: Slide[] = [
  {
    href: '/models/gemini-4-hydrogen',
    logo: ModelGemini,
    model: 'gemini-4-hydrogen',
    copy: '限时福利，',
    emph: '低至0.01折！',
  },
  {
    href: '/models/minimax-m4',
    logo: VendorMinimax,
    model: 'minimax-m4',
    copy: '现已上线',
    emph: '',
  },
]

export function LaunchBanner() {
  const [closed, setClosed] = useState(false)
  if (closed) return null

  const [first] = SLIDES
  const Logo = first.logo

  return (
    <div className="launch-banner is-stars is-multi">
      <div className="launch-banner-track">
        <a className="launch-banner-link is-current" href={first.href}>
          <span className="launch-banner-text">
            <span>
              <span className="launch-banner-model">
                <Logo className="launch-banner-logo" height={18} width={18} />
                {first.model}
              </span>{' '}
            </span>
            {first.copy}
            {first.emph ? <em className="launch-banner-em">{first.emph}</em> : null}
          </span>
          <svg
            className="lucide lucide-arrow-right launch-banner-arrow"
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.75"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M5 12h14" />
            <path d="m12 5 7 7-7 7" />
          </svg>
        </a>
      </div>
      <button
        type="button"
        className="launch-banner-close"
        aria-label="关闭公告"
        onClick={() => setClosed(true)}
      >
        <svg
          className="lucide lucide-x"
          viewBox="0 0 24 24"
          width="15"
          height="15"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      </button>
    </div>
  )
}

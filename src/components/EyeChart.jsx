import { app } from '../content.js'

// The header looks like an optician's eye chart on a light box:
// every row is smaller than the one above it.
export default function EyeChart({ topic, onLookAway }) {
  return (
    <header className="lightbox">
      <div className="chart" aria-label={app.title}>
        <span className="row row-1" aria-hidden="true">E</span>
        <h1 className="row row-2">{app.title}</h1>
        <p className="row row-3">{topic}</p>
        <p className="row row-4">{app.subtitle}</p>
      </div>

      {/* the red / green bar from the duochrome eye test */}
      <div className="duochrome" aria-hidden="true">
        <span />
        <span />
      </div>

      <p className="disclaimer" role="note">
        This app is a school project. Always ask a doctor.
      </p>

      <button className="look-away" onClick={onLookAway}>
        <EyeIcon />
        Look away · 20 s
      </button>
    </header>
  )
}

export function EyeIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M2 12s3.6-6.5 10-6.5S22 12 22 12s-3.6 6.5-10 6.5S2 12 2 12Z"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="3.2" stroke="currentColor" strokeWidth="2" />
    </svg>
  )
}

export const PlayIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}><path d="M8.5 5.6v12.8L19 12z" /></svg>
)
export const PauseIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <rect x="7.2" y="5.6" width="3.4" height="12.8" rx="1.1" />
    <rect x="13.4" y="5.6" width="3.4" height="12.8" rx="1.1" />
  </svg>
)
export const SpinIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...p}>
    <circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" strokeWidth="2"
      strokeLinecap="round" strokeDasharray="34 16" />
  </svg>
)
export const SunIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
    strokeLinecap="round" aria-hidden="true" {...p}>
    <circle cx="12" cy="12" r="4.2" />
    <path d="M12 2.5v2M12 19.5v2M2.5 12h2M19.5 12h2M5 5l1.4 1.4M17.6 17.6 19 19M19 5l-1.4 1.4M6.4 17.6 5 19" />
  </svg>
)
export const MoonIcon = (p) => (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...p}>
    <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5z" />
  </svg>
)

// 8-point star ornament used in hero + footer
export const Ornament = (p) => (
  <svg viewBox="0 0 100 100" aria-hidden="true" {...p}>
    <g fill="none" stroke="currentColor" strokeWidth="1.4">
      <path d="M50 4 61 39 96 39 68 61 79 96 50 74 21 96 32 61 4 39 39 39Z" />
      <path d="M50 16 58 40 84 40 63 55 71 80 50 65 29 80 37 55 16 40 42 40Z" />
      <circle cx="50" cy="50" r="6" />
    </g>
  </svg>
)

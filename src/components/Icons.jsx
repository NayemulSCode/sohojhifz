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

const line = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.8, strokeLinecap: 'round', strokeLinejoin: 'round' }

export const HomeIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}>
    <path d="M3.5 10.5 12 4l8.5 6.5" /><path d="M5.5 9.5V20h13V9.5" /><path d="M10 20v-5h4v5" />
  </svg>
)
export const BookIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}>
    <path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5Z" /><path d="M12 6.5v13" />
  </svg>
)
export const PathIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}>
    <circle cx="6" cy="18" r="2.2" /><circle cx="18" cy="6" r="2.2" />
    <path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8" />
  </svg>
)
export const SettingsIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}>
    <path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle cx="15" cy="7" r="2" /><circle cx="9" cy="17" r="2" />
  </svg>
)
export const SearchIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}>
    <circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" />
  </svg>
)
export const CloseIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M6 6l12 12M18 6 6 18" /></svg>
)
export const ChevronIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="m9 5 7 7-7 7" /></svg>
)
export const LogoMark = (p) => (
  <svg viewBox="0 0 512 512" aria-hidden="true" {...p}>
    <rect width="512" height="512" rx="112" fill="#0E5A48" />
    <g transform="translate(256 256)">
      <rect x="-120" y="-120" width="240" height="240" fill="#C9A24A" />
      <rect x="-120" y="-120" width="240" height="240" fill="#C9A24A" transform="rotate(45)" />
      <circle r="96" fill="#0C4A3C" />
      <path d="M-64 -26 Q-32 -46 0 -24 L0 44 Q-32 22 -64 42 Z" fill="#F6EEDB" />
      <path d="M64 -26 Q32 -46 0 -24 L0 44 Q32 22 64 42 Z" fill="#E6D8B4" />
    </g>
  </svg>
)
export const ArrowUpIcon = (p) => (
  <svg viewBox="0 0 24 24" aria-hidden="true" {...line} {...p}><path d="M12 19V5" /><path d="m6 11 6-6 6 6" /></svg>
)

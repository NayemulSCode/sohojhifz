import ThemeToggle from './ThemeToggle.jsx'
import { LogoMark, SettingsIcon } from './Icons.jsx'

export const NAV = [
  { key: 'home', href: '#/', label: 'হোম' },
  { key: 'ayat', href: '#/ayat', label: 'আয়াত' },
  { key: 'paths', href: '#/paths', label: 'ধাপে ধাপে' },
]

export function activeTab(route) {
  if (route.view === 'path' || route.view === 'paths') return 'paths'
  if (route.view === 'ayat') return 'ayat'
  return 'home'
}

export default function AppBar({ route, onSettings }) {
  const tab = activeTab(route)
  return (
    <header className="appbar">
      <div className="appbar-in">
        <a className="brand" href="#/" aria-label="সহজ হিফয — হোম">
          <LogoMark className="brand-mark" />
          <span className="brand-name">সহজ হিফয</span>
        </a>
        <nav className="topnav" aria-label="প্রধান মেনু">
          {NAV.map((n) => (
            <a key={n.key} href={n.href} className={tab === n.key ? 'is-on' : ''} aria-current={tab === n.key ? 'page' : undefined}>
              {n.label}
            </a>
          ))}
        </nav>
        <div className="appbar-actions">
          <button type="button" className="icon-btn hide-sm" onClick={onSettings} aria-label="পড়ার সেটিংস" title="পড়ার সেটিংস">
            <SettingsIcon />
          </button>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}

import { useEffect, useState } from 'react'
import { SunIcon, MoonIcon } from './Icons.jsx'

// Per-viewer light/dark preference, remembered in localStorage (wrapped so it
// never throws in private windows). Falls back to the OS setting.
function readInitial() {
  try {
    const saved = localStorage.getItem('theme')
    if (saved === 'light' || saved === 'dark') return saved
  } catch (e) { /* ignore */ }
  if (typeof matchMedia !== 'undefined' && matchMedia('(prefers-color-scheme: dark)').matches)
    return 'dark'
  return 'light'
}

export default function ThemeToggle() {
  const [theme, setTheme] = useState(readInitial)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try { localStorage.setItem('theme', theme) } catch (e) { /* ignore */ }
  }, [theme])

  const next = theme === 'dark' ? 'light' : 'dark'
  return (
    <button
      type="button"
      className="theme-toggle"
      onClick={() => setTheme(next)}
      aria-label={next === 'dark' ? 'ডার্ক মোড চালু করুন' : 'লাইট মোড চালু করুন'}
      title={next === 'dark' ? 'ডার্ক মোড' : 'লাইট মোড'}
    >
      {theme === 'dark' ? <SunIcon /> : <MoonIcon />}
    </button>
  )
}

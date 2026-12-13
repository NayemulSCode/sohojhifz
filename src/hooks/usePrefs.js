import { useCallback, useEffect, useState } from 'react'

// Reading preferences, kept per viewer in localStorage and applied as data
// attributes on <html> so plain CSS can react to them.
const KEY = 'sohojhifz:prefs'
const DEFAULTS = { ar: 'm', tx: 'm', show: { uccaron: true, ortho: true, english: true } }

function read() {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null')
    if (v && typeof v === 'object') return { ...DEFAULTS, ...v, show: { ...DEFAULTS.show, ...(v.show || {}) } }
  } catch (e) { /* ignore */ }
  return DEFAULTS
}

export function usePrefs() {
  const [prefs, setPrefs] = useState(read)

  useEffect(() => {
    const root = document.documentElement
    root.setAttribute('data-ar', prefs.ar)
    root.setAttribute('data-tx', prefs.tx)
    const hidden = Object.entries(prefs.show).filter(([, on]) => !on).map(([k]) => k).join(' ')
    if (hidden) root.setAttribute('data-hide', hidden)
    else root.removeAttribute('data-hide')
    try { localStorage.setItem(KEY, JSON.stringify(prefs)) } catch (e) { /* ignore */ }
  }, [prefs])

  const update = useCallback((patch) => setPrefs((p) => ({ ...p, ...patch })), [])
  const toggleLayer = useCallback((k) =>
    setPrefs((p) => {
      const next = { ...p.show, [k]: !p.show[k] }
      if (!next.uccaron && !next.ortho && !next.english) return p // keep at least one layer
      return { ...p, show: next }
    }), [])

  return { prefs, update, toggleLayer }
}

import { useEffect, useState } from 'react'

// Tiny hash router for static hosting. Only "#/path/<id>[/<step>]" is a route;
// any other hash (e.g. "#s2-255" table-of-contents anchors) leaves the main view.
// step: 0 = intro, 1..n = a step, 'end' = closing screen.
export function parsePathHash(hash) {
  const m = /^#\/path\/([\w-]+)(?:\/(\w+))?\/?$/.exec(hash || '')
  if (!m) return null
  const s = m[2]
  let step = 0
  if (s === 'end') step = 'end'
  else if (s && /^\d+$/.test(s)) step = parseInt(s, 10)
  return { id: m[1], step }
}

export function useHashRoute() {
  const [route, setRoute] = useState(() =>
    typeof window === 'undefined' ? null : parsePathHash(window.location.hash))
  useEffect(() => {
    const on = () => setRoute(parsePathHash(window.location.hash))
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

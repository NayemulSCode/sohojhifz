import { useEffect, useState } from 'react'

// Tiny hash router so the app works on any static host and every view has a
// shareable link.
//   #/                     home
//   #/ayat  #/ayat/<cat>   ayat list (optionally filtered by category)
//   #/a/<entryId>          ayat list, scrolled to one passage (e.g. #/a/s2-255)
//   #/paths                list of guided paths
//   #/path/<id>/<step>     a guided path (0 = intro, 1..n, 'end')
// Old in-page anchors like "#s2-255" are treated as #/a/s2-255.
export function parseRoute(hash) {
  const h = hash || ''
  let m
  if ((m = /^#\/path\/([\w-]+)(?:\/(\w+))?\/?$/.exec(h))) {
    const s = m[2]
    let step = 0
    if (s === 'end') step = 'end'
    else if (s && /^\d+$/.test(s)) step = parseInt(s, 10)
    return { view: 'path', id: m[1], step }
  }
  if (/^#\/paths\/?$/.test(h)) return { view: 'paths' }
  if ((m = /^#\/ayat(?:\/([\w-]+))?\/?$/.exec(h))) return { view: 'ayat', cat: m[1] || 'all' }
  if ((m = /^#\/a\/(s\d+-\d+)$/.exec(h)) || (m = /^#(s\d+-\d+)$/.exec(h))) {
    return { view: 'ayat', cat: 'all', focus: m[1] }
  }
  return { view: 'home' }
}

export function useHashRoute() {
  const [route, setRoute] = useState(() =>
    typeof window === 'undefined' ? { view: 'home' } : parseRoute(window.location.hash))
  useEffect(() => {
    // rewrite old "#s2-255" anchors to the new form so the address bar stays consistent
    const tidy = () => {
      const m = /^#(s\d+-\d+)$/.exec(window.location.hash)
      if (m) history.replaceState(null, '', '#/a/' + m[1])
    }
    tidy()
    const on = () => { tidy(); setRoute(parseRoute(window.location.hash)) }
    window.addEventListener('hashchange', on)
    return () => window.removeEventListener('hashchange', on)
  }, [])
  return route
}

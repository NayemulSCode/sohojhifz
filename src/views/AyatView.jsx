import { useEffect, useMemo, useRef, useState } from 'react'
import { surahs, usedCategories } from '../data/index.js'
import SurahCard from '../components/SurahCard.jsx'
import { SearchIcon, CloseIcon } from '../components/Icons.jsx'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])
const BN2EN = (s) => s.replace(/[০-৯]/g, (d) => '০১২৩৪৫৬৭৮৯'.indexOf(d))

// Everything a reader might type: surah names, range, meanings, transliteration.
const INDEX = surahs.map((s, i) => ({
  s, n: i + 1,
  text: [s.nameBn, s.nameEn, s.range, `${s.sura}`,
    ...s.ayat.flatMap((a) => [a.ortho, a.english, a.uccaron, `${s.sura}:${a.n}`])].join(' \n ').toLowerCase(),
}))

export default function AyatView({ route, player, onOpenMarks }) {
  const cat = route.cat || 'all'
  const [q, setQ] = useState('')
  const chipsRef = useRef(null)
  const cats = usedCategories()

  const counts = useMemo(() => {
    const c = {}
    surahs.forEach((s) => (s.categories || []).forEach((x) => { c[x] = (c[x] || 0) + 1 }))
    return c
  }, [])

  const visible = useMemo(() => {
    const needle = BN2EN(q.trim().toLowerCase())
    return INDEX.filter(({ s, text }) =>
      (cat === 'all' || (s.categories || []).includes(cat)) &&
      (!needle || BN2EN(text).includes(needle)))
  }, [cat, q])

  const ayatCount = visible.reduce((n, x) => n + x.s.ayat.length, 0)

  // keep the active chip in view
  useEffect(() => {
    const el = chipsRef.current && chipsRef.current.querySelector('.is-on')
    if (el) el.scrollIntoView({ block: 'nearest', inline: 'center' })
  }, [cat])

  // deep link: scroll to a passage
  useEffect(() => {
    if (!route.focus) return
    setQ('') // a search could hide the passage we are jumping to
    const t = setTimeout(() => {
      const el = document.getElementById(route.focus)
      if (el) { el.scrollIntoView({ block: 'start', behavior: 'instant' }); el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600) }
    }, 60)
    return () => clearTimeout(t)
  }, [route.focus])

  // jump to a card without changing the topic filter
  const jumpTo = (id) => {
    const el = document.getElementById(id)
    if (!el) return
    el.scrollIntoView({ block: 'start', behavior: 'smooth' })
    el.classList.add('flash'); setTimeout(() => el.classList.remove('flash'), 1600)
  }

  const catLabel = cat === 'all' ? 'সব আয়াত' : (cats.find((c) => c.slug === cat) || {}).bn

  return (
    <div className="view ayat-view">
      <div className="toolbar">
        <div className="search">
          <SearchIcon />
          <input
            type="search" value={q} onChange={(e) => setQ(e.target.value)}
            placeholder="সূরা, অর্থ বা শব্দ খুঁজুন" aria-label="আয়াত খুঁজুন"
          />
          {q && <button type="button" className="icon-btn" onClick={() => setQ('')} aria-label="খোঁজা মুছুন"><CloseIcon /></button>}
        </div>
        <div className="chips" ref={chipsRef} role="group" aria-label="বিষয় অনুযায়ী ফিল্টার">
          <a href="#/ayat" className={'chip' + (cat === 'all' ? ' is-on' : '')} aria-current={cat === 'all' ? 'true' : undefined}>সব</a>
          {cats.map((c) => (
            <a key={c.slug} href={`#/ayat/${c.slug}`} className={'chip' + (cat === c.slug ? ' is-on' : '')}
              aria-current={cat === c.slug ? 'true' : undefined}>
              {c.bn}<span className="chip-n">{toBn(counts[c.slug] || 0)}</span>
            </a>
          ))}
        </div>
      </div>

      <div className="list-head">
        <h1>{catLabel}</h1>
        <p>
          {toBn(visible.length)}টি অংশ, {toBn(ayatCount)}টি আয়াত
          <button type="button" className="text-btn" onClick={onOpenMarks}>চিহ্নের মানে</button>
        </p>
      </div>

      {visible.length > 0 && (
        <details className="index" key={cat + (q ? ':q' : '')} open={cat !== 'all' || !!q}>
          <summary>
            <span>সূচি</span>
            <span className="index-n">{toBn(visible.length)}টি অংশ</span>
          </summary>
          <ol className="index-list">
            {visible.map(({ s, n }) => (
              <li key={s.id}>
                <button type="button" onClick={() => jumpTo(s.id)}>
                  <span className="ix-num">{toBn(n)}</span>
                  <span className="ix-name">{s.nameBn}</span>
                  <span className="ix-range">{s.range}</span>
                </button>
              </li>
            ))}
          </ol>
        </details>
      )}

      {visible.map(({ s, n }) => (
        <SurahCard key={s.id} surah={s} number={n} player={player} />
      ))}

      {visible.length === 0 && (
        <div className="empty">
          <p>{q ? `"${q}" দিয়ে কিছু পাওয়া যায়নি।` : 'এই বিষয়ে এখনো কোনো আয়াত যোগ করা হয়নি।'}</p>
          {q && <button type="button" className="btn btn-ghost" onClick={() => setQ('')}>খোঁজা মুছুন</button>}
        </div>
      )}
    </div>
  )
}

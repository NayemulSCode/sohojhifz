import { useEffect, useMemo, useState } from 'react'
import { surahs } from './data/index.js'
import { useAudioPlayer } from './hooks/useAudioPlayer.js'
import Hero from './components/Hero.jsx'
import MarksGuide from './components/MarksGuide.jsx'
import CategoryFilter from './components/CategoryFilter.jsx'
import TableOfContents from './components/TableOfContents.jsx'
import SurahCard from './components/SurahCard.jsx'
import Player from './components/Player.jsx'
import Footer from './components/Footer.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'
import PathEntry from './components/PathEntry.jsx'
import PathView from './components/PathView.jsx'
import PATHS from './data/paths.json'
import { useHashRoute } from './hooks/useHashRoute.js'

export default function App() {
  const player = useAudioPlayer()
  const [filter, setFilter] = useState('all')
  const route = useHashRoute()
  const activePath = route && PATHS.find((p) => p.id === route.id)

  // Esc stops playback
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') player.stop() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [player])

  const counts = useMemo(() => {
    const c = {}
    surahs.forEach((s) => (s.categories || []).forEach((cat) => { c[cat] = (c[cat] || 0) + 1 }))
    return c
  }, [])

  // keep each entry's stable number (position in the full list) for the badge
  const items = useMemo(() => surahs.map((s, i) => ({ s, n: i + 1 })), [])
  const visible = filter === 'all'
    ? items
    : items.filter(({ s }) => (s.categories || []).includes(filter))

  // returning from a path to the main list: stop its audio
  useEffect(() => { if (!activePath) player.stop() }, [!!activePath]) // eslint-disable-line react-hooks/exhaustive-deps

  if (activePath) {
    return (
      <div className="wrap path-wrap">
        <ThemeToggle />
        <PathView path={activePath} step={route.step} player={player} />
        <Player player={player} />
      </div>
    )
  }

  return (
    <div className="wrap">
      <ThemeToggle />

      <Hero reciter={player.reciter} onReciterChange={player.setReciter} />

      <section className="path-list" aria-labelledby="path-list-h">
        <h2 className="path-list-h" id="path-list-h">ধাপে ধাপে পড়ো</h2>
        <div className="path-grid">
          {PATHS.map((p) => <PathEntry key={p.id} path={p} />)}
        </div>
      </section>

      <MarksGuide player={player} />

      <CategoryFilter active={filter} onChange={(f) => { setFilter(f); player.stop() }} counts={counts} />

      <TableOfContents items={visible} />

      {visible.map(({ s, n }) => (
        <SurahCard key={s.id} surah={s} number={n} player={player} />
      ))}

      {visible.length === 0 && (
        <p className="empty">এই বিষয়ে এখনো কোনো আয়াত যোগ করা হয়নি।</p>
      )}

      <Footer />
      <Player player={player} />
    </div>
  )
}

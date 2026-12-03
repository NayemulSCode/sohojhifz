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

export default function App() {
  const player = useAudioPlayer()
  const [filter, setFilter] = useState('all')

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

  return (
    <div className="wrap">
      <ThemeToggle />

      <Hero reciter={player.reciter} onReciterChange={player.setReciter} />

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

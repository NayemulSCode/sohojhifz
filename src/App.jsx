import { useEffect } from 'react'
import { surahs } from './data/index.js'
import { useAudioPlayer } from './hooks/useAudioPlayer.js'
import Hero from './components/Hero.jsx'
import TableOfContents from './components/TableOfContents.jsx'
import SurahCard from './components/SurahCard.jsx'
import Player from './components/Player.jsx'
import Footer from './components/Footer.jsx'
import ThemeToggle from './components/ThemeToggle.jsx'

export default function App() {
  const player = useAudioPlayer()

  // Esc stops playback
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') player.stop() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [player])

  return (
    <div className="wrap">
      <ThemeToggle />

      <Hero reciter={player.reciter} onReciterChange={player.setReciter} />

      <TableOfContents surahs={surahs} />

      {surahs.map((s, i) => (
        <SurahCard key={s.id + i} surah={s} index={i} player={player} />
      ))}

      <Footer />
      <Player player={player} />
    </div>
  )
}

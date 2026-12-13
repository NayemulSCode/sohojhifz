import { useEffect, useRef, useState } from 'react'
import { useAudioPlayer } from './hooks/useAudioPlayer.js'
import { useHashRoute } from './hooks/useHashRoute.js'
import { usePrefs } from './hooks/usePrefs.js'
import PATHS from './data/paths.json'
import AppBar from './components/AppBar.jsx'
import BottomNav from './components/BottomNav.jsx'
import Sheet from './components/Sheet.jsx'
import SettingsPanel from './components/SettingsPanel.jsx'
import MarksGuide from './components/MarksGuide.jsx'
import Player from './components/Player.jsx'
import ScrollTop from './components/ScrollTop.jsx'
import PathView from './components/PathView.jsx'
import HomeView from './views/HomeView.jsx'
import AyatView from './views/AyatView.jsx'
import PathsView from './views/PathsView.jsx'

export default function App() {
  const player = useAudioPlayer()
  const route = useHashRoute()
  const { prefs, update, toggleLayer } = usePrefs()
  const [sheet, setSheet] = useState(null) // 'settings' | 'marks' | null

  const activePath = route.view === 'path' ? PATHS.find((p) => p.id === route.id) : null
  const view = route.view === 'path' && !activePath ? 'paths' : route.view

  // Esc stops playback (when no sheet is open; the dialog handles its own Esc)
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !sheet) player.stop() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [player, sheet])

  // Switching screens: stop audio and start at the top (unless deep-linking to a passage)
  const prevView = useRef(view)
  useEffect(() => {
    if (prevView.current !== view) {
      player.stop()
      if (!route.focus) window.scrollTo({ top: 0, behavior: 'instant' })
    }
    prevView.current = view
  }, [view]) // eslint-disable-line react-hooks/exhaustive-deps

  // A category change in the list also returns to the top
  const prevCat = useRef(route.cat)
  useEffect(() => {
    if (view === 'ayat' && prevCat.current !== route.cat && !route.focus) window.scrollTo({ top: 0, behavior: 'instant' })
    prevCat.current = route.cat
  }, [route.cat, view, route.focus])

  const openMarks = () => setSheet('marks')
  const openSettings = () => setSheet('settings')

  return (
    <div className={'app view-' + view + (player.current ? ' has-player' : '')}>
      <a className="skip" href="#main">মূল অংশে যান</a>
      <AppBar route={route} onSettings={openSettings} />

      <main id="main" className="main">
        {view === 'home' && <HomeView player={player} onOpenMarks={openMarks} />}
        {view === 'ayat' && <AyatView route={route} player={player} onOpenMarks={openMarks} />}
        {view === 'paths' && <PathsView />}
        {view === 'path' && <PathView path={activePath} step={route.step} player={player} />}
      </main>

      <ScrollTop />
      <Player player={player} />
      <BottomNav route={route} onSettings={openSettings} />

      <Sheet open={sheet === 'settings'} onClose={() => setSheet(null)} title="পড়ার সেটিংস">
        <SettingsPanel
          prefs={prefs} update={update} toggleLayer={toggleLayer}
          reciter={player.reciter} setReciter={player.setReciter}
          onOpenMarks={openMarks}
        />
      </Sheet>
      <Sheet open={sheet === 'marks'} onClose={() => setSheet(null)} title="তিলাওয়াতের চিহ্ন">
        <MarksGuide player={player} />
      </Sheet>
    </div>
  )
}

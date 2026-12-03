import { RECITERS } from '../data/reciters.js'
import { PlayIcon, PauseIcon } from './Icons.jsx'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])

export default function Player({ player }) {
  if (!player.current) return null
  const { surahName, ayah } = player.current
  const playing = player.status === 'playing'
  const error = player.status === 'error'
  const reciterName = RECITERS.find((r) => r.id === player.reciter)?.name || ''

  const sub = error
    ? 'তিলাওয়াত লোড হয়নি — ইন্টারনেট দেখুন বা অন্য ক্বারী বেছে নিন।'
    : `আয়াত ${toBn(ayah)} · ${reciterName}`

  return (
    <div className={'player' + (playing ? ' is-playing' : '')} role="region" aria-label="তিলাওয়াত প্লেয়ার">
      <button className="p-btn" type="button" onClick={player.toggle} aria-label={playing ? 'থামান' : 'চালান'}>
        {playing ? <PauseIcon /> : <PlayIcon />}
      </button>
      <div className="p-meta" aria-live="polite">
        <b>{surahName}</b>
        <span>{sub}</span>
      </div>
      <button className="p-stop" type="button" onClick={player.stop} aria-label="বন্ধ করুন">×</button>
    </div>
  )
}

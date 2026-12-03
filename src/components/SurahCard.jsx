import Ayah from './Ayah.jsx'
import { PlayIcon, PauseIcon } from './Icons.jsx'

export default function SurahCard({ surah, index, player }) {
  const { sura, nameBn, nameEn, range, ayat } = surah

  const isActive =
    player.isQueued && player.current && player.current.sura === sura &&
    ayat.some((a) => a.n === player.current.ayah)

  const playingAll = isActive && player.status === 'playing'

  const handlePlayAll = () => {
    if (isActive) { player.stop(); return }
    player.playSurah(ayat.map((a) => ({ sura, ayah: a.n, surahName: nameBn })))
  }

  return (
    <article className="card" id={`s${index + 1}`}>
      <header className="card-head">
        <div className="titles">
          <span className="num">{String(index + 1).padStart(2, '0')}</span>
          <div>
            <h2 className="surah-bn">{nameBn}</h2>
            <span className="surah-en">{nameEn}</span>
          </div>
        </div>
        <div className="head-right">
          <button
            type="button"
            className={'play-all' + (isActive ? ' is-active' : '')}
            onClick={handlePlayAll}
            aria-label={ayat.length > 1 ? 'সব আয়াত একটানা শুনুন' : 'তিলাওয়াত শুনুন'}
          >
            {playingAll ? <PauseIcon /> : <PlayIcon />}
            <span>সব শুনুন</span>
          </button>
          <span className="range">{range}</span>
        </div>
      </header>

      <div className="ayat">
        {ayat.map((a) => (
          <Ayah key={a.n} sura={sura} surahName={nameBn} ayah={a} player={player} />
        ))}
      </div>
    </article>
  )
}

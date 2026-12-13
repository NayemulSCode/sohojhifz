import Ayah from './Ayah.jsx'
import { PlayIcon, PauseIcon } from './Icons.jsx'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])

export default function SurahCard({ surah, number, player }) {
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
    <article className="card" id={surah.id}>
      <header className="card-head">
        <span className="num" aria-hidden="true">{toBn(number)}</span>
        <div className="card-title">
          <h2 className="surah-bn">{nameBn}</h2>
          <p className="card-meta"><span>{range}</span><span className="surah-en">{nameEn}</span></p>
        </div>
        <button
          type="button"
          className={'play-all' + (isActive ? ' is-active' : '')}
          onClick={handlePlayAll}
          aria-label={ayat.length > 1 ? `${nameBn}: সব আয়াত একটানা শুনুন` : `${nameBn}: তিলাওয়াত শুনুন`}
          title={ayat.length > 1 ? 'সব আয়াত একটানা শুনুন' : 'তিলাওয়াত শুনুন'}
        >
          {playingAll ? <PauseIcon /> : <PlayIcon />}
          {ayat.length > 1 && <span>সব শুনুন</span>}
        </button>
      </header>

      <div className="ayat">
        {ayat.map((a) => (
          <Ayah key={a.n} sura={sura} surahName={nameBn} ayah={a} player={player} />
        ))}
      </div>
    </article>
  )
}

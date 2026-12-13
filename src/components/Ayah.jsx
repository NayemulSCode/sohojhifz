import { PlayIcon, PauseIcon, SpinIcon } from './Icons.jsx'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])
const toAr = (n) => String(n).replace(/[0-9]/g, (d) => '٠١٢٣٤٥٦٧٨٩'[+d])

export default function Ayah({ sura, surahName, ayah, player }) {
  const isCurrent = player.current && player.current.sura === sura && player.current.ayah === ayah.n
  const state = isCurrent ? player.status : 'idle'
  const playing = state === 'playing'
  const loading = state === 'loading'
  const error = state === 'error'

  const cls = ['play', playing && 'is-playing', loading && 'is-loading', error && 'is-error']
    .filter(Boolean).join(' ')

  return (
    <div className={'ayah' + (isCurrent ? ' is-current' : '')}>
      <div className="ayah-bar">
        <span className="ayah-no">আয়াত {toBn(ayah.n)}</span>
        <button
          type="button"
          className={cls}
          onClick={() => player.playAyah({ sura, ayah: ayah.n, surahName })}
          aria-label={`সূরা ${surahName}, আয়াত ${ayah.n} — তিলাওয়াত ${playing ? 'থামান' : 'শুনুন'}`}
          aria-pressed={playing}
        >
          {loading ? <SpinIcon /> : playing ? <PauseIcon /> : <PlayIcon />}
        </button>
      </div>

      <p className="arabic" dir="rtl" lang="ar">
        {ayah.arabic}
        <span className="ayah-mark">{toAr(ayah.n)}</span>
      </p>

      <div className="layer uccaron">
        <span className="tag">উচ্চারণ</span>
        <p>{ayah.uccaron}</p>
      </div>

      <div className="layer ortho">
        <span className="tag">অর্থ</span>
        <p>{ayah.ortho}</p>
      </div>

      {ayah.english ? (
        <div className="layer english" lang="en">
          <span className="tag">English</span>
          <p>{ayah.english}</p>
        </div>
      ) : null}
    </div>
  )
}

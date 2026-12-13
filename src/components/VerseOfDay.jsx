import { useMemo } from 'react'
import { surahs } from '../data/index.js'
import { PlayIcon, PauseIcon, SpinIcon } from './Icons.jsx'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])

// One ayah a day, the same for everyone on a given date. Long ayat are skipped
// so the card stays short enough to read and memorise in one go.
const POOL = []
surahs.forEach((s) => s.ayat.forEach((a) => {
  if (a.arabic.length <= 190) POOL.push({ surah: s, ayah: a })
}))

export default function VerseOfDay({ player, now = new Date() }) {
  const pick = useMemo(() => {
    const day = Math.floor(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()) / 86400000)
    return POOL[((day * 7919) % POOL.length + POOL.length) % POOL.length]
  }, [now.getFullYear(), now.getMonth(), now.getDate()]) // eslint-disable-line react-hooks/exhaustive-deps
  if (!pick) return null
  const { surah, ayah } = pick
  const cur = player.current && player.current.sura === surah.sura && player.current.ayah === ayah.n
  const st = cur ? player.status : 'idle'

  return (
    <section className="votd" aria-labelledby="votd-h">
      <div className="votd-head">
        <h2 id="votd-h">আজকের আয়াত</h2>
        <span className="votd-ref">{surah.nameBn}, আয়াত {toBn(ayah.n)}</span>
      </div>
      <p className="votd-ar" dir="rtl" lang="ar">{ayah.arabic}</p>
      <p className="votd-uc">{ayah.uccaron}</p>
      <p className="votd-or">{ayah.ortho}</p>
      <div className="votd-actions">
        <button type="button" className={'btn btn-primary' + (st === 'playing' ? ' is-on' : '')}
          onClick={() => player.playAyah({ sura: surah.sura, ayah: ayah.n, surahName: surah.nameBn })}>
          {st === 'loading' ? <SpinIcon /> : st === 'playing' ? <PauseIcon /> : <PlayIcon />}
          <span>{st === 'playing' ? 'থামান' : 'তিলাওয়াত শুনুন'}</span>
        </button>
        <a className="btn btn-ghost" href={`#/a/${surah.id}`}>পুরো অংশ দেখুন</a>
      </div>
    </section>
  )
}

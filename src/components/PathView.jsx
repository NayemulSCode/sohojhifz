import { useEffect, useMemo, useRef, useState } from 'react'
import { surahs } from '../data/index.js'
import { readLast, readNote, writeLast, writeNote } from '../lib/pathStore.js'
import Ayah from './Ayah.jsx'
import { Ornament, PlayIcon, PauseIcon } from './Icons.jsx'

const toBn = (n) => String(n).replace(/[0-9]/g, (d) => '০১২৩৪৫৬৭৮৯'[+d])

// sura:ayah -> { surah, ayah }
const AYAH = new Map()
surahs.forEach((s) => s.ayat.forEach((a) => AYAH.set(`${s.sura}:${a.n}`, { surah: s, ayah: a })))

const go = (id, step) => { window.location.hash = `#/path/${id}/${step}` }

function refLabel(items) {
  if (!items.length) return ''
  const name = items[0].surah.nameBn
  const nums = items.map((x) => x.ayah.n)
  const r = nums.length > 1 ? `${toBn(nums[0])}–${toBn(nums[nums.length - 1])}` : toBn(nums[0])
  return `${name}, আয়াত ${r}`
}

function Progress({ total, current }) {
  return (
    <div className="path-progress" style={{ '--n': total }} aria-hidden="true">
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className={i + 1 < current ? 'done' : i + 1 === current ? 'now' : ''} />
      ))}
    </div>
  )
}

function Intro({ path }) {
  const last = readLast(path.id)
  return (
    <section className="path-intro">
      <Ornament className="ornament" />
      <h1>{path.title}</h1>
      <p className="path-sub">{path.subtitle}</p>
      <p className="path-lead">{path.intro}</p>
      <ol className="path-outline">
        {path.steps.map((s, i) => (
          <li key={i}>
            <button type="button" onClick={() => go(path.id, i + 1)}>
              <span>{toBn(i + 1)}</span>{s.q}
            </button>
          </li>
        ))}
      </ol>
      <div className="path-nav center">
        <button type="button" className="path-btn" onClick={() => go(path.id, 1)}>শুরু করি</button>
        {last > 1 && last <= path.steps.length && (
          <button type="button" className="path-btn ghost" onClick={() => go(path.id, last)}>
            প্রশ্ন {toBn(last)} থেকে চালিয়ে যাই
          </button>
        )}
      </div>
      <p className="path-note">তোমার লেখা ভাবনাগুলো শুধু এই ব্রাউজারেই থাকে, কোথাও পাঠানো হয় না।</p>
    </section>
  )
}

function Step({ path, i, player }) {
  const total = path.steps.length
  const st = path.steps[i - 1]
  const items = useMemo(
    () => st.refs.map((r) => AYAH.get(`${r.sura}:${r.ayah}`)).filter(Boolean),
    [st]
  )
  const [note, setNote] = useState(() => readNote(path.id, i))
  useEffect(() => { setNote(readNote(path.id, i)) }, [path.id, i])

  const queued = player.isQueued && player.current &&
    items.some((x) => x.surah.sura === player.current.sura && x.ayah.n === player.current.ayah)
  const playingAll = queued && player.status === 'playing'
  const listen = () => {
    if (queued) { player.stop(); return }
    player.playSurah(items.map((x) => ({ sura: x.surah.sura, ayah: x.ayah.n, surahName: x.surah.nameBn })))
  }

  return (
    <section className="path-step">
      <Progress total={total} current={i} />
      <p className="path-count">প্রশ্ন {toBn(i)} / {toBn(total)}</p>
      <h2 className="path-q" tabIndex={-1} id="path-q">{st.q}</h2>

      <div className="path-verses">
        <div className="path-ref">
          <span>{refLabel(items)}</span>
          <button type="button" className={'path-listen' + (queued ? ' is-on' : '')} onClick={listen}>
            {playingAll ? <PauseIcon /> : <PlayIcon />}
            <span>{items.length > 1 ? 'পুরোটা শুনি' : 'শুনি'}</span>
          </button>
        </div>
        {items.map(({ surah, ayah }) => (
          <Ayah key={`${surah.sura}:${ayah.n}`} sura={surah.sura} surahName={surah.nameBn} ayah={ayah} player={player} />
        ))}
      </div>

      <div className="path-reflect">
        <h3>একটু ভাবো</h3>
        <p>{st.reflect}</p>
        <label htmlFor={`note-${i}`}>নিজের ভাবনা লিখে রাখতে পারো (শুধু এই ব্রাউজারে থাকবে)</label>
        <textarea
          id={`note-${i}`}
          value={note}
          onChange={(e) => { setNote(e.target.value); writeNote(path.id, i, e.target.value) }}
          placeholder="এখানে লেখো…"
        />
      </div>

      {st.bridge && <p className="path-bridge">{st.bridge}</p>}

      <nav className="path-nav" aria-label="ধাপের নেভিগেশন">
        <button type="button" className="path-btn ghost" onClick={() => go(path.id, i - 1)}>
          {i === 1 ? 'ভূমিকায় ফিরি' : 'আগের প্রশ্ন'}
        </button>
        <button type="button" className="path-btn" onClick={() => go(path.id, i < total ? i + 1 : 'end')}>
          {i < total ? 'পরের প্রশ্ন' : 'পথ শেষ করি'}
        </button>
      </nav>
    </section>
  )
}

function End({ path }) {
  const notes = path.steps
    .map((s, i) => ({ q: s.q, text: readNote(path.id, i + 1), i: i + 1 }))
    .filter((x) => x.text.trim())
  return (
    <section className="path-end">
      <Ornament className="ornament" />
      <h2>পথ এখানেই শেষ</h2>
      <p className="path-lead">{path.outro}</p>
      {notes.length > 0 && (
        <div className="path-notes">
          <h3>তোমার ভাবনাগুলো</h3>
          <ol>
            {notes.map((n) => (
              <li key={n.i}>
                <button type="button" onClick={() => go(path.id, n.i)}>{n.q}</button>
                <p>{n.text}</p>
              </li>
            ))}
          </ol>
        </div>
      )}
      <div className="path-nav center">
        <button type="button" className="path-btn" onClick={() => go(path.id, 1)}>আবার শুরু থেকে</button>
        <a className="path-btn ghost" href="#/paths">অন্য পথগুলো দেখি</a>
      </div>
    </section>
  )
}

export default function PathView({ path, step, player }) {
  const total = path.steps.length
  const i = step === 'end' ? 'end' : Math.min(Math.max(Number(step) || 0, 0), total)
  const first = useRef(true)

  useEffect(() => {
    player.stop()
    window.scrollTo(0, 0)
    if (typeof i === 'number' && i >= 1) writeLast(path.id, i)
    if (!first.current) {
      const h = document.getElementById('path-q') || document.querySelector('.path-intro h1, .path-end h2')
      if (h) { h.setAttribute('tabindex', '-1'); h.focus({ preventScroll: true }) }
    }
    first.current = false
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [path.id, i])

  return (
    <div className="path-view">
      <header className="path-top">
        <a className="path-back" href="#/paths">সব পথ</a>
        {i !== 0 && <a className="path-title-sm" href={`#/path/${path.id}/0`}>{path.short}</a>}
      </header>
      {i === 0 && <Intro path={path} />}
      {typeof i === 'number' && i >= 1 && <Step path={path} i={i} player={player} />}
      {i === 'end' && <End path={path} />}
    </div>
  )
}

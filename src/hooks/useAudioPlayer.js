import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ayahAudioUrl } from '../lib/audio.js'
import { DEFAULT_RECITER } from '../data/reciters.js'

// Central audio controller: one <audio> element, a play queue (for "play all"),
// and status the UI reads to highlight the current ayah.
//
// status: 'idle' | 'loading' | 'playing' | 'paused' | 'error'
export function useAudioPlayer() {
  const audioRef = useRef(null)
  if (audioRef.current === null && typeof Audio !== 'undefined') {
    audioRef.current = new Audio()
    audioRef.current.preload = 'none'
  }

  const [reciter, setReciter] = useState(DEFAULT_RECITER)
  const [current, setCurrent] = useState(null) // { sura, ayah, surahName }
  const [status, setStatus] = useState('idle')

  // queue of { sura, ayah, surahName } for sequential "play all"
  const queueRef = useRef([])
  const qIndexRef = useRef(-1)
  const currentRef = useRef(null)
  const reciterRef = useRef(reciter)
  useEffect(() => { reciterRef.current = reciter }, [reciter])

  const load = useCallback((item) => {
    const audio = audioRef.current
    if (!audio) return
    currentRef.current = item
    setCurrent(item)
    setStatus('loading')
    audio.src = ayahAudioUrl(reciterRef.current, item.sura, item.ayah)
    const p = audio.play()
    if (p && p.catch) p.catch(() => setStatus('error'))
  }, [])

  const stop = useCallback(() => {
    const audio = audioRef.current
    if (audio) {
      audio.pause()
      audio.removeAttribute('src')
      try { audio.load() } catch (e) { /* ignore */ }
    }
    queueRef.current = []
    qIndexRef.current = -1
    currentRef.current = null
    setCurrent(null)
    setStatus('idle')
  }, [])

  // wire up audio element events once
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    const onPlaying = () => setStatus('playing')
    const onPause = () => {
      if (!audio.ended) setStatus((s) => (s === 'loading' ? s : 'paused'))
    }
    const onError = () => { if (currentRef.current) setStatus('error') }
    const onEnded = () => {
      const q = queueRef.current
      if (q.length && qIndexRef.current + 1 < q.length) {
        qIndexRef.current += 1
        load(q[qIndexRef.current])
      } else {
        stop()
      }
    }
    audio.addEventListener('playing', onPlaying)
    audio.addEventListener('pause', onPause)
    audio.addEventListener('error', onError)
    audio.addEventListener('ended', onEnded)
    return () => {
      audio.removeEventListener('playing', onPlaying)
      audio.removeEventListener('pause', onPause)
      audio.removeEventListener('error', onError)
      audio.removeEventListener('ended', onEnded)
    }
  }, [load, stop])

  const isSame = (item) =>
    current && item && current.sura === item.sura && current.ayah === item.ayah

  // play (or toggle) a single ayah
  const playAyah = useCallback((item) => {
    const audio = audioRef.current
    if (!audio) return
    if (isSame(item) && status === 'playing') { audio.pause(); return }
    if (isSame(item) && status === 'paused' && audio.src) { audio.play(); return }
    queueRef.current = []
    qIndexRef.current = -1
    load(item)
  }, [current, status, load])

  // play a whole surah's ayat in sequence
  const playSurah = useCallback((items) => {
    if (!items || !items.length) return
    queueRef.current = items
    qIndexRef.current = 0
    load(items[0])
  }, [load])

  // play/pause from the floating bar
  const toggle = useCallback(() => {
    const audio = audioRef.current
    if (!audio || !current) return
    if (audio.paused) audio.play()
    else audio.pause()
  }, [current])

  // changing reciter mid-playback: restart current ayah with new voice
  const changeReciter = useCallback((id) => {
    setReciter(id)
    reciterRef.current = id
    const item = currentRef.current
    const q = queueRef.current
    const qi = qIndexRef.current
    if (item) {
      load(item)
      queueRef.current = q
      qIndexRef.current = qi
    }
  }, [load])

  const isQueued = queueRef.current.length > 0

  return useMemo(() => ({
    reciter,
    setReciter: changeReciter,
    current,
    status,
    isQueued,
    playAyah,
    playSurah,
    toggle,
    stop,
  }), [reciter, changeReciter, current, status, isQueued, playAyah, playSurah, toggle, stop])
}

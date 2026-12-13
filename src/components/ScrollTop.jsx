import { useEffect, useState } from 'react'
import { ArrowUpIcon } from './Icons.jsx'

// Appears once the reader has scrolled down a bit; hidden near the top.
export default function ScrollTop() {
  const [show, setShow] = useState(false)

  useEffect(() => {
    let raf = 0
    const check = () => { raf = 0; setShow(window.scrollY > 500) }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(check) }
    check()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => { window.removeEventListener('scroll', onScroll); if (raf) cancelAnimationFrame(raf) }
  }, [])

  const reduce = typeof matchMedia !== 'undefined' && matchMedia('(prefers-reduced-motion: reduce)').matches

  return (
    <button
      type="button"
      className={'to-top' + (show ? ' is-shown' : '')}
      onClick={() => window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })}
      aria-label="একদম উপরে যান"
      title="উপরে যান"
      tabIndex={show ? 0 : -1}
      aria-hidden={!show}
    >
      <ArrowUpIcon />
    </button>
  )
}

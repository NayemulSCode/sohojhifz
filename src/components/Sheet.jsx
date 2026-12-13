import { useEffect, useRef } from 'react'
import { CloseIcon } from './Icons.jsx'

// Native <dialog>: focus is trapped and Esc closes it. Bottom sheet on phones,
// centred panel on wider screens.
export default function Sheet({ open, onClose, title, children }) {
  const ref = useRef(null)

  useEffect(() => {
    const d = ref.current
    if (!d) return
    if (open && !d.open) d.showModal()
    if (!open && d.open) d.close()
  }, [open])

  return (
    <dialog
      ref={ref}
      className="sheet"
      aria-label={title}
      onClose={onClose}
      onClick={(e) => { if (e.target === ref.current) onClose() }}
    >
      <div className="sheet-in">
        <div className="sheet-head">
          <h2>{title}</h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="বন্ধ করুন"><CloseIcon /></button>
        </div>
        <div className="sheet-body">{open ? children : null}</div>
      </div>
    </dialog>
  )
}

// Per-viewer notes and progress for a path. Stored only in this browser;
// every access is wrapped because storage can be blocked (private windows etc.).
const k = (id, rest) => `sohojhifz:path:${id}:${rest}`

export function readNote(id, i) {
  try { return localStorage.getItem(k(id, `note:${i}`)) || '' } catch (e) { return '' }
}
export function writeNote(id, i, text) {
  try {
    if (text) localStorage.setItem(k(id, `note:${i}`), text)
    else localStorage.removeItem(k(id, `note:${i}`))
  } catch (e) { /* ignore */ }
}
export function readLast(id) {
  try { return parseInt(localStorage.getItem(k(id, 'last')) || '0', 10) || 0 } catch (e) { return 0 }
}
export function writeLast(id, step) {
  try { localStorage.setItem(k(id, 'last'), String(step)) } catch (e) { /* ignore */ }
}

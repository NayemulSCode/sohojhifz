import { RECITERS } from '../data/reciters.js'

export default function ReciterPicker({ value, onChange }) {
  return (
    <div className="reciter-row">
      <label htmlFor="reciter">ক্বারী</label>
      <select id="reciter" value={value} onChange={(e) => onChange(e.target.value)}>
        {RECITERS.map((r) => (
          <option key={r.id} value={r.id}>{r.name}</option>
        ))}
      </select>
    </div>
  )
}

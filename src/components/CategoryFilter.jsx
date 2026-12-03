import { usedCategories } from '../data/index.js'

// Filter chips: "সব" + one per category that has entries. Single-select.
export default function CategoryFilter({ active, onChange, counts }) {
  const cats = usedCategories()
  return (
    <div className="cat-filter" role="group" aria-label="বিষয় অনুযায়ী ফিল্টার">
      <button
        type="button"
        className={'chip' + (active === 'all' ? ' is-on' : '')}
        onClick={() => onChange('all')}
        aria-pressed={active === 'all'}
      >
        সব
      </button>
      {cats.map((c) => (
        <button
          key={c.slug}
          type="button"
          className={'chip' + (active === c.slug ? ' is-on' : '')}
          onClick={() => onChange(c.slug)}
          aria-pressed={active === c.slug}
        >
          {c.bn}
          {counts && counts[c.slug] ? <span className="chip-n">{counts[c.slug]}</span> : null}
        </button>
      ))}
    </div>
  )
}

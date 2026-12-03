export default function TableOfContents({ items }) {
  return (
    <nav className="toc" aria-label="সূচিপত্র">
      <h3>সূচিপত্র</h3>
      <div className="toc-grid">
        {items.map(({ s, n }) => (
          <a key={s.id} href={`#${s.id}`} className="toc-item">
            <span className="toc-num">{String(n).padStart(2, '0')}</span>
            <span className="toc-name">{s.nameBn}</span>
            <span className="toc-range">{s.range}</span>
          </a>
        ))}
      </div>
    </nav>
  )
}

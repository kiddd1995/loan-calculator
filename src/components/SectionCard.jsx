function SectionCard({ title, description, index, accent, children, className = '' }) {
  return (
    <section className={`section-card section-card--${accent} ${className}`}>
      <header className="section-card__header">
        <span className="section-dot" aria-hidden="true" />
        <div><h2>{title}</h2>{description && <p>{description}</p>}</div>
      </header>
      <div className="section-card__body">{children}</div>
    </section>
  )
}

export default SectionCard

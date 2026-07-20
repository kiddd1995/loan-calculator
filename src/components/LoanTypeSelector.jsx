const loanTypes = [
  { id: 'personal-loan', label: '信貸試算', note: '個人信貸與資金整合', icon: '信' },
  { id: 'mortgage', label: '房貸試算', note: '房屋貸款與增貸規劃', icon: '房' },
]

function LoanTypeSelector({ selectedType, onSelect }) {
  return (
    <section className="selector-card" aria-labelledby="selector-title">
      <div className="selector-card__heading">
        <span className="section-dot" aria-hidden="true" />
        <div><h2 id="selector-title">選擇試算類型</h2><p>請先選擇要進行的貸款試算方式。</p></div>
      </div>
      <div className="loan-type-selector" role="group" aria-label="貸款試算類型">
        {loanTypes.map((type) => {
          const isSelected = selectedType === type.id
          return (
            <button
              type="button"
              key={type.id}
              className={`loan-type-option loan-type-option--${type.id} ${isSelected ? 'is-selected' : ''}`}
              aria-pressed={isSelected}
              onClick={() => onSelect(type.id)}
            >
              <span className="loan-type-option__icon" aria-hidden="true">{type.icon}</span>
              <span><strong>{type.label}</strong><small>{type.note}</small></span>
              <span className="loan-type-option__check" aria-hidden="true">✓</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default LoanTypeSelector

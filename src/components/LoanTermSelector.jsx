const terms = [36, 60, 84, 120]

function LoanTermSelector({ value, onChange, error, groupRef }) {
  return (
    <fieldset className={`term-field ${error ? 'has-error' : ''}`} ref={groupRef} tabIndex="-1" aria-describedby="loan-term-message">
      <legend>貸款期數</legend>
      <div className="term-selector" role="group" aria-label="貸款期數">
        {terms.map((term) => (
          <button
            type="button"
            key={term}
            aria-pressed={Number(value) === term}
            className={Number(value) === term ? 'is-selected' : ''}
            onClick={() => onChange(String(term))}
          >
            {term}期
          </button>
        ))}
      </div>
      <small id="loan-term-message" className={error ? 'form-field__error' : ''}>{error || '請選擇貸款還款期數。'}</small>
    </fieldset>
  )
}

export default LoanTermSelector

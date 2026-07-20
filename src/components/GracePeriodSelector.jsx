const gracePeriods = [
  { value: 0, label: '無寬限期' },
  { value: 6, label: '6個月' },
  { value: 12, label: '12個月' },
  { value: 24, label: '24個月' },
]

function GracePeriodSelector({ value, onChange, error, groupRef }) {
  return (
    <fieldset className={`term-field grace-field ${error ? 'has-error' : ''}`} ref={groupRef} tabIndex="-1" aria-describedby="grace-period-message">
      <legend>寬限期</legend>
      <div className="term-selector" role="group" aria-label="寬限期">
        {gracePeriods.map((option) => (
          <button
            type="button"
            key={option.value}
            aria-pressed={Number(value) === option.value}
            className={Number(value) === option.value ? 'is-selected' : ''}
            onClick={() => onChange(String(option.value))}
          >
            {option.label}
          </button>
        ))}
      </div>
      <small id="grace-period-message" className={error ? 'form-field__error' : ''}>{error || '寬限期間每月僅繳利息，不攤還本金。'}</small>
    </fieldset>
  )
}

export default GracePeriodSelector

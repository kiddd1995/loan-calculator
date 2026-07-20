const options = [{ value: '0', label: '無寬限期' }, { value: '12', label: '1年' }, { value: '24', label: '2年' }, { value: '36', label: '3年' }, { value: '60', label: '5年' }, { value: 'custom', label: '其他' }]

function MortgageGracePeriodSelector({ value, customValue, onChange, onCustomChange, error, groupRef }) {
  return (
    <fieldset className={`mortgage-choice ${error ? 'has-error' : ''}`} ref={groupRef} tabIndex="-1">
      <legend>寬限期</legend>
      <div className="mortgage-choice__options mortgage-choice__options--six" role="group" aria-label="傳統型寬限期">
        {options.map((option) => <button type="button" key={option.value} aria-pressed={value === option.value} className={value === option.value ? 'is-selected' : ''} onClick={() => onChange(option.value)}>{option.label}</button>)}
      </div>
      {value === 'custom' && <label className="compact-input"><span>自訂寬限期</span><span><input type="text" inputMode="numeric" value={customValue || ''} onChange={(event) => onCustomChange(event.target.value.replace(/\D/g, ''))} /><b>年</b></span></label>}
      <small className={error ? 'form-field__error' : ''}>{error || '寬限期間每月僅繳利息，不攤還本金。'}</small>
    </fieldset>
  )
}

export default MortgageGracePeriodSelector

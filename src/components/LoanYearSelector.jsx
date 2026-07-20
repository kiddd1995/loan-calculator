const options = [{ value: '20', label: '20年' }, { value: '30', label: '30年' }, { value: '40', label: '40年' }, { value: 'custom', label: '其他' }]

function LoanYearSelector({ value, customValue, onChange, onCustomChange, error, groupRef }) {
  return (
    <fieldset className={`mortgage-choice ${error ? 'has-error' : ''}`} ref={groupRef} tabIndex="-1">
      <legend>貸款年期</legend>
      <div className="mortgage-choice__options" role="group" aria-label="傳統型貸款年期">
        {options.map((option) => <button type="button" key={option.value} aria-pressed={value === option.value} className={value === option.value ? 'is-selected' : ''} onClick={() => onChange(option.value)}>{option.label}</button>)}
      </div>
      {value === 'custom' && <label className="compact-input"><span>自訂貸款年期</span><span><input type="text" inputMode="numeric" value={customValue || ''} onChange={(event) => onCustomChange(event.target.value.replace(/\D/g, ''))} /><b>年</b></span></label>}
      <small className={error ? 'form-field__error' : ''}>{error || '可選擇20、30、40年，或自行設定1至50年。'}</small>
    </fieldset>
  )
}

export default LoanYearSelector

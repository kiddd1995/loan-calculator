import { formatNumberInput, normalizeNumberInput } from '../utils/input.js'

function FormField({ id, label, unit, value = '', onChange, inputMode = 'numeric', placeholder = '請輸入', hint, list, error, formatThousands = false, inputRef }) {
  const handleChange = (event) => onChange(normalizeNumberInput(event.target.value, inputMode === 'decimal'))

  return (
    <label className={`form-field ${error ? 'has-error' : ''}`} htmlFor={id}>
      <span className="form-field__label">{label}</span>
      <span className="input-wrap">
        <input
          id={id}
          type="text"
          inputMode={inputMode}
          value={formatThousands ? formatNumberInput(value) : value}
          ref={inputRef}
          onChange={handleChange}
          placeholder={placeholder}
          autoComplete="off"
          list={list}
          aria-invalid={Boolean(error)}
          aria-describedby={`${id}-message`}
        />
        {unit && <span className="input-unit">{unit}</span>}
      </span>
      {(error || hint) && <small id={`${id}-message`} className={error ? 'form-field__error' : ''}>{error || hint}</small>}
    </label>
  )
}

export default FormField

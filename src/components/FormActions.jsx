import { useState } from 'react'

function FormActions({ accent, onClear }) {
  const [message, setMessage] = useState('')
  const handleCalculate = () => {
    setMessage('正式計算功能建置中')
    window.setTimeout(() => setMessage(''), 3000)
  }

  return (
    <div className={`form-actions form-actions--${accent}`}>
      <div className="form-actions__buttons">
        <button type="button" className="button button--primary" onClick={handleCalculate}>開始試算</button>
        <button type="button" className="button button--secondary" onClick={onClear}>清除資料</button>
      </div>
      <p className="form-actions__message" role="status" aria-live="polite">{message}</p>
    </div>
  )
}

export default FormActions

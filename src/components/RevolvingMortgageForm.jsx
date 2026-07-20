import FormField from './FormField.jsx'

function RevolvingMortgageForm({ data, setField, errors, refs, onApplySuggestion }) {
  return (
    <article className="mortgage-plan-card mortgage-plan-card--revolving">
      <div className="mortgage-plan-card__header"><span className="section-dot" aria-hidden="true" /><div><p>REVOLVING</p><h3>理財型房貸</h3></div></div>
      <button type="button" className="apply-suggestion" onClick={onApplySuggestion}>重新套用建議金額</button>
      <div className="mortgage-plan-card__fields">
        <FormField id="revolving-amount" label="貸款金額" unit="萬" inputMode="decimal" value={data.revolvingAmount} onChange={(value) => setField('revolvingAmount', value)} error={errors.revolvingAmount} inputRef={refs.revolvingAmount} />
        <FormField id="revolving-rate" label="年利率" unit="%" inputMode="decimal" value={data.revolvingRate} onChange={(value) => setField('revolvingRate', value)} hint="理財型月還款金額以每月利息估算。" error={errors.revolvingRate} inputRef={refs.revolvingRate} />
      </div>
      <aside className="revolving-note">理財型不設定固定年期，每月還款金額暫以利息估算，本金不會因此攤還。</aside>
    </article>
  )
}

export default RevolvingMortgageForm

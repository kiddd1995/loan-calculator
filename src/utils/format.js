export function formatCurrency(value) {
  return `NT$ ${Math.round(value).toLocaleString('zh-TW')}`
}

export function normalizeWanValue(value) {
  const numericValue = Number(value)
  if (!Number.isFinite(numericValue)) return ''
  return Number(numericValue.toFixed(2))
}

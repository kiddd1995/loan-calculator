export function normalizeNumberInput(value, allowDecimal = false) {
  const normalized = value.replace(/[,，\s]/g, '').replace(allowDecimal ? /[^\d.]/g : /\D/g, '')
  if (!allowDecimal) return normalized
  const dotIndex = normalized.indexOf('.')
  if (dotIndex === -1) return normalized
  const whole = normalized.slice(0, dotIndex)
  const decimal = normalized.slice(dotIndex + 1).replace(/\./g, '')
  return `${whole}.${decimal}`
}

export function formatNumberInput(value) {
  if (value === '' || value == null) return ''
  return String(value).replace(/\B(?=(\d{3})+(?!\d))/g, ',')
}

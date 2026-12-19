export function toUnit(valueMeters, unit) {
  if (unit === 'mm') return Number((valueMeters * 1000).toFixed(3))
  if (unit === 'cm') return Number((valueMeters * 100).toFixed(3))
  return Number(valueMeters.toFixed(3))
}

export function parsePositiveDimension(value, unit) {
  const input = String(value).trim()
  if (input === '') return null

  const amount = Number(input)
  if (!Number.isFinite(amount) || amount <= 0) return null

  const meters = unit === 'mm' ? amount / 1000 : unit === 'cm' ? amount / 100 : amount
  return Number.isFinite(meters) && meters > 0 ? meters : null
}

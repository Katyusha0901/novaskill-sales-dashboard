export function monthName(month: number) {
  return new Date(2000, month - 1, 1).toLocaleDateString('ru-RU', { month: 'long' })
}

export function formatNumber(value: number, digits = 1) {
  return value.toLocaleString('ru-RU', { maximumFractionDigits: digits, useGrouping: true })
}

export function formatPercent(value: number, signed = false) {
  return `${signed && value > 0 ? '+' : ''}${formatNumber(value)}%`
}

export function formatApproximate(value: number, step: 10 | 1000) {
  return `~${formatNumber(Math.round(value / step) * step)}`
}

import type { ActualMonth, SalesHistory } from '../types/sales'

export function growthPercent(current: number, base?: number): number | null {
  if (base === undefined || base === 0) return null
  return ((current - base) / base) * 100
}

export function periodMetrics(history: SalesHistory, month: ActualMonth) {
  const [june, july, august] = history
  const current = month === 6 ? june : month === 7 ? july : august
  const previous = month === 6 ? undefined : month === 7 ? june : july

  function growthFor(series: 'warm' | 'hot') {
    return {
      daily: current[series],
      vsJune: current === june ? null : growthPercent(current[series], june[series]),
      vsPrevious: growthPercent(current[series], previous?.[series]),
    }
  }

  return {
    warm: growthFor('warm'),
    hot: growthFor('hot'),
    contactsPerApplication: current.hot === 0 ? null : current.warm / current.hot,
  }
}

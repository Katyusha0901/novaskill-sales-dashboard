import type { ForecastPeriod, SalesHistory } from '../types/sales'

export function forecastLeads(history: SalesHistory): ForecastPeriod[] {
  const [june, , august] = history
  const intervals = history.length - 1
  const warmStep = (august.warm - june.warm) / intervals
  const hotStep = (august.hot - june.hot) / intervals

  // Обе точки считаем от августа, чтобы сентябрьское округление не меняло октябрь.
  return ([9, 10] as const).map((month) => ({
    kind: 'forecast',
    month,
    warm: Math.round(august.warm + warmStep * (month - august.month)),
    hot: Math.round(august.hot + hotStep * (month - august.month)),
  }))
}

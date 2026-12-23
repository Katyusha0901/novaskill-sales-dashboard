import { describe, expect, it } from 'vitest'
import { funnel, outsourceTeam, responseMetrics, salesHistory } from '../data/salesData'
import type { SalesHistory } from '../types/sales'
import { forecastLeads } from './forecast'
import { formatApproximate, formatNumber, formatPercent } from './formatting'
import { growthPercent, periodMetrics } from './growth'
import { dailyTeamTotals, otherFirstRepliesPercent, paymentConversionRatio } from './sales'

describe('Динамика обращений', () => {
  it('различает пропуск, нулевую базу, отсутствие роста и падение до нуля', () => {
    expect(growthPercent(92)).toBeNull()
    expect(growthPercent(92, 0)).toBeNull()
    expect(growthPercent(92, 92)).toBe(0)
    expect(growthPercent(0, 92)).toBe(-100)
  })

  it('для июня сохраняет дневные значения без сравнений', () => {
    const june = periodMetrics(salesHistory, 6)
    expect(june.warm).toEqual({ daily: 92, vsJune: null, vsPrevious: null })
    expect(june.hot).toEqual({ daily: 9, vsJune: null, vsPrevious: null })
    expect(june.contactsPerApplication).toBeCloseTo(10.2, 1)
  })

  it('в июле обе базы совпадают', () => {
    const july = periodMetrics(salesHistory, 7)
    expect(july.warm.vsJune).toBeCloseTo(38, 1)
    expect(july.hot.vsJune).toBeCloseTo(55.6, 1)
    expect(july.warm.vsPrevious).toBe(july.warm.vsJune)
    expect(july.hot.vsPrevious).toBe(july.hot.vsJune)
    expect(july.contactsPerApplication).toBeCloseTo(9.1, 1)
  })

  it('в августе различает рост к июню и к июлю', () => {
    const august = periodMetrics(salesHistory, 8)
    expect(august.warm.vsJune).toBeCloseTo(91.3, 1)
    expect(august.hot.vsJune).toBe(100)
    expect(august.warm.vsPrevious).toBeCloseTo(38.6, 1)
    expect(august.hot.vsPrevious).toBeCloseTo(28.6, 1)
    expect(august.contactsPerApplication).toBeCloseTo(9.8, 1)
  })

  it('не делит на ноль при отсутствии заявок', () => {
    const [june, july, august] = salesHistory
    const history: SalesHistory = [june, july, { ...august, hot: 0 }]
    expect(periodMetrics(history, 8).contactsPerApplication).toBeNull()
  })

  it('считает октябрь от августа без накопления округления', () => {
    expect(forecastLeads(salesHistory)).toEqual([
      { kind: 'forecast', month: 9, warm: 218, hot: 23 },
      { kind: 'forecast', month: 10, warm: 260, hot: 27 },
    ])
  })

  it('пересчитывает обе серии при изменении исходных данных', () => {
    const [june, july, august] = salesHistory
    const forecast = forecastLeads([june, july, { ...august, warm: 180, hot: 21 }])
    expect(forecast[0]).toMatchObject({ warm: 224, hot: 27 })
    expect(forecast[1]).toMatchObject({ warm: 268, hot: 33 })
  })
})

describe('Показатели подрядчика', () => {
  it('сохраняет точные величины отдельно от округления карточек', () => {
    const totals = dailyTeamTotals(outsourceTeam)
    expect(totals.activityHours).toBeCloseTo(57.04)
    expect(totals.callAttempts).toBeCloseTo(883.2)
    expect(totals.messages).toBeCloseTo(1085.6)
    expect(formatApproximate(totals.activityHours, 10)).toBe('~60')
    expect(formatApproximate(totals.callAttempts, 1000)).toBe('~1\u00a0000')
    expect(formatApproximate(totals.messages, 1000)).toBe('~1\u00a0000')
  })

  it('вычисляет долю остальных первых ответов', () => {
    expect(otherFirstRepliesPercent(responseMetrics.automationFirstPercent)).toBe(35)
  })

  it('сопоставляет конверсии в полную оплату', () => {
    expect(paymentConversionRatio(funnel)).toBeCloseTo(6.1, 1)
    expect(paymentConversionRatio({ ...funnel, paidInFull: { hot: 43, warm: 0 } })).toBeNull()
  })
})

it('форматирует показатели по-русски, сохраняя знак роста', () => {
  expect(formatNumber(48 / 7, 2)).toBe('6,86')
  expect(formatPercent(100, true)).toBe('+100%')
  expect(formatPercent(91.304, true)).toBe('+91,3%')
  expect(formatPercent(-25, true)).toBe('-25%')
  expect(formatPercent(0, true)).toBe('0%')
  expect(formatPercent(228.571)).toBe('228,6%')
})

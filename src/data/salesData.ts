import type { Funnel, OutsourceTeam, SalesHistory } from '../types/sales'

export const reportYear = 2026

export const salesHistory = [
  { kind: 'actual', month: 6, warm: 92, hot: 9 },
  { kind: 'actual', month: 7, warm: 127, hot: 14 },
  { kind: 'actual', month: 8, warm: 176, hot: 18 },
] as const satisfies SalesHistory

export const launchPeaks = {
  averageDailyContacts: 420,
  maxDailyContacts: 690,
  maxDailyHotLeads: 86,
  typicalDurationDays: 2,
} as const

export const eveningFlow = { start: '18:30', end: '22:30', sharePercent: 64 } as const

export const outsourceTeam = {
  headcount: 12,
  averageShiftSize: 9.2,
  perManagerDaily: {
    callAttempts: 96,
    messages: 118,
    phoneMinutesIncludingRinging: 128,
    activityHours: 6.2,
  },
} as const satisfies OutsourceTeam

export const responseMetrics = {
  medianFirstContactMinutes: 8 * 60 + 40,
  within15MinutesPercent: 6,
  within3WorkingHoursPercent: 34,
  automationFirstPercent: 65,
} as const

export const paymentWindowDays = 14
export const funnel = {
  incoming: { warm: 100, hot: 100 },
  dialogue: { warm: 64, hot: 82 },
  orderOrDeposit: { warm: 18, hot: 61 },
  paidInFull: { warm: 7, hot: 43 },
} as const satisfies Funnel

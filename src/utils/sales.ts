import type { Funnel, OutsourceTeam } from '../types/sales'

export function dailyTeamTotals({ averageShiftSize, perManagerDaily }: OutsourceTeam) {
  return {
    activityHours: averageShiftSize * perManagerDaily.activityHours,
    callAttempts: averageShiftSize * perManagerDaily.callAttempts,
    messages: averageShiftSize * perManagerDaily.messages,
  }
}

export function paymentConversionRatio({ paidInFull, incoming }: Funnel) {
  if (!incoming.hot || !incoming.warm || !paidInFull.warm) return null
  return paidInFull.hot / incoming.hot / (paidInFull.warm / incoming.warm)
}

export function otherFirstRepliesPercent(automationFirstPercent: number) {
  return 100 - automationFirstPercent
}

export interface LeadCounts {
  readonly warm: number
  readonly hot: number
}

export type ActualMonth = 6 | 7 | 8
export type ActualPeriod<M extends ActualMonth = ActualMonth> = LeadCounts & {
  readonly kind: 'actual'
  readonly month: M
}

export type SalesHistory = readonly [ActualPeriod<6>, ActualPeriod<7>, ActualPeriod<8>]

export type ForecastPeriod = LeadCounts & {
  readonly kind: 'forecast'
  readonly month: 9 | 10
}

export type SalesPeriod = ActualPeriod | ForecastPeriod

export interface OutsourceTeam {
  readonly headcount: number
  readonly averageShiftSize: number
  readonly perManagerDaily: {
    readonly callAttempts: number
    readonly messages: number
    readonly phoneMinutesIncludingRinging: number
    readonly activityHours: number
  }
}

export type FunnelStage = 'incoming' | 'dialogue' | 'orderOrDeposit' | 'paidInFull'
export type Funnel = Readonly<Record<FunnelStage, LeadCounts>>

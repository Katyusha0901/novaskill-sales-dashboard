export interface StaffingInputs {
  readonly dailyWorkHours: number
  readonly productiveHoursPerShift: number
  readonly operatingDaysPerWeek: number
  readonly shiftsPerEmployeePerWeek: number
}

export type StaffingStatus = 'deficit' | 'balance' | 'reserve'

export interface StaffingScenario {
  managers: number
  loadHours: number
  capacityHours: number
  differenceHours: number
  utilizationPercent: number
  weeklyShifts: number
  headcount: number
  status: StaffingStatus
}

import type { StaffingInputs } from '../types/staffing'

export const staffingInputs = {
  dailyWorkHours: 48,
  productiveHoursPerShift: 7,
  operatingDaysPerWeek: 7,
  shiftsPerEmployeePerWeek: 5,
} as const satisfies StaffingInputs

// Параметры сценария из прототипа, включая условный резерв на отпуска и болезни.
export const scenarioSettings = {
  minManagers: 3,
  maxManagers: 15,
  reservePercent: 20,
} as const

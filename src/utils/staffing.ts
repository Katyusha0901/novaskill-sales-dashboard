import { scenarioSettings, staffingInputs } from '../data/staffingConfig'
import type { StaffingScenario } from '../types/staffing'

const { dailyWorkHours, productiveHoursPerShift, operatingDaysPerWeek, shiftsPerEmployeePerWeek } =
  staffingInputs
const { minManagers, maxManagers, reservePercent } = scenarioSettings

function weeklyStaffing(managers: number) {
  const weeklyShifts = managers * operatingDaysPerWeek
  return { weeklyShifts, headcount: Math.ceil(weeklyShifts / shiftsPerEmployeePerWeek) }
}

const minimumShift = Math.ceil(dailyWorkHours / productiveHoursPerShift)
const base = weeklyStaffing(minimumShift)

export const staffingBaseline = {
  minimumShift,
  weeklyShifts: base.weeklyShifts,
  headcount: base.headcount,
  headcountWithReserve: Math.ceil((base.headcount * (100 + reservePercent)) / 100),
} as const

export const maxCapacityHours = maxManagers * productiveHoursPerShift

export function calculateScenario(managers: number): StaffingScenario {
  if (!Number.isInteger(managers) || managers < minManagers || managers > maxManagers) {
    throw new RangeError(
      `Размер смены должен быть целым числом от ${minManagers} до ${maxManagers}`,
    )
  }

  const capacityHours = managers * productiveHoursPerShift
  return {
    managers,
    loadHours: dailyWorkHours / managers,
    capacityHours,
    differenceHours: capacityHours - dailyWorkHours,
    utilizationPercent: (dailyWorkHours / capacityHours) * 100,
    ...weeklyStaffing(managers),
    status: managers < minimumShift ? 'deficit' : managers === minimumShift ? 'balance' : 'reserve',
  }
}

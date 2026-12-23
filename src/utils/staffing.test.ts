import { describe, expect, it } from 'vitest'
import { calculateScenario, maxCapacityHours, staffingBaseline } from './staffing'

describe('Модель собственного отдела', () => {
  it('для каждой смены подбирает минимальный штат и сохраняет объём работы до округления', () => {
    for (let n = 3; n <= 15; n++) {
      const scenario = calculateScenario(n)
      expect(scenario.loadHours * n).toBeCloseTo(48)
      expect(scenario.capacityHours * (scenario.utilizationPercent / 100)).toBeCloseTo(48)
      expect(scenario.capacityHours - scenario.differenceHours).toBe(48)
      expect(scenario.weeklyShifts).toBe(n * 7)
      expect(scenario.headcount * 5).toBeGreaterThanOrEqual(scenario.weeklyShifts)
      expect((scenario.headcount - 1) * 5).toBeLessThan(scenario.weeklyShifts)
    }
  })

  it('сохраняет базовый штат независимо от выбранного сценария', () => {
    expect(calculateScenario(15).headcount).toBe(21)
    expect(staffingBaseline).toEqual({
      minimumShift: 7,
      weeklyShifts: 49,
      headcount: 10,
      headcountWithReserve: 12,
    })
    expect(maxCapacityHours).toBe(105)
  })

  it.each([
    {
      n: 3,
      load: 16,
      capacity: 21,
      difference: -27,
      utilization: 228.6,
      shifts: 21,
      staff: 5,
      status: 'deficit',
    },
    {
      n: 6,
      load: 8,
      capacity: 42,
      difference: -6,
      utilization: 114.3,
      shifts: 42,
      staff: 9,
      status: 'deficit',
    },
    {
      n: 7,
      load: 6.86,
      capacity: 49,
      difference: 1,
      utilization: 98,
      shifts: 49,
      staff: 10,
      status: 'balance',
    },
    {
      n: 8,
      load: 6,
      capacity: 56,
      difference: 8,
      utilization: 85.7,
      shifts: 56,
      staff: 12,
      status: 'reserve',
    },
    {
      n: 15,
      load: 3.2,
      capacity: 105,
      difference: 57,
      utilization: 45.7,
      shifts: 105,
      staff: 21,
      status: 'reserve',
    },
  ])(
    'проверяет смену из $n человек',
    ({ n, load, capacity, difference, utilization, shifts, staff, status }) => {
      const scenario = calculateScenario(n)
      expect(scenario.loadHours).toBeCloseTo(load, 2)
      expect(scenario.utilizationPercent).toBeCloseTo(utilization, 1)
      expect(scenario).toMatchObject({
        managers: n,
        capacityHours: capacity,
        differenceHours: difference,
        weeklyShifts: shifts,
        headcount: staff,
        status,
      })
    },
  )

  it.each([0, 2, 16, 7.5, NaN])('отклоняет недопустимый размер смены %s', (value) => {
    expect(() => calculateScenario(value)).toThrow(RangeError)
  })
})

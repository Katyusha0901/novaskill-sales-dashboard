import { useState } from 'react'
import { CalendarDays, CalendarRange, Clock3, Minus, Plus, Timer } from 'lucide-react'
import layout from '../../components/layout.module.css'
import { scenarioSettings, staffingInputs } from '../../data/staffingConfig'
import { calculateScenario, staffingBaseline } from '../../utils/staffing'
import { ScenarioResults } from './ScenarioResults'
import styles from './StaffCalculator.module.css'

const { minManagers, maxManagers } = scenarioSettings
const { minimumShift } = staffingBaseline
const minimumPosition = ((minimumShift - minManagers) / (maxManagers - minManagers)) * 100

const parameters = [
  { Icon: Clock3, label: 'Работы в день', value: `${staffingInputs.dailyWorkHours} ч` },
  {
    Icon: Timer,
    label: 'На менеджера за смену',
    value: `${staffingInputs.productiveHoursPerShift} ч`,
  },
  {
    Icon: CalendarDays,
    label: 'Работа отдела в неделю',
    value: `${staffingInputs.operatingDaysPerWeek} дней`,
  },
  {
    Icon: CalendarRange,
    label: 'На сотрудника в неделю',
    value: `${staffingInputs.shiftsPerEmployeePerWeek} смен`,
  },
]

export function StaffCalculator() {
  const [managers, setManagers] = useState(minimumShift)
  const scenario = calculateScenario(managers)

  return (
    <section className={styles.calculator} aria-labelledby="calculator-title">
      <h3 id="calculator-title">Калькулятор собственного отдела</h3>
      <dl className={styles.parameters} aria-label="Исходные параметры">
        {parameters.map(({ Icon, label, value }) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>
              <Icon size={18} aria-hidden="true" />
              {value}
            </dd>
          </div>
        ))}
      </dl>
      <div>
        <div className={layout.row}>
          <label htmlFor="shift-size" className={styles.label}>
            Менеджеров в смене
          </label>
          <div className={styles.stepper}>
            <button
              type="button"
              aria-label="Уменьшить число менеджеров"
              disabled={managers === minManagers}
              onClick={() => setManagers(managers - 1)}
            >
              <Minus size={20} aria-hidden="true" />
            </button>
            <strong>{managers}</strong>
            <button
              type="button"
              aria-label="Увеличить число менеджеров"
              disabled={managers === maxManagers}
              onClick={() => setManagers(managers + 1)}
            >
              <Plus size={20} aria-hidden="true" />
            </button>
          </div>
        </div>
        <input
          id="shift-size"
          type="range"
          className={styles.range}
          min={minManagers}
          max={maxManagers}
          step={1}
          value={managers}
          onChange={(event) => setManagers(event.currentTarget.valueAsNumber)}
          aria-describedby="minimum-shift"
        />
        <div className={styles.scale}>
          <span>{minManagers}</span>
          <span id="minimum-shift" style={{ left: `${minimumPosition}%` }}>
            {minimumShift} — минимум
          </span>
          <span>{maxManagers}</span>
        </div>
      </div>
      <ScenarioResults scenario={scenario} />
    </section>
  )
}

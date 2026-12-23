import { CalendarDays, ShieldCheck, UsersRound } from 'lucide-react'
import { KpiCard } from '../../components/KpiCard/KpiCard'
import { scenarioSettings, staffingInputs } from '../../data/staffingConfig'
import { formatPercent } from '../../utils/formatting'
import { staffingBaseline } from '../../utils/staffing'
import styles from './StaffModeling.module.css'

export function StaffingCards() {
  const { minimumShift, weeklyShifts, headcount, headcountWithReserve } = staffingBaseline
  const { dailyWorkHours, productiveHoursPerShift, shiftsPerEmployeePerWeek } = staffingInputs
  const reserve = formatPercent(scenarioSettings.reservePercent)

  return (
    <section aria-labelledby="baseline-title" className={styles.baseline}>
      <h3 id="baseline-title">Базовая потребность в сотрудниках</h3>
      <div className={styles.cards}>
        <KpiCard
          icon={<UsersRound size={18} />}
          label="Минимум в смене"
          value={minimumShift}
          caption={`${dailyWorkHours} ч работы / ${productiveHoursPerShift} ч на менеджера, округляем вверх`}
        />
        <KpiCard
          icon={<CalendarDays size={18} />}
          label="Базовый штат"
          value={headcount}
          caption={`${weeklyShifts} смен в неделю / ${shiftsPerEmployeePerWeek} смен на сотрудника, округляем вверх`}
        />
        <KpiCard
          icon={<ShieldCheck size={18} />}
          label="Штат с резервом"
          value={headcountWithReserve}
          caption={`Базовый штат + ${reserve} на отпуска и болезни`}
        />
      </div>
      <p className={styles.note}>
        Резерв {reserve} — допущение для расчёта. Усиление команды в дни запусков нужно оценить
        отдельно.
      </p>
    </section>
  )
}

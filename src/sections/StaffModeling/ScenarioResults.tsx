import { CircleCheck, CirclePlus, TriangleAlert, UsersRound } from 'lucide-react'
import layout from '../../components/layout.module.css'
import { staffingInputs } from '../../data/staffingConfig'
import type { StaffingScenario, StaffingStatus } from '../../types/staffing'
import { formatNumber, formatPercent } from '../../utils/formatting'
import { maxCapacityHours, staffingBaseline } from '../../utils/staffing'
import styles from './StaffCalculator.module.css'

const statuses = {
  deficit: { label: 'Дефицит', Icon: TriangleAlert },
  balance: { label: 'Баланс', Icon: CircleCheck },
  reserve: { label: 'Резерв', Icon: CirclePlus },
} satisfies Record<StaffingStatus, { label: string; Icon: typeof CircleCheck }>

function advice({ managers, differenceHours, status }: StaffingScenario) {
  if (status === 'deficit') {
    const missing = staffingBaseline.minimumShift - managers
    return `Для покрытия нагрузки в смене не хватает ${missing} ${missing === 1 ? 'менеджера' : 'менеджеров'}.`
  }
  if (status === 'balance') {
    return `Минимальная достаточная смена. Запас — ${differenceHours} ч в день.`
  }
  return `Команда покрывает нагрузку с запасом ${differenceHours} ч в день.`
}

function CapacityBar({ hours }: { hours: number }) {
  const { dailyWorkHours } = staffingInputs
  const position = (value: number) => `${(value / maxCapacityHours) * 100}%`
  return (
    <div>
      <div className={styles.barLabel}>Доступные полезные часы в день</div>
      <div
        className={styles.track}
        role="meter"
        aria-label="Доступные полезные часы в день"
        aria-valuemin={0}
        aria-valuemax={maxCapacityHours}
        aria-valuenow={hours}
        aria-valuetext={`${hours} ч при потребности ${dailyWorkHours} ч`}
      >
        <div className={styles.fill} style={{ width: position(hours) }} />
        <div className={styles.marker} style={{ left: position(dailyWorkHours) }} />
      </div>
      <div className={styles.scale}>
        <span>0 ч</span>
        <span style={{ left: position(dailyWorkHours) }}>Потребность {dailyWorkHours} ч</span>
        <span>{maxCapacityHours} ч</span>
      </div>
    </div>
  )
}

export function ScenarioResults({ scenario }: { scenario: StaffingScenario }) {
  const {
    status,
    capacityHours,
    differenceHours,
    loadHours,
    utilizationPercent,
    headcount,
    weeklyShifts,
  } = scenario
  const { label, Icon } = statuses[status]
  const difference = `${differenceHours < 0 ? '−' : '+'}${Math.abs(differenceHours)} ч`
  return (
    <div
      className={styles.results}
      data-status={status}
      role="group"
      aria-labelledby="scenario-title"
    >
      <div className={layout.row}>
        <h4 id="scenario-title">Выбранный сценарий</h4>
        <span className={styles.badge}>
          <Icon size={16} aria-hidden="true" />
          {label}
        </span>
      </div>
      <dl className={styles.metrics}>
        <div>
          <dt>Нагрузка на менеджера</dt>
          <dd>{formatNumber(loadHours, 2)} ч</dd>
        </div>
        <div>
          <dt>Мощность команды</dt>
          <dd>{capacityHours} ч</dd>
        </div>
        <div>
          <dt>Дефицит / резерв</dt>
          <dd className={styles.difference}>{difference}</dd>
        </div>
        <div>
          <dt>Загрузка команды</dt>
          <dd>{formatPercent(utilizationPercent)}</dd>
        </div>
      </dl>
      <CapacityBar hours={capacityHours} />
      <div aria-live="polite" aria-atomic="true">
        <p className={styles.advice}>{advice(scenario)}</p>
        <div className={styles.total}>
          <UsersRound size={21} aria-hidden="true" />
          <span>Штат при графике 5/2</span>
          <strong>{headcount} чел.</strong>
          <span>Смен в неделю — {weeklyShifts}</span>
        </div>
      </div>
    </div>
  )
}

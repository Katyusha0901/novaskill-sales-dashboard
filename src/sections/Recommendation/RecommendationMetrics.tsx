import { CalendarDays, Clock3, MoonStar, ShieldCheck, UsersRound } from 'lucide-react'
import { KpiCard } from '../../components/KpiCard/KpiCard'
import { eveningFlow, launchPeaks } from '../../data/salesData'
import { scenarioSettings } from '../../data/staffingConfig'
import { formatPercent } from '../../utils/formatting'
import { calculateScenario, staffingBaseline } from '../../utils/staffing'
import styles from './Recommendation.module.css'

const { headcount, minimumShift, headcountWithReserve } = staffingBaseline
const { capacityHours } = calculateScenario(minimumShift)

export function RecommendationMetrics() {
  return (
    <>
      <div className={styles.staff} role="group" aria-label="Рекомендуемый штат">
        <KpiCard
          icon={<UsersRound size={18} />}
          label="Базовый штат"
          value={headcount}
          tone="balance"
          caption="Менеджеров при графике 5/2"
        />
        <KpiCard
          icon={<Clock3 size={18} />}
          label="Минимум в смене"
          value={minimumShift}
          caption={`${capacityHours} полезных часов в день`}
        />
        <KpiCard
          icon={<ShieldCheck size={18} />}
          label="Штат с резервом"
          value={headcountWithReserve}
          caption={`При дополнительном резерве ${formatPercent(scenarioSettings.reservePercent)}`}
        />
      </div>
      <div className={styles.load} role="group" aria-label="Распределение нагрузки">
        <div className={styles.loadCard}>
          <div className={styles.loadLabel}>
            <MoonStar size={18} aria-hidden="true" />
            Вечерний поток
          </div>
          <strong>{formatPercent(eveningFlow.sharePercent)}</strong>
          <span>
            Контактов с {eveningFlow.start} до {eveningFlow.end}
          </span>
          <div className={styles.track} aria-hidden="true">
            <div style={{ width: `${eveningFlow.sharePercent}%` }} />
          </div>
        </div>
        <div className={styles.loadCard}>
          <div className={styles.loadLabel}>
            <CalendarDays size={18} aria-hidden="true" />
            Пиковая нагрузка
          </div>
          <strong>{launchPeaks.typicalDurationDays} дня</strong>
          <span>Обычная длительность пика запуска</span>
        </div>
      </div>
    </>
  )
}

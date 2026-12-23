import { Flame, TrendingUp, UsersRound } from 'lucide-react'
import { KpiCard } from '../../components/KpiCard/KpiCard'
import layout from '../../components/layout.module.css'
import { formatPercent } from '../../utils/formatting'
import type { periodMetrics } from '../../utils/growth'
import styles from './CurrentSituation.module.css'

const series = [
  { key: 'warm', label: 'Рост тёплых контактов', Icon: UsersRound },
  { key: 'hot', label: 'Рост горячих заявок', Icon: Flame },
] as const

export function GrowthCards({ metrics }: { metrics: ReturnType<typeof periodMetrics> }) {
  return (
    <div className={layout.grid} aria-live="polite" aria-atomic="true">
      {series.map(({ key, label, Icon }) => {
        const { daily, vsJune, vsPrevious } = metrics[key]
        return (
          <KpiCard
            key={key}
            icon={
              <span className={styles[key]}>
                <Icon size={19} />
              </span>
            }
            label={vsJune === null ? label : `${label} к июню`}
            value={
              vsJune === null ? (
                <span className={styles.base}>Базовый период</span>
              ) : (
                formatPercent(vsJune, true)
              )
            }
            caption={
              <div className={styles.details}>
                <strong>{daily} в день</strong>
                {vsPrevious === null ? (
                  'Нет данных за май'
                ) : (
                  <span className={styles.change}>
                    <b>
                      <TrendingUp size={16} aria-hidden="true" />
                      {formatPercent(vsPrevious, true)}
                    </b>
                    к пред. месяцу
                  </span>
                )}
              </div>
            }
          />
        )
      })}
    </div>
  )
}

import type { ReactNode } from 'react'
import styles from './KpiCard.module.css'

interface KpiCardProps {
  label: string
  value: ReactNode
  caption?: ReactNode
  icon?: ReactNode
  tone?: 'default' | 'balance' | 'deficit' | 'reserve'
}

export function KpiCard({ label, value, caption, icon, tone = 'default' }: KpiCardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.label}>
        {icon && <span aria-hidden="true">{icon}</span>}
        {label}
      </div>
      <div className={styles.value} data-tone={tone}>
        {value}
      </div>
      {caption != null && <div className={styles.caption}>{caption}</div>}
    </div>
  )
}

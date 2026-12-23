import { CalendarDays } from 'lucide-react'
import { reportYear, salesHistory } from '../../data/salesData'
import { monthName } from '../../utils/formatting'
import styles from './Header.module.css'

const first = monthName(salesHistory[0].month)
const last = monthName(salesHistory[2].month)
const period = `${first.charAt(0).toUpperCase()}${first.slice(1)}–${last} ${reportYear}`

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <div className={styles.brand}>
          <svg width="34" height="34" viewBox="0 0 34 34" aria-hidden="true">
            <path fill="currentColor" d="M2 31V9L11 3v22zM23 31V9l9-6v22z" />
            <path fill="var(--accent-light)" d="M2 9l9-6 21 22-9 6z" />
          </svg>
          NovaSkill
        </div>
        <span className={styles.description}>Аналитический отчёт</span>
        <span className={styles.period}>
          <CalendarDays size={18} aria-hidden="true" />
          {period}
        </span>
      </div>
    </header>
  )
}

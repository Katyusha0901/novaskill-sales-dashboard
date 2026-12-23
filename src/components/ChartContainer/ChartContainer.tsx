import { useId, type ReactNode } from 'react'
import layout from '../layout.module.css'
import styles from './ChartContainer.module.css'

interface ChartContainerProps {
  title: string
  subtitle?: ReactNode
  children: ReactNode
  note?: ReactNode
}

export function ChartContainer({ title, subtitle, children, note }: ChartContainerProps) {
  const id = useId()

  return (
    <figure className={styles.chart} aria-labelledby={id}>
      <div className={layout.row}>
        <h3 id={id}>{title}</h3>
        {subtitle && <span className={styles.secondary}>{subtitle}</span>}
      </div>
      {children}
      {note != null && <figcaption className={styles.secondary}>{note}</figcaption>}
    </figure>
  )
}

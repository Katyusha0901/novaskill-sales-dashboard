import { ClockAlert } from 'lucide-react'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { responseMetrics } from '../../data/salesData'
import { AutomationChart, ResponseSpeedChart } from './ResponseCharts'
import { SalesFunnel } from './SalesFunnel'
import styles from './ProblemAnalysis.module.css'

function MedianCard() {
  const minutes = responseMetrics.medianFirstContactMinutes
  return (
    <div className={styles.median}>
      <h3>Медиана первого касания</h3>
      <div className={styles.time}>
        <span className={styles.clock}>
          <ClockAlert size={26} aria-hidden="true" />
        </span>
        <strong>
          {Math.floor(minutes / 60)} ч {minutes % 60} мин
        </strong>
      </div>
      <p>Половина обращений ждёт первого касания не меньше этого времени.</p>
    </div>
  )
}

export function ProblemAnalysis() {
  return (
    <section className={styles.section} aria-labelledby="problems-title">
      <SectionHeading id="problems-title" title="Выявление проблем" />
      <div className={styles.metrics}>
        <MedianCard />
        <ResponseSpeedChart />
        <AutomationChart />
      </div>
      <SalesFunnel />
    </section>
  )
}

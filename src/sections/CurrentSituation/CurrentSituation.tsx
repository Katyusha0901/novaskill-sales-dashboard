import { useState } from 'react'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl'
import { salesHistory } from '../../data/salesData'
import type { ActualMonth, SalesPeriod } from '../../types/sales'
import { forecastLeads } from '../../utils/forecast'
import { periodMetrics } from '../../utils/growth'
import { monthName } from '../../utils/formatting'
import { GrowthCards } from './GrowthCards'
import { LeadsDynamicsChart } from './LeadsDynamicsChart'
import { OutsourceTeamChart } from './OutsourceTeamChart'
import { PeakLoadCards } from './PeakLoadCards'
import styles from './CurrentSituation.module.css'

const periods: SalesPeriod[] = [...salesHistory, ...forecastLeads(salesHistory)]
const options = periods.map(({ month, kind }) => {
  const name = monthName(month)
  return {
    value: month,
    label: name.charAt(0).toUpperCase() + name.slice(1),
    disabled: kind === 'forecast',
  }
})

export function CurrentSituation() {
  const [month, setMonth] = useState<ActualMonth>(salesHistory[2].month)
  const metrics = periodMetrics(salesHistory, month)

  function selectPeriod(value: SalesPeriod['month']) {
    const actual = salesHistory.find((period) => period.month === value)
    if (actual) setMonth(actual.month)
  }

  return (
    <section aria-labelledby="current-title" className={styles.section}>
      <SectionHeading
        id="current-title"
        title="Текущая ситуация"
        controls={
          <SegmentedControl
            className={styles.period}
            label="Период"
            value={month}
            options={options}
            onChange={selectPeriod}
          />
        }
      />
      <GrowthCards metrics={metrics} />
      <LeadsDynamicsChart periods={periods} selected={month} metrics={metrics} />
      <OutsourceTeamChart />
      <PeakLoadCards />
    </section>
  )
}

import { AudioLines, Flame, Radio } from 'lucide-react'
import { KpiCard } from '../../components/KpiCard/KpiCard'
import { launchPeaks } from '../../data/salesData'
import styles from './CurrentSituation.module.css'

export function PeakLoadCards() {
  return (
    <div className={styles.peaks} role="group" aria-label="Пиковая нагрузка">
      <KpiCard
        label="Контактов в день запуска"
        value={launchPeaks.averageDailyContacts}
        icon={<Radio size={18} />}
        caption="В среднем за день живого запуска"
      />
      <KpiCard
        label="Пик контактов"
        value={launchPeaks.maxDailyContacts}
        icon={<AudioLines size={18} />}
        caption="Максимум новых контактов за день"
      />
      <KpiCard
        label="Пик горячих заявок"
        value={launchPeaks.maxDailyHotLeads}
        icon={<Flame size={18} />}
        caption="Максимум горячих заявок за день"
      />
    </div>
  )
}

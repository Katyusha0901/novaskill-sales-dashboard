import { useLayoutEffect, useRef, useState } from 'react'
import { ChevronDown, Info } from 'lucide-react'
import { SectionHeading } from '../../components/SectionHeading/SectionHeading'
import { eveningFlow, paymentWindowDays } from '../../data/salesData'
import { scenarioSettings } from '../../data/staffingConfig'
import { formatPercent } from '../../utils/formatting'
import { RecommendationMetrics } from './RecommendationMetrics'
import styles from './Recommendation.module.css'

function PilotPlan() {
  return (
    <div className={styles.plan}>
      <h3>Поэтапный переход через пилот</h3>
      <p>
        С июня по август поток обращений почти удвоился. Из-за долгого ожидания первого касания
        компания рискует потерять клиентов.{' '}
        <strong>
          Передайте часть обращений собственной команде и сохраните подрядчика на время пилота.
        </strong>
      </p>
      <ol className={styles.steps}>
        <li>
          <strong>
            Усильте смены с {eveningFlow.start} до {eveningFlow.end}.
          </strong>{' '}
          Сохраните работу без выходных и обработку обращений в остальное время.
        </li>
        <li>
          <strong>Запланируйте замены на время отпусков и болезней.</strong> Отдельно оцените,
          сколько дополнительных менеджеров потребуется в дни запусков.
        </li>
        <li>
          <strong>Дайте приоритет горячим заявкам.</strong> По итогам пилота сравните у обеих команд
          медиану первого касания и долю полной оплаты за {paymentWindowDays} дней отдельно для
          каждого типа обращений.
        </li>
      </ol>
      <div className={styles.caution}>
        <Info size={18} aria-hidden="true" />
        <p>
          Резерв {formatPercent(scenarioSettings.reservePercent)} — сценарное допущение. Экономия и
          рост конверсии пока не подтверждены. Решение о полном переходе примите по результатам
          пилота.
        </p>
      </div>
    </div>
  )
}

export function Recommendation() {
  const [expanded, setExpanded] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const panel = useRef<HTMLElement>(null)

  useLayoutEffect(() => {
    if (
      expanded &&
      panel.current &&
      panel.current.getBoundingClientRect().bottom > window.innerHeight
    ) {
      toggle.current?.scrollIntoView({ block: 'start' })
    }
  }, [expanded])

  return (
    <div>
      <button
        ref={toggle}
        type="button"
        className={styles.toggle}
        aria-expanded={expanded}
        aria-controls="recommendation"
        onClick={() => setExpanded((open) => !open)}
      >
        {expanded ? 'Скрыть рекомендацию' : 'Показать рекомендацию'}
        <ChevronDown size={20} aria-hidden="true" />
      </button>
      <section
        ref={panel}
        id="recommendation"
        className={styles.panel}
        aria-labelledby="recommendation-title"
        hidden={!expanded}
      >
        <SectionHeading id="recommendation-title" title="Управленческое решение" />
        <RecommendationMetrics />
        <PilotPlan />
      </section>
    </div>
  )
}

import { useState } from 'react'
import { Flame, TrendingUp, UsersRound } from 'lucide-react'
import { SegmentedControl } from '../../components/SegmentedControl/SegmentedControl'
import layout from '../../components/layout.module.css'
import { funnel, paymentWindowDays } from '../../data/salesData'
import type { FunnelStage } from '../../types/sales'
import { formatNumber, formatPercent } from '../../utils/formatting'
import { paymentConversionRatio } from '../../utils/sales'
import styles from './SalesFunnel.module.css'

const series = [
  { value: 'warm', label: 'Тёплые контакты', Icon: UsersRound },
  { value: 'hot', label: 'Горячие заявки', Icon: Flame },
] as const
const options = [{ value: 'both', label: 'Все' }, ...series] as const
type Filter = (typeof options)[number]['value']

const stages: { key: FunnelStage; label: string }[] = [
  { key: 'incoming', label: 'Входящие' },
  { key: 'dialogue', label: 'Начали диалог' },
  { key: 'orderOrDeposit', label: 'Оформили заказ или внесли деньги' },
  { key: 'paidInFull', label: `Полностью оплатили за ${paymentWindowDays} дней` },
]

const ratio = paymentConversionRatio(funnel)

function Outcome({ filter }: { filter: Filter }) {
  if (filter !== 'both') {
    const group = filter === 'warm' ? 'тёплых контактов' : 'горячих заявок'
    return (
      <span>
        Полная оплата за {paymentWindowDays} дней —{' '}
        <strong>
          {funnel.paidInFull[filter]} из {funnel.incoming[filter]}
        </strong>{' '}
        {group}.
      </span>
    )
  }

  if (ratio === null) return null
  return (
    <span>
      По горячим заявкам доля полной оплаты <strong>в {formatNumber(ratio)} раза выше</strong>, чем
      по тёплым контактам ({formatPercent(funnel.paidInFull.hot)} против{' '}
      {formatPercent(funnel.paidInFull.warm)}).
    </span>
  )
}

export function SalesFunnel() {
  const [filter, setFilter] = useState<Filter>('both')
  const visible = series.filter(({ value }) => filter === 'both' || value === filter)

  return (
    <section className={styles.funnel} aria-labelledby="funnel-title">
      <div className={layout.row}>
        <div>
          <h3 id="funnel-title">Воронка продаж</h3>
          <p>На {funnel.incoming.warm} обращений каждого типа</p>
        </div>
        <SegmentedControl
          className={styles.filter}
          label="Тип воронки"
          options={options}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <ul className={styles.legend} aria-label="Типы обращений">
        {visible.map(({ value, label, Icon }) => (
          <li key={value}>
            <Icon className={styles[value]} size={17} aria-hidden="true" />
            {label}
          </li>
        ))}
      </ul>
      <ol className={styles.stages}>
        {stages.map(({ key, label }) => (
          <li key={key}>
            <div className={styles.stage}>{label}</div>
            <div className={styles.rows}>
              {visible.map(({ value, label: name, Icon }) => {
                const percent = funnel[key][value]
                return (
                  <div className={styles.row} key={value}>
                    <Icon size={16} aria-hidden="true" className={styles[value]} />
                    <div
                      role="meter"
                      aria-label={`${label} — ${name}`}
                      aria-valuemin={0}
                      aria-valuemax={funnel.incoming[value]}
                      aria-valuenow={percent}
                      aria-valuetext={formatPercent(percent)}
                      className={styles.track}
                    >
                      <div className={styles[value]} style={{ width: `${percent}%` }} />
                    </div>
                    <strong aria-hidden="true">{formatPercent(percent)}</strong>
                  </div>
                )
              })}
            </div>
          </li>
        ))}
      </ol>
      <div className={styles.outcome} aria-live="polite">
        <TrendingUp size={20} aria-hidden="true" />
        <Outcome filter={filter} />
      </div>
    </section>
  )
}

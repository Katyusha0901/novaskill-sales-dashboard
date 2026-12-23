import { Clock3, MessageSquareText, PhoneOutgoing } from 'lucide-react'
import type { EChartsOption } from 'echarts'
import { Chart, type ChartTheme } from '../../components/ChartContainer/Chart'
import { ChartContainer } from '../../components/ChartContainer/ChartContainer'
import { eveningFlow, outsourceTeam } from '../../data/salesData'
import { formatApproximate, formatNumber, formatPercent } from '../../utils/formatting'
import { dailyTeamTotals } from '../../utils/sales'
import styles from './OutsourceTeamChart.module.css'

const { headcount, averageShiftSize } = outsourceTeam
const totals = dailyTeamTotals(outsourceTeam)
const activity = [
  { key: 'activityHours', label: 'чел/час', step: 10, Icon: Clock3 },
  { key: 'callAttempts', label: 'звонков', step: 1000, Icon: PhoneOutgoing },
  { key: 'messages', label: 'сообщений', step: 1000, Icon: MessageSquareText },
] as const

const startHour = 9
const endHour = 23
const boundary = 18
const timePosition = (hour: number) => `${((hour - startHour) / (endHour - startHour)) * 100}%`

function decimalHour(time: string) {
  const [hour = 0, minutes = 0] = time.split(':').map(Number)
  return hour + minutes / 60
}

const eveningStart = decimalHour(eveningFlow.start)
const eveningEnd = decimalHour(eveningFlow.end)
const eveningRange = `${eveningFlow.start}–${eveningFlow.end}`

function flowOptions(theme: ChartTheme): EChartsOption {
  // Высоты задают форму схемы, почасовых наблюдений в ТЗ нет.
  const beforeEvening = 0.96 - eveningFlow.sharePercent / 100
  return {
    grid: { top: 0, left: 0, right: 0, bottom: 0 },
    xAxis: { type: 'value', min: startHour, max: endHour, show: false },
    yAxis: { type: 'value', min: 0, max: 1.06, show: false },
    series: [
      {
        type: 'line',
        silent: true,
        smooth: 0.4,
        showSymbol: false,
        data: [
          [startHour, 0],
          [13, 0.065],
          [16, 0.15],
          [eveningStart, beforeEvening],
          [21, 0.73],
          [eveningEnd, 0.96],
          [endHour, 1],
        ],
        lineStyle: { width: 3, color: theme.warm },
        areaStyle: {
          color: {
            type: 'linear',
            x: 0,
            y: 0,
            x2: 0,
            y2: 1,
            colorStops: [
              { offset: 0, color: theme.warm + '73' },
              { offset: 1, color: theme.warm + '0d' },
            ],
          },
        },
      },
    ],
  }
}

export function OutsourceTeamChart() {
  return (
    <ChartContainer
      title="Текущая аутсорсинговая команда"
      subtitle={`${headcount} в штате · ${formatNumber(averageShiftSize)} в среднем в смене`}
    >
      <div className={styles.timeline}>
        <div className={styles.plot}>
          <div
            className={styles.evening}
            style={{
              left: timePosition(eveningStart),
              right: `calc(100% - ${timePosition(eveningEnd)})`,
            }}
          >
            <strong>{formatPercent(eveningFlow.sharePercent)}</strong>
            <span>контактов</span>
            <span>{eveningRange}</span>
          </div>
          <div className={styles.curve}>
            <Chart
              description="Схема накопленного притока клиентов с ускорением вечером. Почасовых данных нет."
              options={flowOptions}
            />
          </div>
          <div className={styles.boundary} style={{ left: timePosition(boundary) }} />
          <div className={styles.activity}>
            {activity.map(({ key, label, step, Icon }) => (
              <div className={styles.stat} key={key}>
                <Icon size={18} aria-hidden="true" />
                <strong>{formatApproximate(totals[key], step)}</strong>
                <span>{label}</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.axis}>
          <span>0{startHour}:00</span>
          <span style={{ left: timePosition(boundary) }}>{boundary}:00</span>
          <span>{endHour}:00</span>
        </div>
      </div>
      <div className={styles.legend}>
        <span>Приток клиентов за день (схема)</span>
        <span>Условный конец рабочего дня</span>
      </div>
    </ChartContainer>
  )
}

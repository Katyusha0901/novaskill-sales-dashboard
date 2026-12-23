import type { EChartsOption, PieSeriesOption } from 'echarts'
import { Chart, type ChartTheme } from '../../components/ChartContainer/Chart'
import { ChartContainer } from '../../components/ChartContainer/ChartContainer'
import { responseMetrics } from '../../data/salesData'
import { formatPercent } from '../../utils/formatting'
import { otherFirstRepliesPercent } from '../../utils/sales'
import styles from './ProblemAnalysis.module.css'

const {
  within15MinutesPercent: fast,
  within3WorkingHoursPercent: working,
  automationFirstPercent: automated,
} = responseMetrics
const other = otherFirstRepliesPercent(automated)

function speedOptions(theme: ChartTheme): EChartsOption {
  function ring(value: number, color: string, radius: string[]): PieSeriesOption {
    return {
      type: 'pie',
      radius,
      silent: true,
      label: { show: false },
      data: [
        { value, itemStyle: { color } },
        { value: 100 - value, itemStyle: { color: theme.line } },
      ],
    }
  }

  return {
    series: [ring(working, theme.warm, ['74%', '90%']), ring(fast, theme.hot, ['50%', '66%'])],
  }
}

export function ResponseSpeedChart() {
  return (
    <ChartContainer title="Скорость ответа">
      <div className={styles.chart}>
        <Chart
          description={`Внутреннее кольцо — ${formatPercent(fast)} за 15 минут. Внешнее — ${formatPercent(working)} за 3 рабочих часа.`}
          options={speedOptions}
        />
        <strong className={styles.center} aria-hidden="true">
          {formatPercent(fast)}
        </strong>
      </div>
      <ul className={styles.legend} aria-label="Сроки ответа">
        <li>
          <i className={styles.inner} />
          <b>{formatPercent(fast)}</b> за 15 минут
        </li>
        <li>
          <i className={styles.outer} />
          <b>{formatPercent(working)}</b> за 3 рабочих часа
        </li>
      </ul>
    </ChartContainer>
  )
}

function automationOptions(theme: ChartTheme, width: number): EChartsOption {
  const compact = width < 275
  return {
    textStyle: { fontFamily: theme.font },
    series: [
      {
        type: 'pie',
        silent: true,
        radius: compact ? ['45%', '71%'] : ['55%', '90%'],
        itemStyle: { borderColor: theme.surface, borderWidth: 2 },
        label: {
          position: 'outside',
          formatter: '{d}%',
          color: theme.ink,
          fontSize: compact ? 14 : 16,
          fontWeight: 700,
          distanceToLabelLine: 4,
          bleedMargin: 0,
        },
        labelLine: {
          length: compact ? 7 : 11,
          length2: compact ? 5 : 9,
          lineStyle: { width: 1.5 },
        },
        data: [
          { value: automated, name: 'Отвечает автоматика', itemStyle: { color: theme.automation } },
          { value: other, name: 'Остальные', itemStyle: { color: theme.otherReplies } },
        ],
      },
    ],
  }
}

export function AutomationChart() {
  return (
    <ChartContainer title="Первый ответ">
      <div className={styles.chart}>
        <Chart
          description={`На ${formatPercent(automated)} входящих сообщений сначала отвечает только автоматика. Остальные — ${formatPercent(other)}.`}
          options={automationOptions}
        />
      </div>
      <ul className={styles.legend} aria-label="Категории первого ответа">
        <li>
          <i className={styles.automated} />
          Отвечает автоматика
        </li>
        <li>
          <i className={styles.other} />
          Остальные
        </li>
      </ul>
    </ChartContainer>
  )
}

import type { BarSeriesOption, EChartsOption } from 'echarts'
import { Chart, type ChartTheme } from '../../components/ChartContainer/Chart'
import { ChartContainer } from '../../components/ChartContainer/ChartContainer'
import type { ActualMonth, SalesPeriod } from '../../types/sales'
import { formatNumber, monthName } from '../../utils/formatting'
import type { periodMetrics } from '../../utils/growth'
import styles from './LeadsDynamicsChart.module.css'

interface LeadsDynamicsChartProps {
  periods: SalesPeriod[]
  selected: ActualMonth
  metrics: ReturnType<typeof periodMetrics>
}

const axesInset = 34
const seriesNames = { warm: 'Тёплые контакты', hot: 'Горячие заявки' }

function Legend() {
  return (
    <span className={styles.legend}>
      <span>
        <i className={styles.warm} />
        {seriesNames.warm}
      </span>
      <span>
        <i className={styles.hot} />
        {seriesNames.hot}
      </span>
      <span>
        <i className={styles.forecast} />
        Прогноз
      </span>
    </span>
  )
}

export function LeadsDynamicsChart({ periods, selected, metrics }: LeadsDynamicsChartProps) {
  const { warm, hot, contactsPerApplication } = metrics

  function chartOptions(theme: ChartTheme, width: number): EChartsOption {
    const compact = width < 480
    function bars(key: keyof typeof seriesNames): BarSeriesOption {
      const color = theme[key]
      const forecastColor = key === 'warm' ? theme.warmSoft : theme.hotSoft
      return {
        name: seriesNames[key],
        type: 'bar',
        silent: true,
        barWidth: '29%',
        barMaxWidth: 52,
        barGap: '24%',
        label: {
          show: true,
          position: 'top',
          color: theme.ink,
          distance: 6,
          fontSize: compact ? 11 : 13,
          fontWeight: 600,
        },
        itemStyle: { borderRadius: [compact ? 3 : 6, compact ? 3 : 6, 0, 0] },
        data: periods.map((period) => ({
          value: period[key],
          itemStyle:
            period.kind === 'forecast'
              ? { color: forecastColor, borderColor: color, borderType: 'dashed', borderWidth: 1.5 }
              : { color, opacity: period.month === selected ? 1 : 0.82 },
          label: { opacity: 1 },
        })),
      }
    }
    return {
      textStyle: { fontFamily: theme.font },
      grid: { top: 14, bottom: 10, left: axesInset, right: 0, outerBoundsMode: 'none' },
      xAxis: { type: 'category', data: periods.map((p) => monthName(p.month)), show: false },
      yAxis: {
        type: 'value',
        min: 0,
        max: 300,
        interval: 50,
        axisLabel: { color: theme.muted, fontSize: compact ? 11 : 12, margin: 9 },
        splitLine: { lineStyle: { color: theme.line, type: 'dashed' } },
      },
      series: [bars('warm'), bars('hot')],
    }
  }

  const description = periods
    .map(
      (p) =>
        `${monthName(p.month)}${p.kind === 'forecast' ? ' (прогноз)' : ''} — ${p.warm} и ${p.hot}`,
    )
    .join(', ')

  return (
    <ChartContainer
      title="Динамика обращений"
      subtitle={<Legend />}
      note={
        <div className={styles.notes}>
          <span>
            <strong>{monthName(selected)}</strong> · В среднем за день тёплых контактов —{' '}
            {warm.daily}, горячих заявок — {hot.daily}.
            {contactsPerApplication !== null &&
              ` На одну заявку приходится ${formatNumber(contactsPerApplication)} контакта.`}
          </span>
          <span>Прогноз по среднему абсолютному месячному приросту за июнь–август.</span>
        </div>
      }
    >
      <div className={styles.plot}>
        <div className={styles.bands} style={{ left: axesInset }} aria-hidden="true">
          {periods.map((p) => (
            <div key={p.month} className={p.month === selected ? styles.selected : undefined}>
              <span>
                <span className={styles.long}>{monthName(p.month)}</span>
                <span className={styles.short}>{monthName(p.month).slice(0, 3)}</span>
              </span>
              {p.kind === 'forecast' && <small>Прогноз</small>}
            </div>
          ))}
        </div>
        <div className={styles.chart}>
          <Chart
            description={`В среднем за день, тёплые контакты и горячие заявки. ${description}.`}
            options={chartOptions}
          />
        </div>
      </div>
    </ChartContainer>
  )
}

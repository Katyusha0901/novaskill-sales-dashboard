import { useLayoutEffect, useRef, useState } from 'react'
import * as echarts from 'echarts/core'
import { BarChart, LineChart, PieChart } from 'echarts/charts'
import { GridComponent } from 'echarts/components'
import { SVGRenderer } from 'echarts/renderers'
import ReactEChartsCore from 'echarts-for-react/lib/core'
import type { EChartsOption } from 'echarts'

echarts.use([GridComponent, BarChart, LineChart, PieChart, SVGRenderer])

function readTheme(element: HTMLElement) {
  const styles = getComputedStyle(element)
  const color = (name: string) => styles.getPropertyValue('--' + name).trim()
  return {
    font: styles.fontFamily,
    ink: color('ink'),
    surface: color('surface'),
    muted: color('muted'),
    line: color('line'),
    warm: color('warm'),
    hot: color('hot'),
    automation: color('automation'),
    otherReplies: color('other-replies'),
    warmSoft: color('accent-soft'),
    hotSoft: color('hot-soft'),
  }
}

export type ChartTheme = ReturnType<typeof readTheme>

interface ChartProps {
  description: string
  options: (theme: ChartTheme, width: number) => EChartsOption
}

export function Chart({ description, options }: ChartProps) {
  const container = useRef<HTMLDivElement>(null)
  const chart = useRef<ReactEChartsCore>(null)
  const [size, setSize] = useState<{ width: number; theme: ChartTheme }>()

  useLayoutEffect(() => {
    const element = container.current
    if (!element || typeof ResizeObserver === 'undefined') return
    const theme = readTheme(element)
    const observer = new ResizeObserver(() => {
      const width = element.clientWidth
      const height = element.clientHeight
      if (!width || !height) return
      setSize({ width, theme })
      // SVG сохраняет размеры, переданные при инициализации, если вызвать resize без параметров.
      chart.current?.getEchartsInstance()?.resize({ width, height })
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [])

  return (
    <div
      ref={container}
      role="img"
      aria-label={description}
      style={{ width: '100%', height: '100%' }}
    >
      {size && (
        <ReactEChartsCore
          ref={chart}
          echarts={echarts}
          autoResize={false}
          opts={{ renderer: 'svg' }}
          style={{ height: '100%', width: '100%' }}
          option={{ animation: false, ...options(size.theme, size.width) }}
        />
      )}
    </div>
  )
}

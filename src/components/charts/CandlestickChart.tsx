'use client'

import { useState, useRef, useEffect } from 'react'
import {
  createChart,
  CandlestickSeries,
  HistogramSeries,
  ColorType,
  type IChartApi,
  type DeepPartial,
  type ChartOptions,
  type LineWidth,
} from 'lightweight-charts'
import { type OHLCVData, type LineData } from './BaseChart'

type TimeframeKey = '1D' | '1W' | '1M' | '3M' | '1Y'

const TIMEFRAME_DAYS: Record<TimeframeKey, number> = {
  '1D': 1, '1W': 7, '1M': 30, '3M': 90, '1Y': 365,
}

interface CandlestickChartProps {
  data:        OHLCVData[]
  volumeData?: LineData[]
  height?:     number
  className?:  string
}

const BASE_OPTIONS: DeepPartial<ChartOptions> = {
  layout: {
    background: { type: ColorType.Solid, color: '#0b1e30' },
    textColor:  '#7a8ba0',
    fontSize:   12,
    fontFamily: 'JetBrains Mono, monospace',
  },
  grid: {
    vertLines: { color: 'rgba(255,255,255,0.07)' },
    horzLines: { color: 'rgba(255,255,255,0.07)' },
  },
  crosshair: {
    vertLine: { color: '#ba8f34', width: 1 as LineWidth },
    horzLine: { color: '#ba8f34', width: 1 as LineWidth },
  },
  rightPriceScale: { borderColor: 'rgba(255,255,255,0.07)' },
  timeScale:       { borderColor: 'rgba(255,255,255,0.07)', timeVisible: true },
}

export function CandlestickChart({ data, volumeData, height = 400, className }: CandlestickChartProps): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef     = useRef<IChartApi | null>(null)
  const [timeframe, setTimeframe] = useState<TimeframeKey>('1M')

  useEffect(() => {
    if (!containerRef.current || data.length === 0) return

    const chart = createChart(containerRef.current, {
      ...BASE_OPTIONS,
      width:  containerRef.current.clientWidth,
      height: volumeData ? height - 80 : height,
    })
    chartRef.current = chart

    const candleSeries = chart.addSeries(CandlestickSeries, {
      upColor:         '#22c896',
      downColor:       '#e05c5c',
      borderUpColor:   '#22c896',
      borderDownColor: '#e05c5c',
      wickUpColor:     '#22c896',
      wickDownColor:   '#e05c5c',
    })

    const cutoff   = Date.now() - TIMEFRAME_DAYS[timeframe] * 86400 * 1000
    const filtered = data.filter(d => {
      const t = typeof d.time === 'string'
        ? new Date(d.time as string).getTime()
        : typeof d.time === 'number'
          ? (d.time as number) * 1000
          : 0
      return t >= cutoff
    })
    candleSeries.setData(filtered.length > 0 ? filtered : data)

    if (volumeData && volumeData.length > 0) {
      const volSeries = chart.addSeries(HistogramSeries, {
        color: 'rgba(186,143,52,0.4)',
        priceFormat: { type: 'volume' },
        priceScaleId: 'volume',
      })
      volSeries.setData(volumeData)
      chart.priceScale('volume').applyOptions({ scaleMargins: { top: 0.8, bottom: 0 } })
    }

    chart.timeScale().fitContent()

    const ro = new ResizeObserver(() => {
      if (containerRef.current) chart.applyOptions({ width: containerRef.current.clientWidth })
    })
    ro.observe(containerRef.current)

    return () => { ro.disconnect(); chart.remove() }
  }, [timeframe]) // intentional: timeframe triggers full chart recreation

  return (
    <div
      className={className}
      style={{ position: 'relative', background: 'var(--color-surface)', border: '1px solid var(--color-line)', borderTop: '2px solid var(--color-gold)', width: '100%' }}
    >
      <div style={{ display: 'flex', gap: '1px', padding: '12px 16px', borderBottom: '1px solid var(--color-line)', background: 'var(--color-base)' }}>
        {(Object.keys(TIMEFRAME_DAYS) as TimeframeKey[]).map(tf => (
          <button
            key={tf}
            onClick={() => setTimeframe(tf)}
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'var(--fs-label)',
              letterSpacing: '0.08em',
              padding:       '4px 10px',
              background:    timeframe === tf ? 'var(--color-gold-dim)' : 'var(--color-surface)',
              border:        `1px solid ${timeframe === tf ? 'var(--color-gold-border)' : 'var(--color-line)'}`,
              color:         timeframe === tf ? 'var(--color-gold)' : 'var(--color-text-mid)',
              cursor:        'pointer',
              transition:    'all 150ms ease',
            }}
          >
            {tf}
          </button>
        ))}
      </div>
      <div ref={containerRef} style={{ width: '100%', height }} />
    </div>
  )
}

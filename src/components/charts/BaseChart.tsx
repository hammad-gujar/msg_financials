'use client'

import { useEffect, useRef }    from 'react'
import { motion }               from 'framer-motion'
import { FADE_IN }              from '@/constants/animation'
import {
  createChart,
  AreaSeries,
  LineSeries,
  CandlestickSeries,
  HistogramSeries,
  ColorType,
  type IChartApi,
  type DeepPartial,
  type ChartOptions,
  type LineWidth,
  type Time,
} from 'lightweight-charts'

export type ChartType = 'area' | 'candlestick' | 'line' | 'histogram'

export interface OHLCVData {
  time:    Time
  open:    number
  high:    number
  low:     number
  close:   number
  volume?: number
}

export interface LineData {
  time:  Time
  value: number
}

interface BaseChartProps {
  type:       ChartType
  data:       LineData[] | OHLCVData[]
  height?:    number
  className?: string
  options?:   DeepPartial<ChartOptions>
}

const BASE_OPTIONS: DeepPartial<ChartOptions> = {
  layout: {
    background:  { type: ColorType.Solid, color: '#0b1e30' },
    textColor:   '#7a8ba0',
    fontSize:    12,
    fontFamily:  'JetBrains Mono, monospace',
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

export function BaseChart({ type, data, height = 300, className, options }: BaseChartProps): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null)
  const chartRef     = useRef<IChartApi | null>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const merged: DeepPartial<ChartOptions> = {
      ...BASE_OPTIONS,
      ...options,
      layout: { ...BASE_OPTIONS.layout, ...(options?.layout ?? {}) },
      grid:   { ...BASE_OPTIONS.grid,   ...(options?.grid   ?? {}) },
      width:  containerRef.current.clientWidth,
      height,
    }

    const chart = createChart(containerRef.current, merged)
    chartRef.current = chart

    if (type === 'area') {
      const s = chart.addSeries(AreaSeries, {
        lineColor:   '#ba8f34',
        topColor:    'rgba(186,143,52,0.20)',
        bottomColor: 'rgba(186,143,52,0.00)',
        lineWidth:   2 as LineWidth,
      })
      s.setData(data as LineData[])
    } else if (type === 'line') {
      const s = chart.addSeries(LineSeries, { color: '#ba8f34', lineWidth: 2 as LineWidth })
      s.setData(data as LineData[])
    } else if (type === 'candlestick') {
      const s = chart.addSeries(CandlestickSeries, {
        upColor:         '#22c896',
        downColor:       '#e05c5c',
        borderUpColor:   '#22c896',
        borderDownColor: '#e05c5c',
        wickUpColor:     '#22c896',
        wickDownColor:   '#e05c5c',
      })
      s.setData(data as OHLCVData[])
    } else if (type === 'histogram') {
      const s = chart.addSeries(HistogramSeries, {
        color: 'rgba(186,143,52,0.4)',
        priceFormat: { type: 'volume' },
      })
      s.setData(data as LineData[])
    }

    chart.timeScale().fitContent()

    const ro = new ResizeObserver(() => {
      if (containerRef.current) chart.applyOptions({ width: containerRef.current.clientWidth })
    })
    ro.observe(containerRef.current)

    return () => { ro.disconnect(); chart.remove() }
  }, []) // intentional: chart is created once, data updates handled by series.setData

  return (
    <motion.div
      className={className}
      variants={FADE_IN}
      initial="hidden"
      animate="visible"
      style={{
        position:   'relative',
        background: 'var(--color-surface)',
        border:     '1px solid var(--color-line)',
        borderTop:  '2px solid var(--color-gold)',
        width:      '100%',
        overflow:   'hidden',
      }}
    >
      <div ref={containerRef} style={{ width: '100%', height }} />
    </motion.div>
  )
}

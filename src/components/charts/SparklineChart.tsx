'use client'

import { useEffect, useRef } from 'react'
import {
  createChart,
  AreaSeries,
  ColorType,
  type LineWidth,
} from 'lightweight-charts'
import { type LineData } from './BaseChart'

interface SparklineChartProps {
  data:       LineData[]
  height?:    number
  positive?:  boolean
  className?: string
}

export function SparklineChart({ data, height = 60, positive, className }: SparklineChartProps): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current || data.length === 0) return

    const lineColor = positive === false
      ? 'rgba(224,92,92,0.8)'
      : positive === true
        ? 'rgba(34,200,150,0.8)'
        : '#ba8f34'

    const chart = createChart(containerRef.current, {
      layout: {
        background: { type: ColorType.Solid, color: 'transparent' },
        textColor:  'transparent',
        fontSize:   1,
      },
      grid:        { vertLines: { visible: false }, horzLines: { visible: false } },
      crosshair:   { vertLine: { visible: false }, horzLine: { visible: false } },
      rightPriceScale: { visible: false },
      leftPriceScale:  { visible: false },
      timeScale:       { visible: false },
      handleScroll:    false,
      handleScale:     false,
      width:  containerRef.current.clientWidth,
      height,
    })

    const series = chart.addSeries(AreaSeries, {
      lineColor,
      topColor:         lineColor.replace('0.8', '0.15'),
      bottomColor:      lineColor.replace('0.8', '0.0'),
      lineWidth:        1.5 as LineWidth,
      priceLineVisible: false,
      lastValueVisible: false,
    })

    series.setData(data)
    chart.timeScale().fitContent()

    const ro = new ResizeObserver(() => {
      if (containerRef.current) chart.applyOptions({ width: containerRef.current.clientWidth })
    })
    ro.observe(containerRef.current)

    return () => { ro.disconnect(); chart.remove() }
  }, [data]) // data change recreates the chart with new values

  return (
    <div
      ref={containerRef}
      className={className}
      style={{ width: '100%', height, overflow: 'hidden' }}
    />
  )
}

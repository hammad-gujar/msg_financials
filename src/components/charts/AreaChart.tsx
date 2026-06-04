'use client'

import { BaseChart, type LineData } from './BaseChart'

interface AreaChartProps {
  data:       LineData[]
  height?:    number
  className?: string
}

export function AreaChart({ data, height = 300, className }: AreaChartProps): React.JSX.Element {
  return (
    <BaseChart
      type="area"
      data={data}
      height={height}
      className={className}
    />
  )
}

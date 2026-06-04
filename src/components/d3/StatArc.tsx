'use client'

import { useRef, useEffect } from 'react'
import * as d3               from 'd3'
import { D3_COLORS }         from '@/constants/d3Colors'
import type { StatArcProps } from '@/types/d3'

const FILTER_ID = 'arc-glow'

export function StatArc({
  value,
  maxValue,
  size        = 120,
  strokeWidth = 6,
  color       = D3_COLORS.gold,
  className   = '',
}: StatArcProps): React.JSX.Element {
  const svgRef      = useRef<SVGSVGElement>(null)
  const trackRef    = useRef<SVGPathElement | null>(null)
  const fillRef     = useRef<SVGPathElement | null>(null)

  const START  = -Math.PI * 0.75
  const TOTAL  = Math.PI * 1.5       // 270° sweep
  const R_OUT  = size / 2 - 4
  const R_IN   = R_OUT - strokeWidth

  const arcGen = d3.arc<d3.DefaultArcObject>()
    .innerRadius(R_IN)
    .outerRadius(R_OUT)
    .startAngle(START)

  // Initialise SVG structure once
  useEffect(() => {
    const svg = svgRef.current
    if (!svg) return

    const sel = d3.select(svg)
    sel.selectAll('*').remove()

    // Glow filter
    const defs   = sel.append('defs')
    const filter = defs.append('filter')
      .attr('id', FILTER_ID)
      .attr('x', '-50%').attr('y', '-50%')
      .attr('width', '200%').attr('height', '200%')
    filter.append('feGaussianBlur')
      .attr('in', 'SourceGraphic')
      .attr('stdDeviation', 3)

    const g = sel.append('g')
      .attr('transform', `translate(${size / 2}, ${size / 2})`)

    // Track arc (full 270°)
    trackRef.current = g.append('path')
      .datum({} as d3.DefaultArcObject)
      .attr('fill', 'none')
      .attr('stroke', D3_COLORS.line)
      .attr('stroke-width', strokeWidth)
      .attr('stroke-linecap', 'round')
      .attr('d', arcGen({ innerRadius: R_IN, outerRadius: R_OUT, startAngle: START, endAngle: START + TOTAL } as d3.DefaultArcObject) ?? '')
      .node()

    // Fill arc (animated)
    fillRef.current = g.append('path')
      .datum({} as d3.DefaultArcObject)
      .attr('fill', 'none')
      .attr('stroke', color)
      .attr('stroke-width', strokeWidth)
      .attr('stroke-linecap', 'round')
      .attr('filter', `url(#${FILTER_ID})`)
      .node()

    return () => {
      d3.select(svg).selectAll('*').remove()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [size, strokeWidth, color])

  // Update fill arc whenever value changes
  useEffect(() => {
    if (!fillRef.current) return
    const fraction   = maxValue > 0 ? Math.min(1, Math.max(0, value / maxValue)) : 0
    const endAngle   = START + TOTAL * fraction

    d3.select(fillRef.current)
      .transition()
      .duration(16)
      .attr('d', arcGen({ innerRadius: R_IN, outerRadius: R_OUT, startAngle: START, endAngle } as d3.DefaultArcObject) ?? '')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [value, maxValue])

  return (
    <svg
      ref={svgRef}
      width={size}
      height={size}
      style={{ display: 'block', pointerEvents: 'none' }}
      aria-hidden="true"
      className={className}
    />
  )
}

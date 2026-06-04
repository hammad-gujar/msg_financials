'use client'

import { useRef, useEffect } from 'react'
import { useInView }         from 'framer-motion'
import * as d3               from 'd3'
import { D3_COLORS }         from '@/constants/d3Colors'
import type { WavePoint, SectionDividerProps } from '@/types/d3'

export function SectionDivider({ variant = 'a', className = '' }: SectionDividerProps): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef       = useRef<SVGSVGElement>(null)
  const pathRef      = useRef<SVGPathElement | null>(null)
  const animatedRef  = useRef(false)

  const inView = useInView(containerRef, { once: true, margin: '-40px' })

  useEffect(() => {
    const container = containerRef.current
    const svg       = svgRef.current
    if (!container || !svg) return

    let width = container.clientWidth
    const H   = 40

    function buildPath(w: number): string {
      const lineGen = d3.line<WavePoint>()
        .x(d => d.x)
        .y(d => d.y)
        .curve(d3.curveCatmullRom.alpha(0.5))

      const pts: WavePoint[] = variant === 'a'
        ? [
            { x: 0,        y: 20 },
            { x: w * 0.3,  y: 18 },
            { x: w * 0.5,  y: 22 },
            { x: w * 0.7,  y: 18 },
            { x: w,        y: 20 },
          ]
        : [
            { x: 0,        y: 28 },
            { x: w * 0.25, y: 22 },
            { x: w * 0.5,  y: 12 },
            { x: w * 0.75, y: 22 },
            { x: w,        y: 28 },
          ]

      return lineGen(pts) ?? ''
    }

    const sel  = d3.select(svg)
    sel.selectAll('*').remove()

    const path = sel.append('path')
      .attr('fill',             'none')
      .attr('stroke',           D3_COLORS.gold)
      .attr('stroke-width',     1)
      .attr('opacity',          0.35)
      .attr('stroke-linecap',   'round')
      .attr('d',                buildPath(width))
      .node()

    pathRef.current = path

    if (path) {
      const totalLength = path.getTotalLength()
      d3.select(path)
        .attr('stroke-dasharray',  totalLength)
        .attr('stroke-dashoffset', totalLength)
    }

    const observer = new ResizeObserver(entries => {
      const entry = entries[0]
      if (!entry) return
      width = entry.contentRect.width
      d3.select(svg).attr('width', width)
      if (pathRef.current) {
        const newD = buildPath(width)
        d3.select(pathRef.current).attr('d', newD)
        const newLen = pathRef.current.getTotalLength()
        d3.select(pathRef.current)
          .attr('stroke-dasharray',  newLen)
          .attr('stroke-dashoffset', animatedRef.current ? 0 : newLen)
      }
    })
    observer.observe(container)

    return () => {
      observer.disconnect()
      sel.selectAll('*').remove()
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [variant])

  // Trigger draw-on animation when scrolled into view
  useEffect(() => {
    if (!inView || animatedRef.current || !pathRef.current) return
    animatedRef.current = true
    const path      = pathRef.current
    const totalLen  = path.getTotalLength()
    d3.select(path)
      .transition()
      .duration(1000)
      .ease(d3.easeCubicOut)
      .attr('stroke-dashoffset', 0)
      .attr('stroke-dasharray',  totalLen)
  }, [inView])

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      style={{ width: '100%', height: '40px', pointerEvents: 'none' }}
    >
      <svg
        ref={svgRef}
        style={{ width: '100%', height: '40px', display: 'block', overflow: 'visible' }}
      />
    </div>
  )
}

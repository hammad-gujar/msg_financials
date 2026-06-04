'use client'

import { useRef, useEffect } from 'react'
import { motion }            from 'framer-motion'
import * as d3               from 'd3'
import { D3_COLORS }         from '@/constants/d3Colors'

interface BarDatum {
  id:        number
  height:    number   // 0..1 relative to usable height
  direction: 'up' | 'down'
  pct:       number   // simulated % change for tooltip
}

const BAR_COUNT    = 42
const INTERVAL_MS  = 650
const BASE_OPACITY = 0.20
const HOVER_OPACITY = 0.65

let _idCounter = 0

function randomBar(prev?: BarDatum): BarDatum {
  const direction: 'up' | 'down' = Math.random() > 0.48 ? 'up' : 'down'
  const pct    = parseFloat((Math.random() * 2.2 + 0.1).toFixed(2))
  const prevH  = prev?.height ?? 0.45
  const delta  = (Math.random() - 0.5) * 0.35
  const height = Math.min(0.88, Math.max(0.12, prevH + delta))
  return { id: ++_idCounter, height, direction, pct }
}

function seedBars(): BarDatum[] {
  const bars: BarDatum[] = []
  for (let i = 0; i < BAR_COUNT; i++) bars.push(randomBar(bars[bars.length - 1]))
  return bars
}

export function MarketBars(): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef       = useRef<SVGSVGElement>(null)
  const barsRef      = useRef<BarDatum[]>(seedBars())
  const tooltipRef   = useRef<SVGGElement | null>(null)

  useEffect(() => {
    const container = containerRef.current
    const svg       = svgRef.current
    if (!container || !svg) return

    let width   = container.clientWidth
    let height  = container.clientHeight
    const USABLE_TOP = 0.45  // bars occupy lower 55% of container

    const svgSel = d3.select(svg)

    /* ── Clip path so bars don't overflow the SVG ── */
    svgSel.append('defs').append('clipPath')
      .attr('id', 'bars-clip')
      .append('rect')
      .attr('x', 0).attr('y', 0)
      .attr('width', width).attr('height', height)

    const g = svgSel.append('g').attr('clip-path', 'url(#bars-clip)')

    /* ── Tooltip group ── */
    const tip = svgSel.append('g').attr('opacity', 0)
    tip.append('text')
      .attr('font-family', 'JetBrains Mono, monospace')
      .attr('font-size',   11)
      .attr('text-anchor', 'middle')
    tooltipRef.current = tip.node()

    function barX(i: number, w: number): number {
      const gap      = Math.max(2, w * 0.004)
      const barWidth = (w - gap * (BAR_COUNT + 1)) / BAR_COUNT
      return gap + i * (barWidth + gap)
    }

    function barWidth(w: number): number {
      const gap = Math.max(2, w * 0.004)
      return Math.max(4, (w - gap * (BAR_COUNT + 1)) / BAR_COUNT)
    }

    function draw(animate: boolean) {
      const barsArea  = height * (1 - USABLE_TOP)
      const baselineY = height

      const rects = g.selectAll<SVGRectElement, BarDatum>('rect')
        .data(barsRef.current, d => d.id)

      /* EXIT — old bar slides off to the RIGHT */
      rects.exit()
        .transition().duration(INTERVAL_MS * 0.9).ease(d3.easeQuadInOut)
        .attr('x', width + barWidth(width) * 2)
        .attr('opacity', 0)
        .remove()

      /* UPDATE — all bars shift right to their new positions */
      rects.transition()
        .duration(animate ? INTERVAL_MS * 0.9 : 0)
        .ease(d3.easeQuadInOut)
        .attr('x',      (_d: BarDatum, i: number) => barX(i, width))
        .attr('width',  barWidth(width))
        .attr('y',      (d: BarDatum) => baselineY - d.height * barsArea)
        .attr('height', (d: BarDatum) => d.height * barsArea)

      /* ENTER — new bar slides in from the LEFT */
      rects.enter().append('rect')
        .attr('x',      -barWidth(width) * 2)
        .attr('y',      d => baselineY - d.height * barsArea)
        .attr('width',  barWidth(width))
        .attr('height', d => d.height * barsArea)
        .attr('fill',   d => d.direction === 'up' ? D3_COLORS.gain : D3_COLORS.loss)
        .attr('opacity', BASE_OPACITY)
        .attr('rx', 1)
        .attr('ry', 1)
        .style('cursor', 'crosshair')
        .style('pointer-events', 'all')
        .on('mouseover', function(event: MouseEvent, d: BarDatum) {
          const barEl = d3.select<SVGRectElement, BarDatum>(this)
          barEl.raise()
          barEl.transition().duration(120)
            .attr('opacity', HOVER_OPACITY)
            .attr('y',       parseFloat(barEl.attr('y')) - 6)
            .attr('height',  parseFloat(barEl.attr('height')) + 6)

          /* show tooltip above bar */
          const xPos  = parseFloat(barEl.attr('x')) + parseFloat(barEl.attr('width')) / 2
          const yPos  = parseFloat(barEl.attr('y')) - 12
          const tipSel = d3.select(tooltipRef.current)
          tipSel.select('text')
            .attr('x', xPos)
            .attr('y', yPos)
            .attr('fill', d.direction === 'up' ? D3_COLORS.gain : D3_COLORS.loss)
            .text(`${d.direction === 'up' ? '+' : '-'}${d.pct}%`)
          tipSel.transition().duration(120).attr('opacity', 1)
        })
        .on('mouseout', function(_event: MouseEvent, _d: BarDatum) {
          const barEl = d3.select<SVGRectElement, BarDatum>(this)
          const area  = height * (1 - USABLE_TOP)
          barEl.transition().duration(150)
            .attr('opacity', BASE_OPACITY)
            .attr('y',       height - _d.height * area)
            .attr('height',  _d.height * area)
          d3.select(tooltipRef.current).transition().duration(150).attr('opacity', 0)
        })
        .transition().duration(INTERVAL_MS * 0.9).ease(d3.easeQuadInOut)
        .attr('x', barX(0, width))
    }

    draw(false)

    /* ── Interval: prepend new bar at front every INTERVAL_MS ── */
    const timer = setInterval(() => {
      const prev = barsRef.current[0]
      barsRef.current = [randomBar(prev), ...barsRef.current.slice(0, BAR_COUNT - 1)]
      draw(true)
    }, INTERVAL_MS)

    /* ── ResizeObserver ── */
    const observer = new ResizeObserver(entries => {
      const entry = entries[0]
      if (!entry) return
      width  = entry.contentRect.width
      height = entry.contentRect.height
      svgSel.select('#bars-clip rect').attr('width', width).attr('height', height)
      draw(false)
    })
    observer.observe(container)

    return () => {
      clearInterval(timer)
      observer.disconnect()
      svgSel.selectAll('*').remove()
    }
  }, [])

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.4, delay: 0.6 }}
      aria-hidden="true"
      style={{
        position:      'absolute',
        inset:         0,
        pointerEvents: 'none',
        overflow:      'hidden',
        zIndex:        0,
      }}
    >
      <svg
        ref={svgRef}
        style={{ width: '100%', height: '100%', display: 'block', pointerEvents: 'none' }}
      />
    </motion.div>
  )
}

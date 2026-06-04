'use client'

import { useRef, useEffect } from 'react'
import * as d3               from 'd3'
import { D3_COLORS }         from '@/constants/d3Colors'
import type { WavePoint, TickerPulseProps } from '@/types/d3'

export function TickerPulse({ className = '' }: TickerPulseProps): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef       = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const svg       = svgRef.current
    if (!container || !svg) return

    let rafId  = 0
    let phase1 = 0
    let phase2 = Math.PI
    let width  = container.clientWidth
    let height = container.clientHeight

    const sel    = d3.select(svg)
    const path1  = sel.append('path')
      .attr('fill', 'none')
      .attr('stroke', D3_COLORS.gold)
      .attr('stroke-width', 1)
      .attr('opacity', 0.06)
    const path2  = sel.append('path')
      .attr('fill', 'none')
      .attr('stroke', D3_COLORS.gold)
      .attr('stroke-width', 0.5)
      .attr('opacity', 0.03)

    const lineGen = d3.line<WavePoint>()
      .x(d => d.x)
      .y(d => d.y)
      .curve(d3.curveCatmullRom.alpha(0.5))

    function buildWave(ph: number, amp: number, freq: number): WavePoint[] {
      const n   = Math.max(2, Math.floor(width / 6))
      const pts: WavePoint[] = []
      for (let i = 0; i <= n; i++) {
        const x = i * (width / n)
        const y = height / 2 + amp * Math.sin(freq * x + ph)
        pts.push({ x, y })
      }
      return pts
    }

    let frame = 0
    function loop() {
      if (document.visibilityState !== 'hidden') {
        // Update every frame for wave 1, every other frame for wave 2
        phase1 += 0.012
        if (frame % 2 === 0) phase2 += 0.008
        frame++
        path1.attr('d', lineGen(buildWave(phase1, 6,  0.015)) ?? '')
        path2.attr('d', lineGen(buildWave(phase2, 3,  0.025)) ?? '')
      }
      rafId = requestAnimationFrame(loop)
    }

    loop()

    function onVisibility() {
      if (document.visibilityState === 'visible') {
        rafId = requestAnimationFrame(loop)
      } else {
        cancelAnimationFrame(rafId)
      }
    }
    document.addEventListener('visibilitychange', onVisibility)

    const observer = new ResizeObserver(entries => {
      const entry = entries[0]
      if (!entry) return
      width  = entry.contentRect.width
      height = entry.contentRect.height
      sel.attr('width', width).attr('height', height)
    })
    observer.observe(container)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('visibilitychange', onVisibility)
      observer.disconnect()
      sel.selectAll('*').remove()
    }
  }, [])

  return (
    <div
      ref={containerRef}
      className={className}
      aria-hidden="true"
      style={{
        position:      'absolute',
        inset:         0,
        pointerEvents: 'none',
        zIndex:        0,
        overflow:      'hidden',
      }}
    >
      <svg
        ref={svgRef}
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
    </div>
  )
}

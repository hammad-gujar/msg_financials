'use client'

import { useRef, useEffect } from 'react'
import { motion }            from 'framer-motion'
import * as d3               from 'd3'
import { D3_COLORS }         from '@/constants/d3Colors'
import type { WavePoint }    from '@/types/d3'

export function HeroWave(): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null)
  const svgRef       = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const container = containerRef.current
    const svg       = svgRef.current
    if (!container || !svg) return

    let rafId    = 0
    let phase    = 0
    let width    = container.clientWidth
    let height   = container.clientHeight

    const svgSel = d3.select(svg)
    const path1  = svgSel.append('path')
      .attr('fill', 'none')
      .attr('stroke', D3_COLORS.gold)
      .attr('stroke-width', 1.5)
      .attr('opacity', 0.20)
    const path2  = svgSel.append('path')
      .attr('fill', 'none')
      .attr('stroke', D3_COLORS.gold)
      .attr('stroke-width', 0.8)
      .attr('opacity', 0.08)

    const lineGen = d3.line<WavePoint>()
      .x(d => d.x)
      .y(d => d.y)
      .curve(d3.curveCatmullRom.alpha(0.5))

    function buildPoints(ph: number): WavePoint[] {
      const n      = Math.max(2, Math.floor(width / 8))
      const baseY  = height * 0.70
      const amp    = 40
      const freq   = 0.08
      const pts: WavePoint[] = []
      for (let i = 0; i <= n; i++) {
        pts.push({ x: i * (width / n), y: baseY + amp * Math.sin(freq * i + ph) })
      }
      return pts
    }

    function draw() {
      const pts1 = buildPoints(phase)
      const pts2 = buildPoints(phase + Math.PI * 0.6)
      path1.attr('d', lineGen(pts1) ?? '')
      path2.attr('d', lineGen(pts2) ?? '')
    }

    function loop() {
      if (document.visibilityState !== 'hidden') {
        phase += 0.008
        draw()
      }
      rafId = requestAnimationFrame(loop)
    }

    draw()
    rafId = requestAnimationFrame(loop)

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
      d3.select(svg)
        .attr('width',  width)
        .attr('height', height)
      draw()
    })
    observer.observe(container)

    return () => {
      cancelAnimationFrame(rafId)
      document.removeEventListener('visibilitychange', onVisibility)
      observer.disconnect()
      d3.select(svg).selectAll('*').remove()
    }
  }, [])

  return (
    <motion.div
      ref={containerRef}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1.2, delay: 0.5 }}
      style={{
        position:      'absolute',
        inset:         0,
        pointerEvents: 'none',
        overflow:      'hidden',
        zIndex:        0,
      }}
      aria-hidden="true"
    >
      <svg
        ref={svgRef}
        style={{ width: '100%', height: '100%', display: 'block' }}
      />
    </motion.div>
  )
}

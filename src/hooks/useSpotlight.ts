'use client'

import { useRef, useCallback } from 'react'
import * as d3                 from 'd3'
import { D3_COLORS }           from '@/constants/d3Colors'
import type { SpotlightOptions } from '@/types/d3'

export function useSpotlight(options: SpotlightOptions = {}) {
  const {
    color   = D3_COLORS.gold,
    radius  = 200,
    opacity = 0.06,
  } = options

  const ref = useRef<HTMLDivElement>(null)

  // Touch devices: no-op
  const isTouch = typeof window !== 'undefined' && 'ontouchstart' in window

  const onMouseMove = useCallback((e: React.MouseEvent) => {
    if (isTouch || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x    = e.clientX - rect.left
    const y    = e.clientY - rect.top
    const rgb  = hexToRgba(color, opacity)
    d3.select(ref.current)
      .style('background', `radial-gradient(circle ${radius}px at ${x}px ${y}px, ${rgb}, transparent 80%)`)
  }, [isTouch, color, radius, opacity])

  const onMouseLeave = useCallback(() => {
    if (isTouch || !ref.current) return
    d3.select(ref.current)
      .transition()
      .duration(300)
      .ease(d3.easeQuadOut)
      .style('background', 'transparent')
  }, [isTouch])

  return { ref, onMouseMove, onMouseLeave }
}

function hexToRgba(hex: string, alpha: number): string {
  const r = parseInt(hex.slice(1, 3), 16)
  const g = parseInt(hex.slice(3, 5), 16)
  const b = parseInt(hex.slice(5, 7), 16)
  return `rgba(${r},${g},${b},${alpha})`
}

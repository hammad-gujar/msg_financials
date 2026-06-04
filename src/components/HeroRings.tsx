'use client'

import { useEffect, useRef } from 'react'

export function HeroRings(): React.JSX.Element {
  const svgRef = useRef<SVGSVGElement>(null)

  useEffect(() => {
    const svg = svgRef.current
    if (!svg || typeof window === 'undefined') return

    let frame = 0
    let angle = 0

    function tick() {
      angle = (angle + 0.04) % 360
      const rings = svg!.querySelectorAll<SVGCircleElement>('.ring')
      rings.forEach((r, i) => {
        const speed = 1 + i * 0.4
        const a = (angle * speed) % 360
        const rad = (a * Math.PI) / 180
        const ox = Math.cos(rad) * (i + 1) * 2
        const oy = Math.sin(rad) * (i + 1) * 2
        r.setAttribute('cx', String(200 + ox))
        r.setAttribute('cy', String(200 + oy))
      })
      frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [])

  const radii = [60, 100, 145, 195, 250, 310]

  return (
    <svg
      ref={svgRef}
      aria-hidden="true"
      style={{
        position:      'absolute',
        inset:         0,
        width:         '100%',
        height:        '100%',
        pointerEvents: 'none',
        opacity:       0.08,
      }}
      viewBox="0 0 400 400"
      preserveAspectRatio="xMidYMid slice"
    >
      {radii.map((r, i) => (
        <circle
          key={i}
          className="ring"
          cx="200"
          cy="200"
          r={r}
          fill="none"
          stroke="#ba8f34"
          strokeWidth="0.75"
        />
      ))}
    </svg>
  )
}

'use client'

import { useRef, useEffect, useState } from 'react'
import { useInView }                    from 'framer-motion'
import dynamic                          from 'next/dynamic'
import CountUp                          from 'react-countup'

const StatArc = dynamic(
  () => import('@/components/d3/StatArc').then(m => m.StatArc),
  { ssr: false, loading: () => null },
)

interface StatItem {
  value:    number
  suffix?:  string
  prefix?:  string
  label:    string
  decimals?: number
}

interface StatsCounterProps {
  stats:      StatItem[]
  className?: string
}

// Responsive arc size — reads a CSS custom property set per breakpoint
const ARC_SIZE = 120

function AnimatedStatCell({ stat, active }: { stat: StatItem; active: boolean }) {
  const [arcValue, setArcValue] = useState(0)
  const rafRef                  = useRef<number>(0)

  useEffect(() => {
    if (!active) return
    const DURATION = 2500
    const startTime = Date.now()

    function tick() {
      const elapsed  = Date.now() - startTime
      const progress = Math.min(1, elapsed / DURATION)
      const eased    = 1 - Math.pow(1 - progress, 3)
      setArcValue(Math.round(stat.value * eased))
      if (progress < 1) rafRef.current = requestAnimationFrame(tick)
      else setArcValue(stat.value)
    }

    rafRef.current = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafRef.current)
  }, [active, stat.value])

  return (
    <div
      style={{
        display:        'flex',
        flexDirection:  'column',
        alignItems:     'center',
        justifyContent: 'center',
        padding:        '24px 16px',
        borderRight:    '1px solid var(--color-line)',
        borderBottom:   '1px solid var(--color-line)',
      }}
    >
      {/* Arc + number stack */}
      <div style={{ position: 'relative', width: ARC_SIZE, height: ARC_SIZE }}>
        <StatArc value={arcValue} maxValue={stat.value} size={ARC_SIZE} strokeWidth={5} />
        <div
          style={{
            position:       'absolute',
            inset:          0,
            display:        'flex',
            flexDirection:  'column',
            alignItems:     'center',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              fontFamily: 'var(--font-mono)',
              fontSize:   '26px',
              fontWeight: 700,
              color:      'var(--color-text)',
              lineHeight: 1,
            }}
          >
            {stat.prefix && (
              <span style={{ color: 'var(--color-gold)' }}>{stat.prefix}</span>
            )}
            {active ? (
              <CountUp
                end={stat.value}
                duration={2.5}
                decimals={stat.decimals ?? 0}
                separator=","
                useEasing
              />
            ) : (
              <span>0</span>
            )}
            {stat.suffix && (
              <span style={{ color: 'var(--color-gold)' }}>{stat.suffix}</span>
            )}
          </div>
        </div>
      </div>

      {/* Label */}
      <div
        className="label"
        style={{ marginTop: '10px', color: 'var(--color-text-faint)', textAlign: 'center' }}
      >
        {stat.label}
      </div>
    </div>
  )
}

export function StatsCounter({ stats, className = '' }: StatsCounterProps): React.JSX.Element {
  const ref    = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-60px' })

  return (
    <div
      ref={ref}
      className={`grid grid-cols-2 md:grid-cols-4 ${className}`}
      style={{
        borderTop:  '1px solid var(--color-line)',
        borderLeft: '1px solid var(--color-line)',
      }}
    >
      {stats.map((stat, i) => (
        <AnimatedStatCell key={i} stat={stat} active={inView} />
      ))}
    </div>
  )
}

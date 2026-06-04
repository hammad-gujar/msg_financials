export interface WavePoint {
  x: number
  y: number
}

export interface StatArcProps {
  value:        number
  maxValue:     number
  size?:        number
  strokeWidth?: number
  color?:       string
  className?:   string
}

export interface SectionDividerProps {
  variant?: 'a' | 'b'
  className?: string
}

export interface TickerPulseProps {
  className?: string
}

export interface HeroWaveProps {
  className?: string
}

export interface SpotlightOptions {
  color?:   string
  radius?:  number
  opacity?: number
}

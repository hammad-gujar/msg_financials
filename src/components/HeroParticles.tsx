'use client'

import { useCallback } from 'react'
import { Particles, ParticlesProvider } from '@tsparticles/react'
import { loadSlim } from '@tsparticles/slim'
import type { Engine } from '@tsparticles/engine'

function ParticlesInner(): React.JSX.Element {
  return (
    <Particles
      id="hero-particles"
      style={{
        position: 'absolute',
        inset:    0,
        zIndex:   0,
      }}
      options={{
        fullScreen: { enable: false },
        background: { color: { value: 'transparent' } },
        fpsLimit:   60,
        particles: {
          number: { value: 50, density: { enable: true } },
          color:  { value: '#ba8f34' },
          shape:  { type: 'circle' },
          opacity: { value: { min: 0.05, max: 0.15 } },
          size:    { value: { min: 1, max: 2 } },
          links: {
            enable:   true,
            color:    '#ba8f34',
            opacity:  0.07,
            distance: 110,
            width:    1,
          },
          move: {
            enable:   true,
            speed:    0.4,
            outModes: { default: 'bounce' },
          },
        },
        interactivity: {
          events: {
            onHover: { enable: true, mode: 'repulse' },
          },
          modes: {
            repulse: { distance: 80, duration: 0.4 },
          },
        },
        detectRetina: true,
      }}
    />
  )
}

export function HeroParticles(): React.JSX.Element {
  const init = useCallback(async (engine: Engine): Promise<void> => {
    await loadSlim(engine)
  }, [])

  return (
    <ParticlesProvider init={init}>
      <ParticlesInner />
    </ParticlesProvider>
  )
}

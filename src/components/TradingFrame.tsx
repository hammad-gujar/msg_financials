'use client'

import { useState, useEffect, useRef } from 'react'
import { Icon } from '@/components/Icon'

interface TradingFrameProps {
  src:          string
  title:        string
  aspectRatio?: string
  minHeight?:   number
  className?:   string
  lazy?:        boolean
}

type LoadState = 'loading' | 'loaded' | 'error'

export function TradingFrame({
  src,
  title,
  aspectRatio = '16/9',
  minHeight   = 400,
  className   = '',
  lazy        = false,
}: TradingFrameProps): React.JSX.Element {
  const [state, setState]   = useState<LoadState>('loading')
  const [activeSrc, setActiveSrc] = useState<string>(lazy ? '' : src)
  const wrapperRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!lazy) return

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setActiveSrc(src)
          observer.disconnect()
        }
      },
      { rootMargin: '200px' },
    )

    if (wrapperRef.current) observer.observe(wrapperRef.current)
    return () => observer.disconnect()
  }, [lazy, src])

  function handleRetry(): void {
    setState('loading')
    setActiveSrc('')
    requestAnimationFrame(() => setActiveSrc(src))
  }

  return (
    <div
      ref={wrapperRef}
      className={`data-panel relative overflow-hidden ${className}`}
      style={{ aspectRatio, minHeight }}
    >
      {/* Skeleton shimmer while loading */}
      {state === 'loading' && (
        <div className="shimmer absolute inset-0" aria-hidden="true">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="flex flex-col items-center gap-3">
              <div className="h-6 w-6 border border-gold-border" style={{ animation: 'spin 1.2s linear infinite' }} />
              <span
                className="label"
                style={{ color: 'var(--color-text-faint)' }}
              >
                Loading…
              </span>
            </div>
          </div>
        </div>
      )}

      {/* Error state */}
      {state === 'error' && (
        <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-surface">
          <Icon name="warning" size={32} className="text-loss" />
          <p className="text-sm" style={{ color: 'var(--color-text-mid)' }}>
            Widget failed to load
          </p>
          <button
            onClick={handleRetry}
            className="btn-outline"
          >
            <span>Retry</span>
          </button>
        </div>
      )}

      {/* iframe */}
      {activeSrc && (
        <iframe
          src={activeSrc}
          title={title}
          className="absolute inset-0 h-full w-full border-0"
          style={{
            opacity:    state === 'loaded' ? 1 : 0,
            transition: 'opacity 0.4s ease',
          }}
          onLoad={() => setState('loaded')}
          onError={() => setState('error')}
          sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
          loading={lazy ? 'lazy' : 'eager'}
          referrerPolicy="no-referrer-when-downgrade"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        />
      )}
    </div>
  )
}

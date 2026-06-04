'use client'

import { useEffect, useRef }       from 'react'
import { motion, useInView }       from 'framer-motion'
import { useTranslation }          from '@/lib/i18n/TranslationContext'
import { TradingFrame }            from '@/components/TradingFrame'
import { FADE_UP }                 from '@/constants/animation'

/* TradingView chart — embeds via their script API (not an iframe tag) */
function TradingViewChart(): React.JSX.Element {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return
    container.innerHTML = ''

    const widgetContainer = document.createElement('div')
    widgetContainer.className = 'tradingview-widget-container'
    widgetContainer.style.height = '100%'

    const widgetDiv = document.createElement('div')
    widgetDiv.id = `tv-chart-${Date.now()}`
    widgetDiv.style.height = '100%'
    widgetContainer.appendChild(widgetDiv)
    container.appendChild(widgetContainer)

    const script = document.createElement('script')
    script.src   = 'https://s3.tradingview.com/tv.js'
    script.async = true
    script.onload = () => {
      // @ts-expect-error — TradingView global injected by their script
      if (typeof TradingView !== 'undefined') {
        // @ts-expect-error — TradingView global injected by their script
        new TradingView.widget({
          container_id:        widgetDiv.id,
          autosize:            true,
          symbol:              'OANDA:XAUUSD',
          interval:            'H1',
          timezone:            'Asia/Karachi',
          theme:               'dark',
          style:               '1',
          locale:              'en',
          enable_publishing:   false,
          hide_side_toolbar:   false,
          allow_symbol_change: true,
          backgroundColor:     '#0b1e30',
          gridColor:           'rgba(255,255,255,0.07)',
          toolbar_bg:          '#0e253b',
        })
      }
    }
    container.appendChild(script)

    return () => { if (container) container.innerHTML = '' }
  }, [])

  return <div ref={containerRef} className="h-full w-full" style={{ minHeight: '380px' }} />
}

export function LiveMarket(): React.JSX.Element {
  const { t, isRTL } = useTranslation()
  const ref           = useRef<HTMLElement>(null)
  const inView        = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section
      id="live-market"
      ref={ref}
      style={{ background: 'var(--color-void)', paddingTop: 'clamp(48px, 8vh, 96px)', paddingBottom: 'clamp(48px, 8vh, 96px)' }}
    >
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Section header */}
        <motion.div
          variants={FADE_UP}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          style={{ marginBottom: '48px' }}
          className={isRTL ? 'text-right' : ''}
        >
          <span className="label" style={{ color: 'var(--color-gold)' }}>
            Live Data
          </span>
          <h2
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      'var(--fs-h1)',
              fontWeight:    700,
              color:         'var(--color-text)',
              marginTop:     '12px',
              letterSpacing: '-0.01em',
            }}
          >
            {t('liveMarket.sectionTitle')}
          </h2>
          <div
            style={{ marginTop: '20px', height: '1px', width: '64px', background: 'var(--color-gold)' }}
          />
        </motion.div>

        <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">

          {/* TradingView chart — takes 2 columns, NOT a raw iframe */}
          <motion.div
            variants={FADE_UP}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="data-panel overflow-hidden lg:col-span-2"
            style={{ minHeight: '440px' }}
          >
            <div
              style={{
                borderBottom: '1px solid var(--color-line)',
                padding:      '12px 16px',
                display:      'flex',
                alignItems:   'center',
                gap:          '8px',
              }}
            >
              <div style={{ width: '6px', height: '6px', background: 'var(--color-gain)', borderRadius: '50%' }} />
              <p
                style={{
                  fontFamily:    'var(--font-display)',
                  fontSize:      'var(--fs-label)',
                  color:         'var(--color-text-mid)',
                  letterSpacing: '0.1em',
                }}
              >
                {t('liveMarket.chartTitle')} — XAUUSD H1
              </p>
            </div>
            <div style={{ height: '380px' }}>
              <TradingViewChart />
            </div>
          </motion.div>

          {/* Right column */}
          <motion.div
            variants={FADE_UP}
            initial="hidden"
            animate={inView ? 'visible' : 'hidden'}
            className="flex flex-col gap-4"
          >
            {/* Market Hours Widget — via TradingFrame (replaces raw iframe) */}
            <div>
              <p
                className="label"
                style={{ color: 'var(--color-text-faint)', marginBottom: '8px' }}
              >
                {t('liveMarket.marketHours')}
              </p>
              <TradingFrame
                src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_market_status&symbol=OANDA%3AXAUUSD&interval=D&hidesidetoolbar=1&hidetoptoolbar=1&symboledit=1&saveimage=1&toolbarbg=0e253b&studies=%5B%5D&theme=dark&style=1&timezone=Asia%2FKarachi&withdateranges=1&showpopupbutton=1&studies_overrides=%7B%7D&overrides=%7B%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&locale=en"
                title="Market Hours Overview"
                minHeight={180}
                lazy
              />
            </div>

            {/* Economic Calendar — via TradingFrame (replaces raw injected iframe) */}
            <div>
              <p
                className="label"
                style={{ color: 'var(--color-text-faint)', marginBottom: '8px' }}
              >
                {t('liveMarket.economicCal')}
              </p>
              <TradingFrame
                src="https://sslecal2.investing.com?ecoDayBackground=%230b1e30&defaultFont=%23e8edf5&innerBorderColor=%230e253b&borderColor=%230e253b&columns=exc_flags,exc_currency,exc_importance,exc_actual,exc_forecast,exc_previous&features=datepicker,timezone,timeselector,filters&countries=5,22,17,39,72,14,10&calType=week&timeZone=18&lang=1"
                title="Economic Calendar"
                minHeight={260}
                lazy
              />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  )
}

'use client'

import { useEffect, useRef } from 'react'
import { useTranslation } from '@/lib/i18n/TranslationContext'

// TradingView chart widget
function TradingViewChart() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    // Clear any previous instance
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
    script.src = 'https://s3.tradingview.com/tv.js'
    script.async = true
    script.onload = () => {
      // @ts-expect-error global TradingView
      if (typeof TradingView !== 'undefined') {
        // @ts-expect-error global TradingView
        new TradingView.widget({
          container_id: widgetDiv.id,
          autosize:     true,
          symbol:       'OANDA:XAUUSD',
          interval:     'H1',
          timezone:     'Asia/Karachi',
          theme:        'dark',
          style:        '1',
          locale:       'en',
          toolbar_bg:   '#0e0e1c',
          enable_publishing:    false,
          hide_side_toolbar:    false,
          allow_symbol_change:  true,
          backgroundColor:      '#080812',
          gridColor:            '#1a1a34',
        })
      }
    }
    container.appendChild(script)

    return () => {
      if (container) container.innerHTML = ''
    }
  }, [])

  return (
    <div ref={containerRef} className="h-full w-full min-h-[400px]" />
  )
}

// TradingView Market Hours widget (via iframe embed)
function MarketHoursWidget() {
  return (
    <div className="h-full min-h-[180px] overflow-hidden rounded-xl border border-dark-200 bg-dark-50">
      <iframe
        src="https://www.tradingview.com/widgetembed/?frameElementId=tradingview_market_status&symbol=OANDA%3AXAUUSD&interval=D&hidesidetoolbar=1&hidetoptoolbar=1&symboledit=1&saveimage=1&toolbarbg=f1f3f6&studies=%5B%5D&theme=dark&style=1&timezone=Asia%2FKarachi&withdateranges=1&showpopupbutton=1&studies_overrides=%7B%7D&overrides=%7B%7D&enabled_features=%5B%5D&disabled_features=%5B%5D&showpopupbutton=1&locale=en"
        title="Market Overview"
        className="h-full w-full border-0"
        style={{ minHeight: '180px' }}
      />
    </div>
  )
}

// Investing.com Economic Calendar embed
function EconomicCalendar() {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = containerRef.current
    if (!el) return
    el.innerHTML = ''

    const script = document.createElement('script')
    script.type = 'text/javascript'
    script.async = true
    script.src =
      'https://www.tradays.com/c/jquery.calendartrades.js?v=13'

    const config = document.createElement('script')
    config.type = 'text/javascript'
    config.text = `
      (function() {
        var widget = document.createElement('div');
        widget.setAttribute('class', 'tradays-economic-calendar');
        widget.setAttribute('data-type', 'iframe');
        widget.setAttribute('data-width', '100%');
        widget.setAttribute('data-height', '260');
        widget.setAttribute('data-theme', 'dark');
        widget.setAttribute('data-url', '/economic-calendar/?iframe=1&importance[]=3&lang=1&mode=1');
        document.getElementById('economic-cal-container').appendChild(widget);
      })();
    `

    el.id = 'economic-cal-container'
    // Fallback: direct iframe if the widget script fails
    const iframe = document.createElement('iframe')
    iframe.src = 'https://sslecal2.investing.com?ecoDayBackground=%230e0e1c&defaultFont=%23ffffff&innerBorderColor=%231a1a34&borderColor=%231a1a34&columns=exc_flags,exc_currency,exc_importance,exc_actual,exc_forecast,exc_previous&features=datepicker,timezone,timeselector,filters&countries=5,22,17,39,72,14,10&calType=week&timeZone=18&lang=1'
    iframe.title = 'Economic Calendar'
    iframe.className = 'w-full rounded-xl border-0'
    iframe.style.height = '260px'
    el.appendChild(iframe)
  }, [])

  return (
    <div
      ref={containerRef}
      className="overflow-hidden rounded-xl border border-dark-200 bg-dark-50"
      style={{ minHeight: '260px' }}
    />
  )
}

export function LiveMarket() {
  const { t, isRTL } = useTranslation()

  return (
    <section id="live-market" className="bg-dark py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-8">

        {/* Section header */}
        <div className={`mb-10 ${isRTL ? 'text-right' : 'text-center'}`}>
          <h2 className="text-3xl font-extrabold text-white md:text-4xl">
            {t('liveMarket.sectionTitle')}
          </h2>
          <div className={`mt-3 h-1 w-16 rounded-full bg-gold ${isRTL ? 'mr-0' : 'mx-auto'}`} />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">

          {/* TradingView chart — takes 2 columns */}
          <div className="card overflow-hidden lg:col-span-2" style={{ minHeight: '420px' }}>
            <div className="border-b border-dark-200 px-4 py-3">
              <p className="text-sm font-semibold text-zinc-300">{t('liveMarket.chartTitle')}</p>
            </div>
            <div className="h-[380px]">
              <TradingViewChart />
            </div>
          </div>

          {/* Right column: market hours + economic calendar */}
          <div className="flex flex-col gap-6">
            <div>
              <p className={`mb-2 text-sm font-semibold text-zinc-400 ${isRTL ? 'text-right' : ''}`}>
                {t('liveMarket.marketHours')}
              </p>
              <MarketHoursWidget />
            </div>

            <div>
              <p className={`mb-2 text-sm font-semibold text-zinc-400 ${isRTL ? 'text-right' : ''}`}>
                {t('liveMarket.economicCal')}
              </p>
              <EconomicCalendar />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

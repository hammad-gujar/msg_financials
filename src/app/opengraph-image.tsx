import { ImageResponse } from 'next/og'

export const runtime     = 'edge'
export const size        = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OGImage() {
  return new ImageResponse(
    (
      <div
        style={{
          background:     '#081725',
          width:          '100%',
          height:         '100%',
          display:        'flex',
          flexDirection:  'column',
          alignItems:     'center',
          justifyContent: 'center',
          fontFamily:     'sans-serif',
          position:       'relative',
          overflow:       'hidden',
        }}
      >
        {/* Background grid lines */}
        <div
          style={{
            position:        'absolute',
            inset:           0,
            backgroundImage: 'linear-gradient(rgba(186,143,52,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(186,143,52,0.05) 1px, transparent 1px)',
            backgroundSize:  '80px 80px',
          }}
        />

        {/* Gold top accent bar */}
        <div
          style={{
            position:   'absolute',
            top:        0,
            left:       0,
            right:      0,
            height:     4,
            background: '#ba8f34',
          }}
        />

        {/* Corner decoration */}
        <div
          style={{
            position:   'absolute',
            top:        24,
            left:       40,
            fontFamily: 'sans-serif',
            fontSize:   11,
            fontWeight: 700,
            letterSpacing: '0.15em',
            color:      'rgba(186,143,52,0.5)',
          }}
        >
          MSGFINANCIALS.COM
        </div>

        {/* Main title */}
        <div
          style={{
            color:         '#ba8f34',
            fontSize:      80,
            fontWeight:    700,
            letterSpacing: '-0.02em',
            lineHeight:    1,
            marginBottom:  16,
          }}
        >
          MSG Financials
        </div>

        {/* Subtitle */}
        <div
          style={{
            color:         '#7a8ba0',
            fontSize:      28,
            letterSpacing: '0.04em',
            marginBottom:  40,
          }}
        >
          Trading Signals &amp; Financial Education
        </div>

        {/* Gold divider */}
        <div
          style={{
            width:      120,
            height:     2,
            background: '#ba8f34',
            opacity:    0.6,
            marginBottom: 32,
          }}
        />

        {/* Tagline */}
        <div
          style={{
            color:         'rgba(232,237,245,0.5)',
            fontSize:      16,
            letterSpacing: '0.1em',
            fontWeight:    400,
          }}
        >
          MANDI BAHAUDDIN, PAKISTAN
        </div>
      </div>
    ),
    { ...size },
  )
}

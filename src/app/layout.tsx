import type { Metadata } from 'next'
import { Barlow_Condensed, DM_Sans, JetBrains_Mono, Noto_Nastaliq_Urdu } from 'next/font/google'
import './globals.css'
import { Providers } from '@/components/providers/Providers'

const barlowCondensed = Barlow_Condensed({
  subsets:  ['latin'],
  weight:   ['300', '400', '500', '600', '700'],
  variable: '--font-display',
  display:  'swap',
})

const dmSans = DM_Sans({
  subsets:  ['latin'],
  weight:   ['300', '400', '500'],
  variable: '--font-body',
  display:  'swap',
})

const jetbrainsMono = JetBrains_Mono({
  subsets:  ['latin'],
  weight:   ['400', '500', '700'],
  variable: '--font-mono',
  display:  'swap',
})

const notoNastaliqUrdu = Noto_Nastaliq_Urdu({
  subsets:  ['arabic'],
  weight:   ['400', '600', '700'],
  variable: '--font-urdu',
  display:  'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? 'https://msgfinancials.com'),
  title: {
    default:  'Trading Signals & Financial Education | MSG Financials',
    template: '%s | MSG Financials',
  },
  description: "Professional trading signals, market analysis, and financial education from Mandi Bahauddin. Join traders getting daily gold and forex insights.",
  keywords:    ['trading signals', 'forex trading', 'gold signals', 'financial education', 'trading courses', 'pakistan', 'mandi bahauddin'],
  openGraph: {
    title:       'Trading Signals & Financial Education | MSG Financials',
    description: 'Professional trading signals and financial education. Gold, Forex, and more from Mandi Bahauddin.',
    type:        'website',
    siteName:    'MSG Financials',
    locale:      'en_GB',
    images: [
      {
        url:    '/opengraph-image',
        width:  1200,
        height: 630,
        alt:    'MSG Financials — Trading Signals & Financial Education',
      },
    ],
  },
  twitter: {
    card:        'summary_large_image',
    title:       'Trading Signals & Financial Education | MSG Financials',
    description: 'Professional trading signals and financial education. Gold, Forex, and more.',
    images:      ['/opengraph-image'],
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}): React.JSX.Element {
  return (
    <html
      lang="en"
      dir="ltr"
      className={[
        barlowCondensed.variable,
        dmSans.variable,
        jetbrainsMono.variable,
        notoNastaliqUrdu.variable,
      ].join(' ')}
    >
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

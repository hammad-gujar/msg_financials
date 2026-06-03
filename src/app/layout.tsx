import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/components/providers/Providers'

export const metadata: Metadata = {
  title:       'MSG Financials — Master the Markets',
  description: "Mandi Bahauddin's professional trading training centre. Gold & Forex signals, courses, and live market tools.",
  keywords:    ['trading', 'forex', 'gold', 'signals', 'courses', 'pakistan', 'mandi bahauddin'],
  openGraph: {
    title:       'MSG Financials',
    description: 'Master the Markets — Professional trading education from Mandi Bahauddin.',
    type:        'website',
  },
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" dir="ltr">
      <body>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}

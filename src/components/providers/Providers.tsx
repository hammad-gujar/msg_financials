'use client'

import { usePathname }       from 'next/navigation'
import { AnimatePresence, motion } from 'framer-motion'
import { TranslationProvider } from '@/lib/i18n/TranslationContext'
import { PAGE_TRANSITION }   from '@/constants/animation'

export function Providers({ children }: { children: React.ReactNode }): React.JSX.Element {
  const pathname = usePathname()
  const isAdmin  = pathname.startsWith('/admin')

  return (
    <TranslationProvider>
      {isAdmin ? (
        children
      ) : (
        <AnimatePresence mode="wait">
          <motion.div
            key={pathname}
            variants={PAGE_TRANSITION}
            initial="initial"
            animate="animate"
            exit="exit"
            style={{ minHeight: '100vh' }}
          >
            {children}
          </motion.div>
        </AnimatePresence>
      )}
    </TranslationProvider>
  )
}

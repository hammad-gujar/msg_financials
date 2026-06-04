'use client'

import Link           from 'next/link'
import Image          from 'next/image'
import { useState }   from 'react'
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion'
import { useTranslation }  from '@/lib/i18n/TranslationContext'
import { LanguageToggle }  from '@/components/ui/LanguageToggle'
import { Icon }            from '@/components/Icon'
import { createClient }    from '@/lib/supabase/client'
import { useRouter, usePathname } from 'next/navigation'
import { STAGGER_CONTAINER, STAGGER_ITEM } from '@/constants/animation'

interface NavbarProps {
  userRole?: 'admin' | 'member' | null
}

export function Navbar({ userRole }: NavbarProps): React.JSX.Element {
  const { t }    = useTranslation()
  const [open, setOpen] = useState(false)
  const router   = useRouter()
  const pathname = usePathname()
  const supabase = createClient()

  const { scrollY }   = useScroll()
  const bg            = useTransform(scrollY, [0, 60], ['rgba(11,30,48,0)', 'rgba(11,30,48,0.97)'])
  const borderOpacity = useTransform(scrollY, [0, 60], [0, 1])

  async function handleLogout(): Promise<void> {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const publicLinks = [
    { href: '/',          label: t('nav.home')      },
    { href: '/blog',      label: t('nav.blog')      },
    { href: '/courses',   label: t('nav.courses')   },
    { href: '/subscribe', label: t('nav.subscribe') },
  ]

  const memberLinks = userRole
    ? [
        { href: '/signals',   label: t('nav.signals')   },
        { href: '/dashboard', label: t('nav.dashboard') },
      ]
    : []

  const allLinks = [...publicLinks, ...memberLinks]

  function isActive(href: string): boolean {
    if (href === '/') return pathname === '/'
    return pathname === href || pathname.startsWith(href + '/')
  }

  return (
    <>
      <motion.header
        style={{ backgroundColor: bg, height: '64px', display: 'flex', alignItems: 'center' }}
        className="sticky top-0 z-50 px-4 md:px-8 backdrop-blur-[20px]"
      >
        {/* Bottom border fades in on scroll */}
        <motion.div
          className="absolute inset-x-0 bottom-0 h-px"
          style={{ background: 'var(--color-line)', opacity: borderOpacity }}
        />

        <nav className="mx-auto flex w-full max-w-7xl items-center justify-between">
          {/* Logo — constrained height so it doesn't stretch the navbar */}
          <Link href="/" aria-label="MSG Financials home">
            <Image
              src="/logo.png"
              alt="MSG Financials — Trading Signals &amp; Financial Education"
              width={160}
              height={44}
              priority
              style={{ width: 'auto', height: '34px', objectFit: 'contain' }}
            />
          </Link>

          {/* Desktop links */}
          <ul className="hidden items-center gap-6 lg:flex">
            {allLinks.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={`nav-link${isActive(link.href) ? ' nav-link--active' : ''}`}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {userRole === 'admin' && (
              <li>
                <Link
                  href="/admin"
                  className={`nav-link nav-link--gold${isActive('/admin') ? ' nav-link--active' : ''}`}
                >
                  {t('nav.adminPanel')}
                </Link>
              </li>
            )}
          </ul>

          {/* Right: Language toggle + CTA */}
          <div className="hidden items-center gap-4 lg:flex">
            <LanguageToggle />
            {userRole ? (
              <button
                onClick={handleLogout}
                className="nav-link"
                style={{ background: 'none', border: 'none', padding: '0 0 4px', cursor: 'pointer' }}
              >
                {t('nav.logout')}
              </button>
            ) : (
              <Link href="/login" className="btn-primary" style={{ padding: '8px 20px' }}>
                <span>{t('nav.login')}</span>
              </Link>
            )}
          </div>

          {/* Mobile hamburger */}
          <button
            className="lg:hidden"
            style={{ color: 'var(--color-text-mid)' }}
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
            aria-expanded={open}
          >
            <Icon name={open ? 'close' : 'menu'} size={24} hoverable />
          </button>
        </nav>
      </motion.header>

      {/* Mobile full-screen overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 lg:hidden"
            style={{ background: 'var(--color-void)' }}
          >
            <div className="flex h-full flex-col px-8 pt-32 pb-12">
              <motion.ul
                variants={STAGGER_CONTAINER}
                initial="hidden"
                animate="visible"
                className="flex flex-col gap-2"
              >
                {allLinks.map(link => (
                  <motion.li key={link.href} variants={STAGGER_ITEM}>
                    <Link
                      href={link.href}
                      onClick={() => setOpen(false)}
                      style={{
                        display:       'block',
                        fontFamily:    'var(--font-display)',
                        fontSize:      'clamp(28px, 6vw, 48px)',
                        fontWeight:    600,
                        color:         isActive(link.href) ? 'var(--color-gold)' : 'var(--color-text)',
                        padding:       '12px 0',
                        borderBottom:  '1px solid var(--color-line)',
                        letterSpacing: '-0.01em',
                      }}
                    >
                      {link.label}
                    </Link>
                  </motion.li>
                ))}
                {userRole === 'admin' && (
                  <motion.li variants={STAGGER_ITEM}>
                    <Link
                      href="/admin"
                      onClick={() => setOpen(false)}
                      style={{
                        display:       'block',
                        fontFamily:    'var(--font-display)',
                        fontSize:      'clamp(28px, 6vw, 48px)',
                        fontWeight:    600,
                        color:         'var(--color-gold)',
                        padding:       '12px 0',
                        borderBottom:  '1px solid var(--color-line)',
                      }}
                    >
                      {t('nav.adminPanel')}
                    </Link>
                  </motion.li>
                )}
              </motion.ul>

              <div className="mt-auto flex flex-col gap-4">
                <LanguageToggle />
                {userRole ? (
                  <button onClick={handleLogout} className="btn-outline">
                    <span>{t('nav.logout')}</span>
                  </button>
                ) : (
                  <Link href="/login" className="btn-primary" onClick={() => setOpen(false)}>
                    <span>{t('nav.login')}</span>
                  </Link>
                )}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

    </>
  )
}

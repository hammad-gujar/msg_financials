'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { useTranslation } from '@/lib/i18n/TranslationContext'
import { LanguageToggle } from '@/components/ui/LanguageToggle'
import { Button } from '@/components/ui/button'
import { createClient } from '@/lib/supabase/client'
import { useRouter } from 'next/navigation'

interface NavbarProps {
  userRole?: 'admin' | 'member' | null
}

export function Navbar({ userRole }: NavbarProps) {
  const { t } = useTranslation()
  const [open, setOpen] = useState(false)
  const router = useRouter()
  const supabase = createClient()

  async function handleLogout() {
    await supabase.auth.signOut()
    router.push('/login')
    router.refresh()
  }

  const publicLinks = [
    { href: '/',           label: t('nav.home') },
    { href: '/blog',       label: t('nav.blog') },
    { href: '/courses',    label: t('nav.courses') },
    { href: '/subscribe',  label: t('nav.subscribe') },
  ]

  const memberLinks = userRole
    ? [
        { href: '/signals',   label: t('nav.signals') },
        { href: '/dashboard', label: t('nav.dashboard') },
      ]
    : []

  const allLinks = [...publicLinks, ...memberLinks]

  return (
    <header className="sticky top-0 z-50 bg-dark/90 backdrop-blur-sm border-b border-dark-200">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 md:px-8">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/logo.svg"
            alt="MSG Financials"
            width={36}
            height={36}
            priority
          />
          <span className="hidden text-sm font-bold text-white sm:block">
            MSG Financials
          </span>
        </Link>

        {/* Desktop links */}
        <ul className="hidden items-center gap-6 md:flex">
          {allLinks.map(link => (
            <li key={link.href}>
              <Link
                href={link.href}
                className="text-sm text-zinc-300 hover:text-gold transition-colors"
              >
                {link.label}
              </Link>
            </li>
          ))}
          {userRole === 'admin' && (
            <li>
              <Link
                href="/admin"
                className="text-sm text-gold hover:text-gold-300 transition-colors"
              >
                {t('nav.adminPanel')}
              </Link>
            </li>
          )}
        </ul>

        {/* Right side */}
        <div className="flex items-center gap-3">
          <LanguageToggle />
          {userRole ? (
            <Button variant="outline" size="sm" onClick={handleLogout}>
              {t('nav.logout')}
            </Button>
          ) : (
            <Button variant="outline" size="sm" asChild>
              <Link href="/login">{t('nav.login')}</Link>
            </Button>
          )}

          {/* Mobile hamburger */}
          <button
            className="md:hidden text-zinc-300 hover:text-white"
            onClick={() => setOpen(o => !o)}
            aria-label="Toggle menu"
          >
            {open ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </nav>

      {/* Mobile drawer */}
      {open && (
        <div className="border-t border-dark-200 bg-dark md:hidden">
          <ul className="flex flex-col px-4 py-3 gap-1">
            {allLinks.map(link => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-lg px-3 py-2 text-sm text-zinc-300 hover:bg-dark-50 hover:text-gold"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              </li>
            ))}
            {userRole === 'admin' && (
              <li>
                <Link
                  href="/admin"
                  className="block rounded-lg px-3 py-2 text-sm text-gold hover:bg-dark-50"
                  onClick={() => setOpen(false)}
                >
                  {t('nav.adminPanel')}
                </Link>
              </li>
            )}
          </ul>
        </div>
      )}
    </header>
  )
}

'use client'

import Link                              from 'next/link'
import Image                             from 'next/image'
import { usePathname, useRouter }        from 'next/navigation'
import { useState }                      from 'react'
import { motion, AnimatePresence }       from 'framer-motion'
import { Icon }                          from '@/components/Icon'
import { createClient }                  from '@/lib/supabase/client'

interface NavItem {
  href:    string
  label:   string
  icon:    string
  section: string
}

const NAV_ITEMS: NavItem[] = [
  { href: '/admin',                label: 'Dashboard',     icon: 'dashboard',      section: 'Overview'  },
  { href: '/admin/posts',          label: 'Blog Posts',    icon: 'document',       section: 'Content'   },
  { href: '/admin/courses',        label: 'Courses',       icon: 'book-open',      section: 'Content'   },
  { href: '/admin/videos',         label: 'Videos',        icon: 'video',          section: 'Content'   },
  { href: '/admin/signals',        label: 'Signals',       icon: 'trending-up',    section: 'Trading'   },
  { href: '/admin/users',          label: 'Users',         icon: 'users',          section: 'Members'   },
  { href: '/admin/subscriptions',  label: 'Subscriptions', icon: 'credit-card',    section: 'Members'   },
  { href: '/admin/registrations',  label: 'Registrations', icon: 'clipboard-list', section: 'Members'   },
  { href: '/admin/settings/flags', label: 'Feature Flags', icon: 'toggle-left',    section: 'Settings'  },
  { href: '/admin/settings/plan',  label: 'Pricing Plan',  icon: 'dollar-sign',    section: 'Settings'  },
]

interface AdminShellProps {
  children:  React.ReactNode
  adminName: string
}

function Sidebar({
  adminName,
  pathname,
  onClose,
  onLogout,
}: {
  adminName: string
  pathname:  string
  onClose:   () => void
  onLogout:  () => void
}): React.JSX.Element {
  const sections = Array.from(new Set(NAV_ITEMS.map(i => i.section)))

  const initials = adminName
    .split(' ')
    .slice(0, 2)
    .map(n => n[0]?.toUpperCase() ?? '')
    .join('')

  return (
    <aside
      style={{
        display:       'flex',
        flexDirection: 'column',
        width:         '240px',
        height:        '100%',
        background:    'var(--color-surface)',
        borderRight:   '1px solid var(--color-line)',
        flexShrink:    0,
      }}
    >
      {/* Logo */}
      <div
        style={{
          padding:      '24px 20px',
          borderBottom: '1px solid var(--color-line)',
        }}
      >
        <Image
          src="/logo.png"
          alt="MSG Financials"
          width={140}
          height={36}
          style={{ width: 'auto', height: '28px', objectFit: 'contain', display: 'block' }}
        />
      </div>

      {/* Navigation */}
      <nav
        style={{
          flex:          1,
          overflowY:     'auto',
          padding:       '12px 0',
          display:       'flex',
          flexDirection: 'column',
        }}
      >
        {sections.map(section => {
          const items = NAV_ITEMS.filter(i => i.section === section)
          return (
            <div key={section}>
              <p
                className="label"
                style={{
                  color:         'var(--color-text-faint)',
                  padding:       '16px 20px 6px',
                  marginBottom:  '2px',
                }}
              >
                {section}
              </p>
              {items.map(item => {
                const active =
                  pathname === item.href ||
                  (item.href !== '/admin' && pathname.startsWith(item.href))
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={onClose}
                    style={{
                      display:        'flex',
                      alignItems:     'center',
                      gap:            '10px',
                      padding:        '9px 20px',
                      fontFamily:     'var(--font-display)',
                      fontSize:       '13px',
                      fontWeight:     active ? 600 : 400,
                      letterSpacing:  '0.05em',
                      textTransform:  'uppercase',
                      color:          active ? 'var(--color-gold)' : 'var(--color-text-mid)',
                      background:     active ? 'var(--color-gold-dim)' : 'transparent',
                      borderLeft:     active
                        ? '2px solid var(--color-gold)'
                        : '2px solid transparent',
                      transition:     'color 150ms ease, background 150ms ease, border-color 150ms ease',
                      textDecoration: 'none',
                    }}
                    onMouseEnter={e => {
                      if (!active) {
                        const el = e.currentTarget as HTMLElement
                        el.style.color      = 'var(--color-text)'
                        el.style.background = 'var(--color-gold-dim)'
                        el.style.borderLeft = '2px solid var(--color-gold)'
                      }
                    }}
                    onMouseLeave={e => {
                      if (!active) {
                        const el = e.currentTarget as HTMLElement
                        el.style.color      = 'var(--color-text-mid)'
                        el.style.background = 'transparent'
                        el.style.borderLeft = '2px solid transparent'
                      }
                    }}
                  >
                    <Icon name={item.icon} size={15} />
                    {item.label}
                  </Link>
                )
              })}
            </div>
          )
        })}
      </nav>

      {/* User footer */}
      <div
        style={{
          borderTop:     '1px solid var(--color-line)',
          padding:       '16px 20px',
          display:       'flex',
          flexDirection: 'column',
          gap:           '12px',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          {/* Initials avatar */}
          <div
            style={{
              width:          '32px',
              height:         '32px',
              background:     'var(--color-navy)',
              border:         '1px solid var(--color-gold-border)',
              display:        'flex',
              alignItems:     'center',
              justifyContent: 'center',
              flexShrink:     0,
            }}
          >
            <span
              style={{
                fontFamily:    'var(--font-display)',
                fontSize:      '12px',
                fontWeight:    600,
                color:         'var(--color-gold)',
                letterSpacing: '0.04em',
              }}
            >
              {initials || adminName.charAt(0).toUpperCase()}
            </span>
          </div>

          <div style={{ minWidth: 0, flex: 1 }}>
            <p
              style={{
                fontFamily:   'var(--font-display)',
                fontSize:     '12px',
                fontWeight:   600,
                color:        'var(--color-text)',
                letterSpacing: '0.04em',
                whiteSpace:   'nowrap',
                overflow:     'hidden',
                textOverflow: 'ellipsis',
              }}
            >
              {adminName}
            </p>
            <p className="label" style={{ color: 'var(--color-text-faint)', fontSize: '10px' }}>
              Admin
            </p>
          </div>
        </div>

        <button
          onClick={onLogout}
          className="btn-ghost"
          style={{ padding: '4px 0', gap: '8px', alignSelf: 'flex-start' }}
        >
          <Icon name="logout" size={14} />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  )
}

export function AdminShell({ children, adminName }: AdminShellProps): React.JSX.Element {
  const pathname      = usePathname()
  const router        = useRouter()
  const [open, setOpen] = useState(false)

  async function handleLogout(): Promise<void> {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
  }

  const sidebarProps = {
    adminName,
    pathname,
    onClose:  () => setOpen(false),
    onLogout: handleLogout,
  }

  return (
    <div
      style={{
        display:    'flex',
        height:     '100vh',
        overflow:   'hidden',
        background: 'var(--color-base)',
        color:      'var(--color-text)',
      }}
    >
      {/* Desktop sidebar */}
      <div className="hidden lg:flex" style={{ flexShrink: 0 }}>
        <Sidebar {...sidebarProps} />
      </div>

      {/* Mobile sidebar (Framer Motion slide-in) */}
      <AnimatePresence>
        {open && (
          <>
            {/* Backdrop */}
            <motion.div
              key="backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setOpen(false)}
              style={{
                position: 'fixed',
                inset:    0,
                zIndex:   49,
                background: 'rgba(8, 23, 37, 0.75)',
              }}
              className="lg:hidden"
            />
            {/* Drawer */}
            <motion.div
              key="drawer"
              initial={{ x: -240 }}
              animate={{ x: 0 }}
              exit={{ x: -240 }}
              transition={{ duration: 0.3, ease: [0.0, 0.0, 0.2, 1.0] }}
              style={{
                position: 'fixed',
                left:     0,
                top:      0,
                height:   '100%',
                width:    '240px',
                zIndex:   50,
              }}
              className="lg:hidden"
            >
              <Sidebar {...sidebarProps} />
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Main content */}
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
        {/* Mobile top bar */}
        <div
          className="flex items-center gap-3 lg:hidden"
          style={{
            borderBottom: '1px solid var(--color-line)',
            background:   'var(--color-surface)',
            padding:      '12px 16px',
          }}
        >
          <button
            onClick={() => setOpen(true)}
            aria-label="Open navigation"
            style={{
              color:      'var(--color-text-mid)',
              background: 'none',
              border:     'none',
              cursor:     'pointer',
              padding:    0,
              display:    'flex',
            }}
          >
            <Icon name="menu" size={20} />
          </button>
          <span
            style={{
              fontFamily:    'var(--font-display)',
              fontSize:      '14px',
              fontWeight:    600,
              color:         'var(--color-text)',
              letterSpacing: '0.06em',
              textTransform: 'uppercase',
            }}
          >
            Admin Panel
          </span>
        </div>

        {/* Page content */}
        <motion.main
          key={pathname}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25, ease: [0.0, 0.0, 0.2, 1.0] }}
          style={{ flex: 1, overflowY: 'auto', padding: '32px' }}
        >
          {children}
        </motion.main>
      </div>
    </div>
  )
}

'use client'

import Link      from 'next/link'
import Image     from 'next/image'
import { usePathname, useRouter } from 'next/navigation'
import { useState } from 'react'
import {
  LayoutDashboard, FileText, BookOpen, TrendingUp,
  Video, Users, CreditCard, Settings, LogOut, Menu, X,
  ToggleLeft, DollarSign, ClipboardList,
} from 'lucide-react'
import { cn }          from '@/lib/utils'
import { createClient } from '@/lib/supabase/client'

const NAV = [
  { href: '/admin',                  label: 'Dashboard',       icon: LayoutDashboard },
  { href: '/admin/posts',            label: 'Blog Posts',      icon: FileText },
  { href: '/admin/courses',          label: 'Courses',         icon: BookOpen },
  { href: '/admin/signals',          label: 'Signals',         icon: TrendingUp },
  { href: '/admin/videos',           label: 'Videos',          icon: Video },
  { href: '/admin/users',            label: 'Users',           icon: Users },
  { href: '/admin/subscriptions',    label: 'Subscriptions',   icon: CreditCard },
  { href: '/admin/registrations',    label: 'Registrations',   icon: ClipboardList },
  { href: '/admin/settings/flags',   label: 'Feature Flags',   icon: ToggleLeft },
  { href: '/admin/settings/plan',    label: 'Pricing Plan',    icon: DollarSign },
]

interface Props {
  children:  React.ReactNode
  adminName: string
}

export function AdminShell({ children, adminName }: Props) {
  const pathname = usePathname()
  const router   = useRouter()
  const [sidebarOpen, setSidebarOpen] = useState(false)

  async function handleLogout() {
    const supabase = createClient()
    await supabase.auth.signOut()
    router.push('/login')
  }

  const sidebar = (
    <aside className="flex h-full w-64 flex-col border-r border-dark-200 bg-dark-50">
      {/* Logo */}
      <div className="flex items-center gap-3 border-b border-dark-200 px-5 py-4">
        <Image src="/logo.svg" alt="MSG Financials" width={32} height={32} />
        <div>
          <p className="text-xs font-bold text-white">MSG Financials</p>
          <p className="text-xs text-zinc-500">Admin Panel</p>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
        {NAV.map(item => {
          const Icon    = item.icon
          const active  = pathname === item.href ||
                          (item.href !== '/admin' && pathname.startsWith(item.href))
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setSidebarOpen(false)}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors',
                active
                  ? 'bg-gold/15 text-gold font-semibold'
                  : 'text-zinc-400 hover:bg-dark-100 hover:text-white'
              )}
            >
              <Icon size={16} className="flex-shrink-0" />
              {item.label}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-dark-200 px-4 py-4">
        <p className="mb-2 truncate text-xs text-zinc-500">{adminName}</p>
        <button
          onClick={handleLogout}
          className="flex items-center gap-2 text-sm text-zinc-400 hover:text-red-400 transition-colors"
        >
          <LogOut size={15} />
          Logout
        </button>
      </div>
    </aside>
  )

  return (
    <div className="flex h-screen bg-dark text-white overflow-hidden">
      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:flex-shrink-0">
        <div className="w-64">{sidebar}</div>
      </div>

      {/* Mobile sidebar overlay */}
      {sidebarOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="absolute inset-0 bg-black/60"
            onClick={() => setSidebarOpen(false)}
          />
          <div className="absolute left-0 top-0 h-full w-64 z-10">
            {sidebar}
          </div>
        </div>
      )}

      {/* Main content */}
      <div className="flex flex-1 flex-col overflow-hidden">
        {/* Top bar (mobile) */}
        <div className="flex items-center gap-3 border-b border-dark-200 bg-dark-50 px-4 py-3 lg:hidden">
          <button
            onClick={() => setSidebarOpen(true)}
            className="text-zinc-400 hover:text-white"
          >
            <Menu size={20} />
          </button>
          <span className="text-sm font-semibold text-white">Admin Panel</span>
        </div>

        {/* Page content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  )
}

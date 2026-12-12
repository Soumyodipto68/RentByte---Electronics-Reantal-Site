import { Bell, Menu, User as UserIcon, X } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import type { ReactNode } from 'react'
import { Badge, Button, Dropdown } from '#/components/ui'
import { ThemeSwitcher } from '#/components/theme/ThemeSwitcher'
import { cn } from '#/lib/cn'
import { Logo } from './Logo'

export interface DashboardNavItem {
  label: string
  to: string
  icon: ReactNode
  exact?: boolean
}

export interface DashboardShellProps {
  portalLabel: string
  portalBadgeVariant?: 'primary' | 'info' | 'warning'
  navItems: ReadonlyArray<DashboardNavItem>
  children: ReactNode
}

export function DashboardShell({
  portalLabel,
  portalBadgeVariant = 'primary',
  navItems,
  children,
}: DashboardShellProps) {
  const [mobileOpen, setMobileOpen] = useState(false)

  const sidebarContent = (
    <div className="flex h-full flex-col">
      <div className="flex h-16 items-center justify-between border-b border-border-subtle px-5">
        <Logo to="/" />
        <Badge variant={portalBadgeVariant}>{portalLabel}</Badge>
      </div>

      <nav
        className="flex-1 space-y-1 overflow-y-auto px-3 py-4"
        aria-label={`${portalLabel} navigation`}
      >
        {navItems.map((item) => (
          <Link
            key={item.to}
            to={item.to}
            activeOptions={{ exact: item.exact ?? false }}
            onClick={() => setMobileOpen(false)}
            className={cn(
              'flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors',
              'text-slate-600 hover:bg-surface-muted hover:text-slate-900',
            )}
            activeProps={{
              className:
                'bg-brand-50 text-brand-900 hover:bg-brand-50 hover:text-brand-900',
            }}
          >
            <span className="shrink-0">{item.icon}</span>
            <span>{item.label}</span>
          </Link>
        ))}
      </nav>

      <div className="border-t border-border-subtle p-4">
        <Link
          to="/"
          className="flex items-center justify-center rounded-xl border border-border-subtle bg-surface-subtle px-3 py-2 text-xs font-medium text-slate-600 transition-colors hover:bg-surface-muted hover:text-slate-900"
        >
          Back to Marketplace
        </Link>
      </div>
    </div>
  )

  return (
    <div className="flex min-h-screen bg-surface-subtle">
      {/* Desktop sidebar */}
      <aside className="hidden w-60 shrink-0 border-r border-border-subtle bg-white lg:block">
        <div className="sticky top-0 h-screen">{sidebarContent}</div>
      </aside>

      {/* Mobile sidebar drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-950/50 backdrop-blur-xs"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <aside className="relative z-10 w-72 max-w-[85vw] border-r border-border-subtle bg-white shadow-modal">
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="absolute right-3 top-4 rounded-lg p-1.5 text-slate-500 hover:bg-surface-muted"
            >
              <X className="h-5 w-5" />
            </button>
            {sidebarContent}
          </aside>
        </div>
      )}

      {/* Main content area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-border-subtle bg-white/95 px-4 backdrop-blur-md sm:px-6">
          <div className="flex items-center gap-3">
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
            >
              <Menu className="h-5 w-5" />
            </Button>
            <span className="text-sm font-medium text-slate-500 lg:hidden">
              {portalLabel}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <ThemeSwitcher />
            <Button
              variant="ghost"
              size="sm"
              aria-label="Notifications"
              title="Notifications will appear once backend is connected"
            >
              <Bell className="h-4.5 w-4.5 text-slate-600" />
            </Button>

            <Dropdown
              trigger={
                <span className="inline-flex items-center gap-2 rounded-xl border border-border-subtle bg-white px-2.5 py-1.5 text-sm font-medium text-slate-700 transition-colors hover:bg-surface-subtle">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-surface-muted text-slate-600">
                    <UserIcon className="h-3.5 w-3.5" />
                  </span>
                  <span className="hidden sm:inline">Account</span>
                </span>
              }
              items={[
                {
                  id: 'marketplace',
                  label: 'Public Marketplace',
                  onSelect: () => {
                    window.location.assign('/')
                  },
                },
                {
                  id: 'login',
                  label: 'Sign In',
                  onSelect: () => {
                    window.location.assign('/login')
                  },
                },
              ]}
            />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[1600px]">{children}</div>
        </main>
      </div>
    </div>
  )
}

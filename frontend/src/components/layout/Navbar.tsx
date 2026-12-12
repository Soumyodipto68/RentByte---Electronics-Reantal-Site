import { Menu, X } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { useState } from 'react'
import { Button } from '#/components/ui'
import { ThemeSwitcher } from '#/components/theme/ThemeSwitcher'
import { cn } from '#/lib/cn'
import { Logo } from './Logo'

type NavLinkItem =
  | {
      kind: 'route'
      label: string
      to: '/' | '/explore' | '/categories'
      exact: boolean
    }
  | { kind: 'anchor'; label: string; href: string }

const navLinks: ReadonlyArray<NavLinkItem> = [
  { kind: 'route', label: 'Home', to: '/', exact: true },
  { kind: 'route', label: 'Explore', to: '/explore', exact: false },
  { kind: 'route', label: 'Categories', to: '/categories', exact: false },
  { kind: 'anchor', label: 'How It Works', href: '/#how-it-works' },
]

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <header className="sticky top-0 z-40 border-b border-border-subtle bg-white/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <Logo to="/" />

        <nav
          className="hidden items-center gap-1 md:flex"
          aria-label="Main navigation"
        >
          {navLinks.map((item) =>
            item.kind === 'anchor' ? (
              <a
                key={item.label}
                href={item.href}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-surface-muted hover:text-slate-900"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                className="rounded-lg px-3.5 py-2 text-sm font-medium text-slate-600 transition-colors hover:bg-surface-muted hover:text-slate-900"
                activeProps={{
                  className: 'bg-brand-50 text-brand-900 hover:bg-brand-50',
                }}
              >
                {item.label}
              </Link>
            ),
          )}
        </nav>

        <div className="hidden items-center gap-2.5 md:flex">
          <ThemeSwitcher />
          <Link to="/login">
            <Button variant="ghost" size="sm">
              Login
            </Button>
          </Link>
          <Link to="/register">
            <Button variant="primary" size="sm">
              Sign Up
            </Button>
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-lg p-2 text-slate-600 hover:bg-surface-muted md:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={cn(
          'border-t border-border-subtle bg-white md:hidden',
          mobileOpen ? 'block' : 'hidden',
        )}
      >
        <div className="space-y-1 px-4 py-3">
          {navLinks.map((item) =>
            item.kind === 'anchor' ? (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
              >
                {item.label}
              </a>
            ) : (
              <Link
                key={item.label}
                to={item.to}
                activeOptions={{ exact: item.exact }}
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-surface-muted"
                activeProps={{
                  className: 'bg-brand-50 text-brand-900',
                }}
              >
                {item.label}
              </Link>
            ),
          )}
          <div className="flex items-center gap-2 border-t border-border-subtle pt-3">
            <ThemeSwitcher />
            <Link
              to="/login"
              className="flex-1"
              onClick={() => setMobileOpen(false)}
            >
              <Button variant="outline" size="sm" className="w-full">
                Login
              </Button>
            </Link>
            <Link
              to="/register"
              className="flex-1"
              onClick={() => setMobileOpen(false)}
            >
              <Button variant="primary" size="sm" className="w-full">
                Sign Up
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </header>
  )
}

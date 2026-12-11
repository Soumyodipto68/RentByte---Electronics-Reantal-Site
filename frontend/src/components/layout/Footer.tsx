import { Link } from '@tanstack/react-router'
import { EQUIPMENT_CATEGORIES } from '#/lib/constants'
import { Logo } from './Logo'

export function Footer() {
  return (
    <footer className="border-t border-border-subtle bg-brand-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-4">
            <Logo to="/" variant="light" />
            <p className="text-sm leading-relaxed text-slate-400">
              RentByte connects students, creators, and businesses with reliable
              technology equipment—without the upfront cost of buying.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Marketplace
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/explore"
                  className="transition-colors hover:text-white"
                >
                  Explore All Equipment
                </Link>
              </li>
              <li>
                <Link
                  to="/categories"
                  className="transition-colors hover:text-white"
                >
                  Browse Categories
                </Link>
              </li>
              <li>
                <a
                  href="/#how-it-works"
                  className="transition-colors hover:text-white"
                >
                  How It Works
                </a>
              </li>
              <li>
                <a
                  href="/#trust-safety"
                  className="transition-colors hover:text-white"
                >
                  Trust &amp; Safety
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Categories
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {EQUIPMENT_CATEGORIES.slice(0, 5).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    to="/categories/$categorySlug"
                    params={{ categorySlug: cat.slug }}
                    className="transition-colors hover:text-white"
                  >
                    {cat.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-wider text-white">
              Portals
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  to="/login"
                  className="transition-colors hover:text-white"
                >
                  Sign In
                </Link>
              </li>
              <li>
                <Link
                  to="/register"
                  className="transition-colors hover:text-white"
                >
                  Create Account
                </Link>
              </li>
              <li>
                <Link
                  to="/dashboard"
                  className="transition-colors hover:text-white"
                >
                  Renter Dashboard
                </Link>
              </li>
              <li>
                <Link
                  to="/owner"
                  className="transition-colors hover:text-white"
                >
                  Owner Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-slate-800 pt-8 text-xs text-slate-400 sm:flex-row">
          <p>
            &copy; {new Date().getFullYear()} RentByte. All rights reserved.
          </p>
          <p>Frontend Interface — Laravel &amp; PostgreSQL Integration Ready</p>
        </div>
      </div>
    </footer>
  )
}

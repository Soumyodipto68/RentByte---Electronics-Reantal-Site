import { Compass, Home } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui'

export function NotFoundView() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 py-16 text-center">
      <p className="rounded-full border border-brand-200 bg-brand-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-800">
        404 — Page Not Found
      </p>
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
        We couldn&apos;t find that page
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-500">
        The route you requested does not exist or may have been moved. Return to
        the marketplace homepage or explore available equipment categories.
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link to="/">
          <Button variant="primary" leftIcon={<Home className="h-4 w-4" />}>
            Go to Homepage
          </Button>
        </Link>
        <Link to="/explore">
          <Button variant="outline" leftIcon={<Compass className="h-4 w-4" />}>
            Explore Marketplace
          </Button>
        </Link>
      </div>
    </div>
  )
}

import { Home, Lock, ShieldAlert } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Button } from '#/components/ui'

export interface AccessDeniedViewProps {
  title?: string
  description?: string
}

export function AccessDeniedView({
  title = 'Admin Access Restricted',
  description = 'You do not have permission to access the administration console. An authenticated administrator session verified by the backend is required.',
}: AccessDeniedViewProps) {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-surface-subtle px-4 py-16 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-red-50 text-red-600 shadow-xs">
        <ShieldAlert className="h-7 w-7" aria-hidden="true" />
      </div>
      <p className="mt-5 inline-flex items-center gap-1.5 rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-red-700">
        <Lock className="h-3 w-3" aria-hidden="true" />
        403 — Access Denied
      </p>
      <h1 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        {title}
      </h1>
      <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Link to="/">
          <Button variant="primary" leftIcon={<Home className="h-4 w-4" />}>
            Return to Marketplace
          </Button>
        </Link>
        <Link to="/login">
          <Button variant="outline">Sign In</Button>
        </Link>
      </div>
    </div>
  )
}

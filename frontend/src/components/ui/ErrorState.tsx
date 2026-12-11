import { AlertCircle, PlugZap, RefreshCw } from 'lucide-react'
import type { ReactNode } from 'react'
import { cn } from '#/lib/cn'
import { Button } from './Button'

export interface ErrorStateProps {
  variant?: 'error' | 'not_connected' | 'not_found'
  title: string
  description?: string
  onRetry?: () => void
  action?: ReactNode
  className?: string
}

export function ErrorState({
  variant = 'error',
  title,
  description,
  onRetry,
  action,
  className,
}: ErrorStateProps) {
  const isNotConnected = variant === 'not_connected'

  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-2xl border bg-white px-6 py-12 text-center shadow-card',
        isNotConnected ? 'border-amber-200' : 'border-red-200',
        className,
      )}
    >
      <div
        className={cn(
          'flex h-12 w-12 items-center justify-center rounded-xl',
          isNotConnected
            ? 'bg-amber-50 text-amber-600'
            : 'bg-red-50 text-red-600',
        )}
      >
        {isNotConnected ? (
          <PlugZap className="h-6 w-6" aria-hidden="true" />
        ) : (
          <AlertCircle className="h-6 w-6" aria-hidden="true" />
        )}
      </div>
      <h3 className="mt-4 text-base font-semibold text-slate-900">{title}</h3>
      {description && (
        <p className="mt-1.5 max-w-md text-sm leading-relaxed text-slate-500">
          {description}
        </p>
      )}
      {(onRetry || action) && (
        <div className="mt-5 flex flex-wrap items-center justify-center gap-3">
          {onRetry && (
            <Button
              variant="outline"
              size="sm"
              onClick={onRetry}
              leftIcon={<RefreshCw className="h-3.5 w-3.5" />}
            >
              Retry
            </Button>
          )}
          {action}
        </div>
      )}
    </div>
  )
}

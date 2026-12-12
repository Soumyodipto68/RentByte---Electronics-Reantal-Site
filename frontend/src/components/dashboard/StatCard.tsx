import type { ReactNode } from 'react'
import { Card, CardContent, Skeleton } from '#/components/ui'
import { cn } from '#/lib/cn'

export interface StatCardProps {
  label: string
  value: string | number | null
  helperText?: string
  icon: ReactNode
  isLoading?: boolean
  className?: string
}

export function StatCard({
  label,
  value,
  helperText,
  icon,
  isLoading = false,
  className,
}: StatCardProps) {
  if (isLoading) {
    return (
      <Card className={className}>
        <CardContent className="space-y-3 p-5">
          <div className="flex items-center justify-between">
            <Skeleton className="h-4 w-24" />
            <Skeleton className="h-9 w-9 rounded-xl" />
          </div>
          <Skeleton className="h-7 w-16" />
          <Skeleton className="h-3 w-32" />
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className={cn('group', className)}>
      <CardContent className="p-5">
        <div className="flex items-center justify-between gap-3">
          <span className="text-sm font-medium text-slate-500">{label}</span>
          <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-brand-50 text-brand-800 transition-colors group-hover:bg-brand-900 group-hover:text-white">
            {icon}
          </span>
        </div>
        <p className="mt-3 font-display text-2xl font-bold tracking-tight text-slate-900">
          {value ?? '—'}
        </p>
        {helperText && (
          <p className="mt-1 text-xs text-slate-500">{helperText}</p>
        )}
      </CardContent>
    </Card>
  )
}

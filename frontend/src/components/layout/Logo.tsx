import { Cpu } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { cn } from '#/lib/cn'

export interface LogoProps {
  to?: string
  variant?: 'dark' | 'light'
  className?: string
}

export function Logo({ to = '/', variant = 'dark', className }: LogoProps) {
  return (
    <Link
      to={to}
      className={cn(
        'inline-flex items-center gap-2.5 font-display text-lg font-bold tracking-tight',
        variant === 'dark' ? 'text-brand-950' : 'text-white',
        className,
      )}
    >
      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-brand-900 text-white shadow-xs">
        <Cpu className="h-4.5 w-4.5" aria-hidden="true" />
      </span>
      <span>
        Rent<span className="text-accent-600">Byte</span>
      </span>
    </Link>
  )
}

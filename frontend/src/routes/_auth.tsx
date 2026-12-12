import { CalendarCheck, Laptop, ShieldCheck } from 'lucide-react'
import { Outlet, createFileRoute } from '@tanstack/react-router'
import { Logo } from '#/components/layout/Logo'
import { ThemeSwitcher } from '#/components/theme/ThemeSwitcher'

export const Route = createFileRoute('/_auth')({
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <div className="relative min-h-screen bg-surface-subtle lg:grid lg:grid-cols-[0.9fr_1.1fr]">
      <div className="absolute right-4 top-4 z-20">
        <ThemeSwitcher />
      </div>
      <aside className="hidden min-h-screen flex-col justify-between bg-brand-950 p-10 text-white lg:flex xl:p-14">
        <Logo to="/" variant="light" />
        <div className="max-w-lg space-y-7">
          <div className="space-y-4">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-accent-200">
              Technology rental, simplified
            </p>
            <h1 className="text-4xl font-bold leading-tight tracking-tight xl:text-5xl">
              Access the gear your next project deserves.
            </h1>
            <p className="max-w-md text-sm leading-relaxed text-slate-300">
              Rent verified equipment for focused work, production, or study,
              or turn idle hardware into a new revenue stream.
            </p>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <Laptop className="h-5 w-5 text-accent-200" aria-hidden="true" />
              <p className="mt-3 text-sm font-semibold">Premium equipment</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Search by category, condition, and location.
              </p>
            </div>
            <div className="rounded-lg border border-white/10 bg-white/5 p-4">
              <CalendarCheck
                className="h-5 w-5 text-accent-200"
                aria-hidden="true"
              />
              <p className="mt-3 text-sm font-semibold">Flexible rentals</p>
              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Choose a rental window that fits your project.
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2 text-xs text-slate-300">
            <ShieldCheck
              className="h-4 w-4 text-emerald-400"
              aria-hidden="true"
            />
            <span>Transparent listings and structured owner controls</span>
          </div>
        </div>
        <p className="text-xs text-slate-500">
          RentByte Marketplace &mdash; Frontend Demo
        </p>
      </aside>

      <div className="flex min-h-screen flex-col justify-center px-4 py-10 sm:px-6 lg:px-10">
        <div className="mx-auto mb-6 lg:hidden">
          <Logo to="/" />
        </div>
        <div className="mx-auto w-full max-w-md">
          <Outlet />
        </div>
      </div>
    </div>
  )
}

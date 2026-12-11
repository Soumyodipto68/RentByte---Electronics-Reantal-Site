import { Outlet, createFileRoute } from '@tanstack/react-router'
import { Logo } from '#/components/layout/Logo'

export const Route = createFileRoute('/_auth')({
  component: AuthLayout,
})

function AuthLayout() {
  return (
    <div className="flex min-h-screen flex-col justify-center bg-surface-subtle px-4 py-12 sm:px-6 lg:px-8">
      <div className="mx-auto mb-6">
        <Logo to="/" />
      </div>
      <div className="mx-auto w-full max-w-md">
        <Outlet />
      </div>
    </div>
  )
}

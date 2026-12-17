import {
  AlertOctagon,
  CalendarRange,
  LayoutDashboard,
  PackageSearch,
  Users,
} from 'lucide-react'
import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { AccessDeniedView } from '#/components/layout/AccessDeniedView'
import { DashboardShell } from '#/components/layout/DashboardShell'
import type { DashboardNavItem } from '#/components/layout/DashboardShell'
import { getCurrentSessionUser, isAdminAuthenticated } from '#/services/auth-session'

export const Route = createFileRoute('/admin')({
  beforeLoad: () => {
    if (!getCurrentSessionUser()) {
      throw redirect({ to: '/login' })
    }
    return {
      isAdminAuthorized: isAdminAuthenticated(),
    }
  },
  component: AdminDashboardLayout,
})

const adminNavItems: ReadonlyArray<DashboardNavItem> = [
  {
    label: 'Overview',
    to: '/admin',
    icon: <LayoutDashboard className="h-4.5 w-4.5" />,
    exact: true,
  },
  {
    label: 'Users',
    to: '/admin/users',
    icon: <Users className="h-4.5 w-4.5" />,
  },
  {
    label: 'Listings',
    to: '/admin/listings',
    icon: <PackageSearch className="h-4.5 w-4.5" />,
  },
  {
    label: 'Bookings',
    to: '/admin/bookings',
    icon: <CalendarRange className="h-4.5 w-4.5" />,
  },
  {
    label: 'Disputes',
    to: '/admin/disputes',
    icon: <AlertOctagon className="h-4.5 w-4.5" />,
  },
]

function AdminDashboardLayout() {
  const { isAdminAuthorized } = Route.useRouteContext()

  if (!isAdminAuthorized) {
    return <AccessDeniedView />
  }

  return (
    <DashboardShell
      portalLabel="Admin"
      portalBadgeVariant="warning"
      navItems={adminNavItems}
    >
      <Outlet />
    </DashboardShell>
  )
}

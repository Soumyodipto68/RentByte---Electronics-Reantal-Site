import {
  CalendarCheck,
  LayoutDashboard,
  Package,
  PlusCircle,
  Wallet,
} from 'lucide-react'
import { Outlet, createFileRoute } from '@tanstack/react-router'
import { DashboardShell } from '#/components/layout/DashboardShell'
import type { DashboardNavItem } from '#/components/layout/DashboardShell'

export const Route = createFileRoute('/owner')({
  component: OwnerDashboardLayout,
})

const ownerNavItems: ReadonlyArray<DashboardNavItem> = [
  {
    label: 'Overview',
    to: '/owner',
    icon: <LayoutDashboard className="h-4.5 w-4.5" />,
    exact: true,
  },
  {
    label: 'My Listings',
    to: '/owner/listings',
    icon: <Package className="h-4.5 w-4.5" />,
  },
  {
    label: 'Add Product',
    to: '/owner/listings/new',
    icon: <PlusCircle className="h-4.5 w-4.5" />,
  },
  {
    label: 'Bookings',
    to: '/owner/bookings',
    icon: <CalendarCheck className="h-4.5 w-4.5" />,
  },
  {
    label: 'Earnings',
    to: '/owner/earnings',
    icon: <Wallet className="h-4.5 w-4.5" />,
  },
]

function OwnerDashboardLayout() {
  return (
    <DashboardShell
      portalLabel="Owner"
      portalBadgeVariant="primary"
      navItems={ownerNavItems}
    >
      <Outlet />
    </DashboardShell>
  )
}

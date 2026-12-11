import { Heart, LayoutDashboard, PackageCheck, User } from 'lucide-react'
import { Outlet, createFileRoute } from '@tanstack/react-router'
import { DashboardShell } from '#/components/layout/DashboardShell'
import type { DashboardNavItem } from '#/components/layout/DashboardShell'

export const Route = createFileRoute('/dashboard')({
  component: RenterDashboardLayout,
})

const renterNavItems: ReadonlyArray<DashboardNavItem> = [
  {
    label: 'Overview',
    to: '/dashboard',
    icon: <LayoutDashboard className="h-4.5 w-4.5" />,
    exact: true,
  },
  {
    label: 'My Rentals',
    to: '/dashboard/rentals',
    icon: <PackageCheck className="h-4.5 w-4.5" />,
  },
  {
    label: 'Wishlist',
    to: '/dashboard/wishlist',
    icon: <Heart className="h-4.5 w-4.5" />,
  },
  {
    label: 'Profile',
    to: '/dashboard/profile',
    icon: <User className="h-4.5 w-4.5" />,
  },
]

function RenterDashboardLayout() {
  return (
    <DashboardShell
      portalLabel="Renter"
      portalBadgeVariant="info"
      navItems={renterNavItems}
    >
      <Outlet />
    </DashboardShell>
  )
}

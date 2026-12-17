import {
  CalendarCheck,
  LayoutDashboard,
  Package,
  PlusCircle,
  Heart,
  PackageCheck,
  User,
  Wallet,
} from 'lucide-react'
import { Outlet, createFileRoute, redirect } from '@tanstack/react-router'
import { isAuthenticated } from '#/services/auth-session'
import { DashboardShell } from '#/components/layout/DashboardShell'
import type { DashboardNavItem } from '#/components/layout/DashboardShell'

export const Route = createFileRoute('/owner')({
  beforeLoad: () => {
    if (!isAuthenticated()) {
      throw redirect({ to: '/login' })
    }
  },
  component: OwnerDashboardLayout,
})

const profileNavItems: ReadonlyArray<DashboardNavItem> = [
  {
    label: 'Overview',
    to: '/profile',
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
    label: 'Account',
    to: '/profile/account',
    icon: <User className="h-4.5 w-4.5" />,
  },
]

function OwnerDashboardLayout() {
  return (
    <DashboardShell
      portalLabel="My Profile"
      portalBadgeVariant="primary"
      navItems={profileNavItems}
    >
      <Outlet />
    </DashboardShell>
  )
}

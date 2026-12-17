import {
  Activity,
  CalendarClock,
  CheckCircle2,
  Compass,
  Heart,
  PackageCheck,
  User,
} from 'lucide-react'
import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { RentalStatusBadge, StatCard } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import { ProductGrid } from '#/components/marketplace'
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
} from '#/components/ui'
import { useProducts } from '#/hooks/useProducts'
import { useRenterRentals, useWishlist } from '#/hooks/useRenterData'

export const Route = createFileRoute('/dashboard/')({
  beforeLoad: () => {
    throw redirect({ to: '/profile' })
  },
  component: RenterOverviewPage,
})

function RenterOverviewPage() {
  const {
    rentals,
    isLoading: rentalsLoading,
    isBackendConnected,
  } = useRenterRentals()
  const { items: wishlistItems, isLoading: wishlistLoading } = useWishlist()
  const { products: recommended, isLoading: recommendedLoading } = useProducts({
    perPage: 3,
  })

  const activeRentals = rentals.filter((r) => r.status === 'active')
  const upcomingRentals = rentals.filter(
    (r) => r.status === 'pending' || r.status === 'confirmed',
  )
  const completedRentals = rentals.filter((r) => r.status === 'completed')

  return (
    <div className="space-y-8">
      <PageHeader
        title="Renter Overview"
        description="Track your active rentals, saved equipment, and recent rental activity."
        actions={
          <Link to="/explore">
            <Button
              variant="primary"
              size="sm"
              leftIcon={<Compass className="h-4 w-4" />}
            >
              Explore Equipment
            </Button>
          </Link>
        }
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Renter statistics and rental records will populate automatically once the Laravel API is connected." />
      )}

      {/* Rental Statistics */}
      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Active Rentals"
          value={isBackendConnected ? activeRentals.length : null}
          helperText={
            isBackendConnected ? 'Currently in progress' : 'Awaiting API data'
          }
          icon={<PackageCheck className="h-4.5 w-4.5" />}
          isLoading={rentalsLoading}
        />
        <StatCard
          label="Upcoming Rentals"
          value={isBackendConnected ? upcomingRentals.length : null}
          helperText={
            isBackendConnected ? 'Confirmed or pending' : 'Awaiting API data'
          }
          icon={<CalendarClock className="h-4.5 w-4.5" />}
          isLoading={rentalsLoading}
        />
        <StatCard
          label="Completed Rentals"
          value={isBackendConnected ? completedRentals.length : null}
          helperText={
            isBackendConnected ? 'Past rental orders' : 'Awaiting API data'
          }
          icon={<CheckCircle2 className="h-4.5 w-4.5" />}
          isLoading={rentalsLoading}
        />
        <StatCard
          label="Saved in Wishlist"
          value={isBackendConnected ? wishlistItems.length : null}
          helperText={
            isBackendConnected ? 'Bookmarked equipment' : 'Awaiting API data'
          }
          icon={<Heart className="h-4.5 w-4.5" />}
          isLoading={wishlistLoading}
        />
      </div>

      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Quick Actions</CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-3">
          <Link to="/explore">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Compass className="h-4 w-4" />}
            >
              Browse Marketplace
            </Button>
          </Link>
          <Link to="/dashboard/rentals">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<PackageCheck className="h-4 w-4" />}
            >
              View My Rentals
            </Button>
          </Link>
          <Link to="/dashboard/wishlist">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<Heart className="h-4 w-4" />}
            >
              Open Wishlist
            </Button>
          </Link>
          <Link to="/dashboard/profile">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<User className="h-4 w-4" />}
            >
              Manage Profile
            </Button>
          </Link>
        </CardContent>
      </Card>

      {/* Active Rentals & Recent Activity */}
      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Active Rentals</CardTitle>
            <Link
              to="/dashboard/rentals"
              className="text-xs font-semibold text-accent-600 hover:text-accent-700"
            >
              View all
            </Link>
          </CardHeader>
          <CardContent>
            {activeRentals.length === 0 ? (
              <EmptyState
                icon={<PackageCheck className="h-5 w-5" />}
                title="No active rentals"
                description="You don't have any active rentals yet."
                action={
                  <Link to="/explore">
                    <Button variant="outline" size="sm">
                      Find Equipment
                    </Button>
                  </Link>
                }
              />
            ) : (
              <div className="divide-y divide-border-subtle">
                {activeRentals.map((rental) => (
                  <div
                    key={rental.id}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-semibold text-slate-900">
                        {rental.productTitle}
                      </p>
                      <p className="text-xs text-slate-500">
                        {rental.startDate} &rarr; {rental.endDate}
                      </p>
                    </div>
                    <RentalStatusBadge status={rental.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Rental Activity</CardTitle>
          </CardHeader>
          <CardContent>
            {rentals.length === 0 ? (
              <EmptyState
                icon={<Activity className="h-5 w-5" />}
                title="No recent activity"
                description="Your booking requests, pickups, and returns will appear here."
              />
            ) : (
              <div className="divide-y divide-border-subtle">
                {rentals.slice(0, 5).map((rental) => (
                  <div
                    key={rental.id}
                    className="flex items-center justify-between gap-4 py-3.5"
                  >
                    <div>
                      <p className="text-sm font-medium text-slate-900">
                        {rental.productTitle}
                      </p>
                      <p className="text-xs text-slate-500">
                        Owner: {rental.ownerName}
                      </p>
                    </div>
                    <RentalStatusBadge status={rental.status} />
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      {/* Recommended Equipment */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-slate-900">
            Recommended Equipment
          </h2>
          <Link
            to="/explore"
            className="text-sm font-semibold text-accent-600 hover:text-accent-700"
          >
            Explore all
          </Link>
        </div>
        <ProductGrid
          products={recommended}
          isLoading={recommendedLoading}
          emptyTitle="No recommendations available yet"
          emptyDescription="Personalized equipment recommendations will appear here once marketplace listings are available."
        />
      </section>
    </div>
  )
}

import {
  Activity,
  CalendarCheck,
  CheckCircle2,
  Package,
  PlusCircle,
  Wallet,
} from 'lucide-react'
import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import {
  AnalyticsChartCard,
  RentalStatusBadge,
  StatCard,
} from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
} from '#/components/ui'
import { useOwnerBookings, useOwnerListings } from '#/hooks/useOwnerData'

export const Route = createFileRoute('/owner/')({
  beforeLoad: () => {
    throw redirect({ to: '/profile' })
  },
  component: OwnerOverviewPage,
})

function OwnerOverviewPage() {
  const {
    listings,
    isLoading: listingsLoading,
    isBackendConnected,
  } = useOwnerListings()
  const { bookings, isLoading: bookingsLoading } = useOwnerBookings()

  const activeListings = listings.filter((l) => l.status === 'active')

  return (
    <div className="space-y-8">
      <PageHeader
        title="Owner Overview"
        description="Monitor your equipment listings, incoming bookings, and performance."
        actions={
          <Link to="/owner/listings/new">
            <Button
              variant="primary"
              size="sm"
              leftIcon={<PlusCircle className="h-4 w-4" />}
            >
              Add Listing
            </Button>
          </Link>
        }
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Owner metrics, bookings, and listing analytics will populate once the Laravel backend API is connected." />
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Listings"
          value={isBackendConnected ? listings.length : null}
          helperText={
            isBackendConnected ? 'All equipment items' : 'Awaiting API data'
          }
          icon={<Package className="h-4.5 w-4.5" />}
          isLoading={listingsLoading}
        />
        <StatCard
          label="Active Listings"
          value={isBackendConnected ? activeListings.length : null}
          helperText={
            isBackendConnected ? 'Visible on marketplace' : 'Awaiting API data'
          }
          icon={<CheckCircle2 className="h-4.5 w-4.5" />}
          isLoading={listingsLoading}
        />
        <StatCard
          label="Total Bookings"
          value={isBackendConnected ? bookings.length : null}
          helperText={
            isBackendConnected ? 'All booking requests' : 'Awaiting API data'
          }
          icon={<CalendarCheck className="h-4.5 w-4.5" />}
          isLoading={bookingsLoading}
        />
        <StatCard
          label="Earnings Overview"
          value={null}
          helperText="Awaiting financial API data"
          icon={<Wallet className="h-4.5 w-4.5" />}
          isLoading={bookingsLoading}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <AnalyticsChartCard
            title="Listing Performance"
            description="Booking volume and utilization across your equipment listings."
            emptyTitle="No performance data yet"
            emptyDescription="Listing performance metrics will appear here once rentals are recorded."
          />
        </div>

        <div className="lg:col-span-5">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Link
                to="/owner/bookings"
                className="text-xs font-semibold text-accent-600 hover:text-accent-700"
              >
                View bookings
              </Link>
            </CardHeader>
            <CardContent>
              {bookings.length === 0 ? (
                <EmptyState
                  icon={<Activity className="h-5 w-5" />}
                  title="No recent activity"
                  description="Booking requests and listing updates will appear here."
                />
              ) : (
                <div className="divide-y divide-border-subtle">
                  {bookings.slice(0, 5).map((booking) => (
                    <div
                      key={booking.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {booking.productTitle}
                        </p>
                        <p className="text-xs text-slate-500">
                          Renter: {booking.renterName}
                        </p>
                      </div>
                      <RentalStatusBadge status={booking.status} />
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}

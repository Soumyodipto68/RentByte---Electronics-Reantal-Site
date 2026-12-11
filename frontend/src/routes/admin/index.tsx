import {
  Activity,
  AlertOctagon,
  CalendarRange,
  PackageSearch,
  Users,
} from 'lucide-react'
import { Link, createFileRoute } from '@tanstack/react-router'
import {
  AnalyticsChartCard,
  DisputeStatusBadge,
  StatCard,
} from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
} from '#/components/ui'
import {
  useAdminBookings,
  useAdminDisputes,
  useAdminListings,
  useAdminUsers,
} from '#/hooks/useAdminData'

export const Route = createFileRoute('/admin/')({
  component: AdminOverviewPage,
})

function AdminOverviewPage() {
  const { users, isLoading: usersLoading, isBackendConnected } = useAdminUsers()
  const { listings, isLoading: listingsLoading } = useAdminListings()
  const { bookings, isLoading: bookingsLoading } = useAdminBookings()
  const { disputes, isLoading: disputesLoading } = useAdminDisputes()

  return (
    <div className="space-y-8">
      <PageHeader
        title="Platform Administration"
        description="Monitor marketplace users, equipment listings, bookings, and open disputes."
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Platform-wide metrics, analytics charts, and moderation queues will populate once the Laravel backend API is connected." />
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          label="Total Users"
          value={isBackendConnected ? users.length : null}
          helperText={
            isBackendConnected ? 'Registered accounts' : 'Awaiting API data'
          }
          icon={<Users className="h-4.5 w-4.5" />}
          isLoading={usersLoading}
        />
        <StatCard
          label="Total Listings"
          value={isBackendConnected ? listings.length : null}
          helperText={
            isBackendConnected ? 'Published & pending' : 'Awaiting API data'
          }
          icon={<PackageSearch className="h-4.5 w-4.5" />}
          isLoading={listingsLoading}
        />
        <StatCard
          label="Total Bookings"
          value={isBackendConnected ? bookings.length : null}
          helperText={
            isBackendConnected ? 'Platform rental orders' : 'Awaiting API data'
          }
          icon={<CalendarRange className="h-4.5 w-4.5" />}
          isLoading={bookingsLoading}
        />
        <StatCard
          label="Open Disputes"
          value={
            isBackendConnected
              ? disputes.filter((d) => d.status === 'open').length
              : null
          }
          helperText={
            isBackendConnected ? 'Requires review' : 'Awaiting API data'
          }
          icon={<AlertOctagon className="h-4.5 w-4.5" />}
          isLoading={disputesLoading}
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <AnalyticsChartCard
            title="Platform Activity"
            description="User signups, new listings, and booking volume over time."
            emptyTitle="No platform analytics available"
            emptyDescription="Analytics visualizations will render once live platform records are supplied by the backend."
          />
        </div>

        <div className="lg:col-span-5">
          <Card className="h-full">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>Recent Activity</CardTitle>
              <Link
                to="/admin/disputes"
                className="text-xs font-semibold text-accent-600 hover:text-accent-700"
              >
                View disputes
              </Link>
            </CardHeader>
            <CardContent>
              {disputes.length === 0 ? (
                <EmptyState
                  icon={<Activity className="h-5 w-5" />}
                  title="No recent platform activity"
                  description="Moderation events, listing approvals, and dispute updates will appear here."
                />
              ) : (
                <div className="divide-y divide-border-subtle">
                  {disputes.slice(0, 5).map((dispute) => (
                    <div
                      key={dispute.id}
                      className="flex items-center justify-between gap-3 py-3"
                    >
                      <div>
                        <p className="text-sm font-medium text-slate-900">
                          {dispute.productTitle}
                        </p>
                        <p className="text-xs text-slate-500">
                          Reporter: {dispute.reporterName}
                        </p>
                      </div>
                      <DisputeStatusBadge status={dispute.status} />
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

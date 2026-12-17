import {
  CalendarClock,
  CheckCircle2,
  Heart,
  Package,
  PackageCheck,
  PlusCircle,
  Wallet,
} from 'lucide-react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { RentalStatusBadge, StatCard } from '#/components/dashboard'
import { PageHeader } from '#/components/layout/PageHeader'
import {
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
} from '#/components/ui'
import { useOwnerBookings, useOwnerListings, useOwnerTransactions } from '#/hooks/useOwnerData'
import { useRenterRentals, useWishlist } from '#/hooks/useRenterData'

export const Route = createFileRoute('/profile/')({
  component: ProfileOverviewPage,
})

function ProfileOverviewPage() {
  const { rentals } = useRenterRentals()
  const { items: wishlist } = useWishlist()
  const { listings } = useOwnerListings()
  const { bookings } = useOwnerBookings()
  const { transactions } = useOwnerTransactions()

  const activeRentals = rentals.filter((rental) => rental.status === 'active')
  const upcomingRentals = rentals.filter(
    (rental) => rental.status === 'pending' || rental.status === 'confirmed',
  )
  const activeListings = listings.filter((listing) => listing.status === 'active')
  const earnings = transactions
    .filter((transaction) => transaction.status === 'completed')
    .reduce((total, transaction) => total + transaction.amount, 0)

  return (
    <div className="space-y-8">
      <PageHeader
        title="My Profile"
        description="Manage your Kolkata rentals, wishlist, equipment listings, bookings, and earnings."
        actions={
          <Link to="/owner/listings/new">
            <Button variant="primary" size="sm" leftIcon={<PlusCircle className="h-4 w-4" />}>
              Add Listing
            </Button>
          </Link>
        }
      />

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Rentals" value={activeRentals.length} helperText="Currently rented" icon={<PackageCheck className="h-4.5 w-4.5" />} />
        <StatCard label="Upcoming Rentals" value={upcomingRentals.length} helperText="Confirmed or pending" icon={<CalendarClock className="h-4.5 w-4.5" />} />
        <StatCard label="My Listings" value={listings.length} helperText={`${activeListings.length} currently active`} icon={<Package className="h-4.5 w-4.5" />} />
        <StatCard label="Completed Earnings" value={`₹${earnings.toLocaleString('en-IN')}`} helperText={`${bookings.length} total bookings`} icon={<Wallet className="h-4.5 w-4.5" />} />
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        <Card className="lg:col-span-7">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Recent Rentals & Bookings</CardTitle>
            <Link to="/dashboard/rentals" className="text-xs font-semibold text-accent-600">
              View rentals
            </Link>
          </CardHeader>
          <CardContent>
            {rentals.length === 0 && bookings.length === 0 ? (
              <EmptyState icon={<CheckCircle2 className="h-5 w-5" />} title="No activity yet" description="Your rental and owner activity will appear here." />
            ) : (
              <div className="divide-y divide-border-subtle">
                {[...rentals, ...bookings]
                  .filter((item, index, all) => all.findIndex((other) => other.id === item.id) === index)
                  .slice(0, 6)
                  .map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-4 py-3.5">
                      <div>
                        <p className="text-sm font-semibold text-slate-900">{item.productTitle}</p>
                        <p className="text-xs text-slate-500">{item.startDate} to {item.endDate}</p>
                      </div>
                      <RentalStatusBadge status={item.status} />
                    </div>
                  ))}
              </div>
            )}
          </CardContent>
        </Card>

        <Card className="lg:col-span-5">
          <CardHeader className="flex-row items-center justify-between">
            <CardTitle>Saved Equipment</CardTitle>
            <Link to="/dashboard/wishlist" className="text-xs font-semibold text-accent-600">
              Open wishlist
            </Link>
          </CardHeader>
          <CardContent>
            {wishlist.length === 0 ? (
              <EmptyState icon={<Heart className="h-5 w-5" />} title="Wishlist is empty" description="Save Kolkata equipment from the marketplace." />
            ) : (
              <div className="divide-y divide-border-subtle">
                {wishlist.slice(0, 5).map((item) => (
                  <Link key={item.id} to="/products/$productId" params={{ productId: item.id }} className="flex items-center justify-between gap-3 py-3.5">
                    <div>
                      <p className="text-sm font-semibold text-slate-900">{item.title}</p>
                      <p className="text-xs text-slate-500">{item.location}</p>
                    </div>
                    <span className="text-sm font-bold text-slate-900">₹{item.dailyPrice}/day</span>
                  </Link>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}

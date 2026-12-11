import { Eye } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { RentalStatusBadge } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import { Button, DataTable, ErrorState, Modal } from '#/components/ui'
import type { TableColumn } from '#/components/ui'
import { useOwnerBookings } from '#/hooks/useOwnerData'
import type { Rental } from '#/types/rental'

export const Route = createFileRoute('/owner/bookings')({
  component: OwnerBookingsPage,
})

function OwnerBookingsPage() {
  const { bookings, isLoading, error, isBackendConnected, refetch } =
    useOwnerBookings()
  const [selectedBooking, setSelectedBooking] = useState<Rental | null>(null)

  const columns: ReadonlyArray<TableColumn<Rental>> = [
    {
      key: 'product',
      header: 'Equipment',
      render: (row) => (
        <span className="font-semibold text-slate-900">{row.productTitle}</span>
      ),
    },
    {
      key: 'renter',
      header: 'Renter',
      render: (row) => <span className="text-slate-700">{row.renterName}</span>,
    },
    {
      key: 'duration',
      header: 'Rental Duration',
      render: (row) => (
        <span className="text-xs text-slate-600">
          {row.startDate} &ndash; {row.endDate} ({row.totalDays}d)
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <RentalStatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSelectedBooking(row)}
          leftIcon={<Eye className="h-3.5 w-3.5" />}
        >
          Details
        </Button>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Owner Bookings"
        description="Review incoming booking requests and active equipment rentals."
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Booking requests for your listings will appear here once the Laravel backend API is connected." />
      )}

      {error ? (
        <ErrorState
          title="Unable to load bookings"
          description={error}
          onRetry={refetch}
        />
      ) : (
        <DataTable
          columns={columns}
          data={bookings}
          getRowKey={(b) => b.id}
          isLoading={isLoading}
          emptyTitle="No bookings found."
          emptyDescription="When renters book your equipment, booking details and schedules will appear here."
        />
      )}

      <Modal
        open={Boolean(selectedBooking)}
        onClose={() => setSelectedBooking(null)}
        title="Booking Details"
        description={selectedBooking?.productTitle}
        footer={
          <Button variant="outline" onClick={() => setSelectedBooking(null)}>
            Close
          </Button>
        }
      >
        {selectedBooking && (
          <dl className="divide-y divide-border-subtle text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Renter</dt>
              <dd className="font-medium text-slate-900">
                {selectedBooking.renterName}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Duration</dt>
              <dd className="font-medium text-slate-900">
                {selectedBooking.startDate} &ndash; {selectedBooking.endDate} (
                {selectedBooking.totalDays} days)
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Status</dt>
              <dd>
                <RentalStatusBadge status={selectedBooking.status} />
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Total Amount</dt>
              <dd className="font-semibold text-slate-900">
                {selectedBooking.currency} {selectedBooking.totalAmount}
              </dd>
            </div>
          </dl>
        )}
      </Modal>
    </div>
  )
}

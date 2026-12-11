import { Eye } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { RentalStatusBadge } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import { Button, DataTable, ErrorState, Modal } from '#/components/ui'
import type { TableColumn } from '#/components/ui'
import { useAdminBookings } from '#/hooks/useAdminData'
import type { Rental } from '#/types/rental'

export const Route = createFileRoute('/admin/bookings')({
  component: AdminBookingsPage,
})

function AdminBookingsPage() {
  const { bookings, isLoading, error, isBackendConnected, refetch } =
    useAdminBookings()
  const [selectedBooking, setSelectedBooking] = useState<Rental | null>(null)

  const columns: ReadonlyArray<TableColumn<Rental>> = [
    {
      key: 'product',
      header: 'Product',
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
      key: 'owner',
      header: 'Owner',
      render: (row) => <span className="text-slate-700">{row.ownerName}</span>,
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
        title="Booking Management"
        description="Monitor all platform rental bookings between renters and owners."
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Platform booking records will appear here once connected to the Laravel backend." />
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
          emptyDescription="Platform rental records will appear here once bookings are created."
        />
      )}

      <Modal
        open={Boolean(selectedBooking)}
        onClose={() => setSelectedBooking(null)}
        title="Booking Record Details"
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
              <dt className="text-slate-500">Owner</dt>
              <dd className="font-medium text-slate-900">
                {selectedBooking.ownerName}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Rental Window</dt>
              <dd className="font-medium text-slate-900">
                {selectedBooking.startDate} &ndash; {selectedBooking.endDate}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Status</dt>
              <dd>
                <RentalStatusBadge status={selectedBooking.status} />
              </dd>
            </div>
          </dl>
        )}
      </Modal>
    </div>
  )
}

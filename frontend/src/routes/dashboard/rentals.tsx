import { Eye, XCircle } from 'lucide-react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { RentalStatusBadge } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import {
  Button,
  ConfirmDialog,
  DataTable,
  ErrorState,
  Modal,
  Tabs,
} from '#/components/ui'
import type { TableColumn } from '#/components/ui'
import { useRenterRentals } from '#/hooks/useRenterData'
import { API_NOT_CONNECTED_MESSAGE } from '#/lib/constants'
import type { Rental } from '#/types/rental'

export const Route = createFileRoute('/dashboard/rentals')({
  component: MyRentalsPage,
})

function MyRentalsPage() {
  const { rentals, isLoading, error, isBackendConnected, refetch } =
    useRenterRentals()
  const [activeTab, setActiveTab] = useState('all')
  const [selectedRental, setSelectedRental] = useState<Rental | null>(null)
  const [cancelTarget, setCancelTarget] = useState<Rental | null>(null)

  const filteredRentals = rentals.filter((rental) => {
    if (activeTab === 'active') return rental.status === 'active'
    if (activeTab === 'upcoming') {
      return rental.status === 'pending' || rental.status === 'confirmed'
    }
    if (activeTab === 'completed') return rental.status === 'completed'
    return true
  })

  const columns: ReadonlyArray<TableColumn<Rental>> = [
    {
      key: 'product',
      header: 'Equipment',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.productTitle}</p>
          <p className="text-xs text-slate-500">Owner: {row.ownerName}</p>
        </div>
      ),
    },
    {
      key: 'duration',
      header: 'Rental Period',
      render: (row) => (
        <span className="text-xs text-slate-600">
          {row.startDate} &ndash; {row.endDate} ({row.totalDays}d)
        </span>
      ),
    },
    {
      key: 'amount',
      header: 'Total',
      render: (row) => (
        <span className="font-medium text-slate-900">
          {row.currency} {row.totalAmount}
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
        <div className="flex items-center justify-end gap-2">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setSelectedRental(row)}
            leftIcon={<Eye className="h-3.5 w-3.5" />}
          >
            Details
          </Button>
          {(row.status === 'pending' || row.status === 'confirmed') && (
            <Button
              variant="ghost"
              size="sm"
              className="text-red-600 hover:bg-red-50 hover:text-red-700"
              onClick={() => setCancelTarget(row)}
              leftIcon={<XCircle className="h-3.5 w-3.5" />}
            >
              Cancel
            </Button>
          )}
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Rentals"
        description="Monitor active, upcoming, and completed equipment rentals."
        actions={
          <Link to="/explore">
            <Button variant="primary" size="sm">
              Browse Equipment
            </Button>
          </Link>
        }
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Rental history and booking management will be active once connected to the Laravel backend." />
      )}

      <Tabs
        value={activeTab}
        onChange={setActiveTab}
        items={[
          { id: 'all', label: 'All Rentals', badge: rentals.length },
          {
            id: 'active',
            label: 'Active',
            badge: rentals.filter((r) => r.status === 'active').length,
          },
          {
            id: 'upcoming',
            label: 'Upcoming',
            badge: rentals.filter(
              (r) => r.status === 'pending' || r.status === 'confirmed',
            ).length,
          },
          {
            id: 'completed',
            label: 'Completed',
            badge: rentals.filter((r) => r.status === 'completed').length,
          },
        ]}
      />

      {error ? (
        <ErrorState
          title="Unable to load rentals"
          description={error}
          onRetry={refetch}
        />
      ) : (
        <DataTable
          columns={columns}
          data={filteredRentals}
          getRowKey={(r) => r.id}
          isLoading={isLoading}
          emptyTitle="You don't have any rentals yet."
          emptyDescription="Once you book technology equipment, your active, upcoming, and completed rentals will appear here."
          emptyAction={
            <Link to="/explore">
              <Button variant="primary" size="sm">
                Explore Marketplace
              </Button>
            </Link>
          }
        />
      )}

      {/* Rental Details Modal */}
      <Modal
        open={Boolean(selectedRental)}
        onClose={() => setSelectedRental(null)}
        title="Rental Details"
        description={selectedRental?.productTitle}
        footer={
          <Button variant="outline" onClick={() => setSelectedRental(null)}>
            Close
          </Button>
        }
      >
        {selectedRental && (
          <dl className="divide-y divide-border-subtle text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Status</dt>
              <dd>
                <RentalStatusBadge status={selectedRental.status} />
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Owner</dt>
              <dd className="font-medium text-slate-900">
                {selectedRental.ownerName}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Dates</dt>
              <dd className="font-medium text-slate-900">
                {selectedRental.startDate} &ndash; {selectedRental.endDate}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Total Amount</dt>
              <dd className="font-semibold text-slate-900">
                {selectedRental.currency} {selectedRental.totalAmount}
              </dd>
            </div>
          </dl>
        )}
      </Modal>

      {/* Cancel Confirmation Dialog */}
      <ConfirmDialog
        open={Boolean(cancelTarget)}
        onClose={() => setCancelTarget(null)}
        onConfirm={() => setCancelTarget(null)}
        title="Cancel Rental Booking"
        description={`Are you sure you want to cancel your booking for "${cancelTarget?.productTitle ?? ''}"?`}
        confirmLabel="Cancel Booking"
        disabled={!isBackendConnected}
        notice={!isBackendConnected ? API_NOT_CONNECTED_MESSAGE : undefined}
      />
    </div>
  )
}

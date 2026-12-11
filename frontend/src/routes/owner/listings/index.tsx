import { Edit, PlusCircle, Trash2 } from 'lucide-react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ListingStatusBadge } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import {
  Badge,
  Button,
  ConfirmDialog,
  DataTable,
  ErrorState,
} from '#/components/ui'
import type { TableColumn } from '#/components/ui'
import { useOwnerListings } from '#/hooks/useOwnerData'
import { API_NOT_CONNECTED_MESSAGE } from '#/lib/constants'
import type { Product } from '#/types/product'

export const Route = createFileRoute('/owner/listings/')({
  component: OwnerListingsPage,
})

function OwnerListingsPage() {
  const { listings, isLoading, error, isBackendConnected, refetch } =
    useOwnerListings()
  const [deleteTarget, setDeleteTarget] = useState<Product | null>(null)

  const columns: ReadonlyArray<TableColumn<Product>> = [
    {
      key: 'product',
      header: 'Product',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.title}</p>
          <p className="text-xs text-slate-500">
            {row.brand} &bull; {row.model}
          </p>
        </div>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <ListingStatusBadge status={row.status} />,
    },
    {
      key: 'price',
      header: 'Rental Price',
      render: (row) => (
        <span className="font-medium text-slate-900">
          {row.currency} {row.dailyPrice} / day
        </span>
      ),
    },
    {
      key: 'availability',
      header: 'Availability',
      render: (row) => (
        <Badge variant={row.isAvailable ? 'success' : 'neutral'}>
          {row.isAvailable ? 'Available' : 'Unavailable'}
        </Badge>
      ),
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-2">
          <Link
            to="/owner/listings/$listingId/edit"
            params={{ listingId: row.id }}
          >
            <Button
              variant="ghost"
              size="sm"
              leftIcon={<Edit className="h-3.5 w-3.5" />}
            >
              Edit
            </Button>
          </Link>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-600 hover:bg-red-50 hover:text-red-700"
            onClick={() => setDeleteTarget(row)}
            leftIcon={<Trash2 className="h-3.5 w-3.5" />}
          >
            Delete
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Listings"
        description="Manage your published and draft technology equipment listings."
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
        <BackendNoticeBanner message="Your equipment catalog will appear here once the Laravel backend API is connected." />
      )}

      {error ? (
        <ErrorState
          title="Unable to load listings"
          description={error}
          onRetry={refetch}
        />
      ) : (
        <DataTable
          columns={columns}
          data={listings}
          getRowKey={(item) => item.id}
          isLoading={isLoading}
          emptyTitle="You haven't listed any equipment."
          emptyDescription="Create your first equipment listing to start receiving rental requests."
          emptyAction={
            <Link to="/owner/listings/new">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<PlusCircle className="h-4 w-4" />}
              >
                Add Equipment Listing
              </Button>
            </Link>
          }
        />
      )}

      <ConfirmDialog
        open={Boolean(deleteTarget)}
        onClose={() => setDeleteTarget(null)}
        onConfirm={() => setDeleteTarget(null)}
        title="Delete Equipment Listing"
        description={`Are you sure you want to delete "${deleteTarget?.title ?? ''}"?`}
        confirmLabel="Delete Listing"
        disabled={!isBackendConnected}
        notice={!isBackendConnected ? API_NOT_CONNECTED_MESSAGE : undefined}
      />
    </div>
  )
}

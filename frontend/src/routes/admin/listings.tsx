import { CheckCircle2, Eye, XCircle } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { ListingStatusBadge } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import {
  Button,
  ConfirmDialog,
  DataTable,
  ErrorState,
  Modal,
} from '#/components/ui'
import type { TableColumn } from '#/components/ui'
import { useAdminListings } from '#/hooks/useAdminData'
import {
  API_NOT_CONNECTED_MESSAGE,
  EQUIPMENT_CATEGORIES,
} from '#/lib/constants'
import type { Product } from '#/types/product'

export const Route = createFileRoute('/admin/listings')({
  component: AdminListingsPage,
})

function AdminListingsPage() {
  const { listings, isLoading, error, isBackendConnected, refetch } =
    useAdminListings()
  const [viewListing, setViewListing] = useState<Product | null>(null)
  const [moderationAction, setModerationAction] = useState<{
    listing: Product
    type: 'approve' | 'reject'
  } | null>(null)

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
      key: 'owner',
      header: 'Owner',
      render: (row) => (
        <span className="text-slate-700">{row.owner.fullName}</span>
      ),
    },
    {
      key: 'category',
      header: 'Category',
      render: (row) => (
        <span className="text-slate-600">
          {EQUIPMENT_CATEGORIES.find((c) => c.slug === row.category)?.label ??
            row.category}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <ListingStatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <div className="flex items-center justify-end gap-1.5">
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setViewListing(row)}
            leftIcon={<Eye className="h-3.5 w-3.5" />}
          >
            Details
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-emerald-700 hover:bg-emerald-50"
            onClick={() =>
              setModerationAction({ listing: row, type: 'approve' })
            }
            leftIcon={<CheckCircle2 className="h-3.5 w-3.5" />}
          >
            Approve
          </Button>
          <Button
            variant="ghost"
            size="sm"
            className="text-red-600 hover:bg-red-50"
            onClick={() =>
              setModerationAction({ listing: row, type: 'reject' })
            }
            leftIcon={<XCircle className="h-3.5 w-3.5" />}
          >
            Reject
          </Button>
        </div>
      ),
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Listing Management"
        description="Review submitted equipment listings and moderate marketplace quality."
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Equipment moderation queue and approval actions will be enabled once connected to the Laravel backend." />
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
          emptyTitle="No listings found."
          emptyDescription="Equipment listings submitted by owners will appear here for review."
        />
      )}

      <Modal
        open={Boolean(viewListing)}
        onClose={() => setViewListing(null)}
        title="Listing Details"
        description={viewListing?.title}
        footer={
          <Button variant="outline" onClick={() => setViewListing(null)}>
            Close
          </Button>
        }
      >
        {viewListing && (
          <dl className="divide-y divide-border-subtle text-sm">
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Owner</dt>
              <dd className="font-medium text-slate-900">
                {viewListing.owner.fullName}
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Daily Rate</dt>
              <dd className="font-medium text-slate-900">
                {viewListing.currency} {viewListing.dailyPrice} / day
              </dd>
            </div>
            <div className="flex justify-between py-2.5">
              <dt className="text-slate-500">Status</dt>
              <dd>
                <ListingStatusBadge status={viewListing.status} />
              </dd>
            </div>
          </dl>
        )}
      </Modal>

      <ConfirmDialog
        open={Boolean(moderationAction)}
        onClose={() => setModerationAction(null)}
        onConfirm={() => setModerationAction(null)}
        variant={moderationAction?.type === 'approve' ? 'primary' : 'danger'}
        title={
          moderationAction?.type === 'approve'
            ? 'Approve Equipment Listing'
            : 'Reject Equipment Listing'
        }
        description={
          moderationAction?.type === 'approve'
            ? `Approve "${moderationAction.listing.title}" for public marketplace visibility?`
            : `Reject "${moderationAction?.listing.title ?? ''}" from being published?`
        }
        confirmLabel={
          moderationAction?.type === 'approve' ? 'Approve' : 'Reject'
        }
        disabled={!isBackendConnected}
        notice={!isBackendConnected ? API_NOT_CONNECTED_MESSAGE : undefined}
      />
    </div>
  )
}

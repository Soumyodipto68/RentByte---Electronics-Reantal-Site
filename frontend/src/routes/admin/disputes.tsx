import { Eye } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { DisputeStatusBadge } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import { Badge, Button, DataTable, ErrorState, Modal } from '#/components/ui'
import type { TableColumn } from '#/components/ui'
import { useAdminDisputes } from '#/hooks/useAdminData'
import type { Dispute } from '#/types/rental'

export const Route = createFileRoute('/admin/disputes')({
  component: AdminDisputesPage,
})

function AdminDisputesPage() {
  const { disputes, isLoading, error, isBackendConnected, refetch } =
    useAdminDisputes()
  const [selectedDispute, setSelectedDispute] = useState<Dispute | null>(null)

  const columns: ReadonlyArray<TableColumn<Dispute>> = [
    {
      key: 'booking',
      header: 'Related Booking',
      render: (row) => (
        <div>
          <p className="font-semibold text-slate-900">{row.productTitle}</p>
          <p className="text-xs text-slate-500">Booking #{row.bookingId}</p>
        </div>
      ),
    },
    {
      key: 'category',
      header: 'Issue Category',
      render: (row) => (
        <Badge variant="neutral">{row.issueCategory.replace('_', ' ')}</Badge>
      ),
    },
    {
      key: 'reporter',
      header: 'Reporter',
      render: (row) => (
        <span className="text-slate-700">{row.reporterName}</span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => <DisputeStatusBadge status={row.status} />,
    },
    {
      key: 'actions',
      header: 'Actions',
      align: 'right',
      render: (row) => (
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setSelectedDispute(row)}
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
        title="Dispute Management"
        description="Review rental disputes, issue categories, and resolution status."
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Dispute cases and resolution workflows will appear here once connected to the Laravel backend." />
      )}

      {error ? (
        <ErrorState
          title="Unable to load disputes"
          description={error}
          onRetry={refetch}
        />
      ) : (
        <DataTable
          columns={columns}
          data={disputes}
          getRowKey={(d) => d.id}
          isLoading={isLoading}
          emptyTitle="No disputes found."
          emptyDescription="Any reported equipment or booking disputes will appear here for administrative review."
        />
      )}

      <Modal
        open={Boolean(selectedDispute)}
        onClose={() => setSelectedDispute(null)}
        title="Dispute Details"
        description={
          selectedDispute ? `Booking #${selectedDispute.bookingId}` : undefined
        }
        footer={
          <Button variant="outline" onClick={() => setSelectedDispute(null)}>
            Close
          </Button>
        }
      >
        {selectedDispute && (
          <div className="space-y-4 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-slate-500">Status</span>
              <DisputeStatusBadge status={selectedDispute.status} />
            </div>
            <div>
              <p className="text-xs font-medium uppercase tracking-wider text-slate-500">
                Description
              </p>
              <p className="mt-1 leading-relaxed text-slate-700">
                {selectedDispute.description}
              </p>
            </div>
          </div>
        )}
      </Modal>
    </div>
  )
}

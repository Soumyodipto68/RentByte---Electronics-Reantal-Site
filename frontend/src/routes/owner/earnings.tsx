import { Clock, DollarSign, TrendingUp } from 'lucide-react'
import { createFileRoute } from '@tanstack/react-router'
import { AnalyticsChartCard, StatCard } from '#/components/dashboard'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import { Badge, DataTable, ErrorState } from '#/components/ui'
import type { TableColumn } from '#/components/ui'
import { useOwnerTransactions } from '#/hooks/useOwnerData'
import type { Transaction } from '#/types/rental'

export const Route = createFileRoute('/owner/earnings')({
  component: OwnerEarningsPage,
})

function OwnerEarningsPage() {
  const { transactions, isLoading, error, isBackendConnected, refetch } =
    useOwnerTransactions()

  const columns: ReadonlyArray<TableColumn<Transaction>> = [
    {
      key: 'description',
      header: 'Description',
      render: (row) => (
        <span className="font-medium text-slate-900">{row.description}</span>
      ),
    },
    {
      key: 'type',
      header: 'Type',
      render: (row) => (
        <Badge variant="neutral">{row.type.replace('_', ' ')}</Badge>
      ),
    },
    {
      key: 'amount',
      header: 'Amount',
      render: (row) => (
        <span className="font-semibold text-slate-900">
          {row.currency} {row.amount}
        </span>
      ),
    },
    {
      key: 'status',
      header: 'Status',
      render: (row) => (
        <Badge
          variant={
            row.status === 'completed'
              ? 'success'
              : row.status === 'pending'
                ? 'warning'
                : 'danger'
          }
        >
          {row.status}
        </Badge>
      ),
    },
    {
      key: 'date',
      header: 'Date',
      render: (row) => (
        <span className="text-xs text-slate-500">{row.createdAt}</span>
      ),
    },
  ]

  return (
    <div className="space-y-8">
      <PageHeader
        title="Earnings & Payouts"
        description="Track rental revenue, pending payouts, and transaction history."
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Earnings metrics and transaction history will populate once financial records are supplied by the Laravel backend." />
      )}

      <div className="grid gap-5 sm:grid-cols-3">
        <StatCard
          label="Total Earnings"
          value={null}
          helperText="Awaiting financial API data"
          icon={<DollarSign className="h-4.5 w-4.5" />}
          isLoading={isLoading}
        />
        <StatCard
          label="Pending Earnings"
          value={null}
          helperText="Awaiting financial API data"
          icon={<Clock className="h-4.5 w-4.5" />}
          isLoading={isLoading}
        />
        <StatCard
          label="Completed Payouts"
          value={
            isBackendConnected
              ? transactions.filter((t) => t.status === 'completed').length
              : null
          }
          helperText="Awaiting financial API data"
          icon={<TrendingUp className="h-4.5 w-4.5" />}
          isLoading={isLoading}
        />
      </div>

      <AnalyticsChartCard
        title="Earnings Trend"
        description="Monthly payout overview across completed rentals."
        emptyTitle="No earnings chart data available"
        emptyDescription="Revenue visualizations will appear here once transactions are recorded."
      />

      <section className="space-y-4">
        <h2 className="text-lg font-bold text-slate-900">
          Transaction History
        </h2>
        {error ? (
          <ErrorState
            title="Unable to load transactions"
            description={error}
            onRetry={refetch}
          />
        ) : (
          <DataTable
            columns={columns}
            data={transactions}
            getRowKey={(t) => t.id}
            isLoading={isLoading}
            emptyTitle="No transactions available."
            emptyDescription="Completed rental payouts and deposit releases will appear here."
          />
        )}
      </section>
    </div>
  )
}

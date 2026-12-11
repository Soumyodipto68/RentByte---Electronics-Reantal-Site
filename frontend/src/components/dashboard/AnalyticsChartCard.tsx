import { BarChart3 } from 'lucide-react'
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
  EmptyState,
} from '#/components/ui'

export interface AnalyticsChartCardProps {
  title: string
  description?: string
  emptyTitle?: string
  emptyDescription?: string
  hasData?: boolean
}

export function AnalyticsChartCard({
  title,
  description,
  emptyTitle = 'No analytics data available yet',
  emptyDescription = 'Performance charts will render here once live records are supplied by the Laravel backend.',
  hasData = false,
}: AnalyticsChartCardProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        {description && <CardDescription>{description}</CardDescription>}
      </CardHeader>
      <CardContent>
        {!hasData ? (
          <EmptyState
            icon={<BarChart3 className="h-6 w-6" aria-hidden="true" />}
            title={emptyTitle}
            description={emptyDescription}
            className="py-10"
          />
        ) : (
          <div className="flex h-64 items-center justify-center rounded-xl border border-border-subtle bg-surface-subtle text-sm text-slate-500">
            Chart visualization ready for live dataset
          </div>
        )}
      </CardContent>
    </Card>
  )
}

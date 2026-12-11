import { Badge } from '#/components/ui'
import type { BadgeVariant } from '#/components/ui'
import type { ListingStatus } from '#/types/product'
import type { DisputeStatus, RentalStatus } from '#/types/rental'
import type { AccountStatus } from '#/types/user'

const rentalStatusConfig: Record<
  RentalStatus,
  { label: string; variant: BadgeVariant }
> = {
  pending: { label: 'Pending', variant: 'warning' },
  confirmed: { label: 'Confirmed', variant: 'info' },
  active: { label: 'Active', variant: 'success' },
  completed: { label: 'Completed', variant: 'neutral' },
  cancelled: { label: 'Cancelled', variant: 'danger' },
}

export function RentalStatusBadge({ status }: { status: RentalStatus }) {
  const cfg = rentalStatusConfig[status]
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>
}

const listingStatusConfig: Record<
  ListingStatus,
  { label: string; variant: BadgeVariant }
> = {
  draft: { label: 'Draft', variant: 'neutral' },
  pending_review: { label: 'Pending Review', variant: 'warning' },
  active: { label: 'Active', variant: 'success' },
  paused: { label: 'Paused', variant: 'info' },
  rejected: { label: 'Rejected', variant: 'danger' },
}

export function ListingStatusBadge({ status }: { status: ListingStatus }) {
  const cfg = listingStatusConfig[status]
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>
}

const accountStatusConfig: Record<
  AccountStatus,
  { label: string; variant: BadgeVariant }
> = {
  active: { label: 'Active', variant: 'success' },
  pending_verification: { label: 'Pending Verification', variant: 'warning' },
  suspended: { label: 'Suspended', variant: 'danger' },
  deactivated: { label: 'Deactivated', variant: 'neutral' },
}

export function AccountStatusBadge({ status }: { status: AccountStatus }) {
  const cfg = accountStatusConfig[status]
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>
}

const disputeStatusConfig: Record<
  DisputeStatus,
  { label: string; variant: BadgeVariant }
> = {
  open: { label: 'Open', variant: 'danger' },
  under_review: { label: 'Under Review', variant: 'warning' },
  resolved: { label: 'Resolved', variant: 'success' },
  closed: { label: 'Closed', variant: 'neutral' },
}

export function DisputeStatusBadge({ status }: { status: DisputeStatus }) {
  const cfg = disputeStatusConfig[status]
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>
}

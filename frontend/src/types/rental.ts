export type RentalStatus =
  | 'pending'
  | 'confirmed'
  | 'active'
  | 'completed'
  | 'cancelled'

export type DisputeStatus = 'open' | 'under_review' | 'resolved' | 'closed'

export type DisputeIssueCategory =
  | 'equipment_condition'
  | 'late_return'
  | 'missing_accessories'
  | 'billing_deposit'
  | 'other'

export interface Rental {
  id: string
  productId: string
  productTitle: string
  productImageUrl?: string
  renterId: string
  renterName: string
  ownerId: string
  ownerName: string
  startDate: string
  endDate: string
  totalDays: number
  dailyRate: number
  securityDeposit: number
  totalAmount: number
  currency: string
  status: RentalStatus
  createdAt: string
}

export interface Review {
  id: string
  productId: string
  authorId: string
  authorName: string
  authorAvatarUrl?: string
  rating: number
  comment: string
  createdAt: string
}

export interface Transaction {
  id: string
  rentalId: string
  description: string
  amount: number
  currency: string
  type: 'payout' | 'deposit_hold' | 'deposit_release' | 'refund'
  status: 'pending' | 'completed' | 'failed'
  createdAt: string
}

export interface Dispute {
  id: string
  bookingId: string
  productTitle: string
  reporterName: string
  issueCategory: DisputeIssueCategory
  description: string
  status: DisputeStatus
  createdAt: string
  updatedAt: string
}

import type { PaginatedResponse } from '#/types/common'
import type { Product } from '#/types/product'
import type { Dispute, Rental } from '#/types/rental'
import type { User } from '#/types/user'
import { apiRequest } from './api-client'

export const adminService = {
  listUsers(): Promise<PaginatedResponse<User>> {
    return apiRequest<PaginatedResponse<User>>('/api/v1/admin/users', {
      method: 'GET',
    })
  },

  listListings(): Promise<PaginatedResponse<Product>> {
    return apiRequest<PaginatedResponse<Product>>('/api/v1/admin/listings', {
      method: 'GET',
    })
  },

  approveListing(listingId: string): Promise<void> {
    return apiRequest<void>(
      `/api/v1/admin/listings/${encodeURIComponent(listingId)}/approve`,
      {
        method: 'POST',
      },
    )
  },

  rejectListing(listingId: string, reason?: string): Promise<void> {
    return apiRequest<void>(
      `/api/v1/admin/listings/${encodeURIComponent(listingId)}/reject`,
      {
        method: 'POST',
        body: { reason },
      },
    )
  },

  listBookings(): Promise<PaginatedResponse<Rental>> {
    return apiRequest<PaginatedResponse<Rental>>('/api/v1/admin/bookings', {
      method: 'GET',
    })
  },

  listDisputes(): Promise<PaginatedResponse<Dispute>> {
    return apiRequest<PaginatedResponse<Dispute>>('/api/v1/admin/disputes', {
      method: 'GET',
    })
  },
}

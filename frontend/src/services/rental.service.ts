import type { PaginatedResponse } from '#/types/common'
import type { Rental, Transaction } from '#/types/rental'
import { apiRequest } from './api-client'

export const rentalService = {
  listRenterRentals(): Promise<PaginatedResponse<Rental>> {
    return apiRequest<PaginatedResponse<Rental>>('/api/v1/renter/rentals', {
      method: 'GET',
    })
  },

  listOwnerBookings(): Promise<PaginatedResponse<Rental>> {
    return apiRequest<PaginatedResponse<Rental>>('/api/v1/owner/bookings', {
      method: 'GET',
    })
  },

  listOwnerTransactions(): Promise<PaginatedResponse<Transaction>> {
    return apiRequest<PaginatedResponse<Transaction>>(
      '/api/v1/owner/transactions',
      {
        method: 'GET',
      },
    )
  },

  cancelRental(rentalId: string): Promise<void> {
    return apiRequest<void>(
      `/api/v1/renter/rentals/${encodeURIComponent(rentalId)}/cancel`,
      {
        method: 'POST',
      },
    )
  },
}

import { useCallback, useEffect, useState } from 'react'
import { isBackendConfigured } from '#/services/api-client'
import { productService } from '#/services/product.service'
import { rentalService } from '#/services/rental.service'
import type { Product } from '#/types/product'
import type { Rental, Transaction } from '#/types/rental'
import { MOCK_OWNER, MOCK_PRODUCTS, MOCK_RENTALS, MOCK_TRANSACTIONS } from '#/services/mock-data'

export function useOwnerListings() {
  const [listings, setListings] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchListings = useCallback(async () => {
    if (!backendConnected) {
      setListings(MOCK_PRODUCTS.filter((product) => product.owner.id === MOCK_OWNER.id))
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await productService.list()
      setListings(response.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load listings.')
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected])

  useEffect(() => {
    void fetchListings()
  }, [fetchListings])

  return {
    listings,
    isLoading,
    error,
    isBackendConnected: true,
    refetch: fetchListings,
  }
}

export function useOwnerBookings() {
  const [bookings, setBookings] = useState<Rental[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchBookings = useCallback(async () => {
    if (!backendConnected) {
      setBookings(MOCK_RENTALS.filter((rental) => rental.ownerId === MOCK_OWNER.id))
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await rentalService.listOwnerBookings()
      setBookings(response.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load bookings.')
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected])

  useEffect(() => {
    void fetchBookings()
  }, [fetchBookings])

  return {
    bookings,
    isLoading,
    error,
    isBackendConnected: true,
    refetch: fetchBookings,
  }
}

export function useOwnerTransactions() {
  const [transactions, setTransactions] = useState<Transaction[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchTransactions = useCallback(async () => {
    if (!backendConnected) {
      setTransactions(MOCK_TRANSACTIONS)
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await rentalService.listOwnerTransactions()
      setTransactions(response.data)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Failed to load transactions.',
      )
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected])

  useEffect(() => {
    void fetchTransactions()
  }, [fetchTransactions])

  return {
    transactions,
    isLoading,
    error,
    isBackendConnected: true,
    refetch: fetchTransactions,
  }
}

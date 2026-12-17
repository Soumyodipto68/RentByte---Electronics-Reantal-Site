import { useCallback, useEffect, useState } from 'react'
import { adminService } from '#/services/admin.service'
import { isBackendConfigured } from '#/services/api-client'
import type { Product } from '#/types/product'
import type { Dispute, Rental } from '#/types/rental'
import type { User } from '#/types/user'
import { MOCK_DISPUTES, MOCK_PRODUCTS, MOCK_RENTALS, MOCK_USERS, paginated } from '#/services/mock-data'

export function useAdminUsers() {
  const [users, setUsers] = useState<User[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchUsers = useCallback(async () => {
    if (!backendConnected) {
      setUsers(MOCK_USERS)
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await adminService.listUsers()
      setUsers(response.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load users.')
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected])

  useEffect(() => {
    void fetchUsers()
  }, [fetchUsers])

  return {
    users,
    isLoading,
    error,
    isBackendConnected: true,
    refetch: fetchUsers,
  }
}

export function useAdminListings() {
  const [listings, setListings] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchListings = useCallback(async () => {
    if (!backendConnected) {
      setListings(MOCK_PRODUCTS)
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await adminService.listListings()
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

export function useAdminBookings() {
  const [bookings, setBookings] = useState<Rental[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchBookings = useCallback(async () => {
    if (!backendConnected) {
      setBookings(MOCK_RENTALS)
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await adminService.listBookings()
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

export function useAdminDisputes() {
  const [disputes, setDisputes] = useState<Dispute[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchDisputes = useCallback(async () => {
    if (!backendConnected) {
      setDisputes(MOCK_DISPUTES)
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await adminService.listDisputes()
      setDisputes(response.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load disputes.')
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected])

  useEffect(() => {
    void fetchDisputes()
  }, [fetchDisputes])

  return {
    disputes,
    isLoading,
    error,
    isBackendConnected: true,
    refetch: fetchDisputes,
  }
}

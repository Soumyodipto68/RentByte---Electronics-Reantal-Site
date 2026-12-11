import { useCallback, useEffect, useState } from 'react'
import { isBackendConfigured } from '#/services/api-client'
import { rentalService } from '#/services/rental.service'
import { userService } from '#/services/user.service'
import type { Product } from '#/types/product'
import type { Rental } from '#/types/rental'
import type { User } from '#/types/user'

export function useRenterRentals() {
  const [rentals, setRentals] = useState<Rental[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchRentals = useCallback(async () => {
    if (!backendConnected) {
      setRentals([])
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const response = await rentalService.listRenterRentals()
      setRentals(response.data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load rentals.')
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected])

  useEffect(() => {
    void fetchRentals()
  }, [fetchRentals])

  return {
    rentals,
    isLoading,
    error,
    isBackendConnected: backendConnected,
    refetch: fetchRentals,
  }
}

export function useWishlist() {
  const [items, setItems] = useState<Product[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchWishlist = useCallback(async () => {
    if (!backendConnected) {
      setItems([])
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const data = await userService.getWishlist()
      setItems(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load wishlist.')
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected])

  useEffect(() => {
    void fetchWishlist()
  }, [fetchWishlist])

  return {
    items,
    isLoading,
    error,
    isBackendConnected: backendConnected,
    refetch: fetchWishlist,
  }
}

export function useUserProfile() {
  const [profile, setProfile] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchProfile = useCallback(async () => {
    if (!backendConnected) {
      setProfile(null)
      return
    }
    setIsLoading(true)
    setError(null)
    try {
      const data = await userService.getProfile()
      setProfile(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load profile.')
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected])

  useEffect(() => {
    void fetchProfile()
  }, [fetchProfile])

  return {
    profile,
    isLoading,
    error,
    isBackendConnected: backendConnected,
    refetch: fetchProfile,
  }
}

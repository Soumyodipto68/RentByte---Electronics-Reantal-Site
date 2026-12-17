import { useCallback, useEffect, useState } from 'react'
import { isBackendConfigured } from '#/services/api-client'
import { productService } from '#/services/product.service'
import type { PaginationMeta } from '#/types/common'
import type { Product, ProductFilterParams } from '#/types/product'
import { MOCK_PRODUCTS, paginated } from '#/services/mock-data'

export function useProducts(filters?: ProductFilterParams) {
  const [products, setProducts] = useState<Product[]>([])
  const [meta, setMeta] = useState<PaginationMeta | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const filterKey = JSON.stringify(filters ?? {})

  const fetchProducts = useCallback(async () => {
    if (!backendConnected) {
      const parsed = JSON.parse(filterKey) as ProductFilterParams
      let items = [...MOCK_PRODUCTS]
      if (parsed.category && parsed.category !== 'all') items = items.filter((item) => item.category === parsed.category)
      if (parsed.condition && parsed.condition !== 'all') items = items.filter((item) => item.condition === parsed.condition)
      if (parsed.query) {
        const query = parsed.query.toLowerCase()
        items = items.filter((item) => `${item.title} ${item.brand} ${item.model} ${item.description}`.toLowerCase().includes(query))
      }
      if (parsed.location) {
        const location = parsed.location.toLowerCase()
        items = items.filter((item) => item.location.toLowerCase().includes(location))
      }
      if (parsed.availableOnly) items = items.filter((item) => item.isAvailable)
      if (parsed.sortBy === 'price_asc') items.sort((a, b) => a.dailyPrice - b.dailyPrice)
      if (parsed.sortBy === 'price_desc') items.sort((a, b) => b.dailyPrice - a.dailyPrice)
      if (parsed.sortBy === 'rating_desc') items.sort((a, b) => (b.rating ?? 0) - (a.rating ?? 0))
      const response = paginated(items, parsed.page ?? 1, parsed.perPage ?? 12)
      setProducts(response.data)
      setMeta(response.meta)
      setIsLoading(false)
      setError(null)
      return
    }

    setIsLoading(true)
    setError(null)
    try {
      const parsed = JSON.parse(filterKey) as ProductFilterParams
      const response = await productService.list(parsed)
      setProducts(response.data)
      setMeta(response.meta)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to load equipment.')
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected, filterKey])

  useEffect(() => {
    void fetchProducts()
  }, [fetchProducts])

  return {
    products,
    meta,
    isLoading,
    error,
    isBackendConnected: true,
    refetch: fetchProducts,
  }
}

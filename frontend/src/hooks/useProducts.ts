import { useCallback, useEffect, useState } from 'react'
import { isBackendConfigured } from '#/services/api-client'
import { productService } from '#/services/product.service'
import type { PaginationMeta } from '#/types/common'
import type { Product, ProductFilterParams } from '#/types/product'

export function useProducts(filters?: ProductFilterParams) {
  const [products, setProducts] = useState<Product[]>([])
  const [meta, setMeta] = useState<PaginationMeta | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const filterKey = JSON.stringify(filters ?? {})

  const fetchProducts = useCallback(async () => {
    if (!backendConnected) {
      setProducts([])
      setMeta(null)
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
      setError(
        err instanceof Error ? err.message : 'Failed to load equipment.',
      )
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
    isBackendConnected: backendConnected,
    refetch: fetchProducts,
  }
}

import { useCallback, useEffect, useState } from 'react'
import { isBackendConfigured } from '#/services/api-client'
import { productService } from '#/services/product.service'
import type { Product } from '#/types/product'
import type { Review } from '#/types/rental'

export function useProductDetail(productId: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchDetail = useCallback(async () => {
    if (!backendConnected) {
      setProduct(null)
      setReviews([])
      setIsLoading(false)
      setError(null)
      return
    }

    setIsLoading(true)
    setError(null)
    try {
      const [productData, reviewsData] = await Promise.all([
        productService.getById(productId),
        productService.getReviews(productId),
      ])
      setProduct(productData)
      setReviews(reviewsData.data)
    } catch (err) {
      setError(
        err instanceof Error ? err.message : 'Unable to load product details.',
      )
    } finally {
      setIsLoading(false)
    }
  }, [backendConnected, productId])

  useEffect(() => {
    void fetchDetail()
  }, [fetchDetail])

  return {
    product,
    reviews,
    isLoading,
    error,
    isBackendConnected: backendConnected,
    refetch: fetchDetail,
  }
}

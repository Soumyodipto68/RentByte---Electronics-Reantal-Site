import { useCallback, useEffect, useState } from 'react'
import { isBackendConfigured } from '#/services/api-client'
import { productService } from '#/services/product.service'
import type { Product } from '#/types/product'
import type { Review } from '#/types/rental'
import { MOCK_PRODUCTS, MOCK_REVIEWS } from '#/services/mock-data'

export function useProductDetail(productId: string) {
  const [product, setProduct] = useState<Product | null>(null)
  const [reviews, setReviews] = useState<Review[]>([])
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const backendConnected = isBackendConfigured()

  const fetchDetail = useCallback(async () => {
    if (!backendConnected) {
      setProduct(MOCK_PRODUCTS.find((item) => item.id === productId || item.slug === productId) ?? MOCK_PRODUCTS[0])
      setReviews(MOCK_REVIEWS.filter((review) => review.productId === productId))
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
    isBackendConnected: true,
    refetch: fetchDetail,
  }
}

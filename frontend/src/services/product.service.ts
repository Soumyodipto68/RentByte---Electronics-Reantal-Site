import type { PaginatedResponse } from '#/types/common'
import type {
  Product,
  ProductFilterParams,
  ProductFormValues,
} from '#/types/product'
import type { Review } from '#/types/rental'
import { apiRequest } from './api-client'

export const productService = {
  list(params?: ProductFilterParams): Promise<PaginatedResponse<Product>> {
    return apiRequest<PaginatedResponse<Product>>('/api/v1/products', {
      method: 'GET',
      params: params as Record<string, string | number | boolean | undefined>,
    })
  },

  getById(productId: string): Promise<Product> {
    return apiRequest<Product>(
      `/api/v1/products/${encodeURIComponent(productId)}`,
      {
        method: 'GET',
      },
    )
  },

  getReviews(productId: string): Promise<PaginatedResponse<Review>> {
    return apiRequest<PaginatedResponse<Review>>(
      `/api/v1/products/${encodeURIComponent(productId)}/reviews`,
      { method: 'GET' },
    )
  },

  create(payload: ProductFormValues): Promise<Product> {
    return apiRequest<Product>('/api/v1/owner/products', {
      method: 'POST',
      body: payload,
    })
  },

  update(productId: string, payload: ProductFormValues): Promise<Product> {
    return apiRequest<Product>(
      `/api/v1/owner/products/${encodeURIComponent(productId)}`,
      {
        method: 'PUT',
        body: payload,
      },
    )
  },

  remove(productId: string): Promise<void> {
    return apiRequest<void>(
      `/api/v1/owner/products/${encodeURIComponent(productId)}`,
      {
        method: 'DELETE',
      },
    )
  },
}

import type { Product } from '#/types/product'
import type {
  LoginPayload,
  RegisterPayload,
  User,
  UserProfileUpdatePayload,
} from '#/types/user'
import { apiRequest } from './api-client'

export const userService = {
  login(payload: LoginPayload): Promise<User> {
    return apiRequest<User>('/api/v1/auth/login', {
      method: 'POST',
      body: payload,
    })
  },

  register(payload: RegisterPayload): Promise<User> {
    return apiRequest<User>('/api/v1/auth/register', {
      method: 'POST',
      body: payload,
    })
  },

  getProfile(): Promise<User> {
    return apiRequest<User>('/api/v1/profile', {
      method: 'GET',
    })
  },

  updateProfile(payload: UserProfileUpdatePayload): Promise<User> {
    return apiRequest<User>('/api/v1/profile', {
      method: 'PUT',
      body: payload,
    })
  },

  getWishlist(): Promise<Product[]> {
    return apiRequest<Product[]>('/api/v1/wishlist', {
      method: 'GET',
    })
  },

  removeFromWishlist(productId: string): Promise<void> {
    return apiRequest<void>(
      `/api/v1/wishlist/${encodeURIComponent(productId)}`,
      {
        method: 'DELETE',
      },
    )
  },
}

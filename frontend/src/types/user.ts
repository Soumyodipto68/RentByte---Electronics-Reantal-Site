export type UserRole = 'renter' | 'owner' | 'admin'

export type AccountStatus = 'active' | 'pending_verification' | 'suspended' | 'deactivated'

export interface User {
  id: string
  fullName: string
  email: string
  phone?: string
  role: UserRole
  status: AccountStatus
  avatarUrl?: string
  location?: string
  bio?: string
  rating?: number
  reviewCount?: number
  createdAt: string
  updatedAt: string
}

export interface UserProfileUpdatePayload {
  fullName: string
  email: string
  phone?: string
  location?: string
  bio?: string
  avatarFile?: File | null
}

export interface LoginPayload {
  email: string
  password: string
  rememberMe: boolean
}

export interface RegisterPayload {
  fullName: string
  email: string
  phone: string
  password: string
  confirmPassword: string
  role: Extract<UserRole, 'renter' | 'owner'>
  acceptedTerms: boolean
}

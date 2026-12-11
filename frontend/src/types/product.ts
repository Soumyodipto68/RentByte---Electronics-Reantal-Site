export type EquipmentCategory =
  | 'laptops'
  | 'mini-pcs'
  | 'tablets'
  | 'cameras'
  | 'tripods-stabilizers'
  | 'camera-lenses'
  | 'computer-peripherals'
  | 'other-digital-equipment'

export type ProductCondition = 'brand_new' | 'like_new' | 'excellent' | 'good' | 'fair'

export type ListingStatus = 'draft' | 'pending_review' | 'active' | 'paused' | 'rejected'

export interface ProductSpecification {
  key: string
  value: string
}

export interface ProductImage {
  id: string
  url: string
  alt: string
  isPrimary?: boolean
}

export interface ProductOwnerSummary {
  id: string
  fullName: string
  avatarUrl?: string
  location: string
  rating?: number
  reviewCount?: number
  verified?: boolean
}

export interface Product {
  id: string
  title: string
  slug: string
  category: EquipmentCategory
  brand: string
  model: string
  description: string
  specifications: ProductSpecification[]
  includedAccessories: string[]
  condition: ProductCondition
  dailyPrice: number
  securityDeposit: number
  currency: string
  location: string
  isAvailable: boolean
  status: ListingStatus
  images: ProductImage[]
  owner: ProductOwnerSummary
  rating?: number
  reviewCount?: number
  createdAt: string
  updatedAt: string
}

export interface ProductFormValues {
  title: string
  category: EquipmentCategory | ''
  brand: string
  model: string
  description: string
  specifications: ProductSpecification[]
  includedAccessories: string[]
  condition: ProductCondition | ''
  dailyPrice: string
  securityDeposit: string
  location: string
  images: File[]
}

export type ProductSortOption =
  | 'newest'
  | 'price_asc'
  | 'price_desc'
  | 'rating_desc'

export interface ProductFilterParams {
  query?: string
  category?: EquipmentCategory | 'all'
  brand?: string
  minPrice?: number
  maxPrice?: number
  location?: string
  availableOnly?: boolean
  condition?: ProductCondition | 'all'
  sortBy?: ProductSortOption
  page?: number
  perPage?: number
}

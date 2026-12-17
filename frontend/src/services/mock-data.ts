import type { PaginationMeta, PaginatedResponse } from '#/types/common'
import type { Product } from '#/types/product'
import type { Dispute, Rental, Review, Transaction } from '#/types/rental'
import type { User } from '#/types/user'

export const MOCK_RENTER: User = {
  id: 'user-renter-1',
  fullName: 'Arjun Mukherjee',
  email: 'renter@rentbyte.demo',
  phone: '+91 98740 12040',
  role: 'renter',
  status: 'active',
  location: 'Salt Lake, Kolkata',
  bio: 'Designer and freelance creative renting equipment for short projects in Kolkata.',
  rating: 4.8,
  reviewCount: 12,
  createdAt: '2025-09-12T10:00:00.000Z',
  updatedAt: '2026-12-10T10:00:00.000Z',
}

export const MOCK_OWNER: User = {
  id: 'user-owner-1',
  fullName: 'Debanjan Roy',
  email: 'owner@rentbyte.demo',
  phone: '+91 98310 87312',
  role: 'owner',
  status: 'active',
  location: 'Ballygunge, Kolkata',
  rating: 4.9,
  reviewCount: 28,
  createdAt: '2025-06-08T10:00:00.000Z',
  updatedAt: '2026-12-12T10:00:00.000Z',
}

export const MOCK_ADMIN: User = {
  id: 'user-admin-1',
  fullName: 'Souvik Das',
  email: 'admin@rentbyte.demo',
  role: 'admin',
  status: 'active',
  location: 'New Town, Kolkata',
  createdAt: '2025-01-15T10:00:00.000Z',
  updatedAt: '2026-12-15T10:00:00.000Z',
}

export const MOCK_USERS: User[] = [
  MOCK_RENTER,
  MOCK_OWNER,
  MOCK_ADMIN,
  {
    id: 'user-4',
    fullName: 'Priyanka Sen',
    email: 'priyanka@example.com',
    role: 'renter',
    status: 'pending_verification',
    location: 'Howrah, West Bengal',
    createdAt: '2026-11-18T10:00:00.000Z',
    updatedAt: '2026-12-01T10:00:00.000Z',
  },
  {
    id: 'user-5',
    fullName: 'Rahul Chatterjee',
    email: 'rahul@example.com',
    role: 'owner',
    status: 'active',
    location: 'Park Street, Kolkata',
    createdAt: '2026-10-03T10:00:00.000Z',
    updatedAt: '2026-12-08T10:00:00.000Z',
  },
]

const image = (url: string, alt: string, id: string) => ({
  id,
  url,
  alt,
  isPrimary: true,
})

export const MOCK_PRODUCTS: Product[] = [
  {
    id: 'prod-macbook',
    title: 'MacBook Pro 14-inch M3',
    slug: 'macbook-pro-14-m3',
    category: 'laptops',
    brand: 'Apple',
    model: 'MacBook Pro M3',
    description: 'A powerful 14-inch workstation for editing, development, and design.',
    specifications: [
      { key: 'Processor', value: 'Apple M3 Pro' },
      { key: 'Memory', value: '18 GB' },
      { key: 'Storage', value: '1 TB SSD' },
    ],
    includedAccessories: ['USB-C charger', 'Protective sleeve'],
    condition: 'like_new',
    dailyPrice: 2200,
    securityDeposit: 25000,
    currency: 'INR',
    location: 'Salt Lake, Kolkata',
    isAvailable: true,
    status: 'active',
    images: [image('https://images.unsplash.com/photo-1517336714731-489689fd1ca8', 'MacBook Pro on a desk', 'img-macbook')],
    owner: { id: MOCK_OWNER.id, fullName: MOCK_OWNER.fullName, location: MOCK_OWNER.location ?? '', rating: 4.9, reviewCount: 28, verified: true },
    rating: 4.9,
    reviewCount: 18,
    createdAt: '2026-11-20T10:00:00.000Z',
    updatedAt: '2026-12-12T10:00:00.000Z',
  },
  {
    id: 'prod-camera',
    title: 'Sony A7 IV Mirrorless Camera',
    slug: 'sony-a7-iv',
    category: 'cameras',
    brand: 'Sony',
    model: 'Alpha A7 IV',
    description: 'Full-frame hybrid camera kit for photography and video production.',
    specifications: [
      { key: 'Sensor', value: '33 MP Full Frame' },
      { key: 'Video', value: '4K 60p' },
      { key: 'Lens mount', value: 'Sony E' },
    ],
    includedAccessories: ['28-70mm lens', 'Two batteries', 'Card reader'],
    condition: 'excellent',
    dailyPrice: 1800,
    securityDeposit: 20000,
    currency: 'INR',
    location: 'Ballygunge, Kolkata',
    isAvailable: true,
    status: 'active',
    images: [image('https://images.unsplash.com/photo-1502920917128-1aa500764cbd', 'Mirrorless camera', 'img-camera')],
    owner: { id: MOCK_OWNER.id, fullName: MOCK_OWNER.fullName, location: 'Ballygunge, Kolkata', rating: 4.9, reviewCount: 28, verified: true },
    rating: 4.8,
    reviewCount: 24,
    createdAt: '2026-11-15T10:00:00.000Z',
    updatedAt: '2026-12-11T10:00:00.000Z',
  },
  {
    id: 'prod-ipad',
    title: 'iPad Pro 12.9-inch',
    slug: 'ipad-pro-129',
    category: 'tablets',
    brand: 'Apple',
    model: 'iPad Pro 6th Gen',
    description: 'A large-format tablet for sketching, presentations, and media work.',
    specifications: [
      { key: 'Chip', value: 'Apple M2' },
      { key: 'Display', value: '12.9-inch Liquid Retina XDR' },
      { key: 'Storage', value: '256 GB' },
    ],
    includedAccessories: ['Apple Pencil', 'Magic Keyboard'],
    condition: 'brand_new',
    dailyPrice: 1500,
    securityDeposit: 18000,
    currency: 'INR',
    location: 'Howrah, West Bengal',
    isAvailable: true,
    status: 'active',
    images: [image('https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0', 'Tablet on a desk', 'img-ipad')],
    owner: { id: 'user-5', fullName: 'Rahul Chatterjee', location: 'Howrah, West Bengal', rating: 4.7, reviewCount: 9, verified: true },
    rating: 4.7,
    reviewCount: 11,
    createdAt: '2026-12-01T10:00:00.000Z',
    updatedAt: '2026-12-14T10:00:00.000Z',
  },
  {
    id: 'prod-projector',
    title: 'Epson 4K Home Theater Projector',
    slug: 'epson-4k-projector',
    category: 'other-digital-equipment',
    brand: 'Epson',
    model: 'Pro Cinema LS12000',
    description: 'Bright 4K projector ideal for events, screenings, and temporary studios.',
    specifications: [
      { key: 'Resolution', value: '3840 x 2160' },
      { key: 'Brightness', value: '2,700 lumens' },
    ],
    includedAccessories: ['Remote', 'HDMI cable', 'Travel case'],
    condition: 'good',
    dailyPrice: 2800,
    securityDeposit: 30000,
    currency: 'INR',
    location: 'Park Street, Kolkata',
    isAvailable: false,
    status: 'paused',
    images: [image('https://images.unsplash.com/photo-1478720568477-152d9b164e26', 'Projector in a screening room', 'img-projector')],
    owner: { id: 'user-5', fullName: 'Rahul Chatterjee', location: 'Park Street, Kolkata', rating: 4.7, reviewCount: 9, verified: true },
    rating: 4.6,
    reviewCount: 7,
    createdAt: '2026-10-28T10:00:00.000Z',
    updatedAt: '2026-12-09T10:00:00.000Z',
  },
  {
    id: 'prod-tripod',
    title: 'Manfrotto Carbon Fiber Tripod',
    slug: 'manfrotto-carbon-tripod',
    category: 'tripods-stabilizers',
    brand: 'Manfrotto',
    model: 'MT055CXPRO3',
    description: 'Professional carbon-fiber tripod with fluid head for camera setups.',
    specifications: [
      { key: 'Max height', value: '170 cm' },
      { key: 'Load capacity', value: '12 kg' },
    ],
    includedAccessories: ['Fluid head', 'Quick-release plate', 'Carry bag'],
    condition: 'excellent',
    dailyPrice: 700,
    securityDeposit: 6000,
    currency: 'INR',
    location: 'Ballygunge, Kolkata',
    isAvailable: true,
    status: 'active',
    images: [image('https://images.unsplash.com/photo-1452780212940-6f5c0d14d848', 'Camera tripod outdoors', 'img-tripod')],
    owner: { id: MOCK_OWNER.id, fullName: MOCK_OWNER.fullName, location: 'Ballygunge, Kolkata', rating: 4.9, reviewCount: 28, verified: true },
    rating: 4.8,
    reviewCount: 16,
    createdAt: '2026-12-02T10:00:00.000Z',
    updatedAt: '2026-12-13T10:00:00.000Z',
  },
  {
    id: 'prod-pc',
    title: 'Mini PC Workstation',
    slug: 'mini-pc-workstation',
    category: 'mini-pcs',
    brand: 'Intel',
    model: 'NUC 13 Extreme',
    description: 'Compact high-performance workstation for rendering and development.',
    specifications: [
      { key: 'Processor', value: 'Intel Core i7' },
      { key: 'Memory', value: '32 GB' },
      { key: 'Storage', value: '2 TB NVMe' },
    ],
    includedAccessories: ['Power adapter', 'Wireless keyboard'],
    condition: 'like_new',
    dailyPrice: 1400,
    securityDeposit: 15000,
    currency: 'INR',
    location: 'New Town, Kolkata',
    isAvailable: true,
    status: 'pending_review',
    images: [image('https://images.unsplash.com/photo-1593640495253-23196b27a87f', 'Compact computer workstation', 'img-pc')],
    owner: { id: MOCK_OWNER.id, fullName: MOCK_OWNER.fullName, location: 'New Town, Kolkata', rating: 4.9, reviewCount: 28, verified: true },
    rating: 4.5,
    reviewCount: 6,
    createdAt: '2026-12-10T10:00:00.000Z',
    updatedAt: '2026-12-15T10:00:00.000Z',
  },
]

export const MOCK_RENTALS: Rental[] = [
  { id: 'rental-1', productId: 'prod-macbook', productTitle: 'MacBook Pro 14-inch M3', renterId: MOCK_RENTER.id, renterName: MOCK_RENTER.fullName, ownerId: MOCK_OWNER.id, ownerName: MOCK_OWNER.fullName, startDate: '2026-12-16', endDate: '2026-12-20', totalDays: 5, dailyRate: 2200, securityDeposit: 25000, totalAmount: 11000, currency: 'INR', status: 'active', createdAt: '2026-12-10T10:00:00.000Z' },
  { id: 'rental-2', productId: 'prod-camera', productTitle: 'Sony A7 IV Mirrorless Camera', renterId: MOCK_RENTER.id, renterName: MOCK_RENTER.fullName, ownerId: MOCK_OWNER.id, ownerName: MOCK_OWNER.fullName, startDate: '2026-12-22', endDate: '2026-12-25', totalDays: 4, dailyRate: 1800, securityDeposit: 20000, totalAmount: 7200, currency: 'INR', status: 'confirmed', createdAt: '2026-12-12T10:00:00.000Z' },
  { id: 'rental-3', productId: 'prod-tripod', productTitle: 'Manfrotto Carbon Fiber Tripod', renterId: 'user-4', renterName: 'Priyanka Sen', ownerId: MOCK_OWNER.id, ownerName: MOCK_OWNER.fullName, startDate: '2026-12-05', endDate: '2026-12-07', totalDays: 3, dailyRate: 700, securityDeposit: 6000, totalAmount: 2100, currency: 'INR', status: 'completed', createdAt: '2026-11-28T10:00:00.000Z' },
]

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: 'tx-1', rentalId: 'rental-3', description: 'Completed tripod rental payout', amount: 2100, currency: 'INR', type: 'payout', status: 'completed', createdAt: '2026-12-08T10:00:00.000Z' },
  { id: 'tx-2', rentalId: 'rental-1', description: 'MacBook rental security deposit hold', amount: 25000, currency: 'INR', type: 'deposit_hold', status: 'completed', createdAt: '2026-12-15T10:00:00.000Z' },
]

export const MOCK_DISPUTES: Dispute[] = [
  { id: 'dispute-1', bookingId: 'rental-3', productTitle: 'Manfrotto Carbon Fiber Tripod', reporterName: 'Priyanka Sen', issueCategory: 'missing_accessories', description: 'One quick-release plate was missing when the equipment was returned in Howrah.', status: 'under_review', createdAt: '2026-12-08T09:00:00.000Z', updatedAt: '2026-12-10T13:00:00.000Z' },
  { id: 'dispute-2', bookingId: 'rental-4', productTitle: 'Sony A7 IV Mirrorless Camera', reporterName: 'Rahul Chatterjee', issueCategory: 'billing_deposit', description: 'Renter requested clarification for the security deposit release date.', status: 'open', createdAt: '2026-12-14T11:30:00.000Z', updatedAt: '2026-12-14T11:30:00.000Z' },
]

export const MOCK_REVIEWS: Review[] = [
  { id: 'review-1', productId: 'prod-macbook', authorId: 'user-4', authorName: 'Priyanka Sen', rating: 5, comment: 'Excellent condition and very easy pickup in Salt Lake.', createdAt: '2026-11-25T10:00:00.000Z' },
  { id: 'review-2', productId: 'prod-macbook', authorId: 'user-5', authorName: 'Rahul Chatterjee', rating: 4.8, comment: 'Fast, reliable, and well packaged.', createdAt: '2026-12-02T10:00:00.000Z' },
]

export function paginated<T>(items: T[], page = 1, perPage = 12): PaginatedResponse<T> {
  const start = (page - 1) * perPage
  const data = items.slice(start, start + perPage)
  const meta: PaginationMeta = {
    currentPage: page,
    lastPage: Math.max(1, Math.ceil(items.length / perPage)),
    perPage,
    total: items.length,
  }
  return { data, meta }
}

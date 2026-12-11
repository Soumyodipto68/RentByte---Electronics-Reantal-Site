import type { EquipmentCategory } from '#/types/product'

export interface CategoryMeta {
  slug: EquipmentCategory
  label: string
  shortLabel: string
  description: string
}

export const EQUIPMENT_CATEGORIES: ReadonlyArray<CategoryMeta> = [
  {
    slug: 'laptops',
    label: 'Laptops',
    shortLabel: 'Laptops',
    description:
      'Windows workstations and Apple MacBooks for development, design, and study.',
  },
  {
    slug: 'mini-pcs',
    label: 'Mini PCs',
    shortLabel: 'Mini PCs',
    description:
      'Compact desktop powerhouses for home labs, studios, and portable setups.',
  },
  {
    slug: 'tablets',
    label: 'Tablets',
    shortLabel: 'Tablets',
    description:
      'iPads, drawing tablets, and pro slates for illustration, notes, and field work.',
  },
  {
    slug: 'cameras',
    label: 'Cameras',
    shortLabel: 'Cameras',
    description:
      'Mirrorless, DSLR, and cinema bodies for shoots, events, and travel.',
  },
  {
    slug: 'tripods-stabilizers',
    label: 'Tripods & Stabilizers',
    shortLabel: 'Tripods & Gimbals',
    description:
      'Carbon tripods, monopods, and 3-axis gimbals for steady capture.',
  },
  {
    slug: 'camera-lenses',
    label: 'Camera Lenses',
    shortLabel: 'Lenses',
    description: 'Prime, zoom, and specialty glass across major camera mounts.',
  },
  {
    slug: 'computer-peripherals',
    label: 'Computer Peripherals',
    shortLabel: 'Peripherals',
    description:
      'Monitors, mechanical keyboards, audio interfaces, and docking stations.',
  },
  {
    slug: 'other-digital-equipment',
    label: 'Other Digital Equipment',
    shortLabel: 'Other Tech',
    description:
      'VR headsets, gaming consoles, portable SSD arrays, and specialized gear.',
  },
] as const

export const PRODUCT_CONDITIONS = [
  { value: 'brand_new', label: 'Brand New' },
  { value: 'like_new', label: 'Like New' },
  { value: 'excellent', label: 'Excellent' },
  { value: 'good', label: 'Good' },
  { value: 'fair', label: 'Fair' },
] as const

export const API_NOT_CONNECTED_MESSAGE =
  'Backend API is not connected yet. This action will be enabled once Laravel API integration is configured.'

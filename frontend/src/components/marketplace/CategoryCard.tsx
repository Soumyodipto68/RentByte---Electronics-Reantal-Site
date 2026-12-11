import {
  Aperture,
  Camera,
  Cpu,
  Gamepad2,
  Keyboard,
  Laptop,
  Tablet,
  Video,
} from 'lucide-react'
import { Link } from '@tanstack/react-router'
import type { ReactNode } from 'react'
import type { CategoryMeta } from '#/lib/constants'
import { cn } from '#/lib/cn'
import type { EquipmentCategory } from '#/types/product'

const categoryIcons: Record<EquipmentCategory, ReactNode> = {
  laptops: <Laptop className="h-5 w-5" aria-hidden="true" />,
  'mini-pcs': <Cpu className="h-5 w-5" aria-hidden="true" />,
  tablets: <Tablet className="h-5 w-5" aria-hidden="true" />,
  cameras: <Camera className="h-5 w-5" aria-hidden="true" />,
  'tripods-stabilizers': <Video className="h-5 w-5" aria-hidden="true" />,
  'camera-lenses': <Aperture className="h-5 w-5" aria-hidden="true" />,
  'computer-peripherals': <Keyboard className="h-5 w-5" aria-hidden="true" />,
  'other-digital-equipment': (
    <Gamepad2 className="h-5 w-5" aria-hidden="true" />
  ),
}

export interface CategoryCardProps {
  category: CategoryMeta
  className?: string
}

export function CategoryCard({ category, className }: CategoryCardProps) {
  return (
    <Link
      to="/categories/$categorySlug"
      params={{ categorySlug: category.slug }}
      className={cn(
        'group flex flex-col justify-between rounded-2xl border border-border-subtle bg-white p-5 shadow-card',
        'transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-200 hover:shadow-card-hover',
        className,
      )}
    >
      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-brand-50 text-brand-800 transition-colors group-hover:bg-accent-600 group-hover:text-white">
        {categoryIcons[category.slug]}
      </div>
      <div className="mt-4">
        <h3 className="text-base font-semibold text-slate-900 group-hover:text-accent-700">
          {category.label}
        </h3>
        <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {category.description}
        </p>
      </div>
    </Link>
  )
}

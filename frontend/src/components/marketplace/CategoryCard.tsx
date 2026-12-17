import { Link } from '@tanstack/react-router'
import type { CategoryMeta } from '#/lib/constants'
import { cn } from '#/lib/cn'
import type { EquipmentCategory } from '#/types/product'

const categoryImages: Record<EquipmentCategory, string> = {
  laptops:
    'https://images.unsplash.com/photo-1496181133206-80ce9b88a853?auto=format&fit=crop&w=900&q=80',
  'mini-pcs':
    'https://images.unsplash.com/photo-1593640495253-23196b27a87f?auto=format&fit=crop&w=900&q=80',
  tablets:
    'https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?auto=format&fit=crop&w=900&q=80',
  cameras:
    'https://images.unsplash.com/photo-1502920917128-1aa500764cbd?auto=format&fit=crop&w=900&q=80',
  'tripods-stabilizers':
    'https://images.unsplash.com/photo-1452780212940-6f5c0d14d848?auto=format&fit=crop&w=900&q=80',
  'camera-lenses':
    'https://images.unsplash.com/photo-1617005082133-548c4dd27f35?auto=format&fit=crop&w=900&q=80',
  'computer-peripherals':
    'https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=900&q=80',
  'other-digital-equipment':
    'https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&w=900&q=80',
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
        'group flex flex-col overflow-hidden rounded-xl border border-border-subtle bg-white shadow-card',
        'transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-200 hover:shadow-card-hover',
        className,
      )}
    >
      <div className="relative aspect-[16/10] w-full overflow-hidden bg-surface-muted">
        <img
          src={categoryImages[category.slug]}
          alt={`${category.label} equipment`}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>
      <div className="flex-1 p-5">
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

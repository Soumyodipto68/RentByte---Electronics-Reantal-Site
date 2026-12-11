import { PackageSearch } from 'lucide-react'
import type { ReactNode } from 'react'
import { EmptyState, ErrorState, ProductCardSkeleton } from '#/components/ui'
import { cn } from '#/lib/cn'
import type { Product } from '#/types/product'
import { ProductCard } from './ProductCard'

export interface ProductGridProps {
  products: ReadonlyArray<Product>
  isLoading?: boolean
  error?: string | null
  onRetry?: () => void
  viewMode?: 'grid' | 'list'
  emptyTitle?: string
  emptyDescription?: string
  emptyAction?: ReactNode
}

export function ProductGrid({
  products,
  isLoading = false,
  error = null,
  onRetry,
  viewMode = 'grid',
  emptyTitle = 'No products available yet.',
  emptyDescription = 'Equipment listings will appear here once owners publish items and the backend API is connected.',
  emptyAction,
}: ProductGridProps) {
  if (isLoading) {
    return (
      <div
        className={cn(
          'grid gap-6',
          viewMode === 'list'
            ? 'grid-cols-1'
            : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
        )}
      >
        {Array.from({ length: 6 }).map((_, idx) => (
          <ProductCardSkeleton key={idx} />
        ))}
      </div>
    )
  }

  if (error) {
    return (
      <ErrorState
        title="Unable to load equipment"
        description={error}
        onRetry={onRetry}
      />
    )
  }

  if (products.length === 0) {
    return (
      <EmptyState
        icon={<PackageSearch className="h-6 w-6" aria-hidden="true" />}
        title={emptyTitle}
        description={emptyDescription}
        action={emptyAction}
      />
    )
  }

  return (
    <div
      className={cn(
        'grid gap-6',
        viewMode === 'list'
          ? 'grid-cols-1'
          : 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3',
      )}
    >
      {products.map((product) => (
        <ProductCard key={product.id} product={product} viewMode={viewMode} />
      ))}
    </div>
  )
}

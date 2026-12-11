import { ImageOff, MapPin, Star } from 'lucide-react'
import { Link } from '@tanstack/react-router'
import { Badge, Button } from '#/components/ui'
import { cn } from '#/lib/cn'
import { PRODUCT_CONDITIONS } from '#/lib/constants'
import type { Product } from '#/types/product'

export interface ProductCardProps {
  product: Product
  viewMode?: 'grid' | 'list'
}

export function ProductCard({ product, viewMode = 'grid' }: ProductCardProps) {
  const primaryImage =
    product.images.length > 0
      ? (product.images.find((img) => img.isPrimary) ?? product.images[0])
      : undefined
  const conditionLabel =
    PRODUCT_CONDITIONS.find((c) => c.value === product.condition)?.label ??
    product.condition

  return (
    <article
      className={cn(
        'group overflow-hidden rounded-2xl border border-border-subtle bg-white shadow-card transition-all duration-200 hover:border-border-strong hover:shadow-card-hover',
        viewMode === 'list' ? 'flex flex-col sm:flex-row' : 'flex flex-col',
      )}
    >
      <Link
        to="/products/$productId"
        params={{ productId: product.id }}
        className={cn(
          'relative block overflow-hidden bg-surface-muted',
          viewMode === 'list'
            ? 'aspect-[4/3] w-full shrink-0 sm:w-64'
            : 'aspect-[4/3] w-full',
        )}
      >
        {primaryImage ? (
          <img
            src={primaryImage.url}
            alt={primaryImage.alt || product.title}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center text-slate-400">
            <ImageOff className="h-8 w-8" aria-hidden="true" />
          </div>
        )}
        <div className="absolute left-3 top-3 flex items-center gap-1.5">
          <Badge variant={product.isAvailable ? 'success' : 'neutral'}>
            {product.isAvailable ? 'Available' : 'Unavailable'}
          </Badge>
        </div>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs font-medium uppercase tracking-wider text-slate-400">
              {product.brand}
            </span>
            <Badge variant="primary">{conditionLabel}</Badge>
          </div>

          <Link
            to="/products/$productId"
            params={{ productId: product.id }}
            className="mt-1.5 block"
          >
            <h3 className="line-clamp-1 text-base font-semibold text-slate-900 transition-colors group-hover:text-accent-600">
              {product.title}
            </h3>
          </Link>

          <div className="mt-2 flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="inline-flex items-center gap-1">
              <MapPin
                className="h-3.5 w-3.5 text-slate-400"
                aria-hidden="true"
              />
              {product.location}
            </span>
            {product.rating !== undefined && (
              <span className="inline-flex items-center gap-1 text-slate-700">
                <Star
                  className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                  aria-hidden="true"
                />
                {product.rating.toFixed(1)}
              </span>
            )}
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-border-subtle pt-4">
          <div>
            <span className="text-lg font-bold text-slate-900">
              {product.currency} {product.dailyPrice}
            </span>
            <span className="text-xs text-slate-500"> / day</span>
          </div>
          <Link to="/products/$productId" params={{ productId: product.id }}>
            <Button variant="outline" size="sm">
              View Details
            </Button>
          </Link>
        </div>
      </div>
    </article>
  )
}

import { Heart, Trash2 } from 'lucide-react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { useState } from 'react'
import { BackendNoticeBanner } from '#/components/forms/BackendNoticeBanner'
import { PageHeader } from '#/components/layout/PageHeader'
import { ProductCard } from '#/components/marketplace'
import {
  Button,
  ConfirmDialog,
  EmptyState,
  ErrorState,
  ProductCardSkeleton,
} from '#/components/ui'
import { useWishlist } from '#/hooks/useRenterData'
import { API_NOT_CONNECTED_MESSAGE } from '#/lib/constants'
import type { Product } from '#/types/product'

export const Route = createFileRoute('/dashboard/wishlist')({
  component: WishlistPage,
})

function WishlistPage() {
  const { items, isLoading, error, isBackendConnected, refetch } = useWishlist()
  const [removeTarget, setRemoveTarget] = useState<Product | null>(null)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Wishlist"
        description="Equipment you have saved for upcoming projects."
        actions={
          <Link to="/explore">
            <Button variant="outline" size="sm">
              Explore More
            </Button>
          </Link>
        }
      />

      {!isBackendConnected && (
        <BackendNoticeBanner message="Saved wishlist items will sync with your account once the Laravel backend API is connected." />
      )}

      {isLoading ? (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }).map((_, idx) => (
            <ProductCardSkeleton key={idx} />
          ))}
        </div>
      ) : error ? (
        <ErrorState
          title="Unable to load wishlist"
          description={error}
          onRetry={refetch}
        />
      ) : items.length === 0 ? (
        <EmptyState
          icon={<Heart className="h-6 w-6" aria-hidden="true" />}
          title="Your wishlist is currently empty."
          description="Save laptops, cameras, and other gear while browsing to compare and book later."
          action={
            <Link to="/explore">
              <Button variant="primary" size="sm">
                Explore Marketplace
              </Button>
            </Link>
          }
        />
      ) : (
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((product) => (
            <div key={product.id} className="space-y-2">
              <ProductCard product={product} />
              <Button
                variant="outline"
                size="sm"
                className="w-full text-red-600 hover:bg-red-50 hover:text-red-700"
                leftIcon={<Trash2 className="h-3.5 w-3.5" />}
                onClick={() => setRemoveTarget(product)}
              >
                Remove from Wishlist
              </Button>
            </div>
          ))}
        </div>
      )}

      <ConfirmDialog
        open={Boolean(removeTarget)}
        onClose={() => setRemoveTarget(null)}
        onConfirm={() => setRemoveTarget(null)}
        title="Remove from Wishlist"
        description={`Remove "${removeTarget?.title ?? ''}" from your saved equipment?`}
        confirmLabel="Remove"
        disabled={!isBackendConnected}
        notice={!isBackendConnected ? API_NOT_CONNECTED_MESSAGE : undefined}
      />
    </div>
  )
}

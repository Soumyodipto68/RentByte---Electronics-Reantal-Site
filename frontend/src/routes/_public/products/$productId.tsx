import {
  ArrowLeft,
  Calendar,
  Check,
  Heart,
  MapPin,
  MessageSquare,
  ShieldCheck,
  Star,
  UserCheck,
} from 'lucide-react'
import { Link, createFileRoute, redirect } from '@tanstack/react-router'
import { useState } from 'react'
import { ProductGallery, ProductGrid } from '#/components/marketplace'
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  ErrorState,
  Input,
  Skeleton,
} from '#/components/ui'
import { useProductDetail } from '#/hooks/useProductDetail'
import { useProducts } from '#/hooks/useProducts'
import { API_NOT_CONNECTED_MESSAGE, PRODUCT_CONDITIONS } from '#/lib/constants'
import { isAuthenticated } from '#/services/auth-session'

export const Route = createFileRoute('/_public/products/$productId')({
  beforeLoad: () => {
    if (!isAuthenticated()) {
      throw redirect({ to: '/login' })
    }
  },
  component: ProductDetailPage,
})

function ProductDetailPage() {
  const { productId } = Route.useParams()
  const { product, reviews, isLoading, error, isBackendConnected, refetch } =
    useProductDetail(productId)
  const { products: relatedProducts } = useProducts(
    product ? { category: product.category, perPage: 3 } : undefined,
  )

  const [startDate, setStartDate] = useState('')
  const [endDate, setEndDate] = useState('')

  if (isLoading) {
    return (
      <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
        <Skeleton className="h-5 w-36" />
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Skeleton className="aspect-[4/3] w-full rounded-2xl" />
          </div>
          <div className="space-y-4 lg:col-span-5">
            <Skeleton className="h-8 w-3/4" />
            <Skeleton className="h-5 w-1/2" />
            <Skeleton className="h-48 w-full rounded-2xl" />
          </div>
        </div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <ErrorState
          title="Unable to load product"
          description={error}
          onRetry={refetch}
          action={
            <Link to="/explore">
              <Button variant="outline" size="sm">
                Back to Explore
              </Button>
            </Link>
          }
        />
      </div>
    )
  }

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <ErrorState
          variant={isBackendConnected ? 'not_found' : 'not_connected'}
          title={
            isBackendConnected
              ? 'Product not found'
              : 'Product data unavailable'
          }
          description={
            isBackendConnected
              ? `No equipment listing was found for ID "${productId}".`
              : `Listing "${productId}" cannot be loaded because the backend API is not connected yet.`
          }
          action={
            <Link to="/explore">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
              >
                Explore Marketplace
              </Button>
            </Link>
          }
        />
      </div>
    )
  }

  const conditionLabel =
    PRODUCT_CONDITIONS.find((c) => c.value === product.condition)?.label ??
    product.condition

  return (
    <div className="mx-auto max-w-7xl space-y-12 px-4 py-10 sm:px-6 lg:px-8">
      <div>
        <Link
          to="/explore"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Marketplace
        </Link>
      </div>

      {/* Main Product Presentation */}
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="space-y-8 lg:col-span-7">
          <ProductGallery images={product.images} title={product.title} />

          {/* Description */}
          <Card>
            <CardHeader>
              <CardTitle>About This Equipment</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="whitespace-pre-line text-sm leading-relaxed text-slate-600">
                {product.description}
              </p>
            </CardContent>
          </Card>

          {/* Specifications */}
          <Card>
            <CardHeader>
              <CardTitle>Technical Specifications</CardTitle>
            </CardHeader>
            <CardContent>
              {product.specifications.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No specifications listed for this item.
                </p>
              ) : (
                <dl className="divide-y divide-border-subtle text-sm">
                  {product.specifications.map((spec) => (
                    <div
                      key={spec.key}
                      className="flex flex-col justify-between gap-1 py-3 sm:flex-row sm:items-center"
                    >
                      <dt className="font-medium text-slate-500">{spec.key}</dt>
                      <dd className="font-medium text-slate-900">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
            </CardContent>
          </Card>

          {/* Included Accessories */}
          <Card>
            <CardHeader>
              <CardTitle>Included Accessories</CardTitle>
            </CardHeader>
            <CardContent>
              {product.includedAccessories.length === 0 ? (
                <p className="text-sm text-slate-500">
                  No additional accessories specified.
                </p>
              ) : (
                <ul className="grid gap-2.5 sm:grid-cols-2">
                  {product.includedAccessories.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2 text-sm text-slate-700"
                    >
                      <Check
                        className="h-4 w-4 shrink-0 text-emerald-600"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Right Sidebar: Summary, Booking Panel UI & Owner Card */}
        <div className="lg:col-span-5">
          <div className="space-y-6 lg:sticky lg:top-24">
            <Card>
            <CardContent className="space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={product.isAvailable ? 'success' : 'neutral'}>
                  {product.isAvailable ? 'Available' : 'Currently Unavailable'}
                </Badge>
                <Badge variant="primary">{conditionLabel}</Badge>
              </div>

              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                  {product.brand} &bull; {product.model}
                </p>
                <h1 className="mt-1 text-2xl font-bold tracking-tight text-slate-900">
                  {product.title}
                </h1>
                <div className="mt-2 flex items-center gap-2 text-sm text-slate-500">
                  <MapPin
                    className="h-4 w-4 text-slate-400"
                    aria-hidden="true"
                  />
                  <span>{product.location}</span>
                </div>
              </div>

              <div className="rounded-xl border border-border-subtle bg-surface-subtle p-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <span className="text-2xl font-bold text-slate-900">
                      {product.currency} {product.dailyPrice}
                    </span>
                    <span className="text-sm text-slate-500"> / day</span>
                  </div>
                  <span className="text-xs text-slate-500">
                    Deposit: {product.currency} {product.securityDeposit}
                  </span>
                </div>
              </div>

              {/* Booking Panel UI (Visual only — no booking logic) */}
              <div className="space-y-3 border-t border-border-subtle pt-4">
                <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                  <Calendar
                    className="h-4 w-4 text-accent-600"
                    aria-hidden="true"
                  />
                  <span>Select Rental Dates</span>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <Input
                    type="date"
                    label="Start date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                  />
                  <Input
                    type="date"
                    label="End date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                  />
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  className="w-full"
                  disabled
                  title={API_NOT_CONNECTED_MESSAGE}
                >
                  Request Booking (Backend Required)
                </Button>
                <Button
                  variant="outline"
                  size="md"
                  className="w-full"
                  disabled
                  leftIcon={<Heart className="h-4 w-4" />}
                  title={API_NOT_CONNECTED_MESSAGE}
                >
                  Save to Wishlist
                </Button>
                <p className="text-center text-xs text-slate-500">
                  Booking &amp; wishlist actions will be enabled once Laravel
                  API integration is connected.
                </p>
              </div>
            </CardContent>
            </Card>

            {/* Owner Profile Summary */}
            <Card>
            <CardHeader>
              <CardTitle>Equipment Owner</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-3.5">
                {product.owner.avatarUrl ? (
                  <img
                    src={product.owner.avatarUrl}
                    alt={product.owner.fullName}
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-brand-50 font-semibold text-brand-800">
                    {product.owner.fullName.charAt(0).toUpperCase()}
                  </div>
                )}
                <div>
                  <div className="flex items-center gap-1.5">
                    <p className="text-sm font-semibold text-slate-900">
                      {product.owner.fullName}
                    </p>
                    {product.owner.verified && (
                      <UserCheck
                        className="h-4 w-4 text-accent-600"
                        aria-label="Verified owner"
                      />
                    )}
                  </div>
                  <p className="text-xs text-slate-500">
                    {product.owner.location}
                  </p>
                </div>
              </div>

              {product.owner.rating !== undefined && (
                <div className="flex items-center gap-2 text-sm text-slate-700">
                  <Star
                    className="h-4 w-4 fill-amber-400 text-amber-400"
                    aria-hidden="true"
                  />
                  <span className="font-semibold">
                    {product.owner.rating.toFixed(1)}
                  </span>
                  {product.owner.reviewCount !== undefined && (
                    <span className="text-slate-500">
                      ({product.owner.reviewCount} reviews)
                    </span>
                  )}
                </div>
              )}

              <div className="flex items-center gap-2 rounded-xl bg-surface-subtle px-3.5 py-2.5 text-xs text-slate-600">
                <ShieldCheck
                  className="h-4 w-4 shrink-0 text-emerald-600"
                  aria-hidden="true"
                />
                <span>Owner identity &amp; listing verified by RentByte</span>
              </div>
            </CardContent>
            </Card>
          </div>
        </div>
      </div>

      {/* Reviews Section */}
      <section className="space-y-5">
        <h2 className="text-xl font-bold text-slate-900">Renter Reviews</h2>
        {reviews.length === 0 ? (
          <EmptyState
            icon={<MessageSquare className="h-6 w-6" aria-hidden="true" />}
            title="No reviews yet"
            description="Reviews from previous renters will appear here once rentals are completed."
          />
        ) : (
          <div className="grid gap-4 md:grid-cols-2">
            {reviews.map((review) => (
              <Card key={review.id}>
                <CardContent className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-900">
                      {review.authorName}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-700">
                      <Star
                        className="h-3.5 w-3.5 fill-amber-400 text-amber-400"
                        aria-hidden="true"
                      />
                      {review.rating.toFixed(1)}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {review.comment}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Related Products Section */}
      <section className="space-y-5">
        <h2 className="text-xl font-bold text-slate-900">Related Equipment</h2>
        <ProductGrid
          products={relatedProducts.filter((p) => p.id !== product.id)}
          emptyTitle="No related equipment available"
          emptyDescription="Similar equipment in this category will appear here."
        />
      </section>
    </div>
  )
}

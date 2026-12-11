import { ArrowLeft } from 'lucide-react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { ProductForm } from '#/components/forms/ProductForm'
import { PageHeader } from '#/components/layout/PageHeader'
import { Button, ErrorState, Skeleton } from '#/components/ui'
import { useProductDetail } from '#/hooks/useProductDetail'

export const Route = createFileRoute('/owner/listings/$listingId/edit')({
  component: EditProductPage,
})

function EditProductPage() {
  const { listingId } = Route.useParams()
  const navigate = useNavigate()
  const { product, isLoading, error, isBackendConnected, refetch } =
    useProductDetail(listingId)

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader
        title="Edit Equipment Listing"
        description={`Editing listing ID: ${listingId}`}
        actions={
          <Link to="/owner/listings">
            <Button
              variant="outline"
              size="sm"
              leftIcon={<ArrowLeft className="h-4 w-4" />}
            >
              Back to Listings
            </Button>
          </Link>
        }
      />

      {isLoading ? (
        <Skeleton className="h-96 w-full rounded-2xl" />
      ) : error ? (
        <ErrorState
          title="Unable to load listing"
          description={error}
          onRetry={refetch}
        />
      ) : !product ? (
        <ErrorState
          variant={isBackendConnected ? 'not_found' : 'not_connected'}
          title={
            isBackendConnected
              ? 'Listing not found'
              : 'Listing data unavailable'
          }
          description={
            isBackendConnected
              ? `No listing found for ID "${listingId}".`
              : `Listing "${listingId}" cannot be loaded for editing until the Laravel backend API is connected.`
          }
          action={
            <Link to="/owner/listings">
              <Button variant="primary" size="sm">
                Return to My Listings
              </Button>
            </Link>
          }
        />
      ) : (
        <ProductForm
          key={product.id}
          mode="edit"
          initialProduct={product}
          onCancel={() => void navigate({ to: '/owner/listings' })}
        />
      )}
    </div>
  )
}

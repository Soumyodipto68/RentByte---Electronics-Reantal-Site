import { ArrowLeft } from 'lucide-react'
import { Link, createFileRoute, useNavigate } from '@tanstack/react-router'
import { ProductForm } from '#/components/forms/ProductForm'
import { PageHeader } from '#/components/layout/PageHeader'
import { Button } from '#/components/ui'

export const Route = createFileRoute('/owner/listings/new')({
  component: AddProductPage,
})

function AddProductPage() {
  const navigate = useNavigate()

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      <PageHeader
        title="Add New Equipment"
        description="Fill in equipment specifications, pricing, and pickup location."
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

      <ProductForm
        mode="create"
        onCancel={() => void navigate({ to: '/owner/listings' })}
      />
    </div>
  )
}

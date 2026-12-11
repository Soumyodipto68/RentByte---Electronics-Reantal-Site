import { ArrowLeft } from 'lucide-react'
import { Link, createFileRoute } from '@tanstack/react-router'
import { MarketplaceCatalog } from '#/components/marketplace/MarketplaceCatalog'
import { Button, ErrorState } from '#/components/ui'
import { EQUIPMENT_CATEGORIES } from '#/lib/constants'

export const Route = createFileRoute('/_public/categories/$categorySlug')({
  component: CategoryDetailPage,
})

function CategoryDetailPage() {
  const { categorySlug } = Route.useParams()
  const category = EQUIPMENT_CATEGORIES.find((c) => c.slug === categorySlug)

  if (!category) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <ErrorState
          variant="not_found"
          title="Category not found"
          description="The requested equipment category does not exist."
          action={
            <Link to="/categories">
              <Button
                variant="primary"
                size="sm"
                leftIcon={<ArrowLeft className="h-4 w-4" />}
              >
                All Categories
              </Button>
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <MarketplaceCatalog
      key={category.slug}
      title={category.label}
      description={category.description}
      initialFilters={{ category: category.slug }}
      hideCategoryFilter
    />
  )
}

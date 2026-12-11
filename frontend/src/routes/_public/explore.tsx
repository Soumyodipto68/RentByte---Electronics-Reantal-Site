import { createFileRoute } from '@tanstack/react-router'
import { MarketplaceCatalog } from '#/components/marketplace/MarketplaceCatalog'
import type { EquipmentCategory } from '#/types/product'

interface ExploreSearch {
  q?: string
  category?: string
  location?: string
}

export const Route = createFileRoute('/_public/explore')({
  validateSearch: (search: Record<string, unknown>): ExploreSearch => ({
    q: typeof search.q === 'string' ? search.q : undefined,
    category: typeof search.category === 'string' ? search.category : undefined,
    location: typeof search.location === 'string' ? search.location : undefined,
  }),
  component: ExplorePage,
})

function ExplorePage() {
  const { q, category, location } = Route.useSearch()

  return (
    <MarketplaceCatalog
      title="Explore Equipment Marketplace"
      description="Search and filter laptops, cameras, tablets, lenses, and digital gear available for rent."
      initialFilters={{
        query: q,
        category: (category as EquipmentCategory | undefined) ?? 'all',
        location,
      }}
    />
  )
}

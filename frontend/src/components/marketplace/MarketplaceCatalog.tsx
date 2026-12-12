import { LayoutGrid, List, SlidersHorizontal } from 'lucide-react'
import { useState } from 'react'
import { Button, Pagination, Select } from '#/components/ui'
import { useProducts } from '#/hooks/useProducts'
import type { ProductFilterParams, ProductSortOption } from '#/types/product'
import { FilterSidebar } from './FilterSidebar'
import { ProductGrid } from './ProductGrid'
import { SearchBar } from './SearchBar'

export interface MarketplaceCatalogProps {
  title: string
  description: string
  initialFilters?: Partial<ProductFilterParams>
  hideCategoryFilter?: boolean
}

export function MarketplaceCatalog({
  title,
  description,
  initialFilters,
  hideCategoryFilter = false,
}: MarketplaceCatalogProps) {
  const [filters, setFilters] = useState<ProductFilterParams>({
    category: 'all',
    condition: 'all',
    sortBy: 'newest',
    page: 1,
    perPage: 12,
    ...initialFilters,
  })
  const [viewMode, setViewMode] = useState<'grid' | 'list'>('grid')
  const [showMobileFilters, setShowMobileFilters] = useState(false)

  const { products, meta, isLoading, error, refetch } = useProducts(filters)

  const handleReset = () => {
    setFilters({
      category: hideCategoryFilter
        ? (initialFilters?.category ?? 'all')
        : 'all',
      condition: 'all',
      sortBy: 'newest',
      page: 1,
      perPage: 12,
    })
  }

  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-10 sm:px-6 lg:px-8">
      <div className="rounded-xl border border-border-subtle bg-white px-5 py-6 shadow-card sm:px-6">
        <div className="max-w-2xl space-y-2">
        <h1 className="text-3xl font-bold tracking-tight text-slate-900">
          {title}
        </h1>
        <p className="text-sm text-slate-600">{description}</p>
        </div>
      </div>

      <SearchBar
        initialValues={{
          query: filters.query ?? '',
          category: filters.category ?? 'all',
          location: filters.location ?? '',
        }}
        showCategory={!hideCategoryFilter}
        submitLabel="Search"
        onSubmit={({ query, category, location }) =>
          setFilters((prev) => ({
            ...prev,
            query: query || undefined,
            category: hideCategoryFilter
              ? prev.category
              : (category as ProductFilterParams['category']),
            location: location || undefined,
            page: 1,
          }))
        }
      />

      <div className="flex flex-wrap items-center justify-between gap-4 border-b border-border-subtle pb-4">
        <div className="flex items-center gap-3">
          <Button
            variant="outline"
            size="sm"
            className="lg:hidden"
            onClick={() => setShowMobileFilters((prev) => !prev)}
            leftIcon={<SlidersHorizontal className="h-4 w-4" />}
          >
            {showMobileFilters ? 'Hide Filters' : 'Filters'}
          </Button>
          <p className="text-sm text-slate-500">
            {meta
              ? `${meta.total} equipment item${meta.total === 1 ? '' : 's'} found`
              : 'Showing marketplace results'}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="w-48">
            <Select
              aria-label="Sort equipment"
              value={filters.sortBy ?? 'newest'}
              onChange={(e) =>
                setFilters((prev) => ({
                  ...prev,
                  sortBy: e.target.value as ProductSortOption,
                  page: 1,
                }))
              }
              options={[
                { value: 'newest', label: 'Sort: Newest' },
                { value: 'price_asc', label: 'Price: Low to High' },
                { value: 'price_desc', label: 'Price: High to Low' },
                { value: 'rating_desc', label: 'Highest Rated' },
              ]}
            />
          </div>

          <div
            className="inline-flex rounded-lg border border-border-subtle bg-white p-1"
            role="group"
            aria-label="View mode"
          >
            <button
              type="button"
              onClick={() => setViewMode('grid')}
              aria-label="Grid view"
              aria-pressed={viewMode === 'grid'}
              className={`rounded-md p-1.5 transition-colors ${
                viewMode === 'grid'
                  ? 'bg-brand-900 text-white'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <LayoutGrid className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setViewMode('list')}
              aria-label="List view"
              aria-pressed={viewMode === 'list'}
              className={`rounded-md p-1.5 transition-colors ${
                viewMode === 'list'
                  ? 'bg-brand-900 text-white'
                  : 'text-slate-500 hover:text-slate-800'
              }`}
            >
              <List className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-12">
        <div
          className={`lg:col-span-3 ${
            showMobileFilters ? 'block' : 'hidden lg:block'
          }`}
        >
          <FilterSidebar
            filters={filters}
            onChange={(next) => setFilters({ ...next, page: 1 })}
            onReset={handleReset}
            hideCategory={hideCategoryFilter}
          />
        </div>

        <div className="space-y-6 lg:col-span-9">
          <ProductGrid
            products={products}
            isLoading={isLoading}
            error={error}
            onRetry={refetch}
            viewMode={viewMode}
            emptyTitle="No products available yet."
            emptyDescription="No equipment matches your current search or the backend API is not connected yet."
            emptyAction={
              <Button variant="outline" size="sm" onClick={handleReset}>
                Reset Filters
              </Button>
            }
          />

          {meta && (
            <Pagination
              currentPage={meta.currentPage}
              totalPages={meta.lastPage}
              onPageChange={(page) => setFilters((prev) => ({ ...prev, page }))}
            />
          )}
        </div>
      </div>
    </div>
  )
}

import { RotateCcw, SlidersHorizontal } from 'lucide-react'
import { Button, Checkbox, Input, Select } from '#/components/ui'
import { EQUIPMENT_CATEGORIES, PRODUCT_CONDITIONS } from '#/lib/constants'
import type { ProductFilterParams } from '#/types/product'

export interface FilterSidebarProps {
  filters: ProductFilterParams
  onChange: (next: ProductFilterParams) => void
  onReset: () => void
  hideCategory?: boolean
}

export function FilterSidebar({
  filters,
  onChange,
  onReset,
  hideCategory = false,
}: FilterSidebarProps) {
  return (
    <aside
      aria-label="Marketplace filters"
      className="space-y-5 rounded-2xl border border-border-subtle bg-white p-5 shadow-card"
    >
      <div className="flex items-center justify-between border-b border-border-subtle pb-3">
        <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
          <SlidersHorizontal
            className="h-4 w-4 text-brand-700"
            aria-hidden="true"
          />
          <span>Filters</span>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={onReset}
          leftIcon={<RotateCcw className="h-3.5 w-3.5" />}
        >
          Reset
        </Button>
      </div>

      {!hideCategory && (
        <Select
          label="Category"
          value={filters.category ?? 'all'}
          onChange={(e) =>
            onChange({
              ...filters,
              category: e.target.value as ProductFilterParams['category'],
            })
          }
          options={[
            { value: 'all', label: 'All Categories' },
            ...EQUIPMENT_CATEGORIES.map((cat) => ({
              value: cat.slug,
              label: cat.label,
            })),
          ]}
        />
      )}

      <Input
        label="Brand"
        placeholder="e.g. Apple, Sony, Dell"
        value={filters.brand ?? ''}
        onChange={(e) => onChange({ ...filters, brand: e.target.value })}
      />

      <Input
        label="Location"
        placeholder="Enter city or area"
        value={filters.location ?? ''}
        onChange={(e) => onChange({ ...filters, location: e.target.value })}
      />

      <div className="space-y-1.5">
        <span className="block text-sm font-medium text-slate-800">
          Daily Price Range
        </span>
        <div className="grid grid-cols-2 gap-2.5">
          <Input
            type="number"
            min={0}
            aria-label="Minimum daily price"
            placeholder="Min"
            value={filters.minPrice ?? ''}
            onChange={(e) =>
              onChange({
                ...filters,
                minPrice: e.target.value ? Number(e.target.value) : undefined,
              })
            }
          />
          <Input
            type="number"
            min={0}
            aria-label="Maximum daily price"
            placeholder="Max"
            value={filters.maxPrice ?? ''}
            onChange={(e) =>
              onChange({
                ...filters,
                maxPrice: e.target.value ? Number(e.target.value) : undefined,
              })
            }
          />
        </div>
      </div>

      <Select
        label="Condition"
        value={filters.condition ?? 'all'}
        onChange={(e) =>
          onChange({
            ...filters,
            condition: e.target.value as ProductFilterParams['condition'],
          })
        }
        options={[
          { value: 'all', label: 'Any Condition' },
          ...PRODUCT_CONDITIONS.map((c) => ({
            value: c.value,
            label: c.label,
          })),
        ]}
      />

      <div className="border-t border-border-subtle pt-4">
        <Checkbox
          label="Available only"
          description="Show equipment ready for booking"
          checked={Boolean(filters.availableOnly)}
          onChange={(e) =>
            onChange({ ...filters, availableOnly: e.target.checked })
          }
        />
      </div>
    </aside>
  )
}

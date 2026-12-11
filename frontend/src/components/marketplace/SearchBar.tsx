import { MapPin, Search } from 'lucide-react'
import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button, Input, Select } from '#/components/ui'
import { cn } from '#/lib/cn'
import { EQUIPMENT_CATEGORIES } from '#/lib/constants'

export interface SearchBarValues {
  query: string
  category: string
  location: string
}

export interface SearchBarProps {
  initialValues?: Partial<SearchBarValues>
  onSubmit: (values: SearchBarValues) => void
  showCategory?: boolean
  showLocation?: boolean
  submitLabel?: string
  className?: string
}

export function SearchBar({
  initialValues,
  onSubmit,
  showCategory = true,
  showLocation = true,
  submitLabel = 'Explore',
  className,
}: SearchBarProps) {
  const [query, setQuery] = useState(initialValues?.query ?? '')
  const [category, setCategory] = useState(initialValues?.category ?? 'all')
  const [location, setLocation] = useState(initialValues?.location ?? '')

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit({ query: query.trim(), category, location: location.trim() })
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={cn(
        'flex flex-col gap-3 rounded-2xl border border-border-subtle bg-white p-3 shadow-card sm:flex-row sm:items-center',
        className,
      )}
    >
      <div className="flex-1">
        <Input
          aria-label="Search technology equipment"
          placeholder="Search laptops, cameras, lenses, tablets..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          leftIcon={<Search className="h-4 w-4" />}
          className="border-transparent bg-surface-subtle focus:bg-white"
        />
      </div>

      {showCategory && (
        <div className="sm:w-52">
          <Select
            aria-label="Select equipment category"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={[
              { value: 'all', label: 'All Categories' },
              ...EQUIPMENT_CATEGORIES.map((c) => ({
                value: c.slug,
                label: c.label,
              })),
            ]}
            className="border-transparent bg-surface-subtle focus:bg-white"
          />
        </div>
      )}

      {showLocation && (
        <div className="sm:w-44">
          <Input
            aria-label="Location"
            placeholder="City or location"
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            leftIcon={<MapPin className="h-4 w-4" />}
            className="border-transparent bg-surface-subtle focus:bg-white"
          />
        </div>
      )}

      <Button type="submit" variant="secondary" size="md" className="shrink-0">
        {submitLabel}
      </Button>
    </form>
  )
}

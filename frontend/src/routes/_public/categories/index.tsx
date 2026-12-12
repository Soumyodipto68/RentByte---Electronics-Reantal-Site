import { createFileRoute } from '@tanstack/react-router'
import { CategoryCard } from '#/components/marketplace'
import { EQUIPMENT_CATEGORIES } from '#/lib/constants'

export const Route = createFileRoute('/_public/categories/')({
  component: CategoriesIndexPage,
})

function CategoriesIndexPage() {
  return (
    <div className="mx-auto max-w-7xl space-y-8 px-4 py-12 sm:px-6 lg:px-8">
      <div className="rounded-xl bg-brand-950 px-6 py-8 text-white shadow-card sm:px-8">
        <div className="max-w-2xl space-y-2">
          <h1 className="text-3xl font-bold tracking-tight text-white">
            Equipment Categories
          </h1>
          <p className="text-sm leading-relaxed text-slate-300">
            Browse RentByte&apos;s supported technology categories to find the
            exact hardware you need for your next project, shoot, or sprint.
          </p>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {EQUIPMENT_CATEGORIES.map((category) => (
          <CategoryCard key={category.slug} category={category} />
        ))}
      </div>
    </div>
  )
}

import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent } from '#/components/ui'

export const Route = createFileRoute('/owner/listings/new')({
  component: AddProductPlaceholder,
})

function AddProductPlaceholder() {
  return (
    <Card>
      <CardContent>
        <p className="text-sm text-slate-600">
          Add Product listing form will be implemented in Milestone 5.
        </p>
      </CardContent>
    </Card>
  )
}

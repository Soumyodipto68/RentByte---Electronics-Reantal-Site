import { ImageOff } from 'lucide-react'
import { useState } from 'react'
import { cn } from '#/lib/cn'
import type { ProductImage } from '#/types/product'

export interface ProductGalleryProps {
  images: ReadonlyArray<ProductImage>
  title: string
}

export function ProductGallery({ images, title }: ProductGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0)

  if (images.length === 0) {
    return (
      <div className="flex aspect-[4/3] w-full flex-col items-center justify-center rounded-2xl border border-border-subtle bg-surface-muted text-slate-400">
        <ImageOff className="h-10 w-10" aria-hidden="true" />
        <p className="mt-2 text-xs font-medium text-slate-500">
          No product images available
        </p>
      </div>
    )
  }

  const activeImage = images[selectedIndex] ?? images[0]

  return (
    <div className="space-y-3">
      <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-border-subtle bg-white">
        <img
          src={activeImage.url}
          alt={activeImage.alt || title}
          className="h-full w-full object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="grid grid-cols-5 gap-2.5">
          {images.map((image, idx) => (
            <button
              key={image.id}
              type="button"
              onClick={() => setSelectedIndex(idx)}
              className={cn(
                'aspect-square overflow-hidden rounded-xl border bg-white transition-all',
                idx === selectedIndex
                  ? 'border-accent-600 ring-2 ring-accent-600/20'
                  : 'border-border-subtle opacity-75 hover:opacity-100',
              )}
            >
              <img
                src={image.url}
                alt={image.alt || `${title} view ${idx + 1}`}
                className="h-full w-full object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

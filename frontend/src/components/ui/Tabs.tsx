import { useState } from 'react'
import type { ReactNode } from 'react'
import { cn } from '#/lib/cn'

export interface TabItem {
  id: string
  label: string
  badge?: string | number
  content?: ReactNode
}

export interface TabsProps {
  items: ReadonlyArray<TabItem>
  value?: string
  defaultValue?: string
  onChange?: (tabId: string) => void
  className?: string
}

export function Tabs({
  items,
  value,
  defaultValue,
  onChange,
  className,
}: TabsProps) {
  const [internalValue, setInternalValue] = useState(
    defaultValue ?? (items.length > 0 ? items[0].id : ''),
  )
  const activeId = value ?? internalValue

  const handleSelect = (id: string) => {
    if (value === undefined) {
      setInternalValue(id)
    }
    onChange?.(id)
  }

  const activeItem = items.find((item) => item.id === activeId)

  return (
    <div className={cn('space-y-4', className)}>
      <div
        role="tablist"
        className="flex flex-wrap gap-1 border-b border-border-subtle"
      >
        {items.map((item) => {
          const isActive = item.id === activeId
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              onClick={() => handleSelect(item.id)}
              className={cn(
                'relative inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium transition-colors',
                isActive
                  ? 'text-brand-900 after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-accent-600'
                  : 'text-slate-500 hover:text-slate-800',
              )}
            >
              <span>{item.label}</span>
              {item.badge !== undefined && (
                <span className="rounded-full bg-surface-muted px-2 py-0.5 text-xs text-slate-600">
                  {item.badge}
                </span>
              )}
            </button>
          )
        })}
      </div>
      {activeItem?.content && <div role="tabpanel">{activeItem.content}</div>}
    </div>
  )
}

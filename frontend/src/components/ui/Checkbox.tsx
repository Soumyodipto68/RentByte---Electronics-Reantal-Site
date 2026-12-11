import { useId } from 'react'
import type { InputHTMLAttributes } from 'react'
import { cn } from '#/lib/cn'

export interface CheckboxProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  'type'
> {
  label: string
  description?: string
  error?: string
}

export function Checkbox({
  label,
  description,
  error,
  className,
  id,
  ...props
}: CheckboxProps) {
  const generatedId = useId()
  const checkboxId = id ?? generatedId

  return (
    <div className="space-y-1">
      <label
        htmlFor={checkboxId}
        className="flex cursor-pointer items-start gap-2.5 select-none"
      >
        <input
          id={checkboxId}
          type="checkbox"
          aria-invalid={Boolean(error)}
          className={cn(
            'mt-0.5 h-4 w-4 rounded border-border-strong text-accent-600',
            'focus:ring-2 focus:ring-accent-600/20',
            className,
          )}
          {...props}
        />
        <span className="text-sm leading-snug text-slate-700">
          <span className="font-medium text-slate-800">{label}</span>
          {description && (
            <span className="mt-0.5 block text-xs text-slate-500">
              {description}
            </span>
          )}
        </span>
      </label>
      {error && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}

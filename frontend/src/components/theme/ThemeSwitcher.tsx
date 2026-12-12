import { Check, Monitor, Moon, Sun } from 'lucide-react'
import { Dropdown } from '#/components/ui'
import type { Theme } from './ThemeProvider'
import { useTheme } from './ThemeProvider'

const themeOptions: ReadonlyArray<{
  value: Theme
  label: string
  icon: typeof Sun
}> = [
  { value: 'light', label: 'Light', icon: Sun },
  { value: 'dark', label: 'Dark', icon: Moon },
  { value: 'system', label: 'System', icon: Monitor },
]

export function ThemeSwitcher({ className }: { className?: string }) {
  const { theme, resolvedTheme, setTheme } = useTheme()
  const CurrentIcon =
    theme === 'system'
      ? Monitor
      : resolvedTheme === 'dark'
        ? Moon
        : Sun
  const currentLabel =
    themeOptions.find((option) => option.value === theme)?.label ?? 'System'

  return (
    <Dropdown
      className={className}
      trigger={
        <button
          type="button"
          aria-label={`Theme: ${currentLabel}`}
          title={`Theme: ${currentLabel}`}
          className="inline-flex h-9 items-center gap-2 rounded-lg border border-border-subtle bg-white px-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-surface-subtle"
        >
          <CurrentIcon className="h-4 w-4" aria-hidden="true" />
          <span className="hidden xl:inline">{currentLabel}</span>
        </button>
      }
      items={themeOptions.map((option) => {
        const OptionIcon = option.icon
        return {
          id: option.value,
          label: option.label,
          icon:
            theme === option.value ? (
              <Check className="h-4 w-4" aria-hidden="true" />
            ) : (
              <OptionIcon className="h-4 w-4" aria-hidden="true" />
            ),
          disabled: theme === option.value,
          onSelect: () => setTheme(option.value),
        }
      })}
    />
  )
}

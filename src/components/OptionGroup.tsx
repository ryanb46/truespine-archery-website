import { useId } from 'react'

import { cn } from '@/lib/utils'

export type Choice<T extends string> = { value: T; label: string; hint?: string }

/**
 * A row of large tap-friendly choices that work like radio buttons.
 * Used by the quiz, the Arrow Builder and the product option pickers.
 */
export function OptionGroup<T extends string>({
  label,
  help,
  choices,
  value,
  onChange,
  columns = 2,
}: {
  label: string
  help?: string
  choices: Choice<T>[]
  value: T | undefined
  onChange: (value: T) => void
  columns?: 2 | 3 | 4
}) {
  const id = useId()
  return (
    <fieldset className="space-y-3">
      <legend className="font-display text-primary text-lg font-bold">{label}</legend>
      {help && (
        <p id={`${id}-help`} className="text-muted-foreground -mt-1 text-sm">
          {help}
        </p>
      )}
      <div
        role="radiogroup"
        aria-label={label}
        aria-describedby={help ? `${id}-help` : undefined}
        className={cn(
          'grid gap-2',
          columns === 2 && 'grid-cols-2',
          columns === 3 && 'grid-cols-2 sm:grid-cols-3',
          columns === 4 && 'grid-cols-2 sm:grid-cols-4',
        )}
      >
        {choices.map((c) => {
          const selected = c.value === value
          return (
            <button
              key={c.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(c.value)}
              className={cn(
                'min-h-12 rounded-lg border-2 px-3 py-2 text-left text-sm font-semibold transition-all duration-200',
                'focus-visible:ring-ring/50 focus-visible:ring-[3px] focus-visible:outline-none',
                selected
                  ? 'border-primary bg-primary text-primary-foreground shadow-md'
                  : 'bg-card hover:border-accent border-border hover:-translate-y-0.5 hover:shadow-sm',
              )}
            >
              {c.label}
              {c.hint && (
                <span
                  className={cn(
                    'block text-xs font-normal',
                    selected ? 'text-primary-foreground/80' : 'text-muted-foreground',
                  )}
                >
                  {c.hint}
                </span>
              )}
            </button>
          )
        })}
      </div>
    </fieldset>
  )
}

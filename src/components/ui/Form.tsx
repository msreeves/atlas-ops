import type { InputHTMLAttributes, ReactNode } from 'react'
import { cn } from '@/lib/cn'

type SwitchFieldProps = {
  label: string
  description?: string
  checked: boolean
  onCheckedChange: (checked: boolean) => void
  disabled?: boolean
  id?: string
}

export function SwitchField({
  label,
  description,
  checked,
  onCheckedChange,
  disabled = false,
  id,
}: SwitchFieldProps) {
  const switchId = id ?? label.toLowerCase().replace(/\s+/g, '-')

  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <label
          htmlFor={switchId}
          className="text-sm font-medium text-[var(--color-ink)]"
        >
          {label}
        </label>
        {description ? (
          <p className="mt-0.5 text-xs text-[var(--color-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        id={switchId}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        className={cn(
          'relative h-6 w-11 shrink-0 rounded-full transition-colors',
          checked ? 'bg-brand-600' : 'bg-[var(--color-border)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
          disabled && 'cursor-not-allowed opacity-50',
        )}
      >
        <span
          className={cn(
            'absolute top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform',
            checked ? 'left-5' : 'left-0.5',
          )}
        />
      </button>
    </div>
  )
}

type FormSectionProps = {
  title: string
  description?: string
  children: ReactNode
  className?: string
}

export function FormSection({
  title,
  description,
  children,
  className,
}: FormSectionProps) {
  return (
    <section className={cn('space-y-4', className)}>
      <div>
        <h3 className="text-base font-semibold text-[var(--color-ink)]">
          {title}
        </h3>
        {description ? (
          <p className="mt-1 text-sm text-[var(--color-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <div className="space-y-4">{children}</div>
    </section>
  )
}

type FormActionsProps = {
  children: ReactNode
  className?: string
}

export function FormActions({ children, className }: FormActionsProps) {
  return (
    <div
      className={cn(
        'flex flex-wrap items-center justify-end gap-2 border-t border-[var(--color-border)] pt-4',
        className,
      )}
    >
      {children}
    </div>
  )
}

type RadioCardProps = {
  name: string
  value: string
  checked: boolean
  label: string
  description?: string
  onChange: (value: string) => void
} & Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'onChange' | 'value'>

export function RadioCard({
  name,
  value,
  checked,
  label,
  description,
  onChange,
  className,
  ...props
}: RadioCardProps) {
  return (
    <label
      className={cn(
        'flex cursor-pointer gap-3 rounded-lg border p-3 transition-colors',
        checked
          ? 'border-brand-500 bg-brand-50/60 dark:bg-brand-700/10'
          : 'border-[var(--color-border)] hover:border-brand-500/40',
        className,
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={() => onChange(value)}
        className="mt-1"
        {...props}
      />
      <span className="min-w-0">
        <span className="block text-sm font-medium text-[var(--color-ink)]">
          {label}
        </span>
        {description ? (
          <span className="mt-0.5 block text-xs text-[var(--color-ink-muted)]">
            {description}
          </span>
        ) : null}
      </span>
    </label>
  )
}

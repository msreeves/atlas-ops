import type { InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from 'react'
import { cn } from '@/lib/cn'

type FieldProps = {
  label: string
  error?: string
  hint?: string
}

export function FieldInput({
  label,
  error,
  hint,
  id,
  className,
  ...props
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  const inputId = id ?? props.name
  return (
    <label className="block space-y-1.5" htmlFor={inputId}>
      <span className="text-sm font-medium text-[var(--color-ink)]">{label}</span>
      <input
        id={inputId}
        className={cn(
          'h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 text-sm text-[var(--color-ink)]',
          'placeholder:text-[var(--color-ink-muted)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
          error && 'border-rose-500 focus-visible:ring-rose-500',
          className,
        )}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
        {...props}
      />
      {hint && !error ? (
        <span id={`${inputId}-hint`} className="block text-xs text-[var(--color-ink-muted)]">
          {hint}
        </span>
      ) : null}
      {error ? (
        <span id={`${inputId}-error`} className="block text-xs text-rose-600 dark:text-rose-400">
          {error}
        </span>
      ) : null}
    </label>
  )
}

export function FieldTextarea({
  label,
  error,
  id,
  className,
  ...props
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  const inputId = id ?? props.name
  return (
    <label className="block space-y-1.5" htmlFor={inputId}>
      <span className="text-sm font-medium text-[var(--color-ink)]">{label}</span>
      <textarea
        id={inputId}
        className={cn(
          'min-h-24 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 py-2 text-sm text-[var(--color-ink)]',
          'placeholder:text-[var(--color-ink-muted)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
          error && 'border-rose-500 focus-visible:ring-rose-500',
          className,
        )}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      />
      {error ? (
        <span id={`${inputId}-error`} className="block text-xs text-rose-600 dark:text-rose-400">
          {error}
        </span>
      ) : null}
    </label>
  )
}

export function FieldSelect({
  label,
  error,
  id,
  className,
  children,
  ...props
}: FieldProps & SelectHTMLAttributes<HTMLSelectElement>) {
  const inputId = id ?? props.name
  return (
    <label className="block space-y-1.5" htmlFor={inputId}>
      <span className="text-sm font-medium text-[var(--color-ink)]">{label}</span>
      <select
        id={inputId}
        className={cn(
          'h-10 w-full rounded-md border border-[var(--color-border)] bg-[var(--color-surface-elevated)] px-3 text-sm text-[var(--color-ink)]',
          'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500',
          error && 'border-rose-500 focus-visible:ring-rose-500',
          className,
        )}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? `${inputId}-error` : undefined}
        {...props}
      >
        {children}
      </select>
      {error ? (
        <span id={`${inputId}-error`} className="block text-xs text-rose-600 dark:text-rose-400">
          {error}
        </span>
      ) : null}
    </label>
  )
}

import { Button } from '@/components/ui/Button'
import { Card, CardHeader } from '@/components/ui/Card'
import { SwitchField } from '@/components/ui/Form'
import {
  PERMISSION_KEYS,
  PERMISSION_LABELS,
  type PermissionKey,
} from '@/features/team/types'
import { cn } from '@/lib/cn'

type PermissionMatrixProps = {
  value: PermissionKey[]
  editable?: boolean
  saving?: boolean
  onChange?: (next: PermissionKey[]) => void
  onSave?: () => void
}

export function PermissionMatrix({
  value,
  editable = false,
  saving = false,
  onChange,
  onSave,
}: PermissionMatrixProps) {
  const enabled = new Set(value)

  const toggle = (key: PermissionKey) => {
    if (!editable || !onChange) return
    const next = new Set(enabled)
    if (next.has(key)) next.delete(key)
    else next.add(key)
    onChange([...PERMISSION_KEYS].filter((item) => next.has(item)))
  }

  return (
    <Card className="h-full" hover animate>
      <CardHeader
        title="Permissions"
        description={
          editable
            ? 'Toggle access for this member, then save'
            : 'Effective access for this member'
        }
        action={
          editable && onSave ? (
            <Button type="button" size="sm" disabled={saving} onClick={onSave}>
              {saving ? 'Saving…' : 'Save'}
            </Button>
          ) : null
        }
      />
      <ul className="divide-y divide-[var(--color-border)] rounded-md border border-[var(--color-border)]">
        {PERMISSION_KEYS.map((key) => {
          const checked = enabled.has(key)
          return (
            <li key={key} className="px-3 py-2.5">
              {editable ? (
                <SwitchField
                  label={PERMISSION_LABELS[key]}
                  description={key}
                  checked={checked}
                  onCheckedChange={() => toggle(key)}
                />
              ) : (
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-[var(--color-ink)]">
                      {PERMISSION_LABELS[key]}
                    </p>
                    <p className="text-xs text-[var(--color-ink-muted)]">{key}</p>
                  </div>
                  <span
                    className={cn(
                      'rounded-md px-2 py-0.5 text-xs font-medium',
                      checked
                        ? 'bg-emerald-50 text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-300'
                        : 'bg-[var(--color-surface)] text-[var(--color-ink-muted)]',
                    )}
                  >
                    {checked ? 'Allowed' : 'Denied'}
                  </span>
                </div>
              )}
            </li>
          )
        })}
      </ul>
    </Card>
  )
}

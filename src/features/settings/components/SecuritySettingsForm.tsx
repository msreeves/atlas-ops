import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/Button'
import { FieldInput } from '@/components/ui/Field'
import { FormActions, FormSection, SwitchField } from '@/components/ui/Form'
import {
  securityFormSchema,
  type SecurityFormValues,
} from '@/features/settings/schema'
import { useSettingsStore } from '@/features/settings/store/settings-store'

export function SecuritySettingsForm() {
  const security = useSettingsStore((s) => s.security)
  const setSecurity = useSettingsStore((s) => s.setSecurity)
  const [saved, setSaved] = useState(false)
  const [passwordSaved, setPasswordSaved] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<SecurityFormValues>({
    resolver: zodResolver(securityFormSchema),
    defaultValues: {
      sessionTimeoutMinutes: security.sessionTimeoutMinutes,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    },
  })

  useEffect(() => {
    reset({
      sessionTimeoutMinutes: security.sessionTimeoutMinutes,
      currentPassword: '',
      newPassword: '',
      confirmPassword: '',
    })
  }, [security.sessionTimeoutMinutes, reset])

  return (
    <form
      className="space-y-8"
      onSubmit={handleSubmit((values) => {
        setSecurity({
          sessionTimeoutMinutes: values.sessionTimeoutMinutes,
        })
        const changedPassword = Boolean(values.newPassword)
        setSaved(true)
        setPasswordSaved(changedPassword)
        reset({
          sessionTimeoutMinutes: values.sessionTimeoutMinutes,
          currentPassword: '',
          newPassword: '',
          confirmPassword: '',
        })
        window.setTimeout(() => {
          setSaved(false)
          setPasswordSaved(false)
        }, 2200)
      })}
    >
      <FormSection
        title="Account security"
        description="Mock controls for 2FA, sessions, and password updates."
      >
        <div className="space-y-4 rounded-lg border border-[var(--color-border)] p-4">
          <SwitchField
            label="Two-factor authentication"
            description="Require a second factor at sign-in"
            checked={security.twoFactorEnabled}
            onCheckedChange={(twoFactorEnabled) =>
              setSecurity({ twoFactorEnabled })
            }
          />
          <SwitchField
            label="Login alerts"
            description="Email me about new browser sessions"
            checked={security.loginAlerts}
            onCheckedChange={(loginAlerts) => setSecurity({ loginAlerts })}
          />
        </div>

        <FieldInput
          label="Session timeout (minutes)"
          type="number"
          min={5}
          max={240}
          error={errors.sessionTimeoutMinutes?.message}
          {...register('sessionTimeoutMinutes', { valueAsNumber: true })}
        />
      </FormSection>

      <FormSection
        title="Change password"
        description="Leave blank to keep the current password. Mock only — nothing is sent."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldInput
            label="Current password"
            type="password"
            autoComplete="current-password"
            error={errors.currentPassword?.message}
            {...register('currentPassword')}
          />
          <div className="hidden sm:block" />
          <FieldInput
            label="New password"
            type="password"
            autoComplete="new-password"
            error={errors.newPassword?.message}
            {...register('newPassword')}
          />
          <FieldInput
            label="Confirm new password"
            type="password"
            autoComplete="new-password"
            error={errors.confirmPassword?.message}
            {...register('confirmPassword')}
          />
        </div>
      </FormSection>

      <FormActions>
        {saved ? (
          <span className="mr-auto text-sm text-emerald-600 dark:text-emerald-400">
            {passwordSaved
              ? 'Security settings saved (password change is demo-only and was not stored)'
              : 'Security settings saved'}
          </span>
        ) : null}
        <Button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Saving…' : 'Save security'}
        </Button>
      </FormActions>
    </form>
  )
}

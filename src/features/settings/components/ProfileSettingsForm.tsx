import { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/Button'
import { FieldInput, FieldTextarea } from '@/components/ui/Field'
import { FormActions, FormSection } from '@/components/ui/Form'
import {
  profileFormSchema,
  type ProfileFormValues,
} from '@/features/settings/schema'
import { useSettingsStore } from '@/features/settings/store/settings-store'

export function ProfileSettingsForm() {
  const profile = useSettingsStore((s) => s.profile)
  const setProfile = useSettingsStore((s) => s.setProfile)
  const [saved, setSaved] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isDirty, isSubmitting },
  } = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: profile,
  })

  useEffect(() => {
    reset(profile)
  }, [profile, reset])

  return (
    <form
      className="space-y-4"
      onSubmit={handleSubmit((values) => {
        setProfile(values)
        setSaved(true)
        window.setTimeout(() => setSaved(false), 2000)
      })}
    >
      <FormSection
        title="Profile"
        description="These details appear across the workspace and team directory."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldInput
            label="Full name"
            error={errors.name?.message}
            {...register('name')}
          />
          <FieldInput
            label="Email"
            type="email"
            error={errors.email?.message}
            {...register('email')}
          />
          <FieldInput
            label="Job title"
            error={errors.title?.message}
            {...register('title')}
          />
          <FieldInput
            label="Company"
            error={errors.company?.message}
            {...register('company')}
          />
        </div>
        <FieldTextarea
          label="Bio"
          error={errors.bio?.message}
          {...register('bio')}
        />
      </FormSection>

      <FormActions>
        {saved ? (
          <span className="mr-auto text-sm text-emerald-600 dark:text-emerald-400">
            Profile saved
          </span>
        ) : null}
        <Button
          type="button"
          variant="secondary"
          disabled={!isDirty}
          onClick={() => reset(profile)}
        >
          Reset
        </Button>
        <Button type="submit" disabled={!isDirty || isSubmitting}>
          {isSubmitting ? 'Saving…' : 'Save profile'}
        </Button>
      </FormActions>
    </form>
  )
}

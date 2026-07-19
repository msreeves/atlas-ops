import { z } from 'zod'

export const profileFormSchema = z.object({
  name: z.string().trim().min(2, 'Name is required').max(80),
  email: z.string().trim().email('Enter a valid email'),
  title: z.string().trim().min(2, 'Title is required').max(80),
  company: z.string().trim().min(2, 'Company is required').max(80),
  bio: z.string().trim().max(280, 'Bio must be 280 characters or fewer'),
})

export type ProfileFormValues = z.infer<typeof profileFormSchema>

export const securityFormSchema = z.object({
  sessionTimeoutMinutes: z
    .number({ error: 'Enter a session timeout' })
    .min(5, 'Minimum 5 minutes')
    .max(240, 'Maximum 240 minutes'),
  currentPassword: z.string().optional(),
  newPassword: z.string().optional(),
  confirmPassword: z.string().optional(),
}).superRefine((values, ctx) => {
  const changing =
    Boolean(values.newPassword) ||
    Boolean(values.confirmPassword) ||
    Boolean(values.currentPassword)

  if (!changing) return

  if (!values.currentPassword || values.currentPassword.length < 8) {
    ctx.addIssue({
      code: 'custom',
      path: ['currentPassword'],
      message: 'Current password is required (min 8 characters)',
    })
  }
  if (!values.newPassword || values.newPassword.length < 8) {
    ctx.addIssue({
      code: 'custom',
      path: ['newPassword'],
      message: 'New password must be at least 8 characters',
    })
  }
  if (values.newPassword !== values.confirmPassword) {
    ctx.addIssue({
      code: 'custom',
      path: ['confirmPassword'],
      message: 'Passwords do not match',
    })
  }
})

export type SecurityFormValues = z.infer<typeof securityFormSchema>

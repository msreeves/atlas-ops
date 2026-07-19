import { z } from 'zod'
import { PROJECT_PRIORITIES, PROJECT_STATUSES } from '@/features/projects/types'

export const projectFormSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, 'Name must be at least 2 characters')
    .max(80, 'Name must be 80 characters or fewer'),
  description: z
    .string()
    .trim()
    .min(10, 'Description must be at least 10 characters')
    .max(500, 'Description must be 500 characters or fewer'),
  status: z.enum(PROJECT_STATUSES),
  priority: z.enum(PROJECT_PRIORITIES),
  dueDate: z
    .string()
    .min(1, 'Due date is required')
    .refine((value) => !Number.isNaN(Date.parse(value)), 'Enter a valid date'),
  owner: z
    .string()
    .trim()
    .min(2, 'Owner is required')
    .max(60, 'Owner must be 60 characters or fewer'),
})

export type ProjectFormValues = z.infer<typeof projectFormSchema>

import { useEffect } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Button } from '@/components/ui/Button'
import { FieldInput, FieldSelect, FieldTextarea } from '@/components/ui/Field'
import { Modal } from '@/components/ui/Modal'
import {
  projectFormSchema,
  type ProjectFormValues,
} from '@/features/projects/schema'
import {
  PRIORITY_LABELS,
  PROJECT_PRIORITIES,
  PROJECT_STATUSES,
  STATUS_LABELS,
  type Project,
} from '@/features/projects/types'

type ProjectFormModalProps = {
  open: boolean
  mode: 'create' | 'edit'
  initialProject?: Project | null
  submitting?: boolean
  onClose: () => void
  onSubmit: (values: ProjectFormValues) => Promise<void> | void
}

const emptyValues: ProjectFormValues = {
  name: '',
  description: '',
  status: 'planned',
  priority: 'medium',
  dueDate: '',
  owner: '',
}

export function ProjectFormModal({
  open,
  mode,
  initialProject,
  submitting = false,
  onClose,
  onSubmit,
}: ProjectFormModalProps) {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ProjectFormValues>({
    resolver: zodResolver(projectFormSchema),
    defaultValues: emptyValues,
  })

  useEffect(() => {
    if (!open) return
    if (mode === 'edit' && initialProject) {
      reset({
        name: initialProject.name,
        description: initialProject.description,
        status: initialProject.status,
        priority: initialProject.priority,
        dueDate: initialProject.dueDate,
        owner: initialProject.owner,
      })
      return
    }
    reset({
      ...emptyValues,
      dueDate: new Date().toISOString().slice(0, 10),
    })
  }, [open, mode, initialProject, reset])

  return (
    <Modal
      open={open}
      onClose={onClose}
      title={mode === 'create' ? 'New project' : 'Edit project'}
      description={
        mode === 'create'
          ? 'Add a tracked project to the workspace.'
          : 'Update project details, status, and schedule.'
      }
    >
      <form
        className="space-y-4"
        onSubmit={handleSubmit(async (values) => {
          await onSubmit(values)
        })}
      >
        <FieldInput
          label="Name"
          error={errors.name?.message}
          {...register('name')}
        />
        <FieldTextarea
          label="Description"
          error={errors.description?.message}
          {...register('description')}
        />
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldSelect
            label="Status"
            error={errors.status?.message}
            {...register('status')}
          >
            {PROJECT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {STATUS_LABELS[status]}
              </option>
            ))}
          </FieldSelect>
          <FieldSelect
            label="Priority"
            error={errors.priority?.message}
            {...register('priority')}
          >
            {PROJECT_PRIORITIES.map((priority) => (
              <option key={priority} value={priority}>
                {PRIORITY_LABELS[priority]}
              </option>
            ))}
          </FieldSelect>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          <FieldInput
            label="Due date"
            type="date"
            error={errors.dueDate?.message}
            {...register('dueDate')}
          />
          <FieldInput
            label="Owner"
            error={errors.owner?.message}
            {...register('owner')}
          />
        </div>
        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={submitting}>
            {submitting
              ? 'Saving…'
              : mode === 'create'
                ? 'Create project'
                : 'Save changes'}
          </Button>
        </div>
      </form>
    </Modal>
  )
}

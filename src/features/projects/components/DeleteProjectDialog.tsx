import { Button } from '@/components/ui/Button'
import { Modal } from '@/components/ui/Modal'

type DeleteProjectDialogProps = {
  open: boolean
  projectName?: string
  submitting?: boolean
  onClose: () => void
  onConfirm: () => Promise<void> | void
}

export function DeleteProjectDialog({
  open,
  projectName,
  submitting = false,
  onClose,
  onConfirm,
}: DeleteProjectDialogProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Delete project"
      description="This removes the project from the mock workspace. It cannot be undone in this session."
    >
      <p className="text-sm text-[var(--color-ink)]">
        Delete{' '}
        <span className="font-semibold">{projectName ?? 'this project'}</span>?
      </p>
      <div className="mt-5 flex justify-end gap-2">
        <Button type="button" variant="secondary" onClick={onClose}>
          Cancel
        </Button>
        <Button
          type="button"
          className="bg-rose-600 hover:bg-rose-700 focus-visible:ring-rose-500"
          disabled={submitting}
          onClick={() => void onConfirm()}
        >
          {submitting ? 'Deleting…' : 'Delete'}
        </Button>
      </div>
    </Modal>
  )
}

import { useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { useDocumentTitle } from '@/lib/use-document-title'

export function NotFoundPage() {
  useDocumentTitle('Page not found')
  const navigate = useNavigate()

  return (
    <div className="flex min-h-[50vh] items-center justify-center">
      <Card className="w-full max-w-md" animate>
        <p className="text-sm font-medium text-brand-600 dark:text-brand-100">
          404
        </p>
        <h2 className="mt-1 text-lg font-semibold text-[var(--color-ink)]">
          Page not found
        </h2>
        <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
          That URL does not match a route in this dashboard. Check the address
          or return to a known section.
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" onClick={() => navigate('/')}>
            Dashboard
          </Button>
          <Button
            type="button"
            variant="secondary"
            onClick={() => navigate('/projects')}
          >
            Projects
          </Button>
        </div>
      </Card>
    </div>
  )
}

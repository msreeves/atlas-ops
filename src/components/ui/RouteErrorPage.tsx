import { Link, useNavigate } from 'react-router-dom'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'
import { isRouteErrorResponse, useRouteError } from 'react-router-dom'

/** Router `errorElement` for unexpected load/render failures. */
export function RouteErrorPage() {
  const error = useRouteError()
  const navigate = useNavigate()

  let title = 'Something went wrong'
  let detail = 'An unexpected error occurred while loading this page.'

  if (isRouteErrorResponse(error)) {
    title = error.status === 404 ? 'Page not found' : `Error ${error.status}`
    detail =
      typeof error.data === 'string' && error.data
        ? error.data
        : error.statusText || detail
  } else if (error instanceof Error) {
    detail = error.message
  }

  return (
    <div className="flex min-h-full items-center justify-center p-6">
      <Card className="w-full max-w-md" animate>
        <h1 className="text-lg font-semibold text-[var(--color-ink)]">{title}</h1>
        <p className="mt-2 text-sm text-[var(--color-ink-muted)]">{detail}</p>
        <div className="mt-4 flex flex-wrap gap-2">
          <Button type="button" onClick={() => window.location.reload()}>
            Reload
          </Button>
          <Button type="button" variant="secondary" onClick={() => navigate('/')}>
            Back to dashboard
          </Button>
        </div>
        <p className="mt-3 text-xs text-[var(--color-ink-muted)]">
          Or go to{' '}
          <Link className="underline hover:text-[var(--color-ink)]" to="/projects">
            Projects
          </Link>
          .
        </p>
      </Card>
    </div>
  )
}

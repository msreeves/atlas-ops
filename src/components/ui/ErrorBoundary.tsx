import { Component, type ErrorInfo, type ReactNode } from 'react'
import { Button } from '@/components/ui/Button'
import { Card } from '@/components/ui/Card'

type ErrorBoundaryProps = {
  children: ReactNode
  /** Optional label for logging / support. */
  name?: string
}

type ErrorBoundaryState = {
  error: Error | null
}

/** Catches render errors so a single failure does not blank the whole app. */
export class ErrorBoundary extends Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null }

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error(`[ErrorBoundary${this.props.name ? `:${this.props.name}` : ''}]`, error, info.componentStack)
  }

  private reset = () => {
    this.setState({ error: null })
  }

  render() {
    if (!this.state.error) return this.props.children

    return (
      <div className="flex min-h-full items-center justify-center p-6">
        <Card className="w-full max-w-md" animate>
          <h2 className="text-lg font-semibold text-[var(--color-ink)]">
            Something went wrong
          </h2>
          <p className="mt-2 text-sm text-[var(--color-ink-muted)]">
            An unexpected error stopped this view from rendering. You can try
            again or reload the page.
          </p>
          <p className="mt-3 rounded-md bg-[var(--color-surface)] p-3 font-mono text-xs text-[var(--color-ink-muted)]">
            {this.state.error.message || 'Unknown error'}
          </p>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button type="button" onClick={this.reset}>
              Try again
            </Button>
            <Button
              type="button"
              variant="secondary"
              onClick={() => {
                window.location.assign('/')
              }}
            >
              Go to dashboard
            </Button>
          </div>
        </Card>
      </div>
    )
  }
}

import { type ComponentType, Suspense, lazy, type ReactNode } from 'react'
import { Card } from '@/components/ui/Card'

function withSuspense(node: ReactNode) {
  return (
    <Suspense
      fallback={
        <Card
          status="loading"
          skeletonClassName="min-h-[16rem]"
          className="m-6"
          aria-label="Loading page"
        />
      }
    >
      {node}
    </Suspense>
  )
}

/** Lazy-load a page component with a shared loading card. */
export function lazyRoute(factory: () => Promise<{ default: ComponentType }>) {
  const Component = lazy(factory)
  return function LazyRoute() {
    return withSuspense(<Component />)
  }
}

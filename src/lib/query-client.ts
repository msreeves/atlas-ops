import { MutationCache, QueryClient } from '@tanstack/react-query'
import { toast } from '@/stores/toast-store'

function mutationErrorMessage(error: unknown): string {
  if (error instanceof Error && error.message) return error.message
  return 'Something went wrong. Please try again.'
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
  mutationCache: new MutationCache({
    onError: (error, _variables, _context, mutation) => {
      // Skip when the mutation defines its own onError (avoids duplicate toasts).
      if (mutation.options.onError) return
      toast(mutationErrorMessage(error), 'error')
    },
  }),
})

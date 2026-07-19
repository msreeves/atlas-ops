import { useEffect } from 'react'
import { APP_NAME } from '@/config/brand'

/** Keeps the browser tab title in sync with the current view.
 *  Pass `null` to skip (when a nested route owns the title). */
export function useDocumentTitle(title?: string | null) {
  useEffect(() => {
    if (title === null) return

    const previous = document.title
    document.title = title?.trim()
      ? `${title.trim()} · ${APP_NAME}`
      : APP_NAME
    return () => {
      document.title = previous
    }
  }, [title])
}

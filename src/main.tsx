import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { AppProviders } from '@/app/providers'
import { initAppearance } from '@/features/settings/appearance-sync'
import { initTheme } from '@/stores/theme-store'
import './index.css'

initTheme()
initAppearance()

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Root element #root was not found in the document.')
}

createRoot(rootElement).render(
  <StrictMode>
    <AppProviders />
  </StrictMode>,
)

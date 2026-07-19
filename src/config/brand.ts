/** Locked product naming — portfolio-first (Atlas Ops). */
export const APP_NAME = 'Atlas Ops'
export const APP_SLUG = 'atlas-ops'
export const APP_VERSION = '1.0.0'

/** Sidebar brand lines. */
export const APP_SIDEBAR_TITLE = 'Atlas Ops'
export const APP_SIDEBAR_SUBTITLE = 'Delivery workspace'

export const APP_DESCRIPTION =
  'Ops dashboard for AI delivery teams — projects, kanban, team permissions, and run analytics — built as a production-minded React SPA.'

export const APP_META_DESCRIPTION =
  'Atlas Ops — project ops dashboard with kanban, team, analytics, and settings. Built with React, TypeScript, and Vite.'

export const APP_STACK =
  'React, TypeScript, Vite, Tailwind, TanStack Query, Zustand'

/** Portfolio demo chrome — visible on shipped demo builds. */
export const APP_DEMO_DISCLAIMER =
  'Portfolio demo — mock data only. Changes reset when you refresh.'

/** Featured case-study bullets (portfolio card). */
export const APP_FEATURE_BULLETS = [
  'Project CRUD with list and drag-and-drop kanban',
  'Team roles, permissions, and activity feeds',
  'Analytics charts, theme/settings, and production polish (a11y, ErrorBoundary, lazy routes)',
] as const

/** localStorage prefix (rename-safe before first public ship). */
export const APP_STORAGE_PREFIX = 'atlas-ops'

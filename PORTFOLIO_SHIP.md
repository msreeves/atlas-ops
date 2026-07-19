# Portfolio ship — locked decisions (Phase 0)

**Status:** Phase 4 complete · next = Phase 5 (Hostinger — Owner)

Do not re-litigate Phase 0 without an explicit owner change.

## Why this name

**Atlas Ops** leads with product/engineering signal (ops workspace). AI is the **domain** in the summary and demo data (tokens, RAG, prompts), not the title — better for a recruiter portfolio than “AI Project Dashboard.”

## Brand / copy

| Field | Value |
|-------|--------|
| **Title** | Atlas Ops |
| **Stack** | React, TypeScript, Vite, Tailwind, TanStack Query, Zustand |
| **Summary** | Ops dashboard for AI delivery teams — projects, kanban, team permissions, and run analytics — built as a production-minded React SPA. |
| **Featured bullets** | Project CRUD with list and drag-and-drop kanban · Team roles, permissions, and activity feeds · Analytics charts, theme/settings, and production polish (a11y, ErrorBoundary, lazy routes) |

## Paths & naming

| Role | Path / name |
|------|-------------|
| **Slug** | `atlas-ops` |
| **Source (dev)** | `sites/portfolio/apps/atlas-ops/` |
| **Shipped demo (portfolio)** | `sites/portfolio/projects/atlas-ops/` |
| **Vite `base` (Phase 1)** | `/sites/portfolio/projects/atlas-ops/` |
| **Local URL** | `http://127.0.0.1:8888/sites/portfolio/projects/atlas-ops/` |
| **GitHub repo (new, public)** | `https://github.com/msreeves/atlas-ops` |
| **UI brand source** | `src/config/brand.ts` |

## Portfolio placement

- **Featured** — `cms_msr_case_study_cards()` lead card (Phase 2)
- **Localhost hub** — `sites/portfolio/projects/atlas-ops.json` (`hub: true`, `archive: false`)
- **Convention** — `sites/portfolio/projects/README.md` + `sites/portfolio/apps/README.md`
- Note: “Atlas Ops” ≠ “Atlas Briefing”

## Phase checklist

1. [x] Phase 1 — Vite base + build + copy `dist/` to ship path + smoke local URL  
   - Command: `npm run ship:portfolio`  
   - Shipped: `sites/portfolio/projects/atlas-ops/` (+ SPA `.htaccess`)  
   - Smoke: start MAMP → `http://127.0.0.1:8888/sites/portfolio/projects/atlas-ops/`
2. [x] Phase 2 — Featured case-study card + thumb + view/code URLs  
   - Lead card in `cms_msr_case_study_cards()` (`featured: true`)  
   - Thumb: `sites/portfolio/media/images/case-studies/atlas-ops.png`  
   - Live: `./projects/atlas-ops/` · GitHub: `https://github.com/msreeves/atlas-ops`  
   - Atlas Briefing demoted to non-lead
3. [x] Phase 3 — Favicon, demo disclaimer, version `1.0.0`
4. [x] Phase 4 — Create/push public GitHub repo + README + `code_url`
5. [ ] Phase 5 — Hostinger production (Owner-complete)

## Explicitly out of scope

Real backend/auth · Next/SSR rewrite · New product features · Comic / unrelated projects

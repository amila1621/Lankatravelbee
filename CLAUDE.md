# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Repository Structure

This is a full-stack travel/tourism website with two separate applications in one repo:

- **`travel-bee-nextjs/`** — Next.js 15 frontend (React 19, TypeScript, Tailwind CSS)
- **Root (`/`)** — Flask backend (Python) with PostgreSQL database

## Commands

All frontend commands must be run from within `travel-bee-nextjs/`:

```bash
cd travel-bee-nextjs
npm run dev      # Development server on localhost:3000
npm run build    # Production build
npm start        # Start production server
npm run lint     # Run ESLint
```

There is **no test suite** configured for either the frontend or backend.

To run the Flask backend:
```bash
python run.py    # or: flask run --port 5001
```

## Frontend Architecture (`travel-bee-nextjs/src/`)

### Routing
Uses Next.js App Router. Pages live in `src/app/`. Dynamic routes use `[slug]` pattern (e.g., `tour/[slug]/`, `special-excursion/[slug]/`).

### Data Fetching
API calls go through a service layer in `src/lib/`:
- `lib/api.ts` — Axios instance configured from `NEXT_PUBLIC_API_BASE_URL`
- `lib/tour.ts`, `lib/blog.ts`, `lib/car.ts`, `lib/vehicle.ts`, `lib/specialExcursion.ts` — Domain-specific service classes

In development, Next.js rewrites `/api/*` → `http://localhost:5001/api/*` and `/static/*` → `http://localhost:5001/static/*`. In production both rewrite to `https://lankatravelbee.com`.

Custom hook `src/hooks/useApi.ts` wraps API calls with `{ data, isLoading, error, execute, setData }` state.

### Path Alias
`@/` maps to `src/`. Use it for all internal imports.

### Styling
Tailwind CSS with a custom brand palette defined in `tailwind.config.ts`:
- `primary`: `#5b8e2d` (green)
- `secondary`: `#dafb90` (light green)
- `accent`: `#282828` (dark gray)
- `border`: `#103616` (dark green)

### Forms
`react-hook-form` + `yup` for validation. Form components live in `src/components/forms/`.

### Key Utilities (`src/utils/`)
- `structuredData.ts` — schema.org JSON-LD generation for SEO
- `metadataService.ts` — Dynamic Next.js metadata generation
- `security.ts` + `csrf.ts` — CSRF and sanitization helpers
- `gtm.ts` — Google Tag Manager integration

### PWA
`next-pwa` is configured in `next.config.ts`. The service worker is **disabled in development**. Images are cached CacheFirst for 30 days; fonts for 1 year.

## Backend Architecture (Flask)

Entry point: `run.py`. App factory in `app/`. Database migrations managed with Flask-Migrate (see `migrations/`). Configuration in `config.py`.

## Environment Variables

Frontend (`travel-bee-nextjs/.env.local`):
- `NEXT_PUBLIC_API_BASE_URL` — API base URL

Backend (`.env` at repo root):
- `SECRET_KEY`, `DATABASE_URL`, `CSRF_SECRET_KEY`, `MAIL_*` settings

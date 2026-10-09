## Fix: P1-05 — Blog Post Page SSR Conversion
Date: 2026-06-05
Agent: frontend
Status: COMPLETED

### What Was Broken
`PostDetail.tsx` was a `'use client'` component that fetched blog post data via `useEffect`. This meant:
1. Google crawled an empty shell — no `<h1>`, no content, no dates — until JavaScript executed
2. All those `useState<null>` type annotations caused ~20 TypeScript `never` type errors
3. Article schema was computed client-side (only after JS ran)
4. `generateMetadata` in page.tsx used the slug to guess a title — not the real post title
5. OpenGraph tags (og:title, og:description, og:image) were wrong/missing in social shares

### What Was Done

**Created `src/components/common/ClientImage.tsx`**
Tiny `'use client'` wrapper for `<img>` that handles `onError` fallback.
`onError` is a browser event — the only part that needed client-side code.

**Rewrote `src/components/pages/blog/PostDetail.tsx`** as a Server Component
- Removed: `'use client'`, `useState`, `useEffect`, `useParams`, `React` import
- Added: `BlogPost` and `RelatedPost` TypeScript interfaces (exported)
- Now accepts `post: BlogPost` and `relatedPosts: RelatedPost[]` as props
- Article JSON-LD schema computed directly in the component (no client JS needed)
- All ~20 pre-existing `never` type errors eliminated by proper typing
- Uses `<ClientImage>` for images (the only client interaction needed)

**Rewrote `src/app/blog/[slug]/page.tsx`** — full SSR
- Fetches `post` and `relatedPosts` in **parallel** via `Promise.all` (server-side)
- `generateMetadata` now fetches the real post — returns actual `post.title`, `description` from stripped content, and `og:image` from `feature_image`
- Uses `notFound()` from `next/navigation` for missing posts (proper 404)
- BreadcrumbList schema uses real `post.title` instead of slug-derived guess
- Both fetches use `next: { revalidate: 3600 }` — ISR, revalidates hourly

### Files Changed
- `src/components/common/ClientImage.tsx` — CREATED
- `src/components/pages/blog/PostDetail.tsx` — full rewrite (server component)
- `src/app/blog/[slug]/page.tsx` — full rewrite (SSR data fetching)

### What Google Now Sees
Before: empty `<div>` shell, no content, no h1  
After: fully rendered HTML with h1, full article content, author byline, dates, Article schema, BreadcrumbList schema, correct og:title/og:description/og:image — all server-rendered on first request

### API Fetches
```
GET ${API_BASE}/blog/${slug}          → post data (revalidate 1hr)
GET ${API_BASE}/blogs?page=1&per_page=4 → related posts (revalidate 1hr)
```
Both run in parallel. If either fails, graceful fallback: post → notFound(), related → empty array.

### Sniper Checks
- [x] No 'use client' in PostDetail.tsx
- [x] No useState / useEffect / useParams in PostDetail.tsx
- [x] BlogPost and RelatedPost interfaces exported
- [x] ClientImage.tsx handles onError
- [x] page.tsx uses notFound() for missing posts
- [x] generateMetadata fetches real post title
- [x] og:image, og:title, og:description populated from real post data
- [x] BreadcrumbList uses post.title (not slug)
- [x] Zero new TS errors in changed files

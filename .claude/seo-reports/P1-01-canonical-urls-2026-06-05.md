## Fix: P1-01 — Canonical URLs (All Pages)
Date: 2026-06-05
Agent: seo-technical
Status: COMPLETED

### What Was Broken
The root layout (`src/app/layout.tsx` line 43) sets `alternates.canonical: "https://lankatravelbee.com"` as the default for all pages. Every page that did not override this inherited the homepage canonical — telling Google every page is a duplicate of the homepage.

### What Was Fixed
Added page-specific `alternates.canonical` to every page missing it. Also improved meta titles to keyword-first format.

### Files Changed
- `src/app/blog/page.tsx` — added canonical + improved title
- `src/app/about/page.tsx` — added canonical + improved title
- `src/app/contact/page.tsx` — added canonical + improved title
- `src/app/special-tours/page.tsx` — added canonical + improved title
- `src/app/special-tours/wellness/page.tsx` — added canonical + improved title
- `src/app/special-tours/podi-ride/page.tsx` — added canonical + improved title
- `src/app/special-tours/food-tour/page.tsx` — added canonical + improved title
- `src/app/tour-packages/economy/page.tsx` — added canonical + improved title
- `src/app/tour-packages/luxury/page.tsx` — added canonical + improved title
- `src/app/tour-packages/value/page.tsx` — added canonical + improved title
- `src/app/tour-packages/special/page.tsx` — added canonical + improved title
- `src/app/request-quote/page.tsx` — added full metadata export with canonical
- `src/app/blog/[slug]/page.tsx` — added dynamic canonical per slug
- `src/app/tour/[slug]/page.tsx` — added dynamic canonical per slug
- `src/app/special-excursion/[slug]/page.tsx` — added dynamic canonical per slug

### Already Had Canonical (no change needed)
- `src/app/car-rentals/page.tsx` — uses `generateSEOMetadata({ url: '...' })` ✅
- `src/app/tour-packages/page.tsx` — uses `generateSEOMetadata({ url: '...' })` ✅

### Sniper Checks
- [x] Each page has unique `alternates.canonical` pointing to its own URL
- [x] Root layout canonical unchanged (still homepage — correct as fallback)
- [x] No page points to homepage canonical anymore

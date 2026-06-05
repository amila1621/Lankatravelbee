## Fix: P1-07 — Thank-You Page Noindex
Date: 2026-06-05
Agent: frontend
Status: COMPLETED

### What Was Broken
`src/app/thank-you/page.tsx` had no metadata export. The root layout's default `robots: { index: true }` applied, meaning Google was indexing the thank-you confirmation page — a page with no search value that wastes crawl budget.

### What Was Fixed
Added `metadata` export with `robots: { index: false, follow: false }`.

### Files Changed
- `src/app/thank-you/page.tsx` — added Metadata import + noindex robots export

### Sniper Checks
- [x] `metadata.robots.index === false` on thank-you page
- [x] `metadata.robots.follow === false` on thank-you page
- [x] No canonical set (correct — noindexed pages should not have canonical)

## Fix: P3-01 — BreadcrumbList + Article Schema on Inner Pages
Date: 2026-06-05
Agent: seo-schema
Status: COMPLETED

### What Was Added

**BreadcrumbList schema — blog/[slug]/page.tsx (server-rendered)**
- Renders before `<BlogPost />` component
- Path: Home › Blog › Post Title
- Title derived from slug (hyphen-to-space + capitalise)

**BreadcrumbList schema — tour/[slug]/page.tsx (server-rendered)**
- Renders before `<TourDetail />` component
- Path: Home › Tour Packages › Tour Name

**Article schema — PostDetail.tsx (client-rendered, injected when post data loads)**
- `@type: Article` with `headline`, `description`, `image`, `datePublished`, `dateModified`
- `author`: Organization — "Lanka Travel Bee Editorial Team"
- `publisher`: `@id` reference to `#organization`
- `mainEntityOfPage`: full blog post URL
- Only rendered when `post !== null` (guards against loading state)
- All values go through `JSON.stringify()` (escapes special chars) + `</` escape

### Files Changed
- `travel-bee-nextjs/src/app/blog/[slug]/page.tsx` — BreadcrumbList script tag + improved title/desc
- `travel-bee-nextjs/src/app/tour/[slug]/page.tsx` — BreadcrumbList script tag + improved title/desc  
- `travel-bee-nextjs/src/components/pages/blog/PostDetail.tsx` — Article schema in render

### XSS Safety Note
- `blog/[slug]` and `tour/[slug]` pages: schema built from URL slug (server-controlled, not user input)
- `PostDetail.tsx`: post data from API goes through `JSON.stringify()` (escapes `"`, `<`, etc.) plus additional `</` → `<\/` escape

### Sniper Checks
- [x] BreadcrumbList in blog/[slug]/page.tsx
- [x] BreadcrumbList in tour/[slug]/page.tsx
- [x] Article schema in PostDetail.tsx
- [x] Article schema only renders when post !== null
- [x] Improved slug-based titles in both page.tsx files

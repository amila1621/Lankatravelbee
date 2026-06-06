## Fix: P3-03 — Image Sitemap
Date: 2026-06-05
Agent: seo-sitemap
Status: COMPLETED

### What Was Done

**Created `src/app/image-sitemap.xml/route.ts`**
A Next.js App Router route handler that generates a Google Image Sitemap XML at `/image-sitemap.xml`.

- Fetches tour images from `/api/tours` (dynamic, revalidates every 24 hours)
- Fetches blog feature images from `/api/blog` (dynamic, revalidates every 24 hours)
- Includes 7 static image entries (logo, tour packages, car rentals, special tours, destinations)
- Proper XML escaping via `escapeXml()` helper
- Returns `Content-Type: application/xml` with 24-hour cache headers
- Falls back to empty arrays if API calls fail (no build-time errors)

**Updated `src/app/sitemap.ts`**
- Added 7 destination pages (destinations/, sigiriya, ella, yala, galle, kandy, arugam-bay) to static routes

**Updated `src/app/robots.ts`**
- `sitemap` field changed from single string to array: `[sitemap.xml, image-sitemap.xml]`

### File Structure
```
src/app/image-sitemap.xml/
└── route.ts   ← Next.js Route Handler → serves /image-sitemap.xml
```

### XML Format
```xml
<urlset xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
  <url>
    <loc>https://lankatravelbee.com/tour/[slug]</loc>
    <image:image>
      <image:loc>https://lankatravelbee.com/static/uploads/[image]</image:loc>
      <image:title>[Tour Title]</image:title>
    </image:image>
  </url>
</urlset>
```

### Sniper Checks
- [x] route.ts created at correct path
- [x] escapeXml() prevents XML injection from API data
- [x] Static fallback entries for key pages
- [x] Cache-Control header set (24h)
- [x] Both API fetch failures handled gracefully
- [x] Destination pages added to sitemap.ts
- [x] robots.ts sitemap references /image-sitemap.xml

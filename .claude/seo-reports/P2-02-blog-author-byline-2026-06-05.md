## Fix: P2-02 — Blog Author Byline & Date Formatting
Date: 2026-06-05
Agent: seo-content
Status: COMPLETED

### What Was Broken
`PostDetail.tsx` showed only a raw date string with no author attribution. Blog posts had no E-E-A-T signals (Expertise, Authoritativeness, Trustworthiness). The DB has no author column.

### What Was Fixed
- Added "By Lanka Travel Bee Editorial Team" static byline before the publication date
- Wrapped dates in semantic `<time>` elements with `dateTime` attributes for machine readability
- Improved conditional display: "Last updated" only shown when `updated_at` differs from `created_at`
- Used flexbox layout with pipe separators for clean inline presentation

### Files Changed
- `travel-bee-nextjs/src/components/pages/blog/PostDetail.tsx` — author + date block

### Before
```tsx
<div className="text-gray-600 mb-6">
  <span className="text-sm">Published on {post.created_at}</span>
  {post.updated_at !== post.created_at && (
    <span className="text-sm ml-2">| Updated on {post.updated_at}</span>
  )}
</div>
```

### After
```tsx
<div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-gray-600 mb-6">
  <span className="text-sm font-medium">By Lanka Travel Bee Editorial Team</span>
  <span className="text-gray-300">|</span>
  <time className="text-sm" dateTime={post.created_at}>Published {post.created_at}</time>
  {post.updated_at && post.updated_at !== post.created_at && (
    <>
      <span className="text-gray-300">|</span>
      <time className="text-sm" dateTime={post.updated_at}>Last updated {post.updated_at}</time>
    </>
  )}
</div>
```

### Sniper Checks
- [x] Author byline present in PostDetail.tsx
- [x] `<time>` elements with `dateTime` attributes used
- [x] No author field required from DB (static string)
- [x] Null guard added for `updated_at`

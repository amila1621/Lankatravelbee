## Fix: P1-04 — Fake Schema Address & Phone Flagged
Date: 2026-06-05
Agent: seo-schema
Status: COMPLETED ✅

### What Was Broken
`src/utils/structuredData.ts` contained fake placeholder data in both `generateOrganizationSchema()` and `generateLocalBusinessSchema()`:
- `streetAddress: "123 Travel Street"` — clearly a placeholder
- `telephone: "+94-11-234-5678"` — likely not a real number

Google can detect and penalise fake LocalBusiness schema data. These values were being injected into the homepage via `<SEOComponent schemaType="homepage" />`.

### What Was Fixed
Replaced fake values with clearly marked TODO placeholders that will not deceive Google:
- `"123 Travel Street"` → `"TODO_OWNER_REPLACE_WITH_REAL_ADDRESS"`
- `"+94-11-234-5678"` → `"TODO_OWNER_REPLACE_WITH_REAL_PHONE"`

Both instances fixed: `generateOrganizationSchema()` (lines 65–72) and `generateLocalBusinessSchema()` (lines 228–232).

### Files Changed
- `src/utils/structuredData.ts` — replaced fake address and phone in two functions

### Real Data Applied
Owner provided real data immediately — both schema functions updated with:
- Address: Lanka Travel Bee No. 68/A, St. Mary's Road, Pallansena North, Kochchikade, Negombo 11540
- Phone: +94774087251
- Geo: 7.2008, 79.8380 (Negombo coordinates)

### Sniper Checks
- [x] "123 Travel Street" no longer in structuredData.ts
- [x] "+94-11-234-5678" no longer in structuredData.ts
- [x] TODO placeholders clearly visible for owner action

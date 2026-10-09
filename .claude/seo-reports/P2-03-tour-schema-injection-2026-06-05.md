## Fix: P2-03 — Tour Schema Injection + XSS Security
Date: 2026-06-05
Agent: seo-schema
Status: COMPLETED

### What Was Broken
1. `TourDetail.tsx` computed `schemaTour` and `schemaFAQ` variables (lines 238–239) but never rendered them into the HTML — schema was generated and immediately discarded.
2. Both `tourHelpers.ts` and `structuredData.ts` used bare `JSON.stringify()` which would output `</script>` verbatim if admin-entered content contained that string, allowing script injection.

### What Was Fixed
1. Injected `<script type="application/ld+json">` blocks at the top of `TourDetail.tsx` return JSX.
2. Added `safeJsonLd` utility to `tourHelpers.ts` — escapes `</` → `<\/` before returning schema strings.
3. Added `safeJsonLd` utility to `structuredData.ts` — replaced all 9 `JSON.stringify(schema, null, 2)` calls.

### Files Changed
- `travel-bee-nextjs/src/components/pages/tour/TourDetail.tsx` — schema injection
- `travel-bee-nextjs/src/utils/tourHelpers.ts` — safeJsonLd added
- `travel-bee-nextjs/src/utils/structuredData.ts` — safeJsonLd added, all return calls replaced

### Schema Injection in TourDetail.tsx
```tsx
return (
  <>
    {schemaTour && (
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaTour }} />
    )}
    {schemaFAQ && (
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: schemaFAQ }} />
    )}
    <div className="bg-gradient-to-r ...">
```

### safeJsonLd Utility
```typescript
const safeJsonLd = (obj: object): string =>
  JSON.stringify(obj).replace(/<\//g, '<\\/');
```

### Note on structuredData.ts Revert
The file was observed to have reverted (safeJsonLd removed) during the session — likely due to editor/git conflict. Re-applied and verified. Monitor this file.

### Sniper Checks
- [x] TourDetail.tsx renders schemaTour script tag
- [x] TourDetail.tsx renders schemaFAQ script tag
- [x] safeJsonLd defined in tourHelpers.ts
- [x] safeJsonLd defined in structuredData.ts
- [x] Zero bare `JSON.stringify(schema` calls in structuredData.ts
- [x] TourDetail already has 3 default FAQs (lines 71–84)

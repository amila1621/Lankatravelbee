# Content Quality Improvement Plan
**Site:** lankatravelbee.com  
**Current Score:** 50/100 (Content Quality category)  
**Target:** 75/100  
**Date:** 2026-06-06

---

## Priority Order

```
Week 1-2:  Fix tour card descriptions (fast, big coverage)
Week 3-4:  Publish first 2 blog posts (best time to visit + 10-day itinerary)
Month 2:   Deepen 3 destination pages (Sigiriya, Ella, Yala)
Month 2:   Update About page with founder name, reviews, credentials
Month 3+:  Consistent blog — 1 post/week, always with a tour CTA
```

---

## 1. Blog — Biggest Ranking Lever (+15 pts)

Zero ranking blog posts currently. Target topics with direct search volume and service tie-in:

| Article | Est. Monthly Searches | Service Tie-in |
|---|---|---|
| Best time to visit Sri Lanka | ~22,000 | All tours |
| Sri Lanka 10-day itinerary | ~12,000 | Tour packages |
| Sigiriya travel guide | ~8,000 | Destination page + tours |
| Ella Sri Lanka travel guide | ~9,000 | Destination page + tours |
| Yala National Park safari guide | ~6,000 | Wildlife tours |
| Sri Lanka honeymoon packages | ~5,000 | Honeymoon tours |
| Sri Lanka car hire with driver — what to know | ~3,000 | Car rental |
| Sri Lanka airport transfer from BIA | ~2,500 | Car rental / transfers |

### Post structure (each article)
- Length: 1,500–2,500 words
- Real photos from actual tours
- Day-by-day or section-by-section detail
- "Book this tour" or "Get a free quote" CTA at the end
- Internal links to 2–3 related tour pages
- FAQ section at the bottom (5+ Q&As — boosts FAQPage schema too)

### Cadence
- Minimum: 1 post per week
- Publish consistently — Google rewards frequency

---

## 2. Tour Card Descriptions — Quick Win (+5 pts)

Every tour card currently shows the same placeholder:
> *"Explore the beauty of Sri Lanka with this amazing tour package."*

This is duplicate content across 100+ pages. Each card needs a **unique 1–2 sentence description** with the key highlight and target audience.

### Examples

| Tour | Replace With |
|---|---|
| 9 Nights Family Adventure - Economy | "A 9-night family circuit from Negombo covering Sigiriya, Kandy, and the south coast — budget-friendly with kid-friendly pacing." |
| 6 Nights Romantic Honeymoon - Economy | "Intimate 6-night honeymoon covering Kandy, Ella, and Mirissa beach with private transfers throughout." |
| 2 Nights Waves & Wildlife - Luxury | "3-day coastal and safari adventure combining whale watching at Mirissa with Yala leopard safaris — ideal for a long weekend." |
| 15 Nights Sri Lanka Discovery - Value | "The full island loop: ancient cities, hill country tea estates, south coast beaches, and Yala wildlife over 15 nights." |
| 4 Nights Ultimate Sri Lanka - Luxury | "Four nights of premium Sri Lanka — Sigiriya, Kandy, and a luxury beach finish with private vehicles and handpicked hotels." |

### Where to fix
- Tour listing cards on `/tour-packages`, `/tour-packages/economy`, etc.
- Homepage "Popular Tour Packages" section
- Source: the `description` field on each tour in the database/API

---

## 3. About Page — E-E-A-T Signals (+5 pts)

Google's E-E-A-T (Experience, Expertise, Authoritativeness, Trust) is currently weak.

### What to add
- **Named founder** — "Founded by [Name] in 2020, a Negombo local with X years guiding experience." + photo
- **Team photo** — even a small team shot builds trust
- **Customer reviews** — quote 3–5 real Google/TripAdvisor reviews with reviewer names
- **Credentials** — Sri Lanka Tourism Development Authority (SLTDA) registration number if registered
- **Stats** — "500+ tours completed", "4.8★ average rating", "Travellers from 30+ countries"
- **Founded year** — "Serving travellers since 2020"

### File to edit
`src/components/pages/about/index.tsx`

---

## 4. Destination Pages — Add Depth (+5 pts)

Six destination pages exist (Sigiriya, Ella, Yala, Galle, Kandy, Arugam Bay). To compete in search each needs:

### Required sections per page
1. **Hero intro** — 150-word overview with primary keyword in first sentence
2. **Highlights** — 4–6 attractions with 100-word description each
3. **Practical info** — entry fees, opening hours, how to get there from Colombo/Negombo
4. **Best time to visit** — month-by-month or seasonal breakdown
5. **Tours that visit here** — linked list of your relevant tour packages
6. **FAQ section** — 4–5 common questions (e.g. "Is Sigiriya worth it?", "How long does it take?")

### Priority order (by search volume)
1. Ella (~9,000/mo)
2. Sigiriya (~8,000/mo)
3. Yala (~6,000/mo)
4. Kandy (~5,000/mo)
5. Galle (~4,000/mo)
6. Arugam Bay (~3,000/mo)

### Files to edit
`src/app/destinations/[destination]/page.tsx`

---

## 5. Tour Detail Pages — Richer Content

Many tour detail pages have templated or thin itinerary text. Best practice:

### What to add/improve
- **Day-by-day narrative** — not just bullets; 2–3 sentences per day describing the experience
- **"Why we recommend this tour"** — 1 paragraph, personal voice
- **Accommodation style** — even generic ("3-star beachfront hotel in Mirissa")
- **Seasonal notes** — "Best Nov–Apr for whale watching", "Avoid during school holidays for crowds"
- **Traveller type** — "Perfect for: couples, first-timers, wildlife lovers"

---

## 6. Homepage Tour Cards — Social Proof

The "Popular Tour Packages" section shows price tier symbols but no ratings or reviews. Consider adding:

- Star ratings (pulled from Google/TripAdvisor or fixed until reviews are collected)
- "Most popular" or "Best seller" badges on top 2–3 tours
- Number of bookings ("Booked 48 times this month")

---

## Estimated Impact

| Action | Effort | Content Score Impact |
|---|---|---|
| Blog: 8 posts published | High | +15 pts |
| Tour card descriptions | Medium | +5 pts |
| About page E-E-A-T | Low | +5 pts |
| Destination page depth | Medium | +5 pts |
| Tour detail page content | High | +5 pts |
| **Total potential** | | **+35 pts → 85/100** |

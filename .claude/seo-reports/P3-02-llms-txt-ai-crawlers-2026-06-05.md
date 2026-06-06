## Fix: P3-02 — llms.txt + AI Crawlers in robots.ts
Date: 2026-06-05
Agent: seo-geo
Status: COMPLETED

### What Was Done

**Created `public/llms.txt`**
An AI-readable site description following the emerging llms.txt standard (Answer.ai proposal).
Covers: company overview, services, destinations, key page URLs, destination guide URLs, and FAQ.
Purpose: helps AI assistants (ChatGPT, Claude, Perplexity, Gemini) answer questions about
Lanka Travel Bee accurately when users ask about Sri Lanka tours.

**Updated `src/app/robots.ts` — AI crawler rules**
Added explicit `allow: '/'` rules for all major AI crawlers:
- `GPTBot` — OpenAI web crawler (feeds ChatGPT)
- `ChatGPT-User` — ChatGPT browse mode
- `anthropic-ai` — Anthropic/Claude crawler
- `ClaudeBot` — Claude web search
- `PerplexityBot` — Perplexity AI
- `YouBot` — You.com AI search
- `Applebot` — Apple AI features (Siri, Spotlight)

Also updated `sitemap` field to array listing both `/sitemap.xml` and `/image-sitemap.xml`.

### Files Changed
- `travel-bee-nextjs/public/llms.txt` — CREATED
- `travel-bee-nextjs/src/app/robots.ts` — AI crawlers added, sitemap array updated

### Sniper Checks
- [x] llms.txt exists at public/llms.txt (will serve at /llms.txt)
- [x] llms.txt contains company info, services, destinations, key URLs
- [x] GPTBot, anthropic-ai, ClaudeBot, PerplexityBot in robots.ts
- [x] sitemap field is array with both sitemap.xml and image-sitemap.xml

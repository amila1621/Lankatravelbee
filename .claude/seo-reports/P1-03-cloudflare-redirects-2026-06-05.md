## Fix: P1-03 — Cloudflare HTTP→HTTPS + WWW→Root Redirects
Date: 2026-06-05
Agent: devops
Status: COMPLETED ✅

### What Was Broken
- `http://lankatravelbee.com` returned 200 OK instead of redirecting to HTTPS
- `https://www.lankatravelbee.com` returned 200 OK instead of redirecting to non-www
Both caused Google to see duplicate versions of every page, splitting link equity.

### What Was Fixed
Two Cloudflare Redirect Rules created using built-in templates:

**Rule 1 — HTTP to HTTPS**
- Request URL: `http://*`
- Target URL: `https://${1}`
- Status: 301 Permanent

**Rule 2 — WWW to Root**
- Request URL: `https://www.*`
- Target URL: `https://${1}`
- Status: 301 Permanent

### Sniper Checks
- [x] `http://lankatravelbee.com` → 301 → `https://lankatravelbee.com`
- [x] `https://www.lankatravelbee.com` → 301 → `https://lankatravelbee.com`

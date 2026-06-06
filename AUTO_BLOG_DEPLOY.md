# Auto Blog System — Deployment Guide

**Built:** 2026-06-06  
**Stack:** Flask backend · Claude API · Unsplash API · APScheduler  
**Purpose:** Automatically research, write, and publish SEO blog posts — one per week.

---

## How It Works

```
Admin adds titles
       ↓
BlogQueue table (PostgreSQL)
       ↓  every Monday 09:00 Sri Lanka time (or "Run Now")
Agent 1 → Claude Opus  researches the topic deeply
Agent 2 → Claude Sonnet derives SEO keywords + meta description
Agent 3 → Unsplash API finds 4 free landscape photos
Writer  → Claude Opus writes 1,800–2,500 word HTML post
       ↓
Feature image downloaded → app/static/uploads/
Blog record created in database
Queue item marked published
```

---

## 1. Prerequisites

### API Keys Required

| Key | Where to get | Free tier |
|---|---|---|
| `ANTHROPIC_API_KEY` | console.anthropic.com | Pay per token (~$0.10–0.40 per post) |
| `UNSPLASH_ACCESS_KEY` | unsplash.com/developers | 50 requests/hour, free |

---

## 2. Install Packages

From the repo root (`web01/`):

```bash
pip install anthropic "APScheduler>=3.10.4" requests
```

Or reinstall everything from requirements.txt:

```bash
pip install -r requirements.txt
```

---

## 3. Environment Variables

Add to `.env` at repo root (`web01/.env`):

```env
ANTHROPIC_API_KEY=sk-ant-api03-...
UNSPLASH_ACCESS_KEY=your-unsplash-client-id
```

These are read in `config.py`:
```python
ANTHROPIC_API_KEY = REMOVED_SECRET'ANTHROPIC_API_KEY', '')
UNSPLASH_ACCESS_KEY = REMOVED_SECRET'UNSPLASH_ACCESS_KEY', '')
```

---

## 4. Database

The `blog_queue` table was created with:

```sql
CREATE TABLE IF NOT EXISTS blog_queue (
    id SERIAL PRIMARY KEY,
    title VARCHAR(300) NOT NULL,
    status VARCHAR(20) DEFAULT 'pending',
    error_message TEXT,
    blog_id INTEGER REFERENCES blog(id),
    created_at TIMESTAMP DEFAULT NOW(),
    processed_at TIMESTAMP
);
```

If deploying to a new database, run this SQL manually or use:

```bash
python -c "
from app import create_app
from app.extensions import db
from sqlalchemy import text
app = create_app()
with app.app_context():
    with db.engine.connect() as conn:
        conn.execute(text('''
            CREATE TABLE IF NOT EXISTS blog_queue (
                id SERIAL PRIMARY KEY,
                title VARCHAR(300) NOT NULL,
                status VARCHAR(20) DEFAULT \'pending\',
                error_message TEXT,
                blog_id INTEGER REFERENCES blog(id),
                created_at TIMESTAMP DEFAULT NOW(),
                processed_at TIMESTAMP
            )
        '''))
        conn.commit()
    print('Done')
"
```

> **Note:** `flask db upgrade` is broken on this project due to malformed stub files in `migrations/versions/`. Always create tables via direct SQL.

---

## 5. File Structure

```
app/
└── auto_blog/
    ├── __init__.py       # empty package marker
    ├── agents.py         # 4 functions: research_topic, research_keywords,
    │                     # find_unsplash_images, write_blog_post
    ├── pipeline.py       # orchestrates all 4 steps, thread-safe
    └── scheduler.py      # APScheduler — Monday 09:00 Asia/Colombo

admin/
├── routes.py             # 3 new routes: manage_blog_queue, delete_queue_item, run_queue_item
└── templates/
    └── manage_blog_queue.html

app/models.py             # BlogQueue model added
app/__init__.py           # scheduler started in create_app()
config.py                 # ANTHROPIC_API_KEY + UNSPLASH_ACCESS_KEY added
```

---

## 6. Using the Admin UI

1. Go to **http://your-domain/admin** → log in
2. Click **Auto Blog Queue** (green card on dashboard)
3. Paste blog titles — one per line — into the textarea and click **Add to Queue**
4. Two options:
   - **Run Now** — triggers the pipeline immediately in a background thread (takes 2–3 minutes)
   - **Wait** — the scheduler picks the oldest pending item every Monday at 09:00

### Status meanings

| Status | Meaning |
|---|---|
| `pending` | Waiting in queue |
| `processing` | Pipeline is currently running |
| `published` | Post is live — click "View Post" to edit |
| `failed` | Pipeline hit an error — error message shown inline |

### If a post fails

1. Check the error message in the queue table
2. Common causes: invalid API key, Anthropic rate limit, JSON parse error from Claude
3. The item stays as `failed` — delete it and re-add the title to retry

---

## 7. Scheduler Details

- **Trigger:** Every Monday at 09:00 Asia/Colombo (Sri Lanka time)
- **Behaviour:** Picks the **oldest pending** item from the queue (FIFO order)
- **One post per week** — only one item is processed per scheduler fire
- **Singleton:** The scheduler starts once per Flask process in `create_app()`; safe with single-worker deployments

If running multiple gunicorn workers, only one worker should run the scheduler. Recommended production config:

```bash
# Single worker for the scheduler process
gunicorn --workers 1 --bind 0.0.0.0:5001 wsgi:app
```

Or use a separate cron job instead (see below).

---

## 8. Production Alternative — Cron Job

If your server doesn't support long-running background threads (some shared hosts), disable the scheduler and use a cron job instead.

**Step 1:** In `app/__init__.py`, comment out the scheduler:
```python
# from app.auto_blog.scheduler import create_scheduler
# create_scheduler(app)
```

**Step 2:** Create a script `run_blog_pipeline_cron.py` at repo root:
```python
from app import create_app
from app.models import BlogQueue
from app.auto_blog.pipeline import run_blog_pipeline

app = create_app()
with app.app_context():
    item = BlogQueue.query.filter_by(status='pending').order_by(BlogQueue.created_at.asc()).first()
    if item:
        run_blog_pipeline(item.id, app)
```

**Step 3:** Add to crontab (runs every Monday at 09:00):
```bash
crontab -e
# Add:
0 9 * * 1 cd /path/to/web01 && python run_blog_pipeline_cron.py >> /var/log/auto_blog.log 2>&1
```

---

## 9. Claude Models Used

| Step | Model | Why |
|---|---|---|
| Topic research | `claude-opus-4-8` | Needs depth and factual accuracy |
| Keyword research | `claude-sonnet-4-6` | Faster, cheaper, sufficient for structured JSON |
| Blog writing | `claude-opus-4-8` | Best writing quality for long-form content |

Approximate cost per post: **$0.10 – $0.40** depending on topic complexity.

---

## 10. Unsplash Attribution

Unsplash requires attribution. The writer agent embeds photographer credit automatically in each image block:

```html
<img src="https://images.unsplash.com/..." alt="...">
<small>Photo by <a href="https://unsplash.com/@photographer">Name</a> on Unsplash</small>
```

This satisfies the Unsplash API license for free-tier usage.

---

## 11. Frontend

The Next.js frontend reads blog posts from the existing `/api/blog/<slug>` endpoint — no frontend changes needed. Blog posts appear automatically at:

```
https://lankatravelbee.com/blog/<slug>
```

For local development, ensure `travel-bee-nextjs/.env.local` exists with:

```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:5001/api
```

---

## 12. Recommended Blog Title Queue

Titles pre-loaded (search volume order):

1. Best Time to Visit Sri Lanka — Month by Month Guide (~22,000/mo) ✅ Published
2. Sri Lanka 10-Day Itinerary — The Perfect First-Timer Route (~12,000/mo)
3. Ella Sri Lanka Travel Guide — Trains, Hikes & Tea Country (~9,000/mo)
4. Sigiriya Rock Fortress — Complete Visitor Guide 2025 (~8,000/mo)
5. Yala National Park Safari Guide — Leopards, Tips & Best Time (~6,000/mo)
6. Sri Lanka Honeymoon Packages — Romantic Spots & Itineraries (~5,000/mo)
7. Kandy Travel Guide — Temple of the Tooth, Peradeniya & More (~5,000/mo)
8. Galle Fort Sri Lanka — What to See, Do & Where to Stay (~4,000/mo)
9. Sri Lanka Car Hire with Driver — What You Need to Know (~3,000/mo)
10. Arugam Bay Surf Guide — Best Waves, Season & Getting There (~3,000/mo)

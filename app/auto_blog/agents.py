"""
Three Claude API agents + a blog writer for the auto blog pipeline.

Each function is stateless and receives only what it needs — no Flask context
required, so they are safe to call from background threads.
"""
import json
import logging
import re
import requests as http_requests
import anthropic

logger = logging.getLogger(__name__)

# ---------------------------------------------------------------------------
# Agent 1 — Topic Researcher
# ---------------------------------------------------------------------------

def research_topic(title: str, api_key: str) -> str:
    """
    Uses Claude to generate deep, factual research notes about a Sri Lanka
    travel topic.  Returns a multi-paragraph text blob used by the writer.
    """
    client = anthropic.Anthropic(api_key=api_key)
    msg = client.messages.create(
        model="claude-opus-4-8",
        max_tokens=2500,
        messages=[{
            "role": "user",
            "content": (
                f'You are a Sri Lanka travel expert with 15 years of on-the-ground experience.\n\n'
                f'Write comprehensive research notes about: "{title}"\n\n'
                'Include:\n'
                '- Key facts, figures, and statistics\n'
                '- Historical or cultural context\n'
                '- Practical visitor information (entry costs, opening hours, logistics)\n'
                '- Top highlights and must-see spots\n'
                '- Local insider tips\n'
                '- Best time to visit and seasonal notes\n'
                '- How it relates to Sri Lanka tour packages\n\n'
                'Write as detailed research notes, NOT a blog post. Be specific and factual.'
            )
        }]
    )
    return msg.content[0].text


# ---------------------------------------------------------------------------
# Agent 2 — Keyword Researcher
# ---------------------------------------------------------------------------

def research_keywords(title: str, topic_research: str, api_key: str) -> dict:
    """
    Uses Claude to derive SEO metadata from the title and research.
    Returns a dict with primary_keyword, secondary_keywords, meta_description,
    meta_keywords, and unsplash_search_term.
    """
    client = anthropic.Anthropic(api_key=api_key)
    msg = client.messages.create(
        model="claude-sonnet-4-6",
        max_tokens=800,
        messages=[{
            "role": "user",
            "content": (
                f'Perform SEO keyword research for a Sri Lanka travel blog post.\n\n'
                f'Title: {title}\n\n'
                f'Topic research summary:\n{topic_research[:1200]}\n\n'
                'Return a JSON object (no markdown fences, pure JSON) with these exact keys:\n'
                '- primary_keyword: single most important search phrase (2-4 words)\n'
                '- secondary_keywords: array of 8-10 related phrases\n'
                '- meta_description: 150-160 character page description\n'
                '- meta_keywords: comma-separated string of 12-15 keywords\n'
                '- unsplash_search_term: best 2-3 word Unsplash photo search query\n\n'
                'Return ONLY the JSON object.'
            )
        }]
    )
    raw = msg.content[0].text.strip()
    # Strip markdown code fences if Claude added them
    raw = re.sub(r'^```[a-z]*\n?', '', raw)
    raw = re.sub(r'\n?```$', '', raw)
    return json.loads(raw.strip())


# ---------------------------------------------------------------------------
# Agent 3 — Unsplash Image Finder
# ---------------------------------------------------------------------------

def find_unsplash_images(search_term: str, unsplash_key: str, count: int = 4) -> list:
    """
    Queries the Unsplash API for landscape travel photos.
    Returns a list of dicts with url, small_url, description, photographer fields.
    Falls back to an empty list on error so the pipeline can continue without images.
    """
    if not unsplash_key:
        logger.warning("UNSPLASH_ACCESS_KEY not set — skipping image search")
        return []
    try:
        resp = http_requests.get(
            "https://api.unsplash.com/search/photos",
            params={
                "query": search_term,
                "per_page": count,
                "orientation": "landscape",
                "content_filter": "high",
            },
            headers={"Authorization": f"Client-ID {unsplash_key}"},
            timeout=15,
        )
        resp.raise_for_status()
        results = resp.json().get("results", [])
        return [
            {
                "url": r["urls"]["regular"],
                "small_url": r["urls"]["small"],
                "description": (r.get("alt_description") or r.get("description") or search_term),
                "photographer": r["user"]["name"],
                "photographer_url": r["user"]["links"]["html"],
            }
            for r in results
        ]
    except Exception as exc:
        logger.error("Unsplash search failed: %s", exc)
        return []


# ---------------------------------------------------------------------------
# Blog Writer — combines research + keywords + images into a full HTML post
# ---------------------------------------------------------------------------

def write_blog_post(title: str, research: str, keywords: dict, images: list, api_key: str) -> str:
    """
    Uses Claude to write a complete, SEO-optimised blog post as HTML.
    Returns the inner article HTML (no <html>/<body> wrapper).
    """
    image_context = "\n".join(
        f'- <img src="{img["url"]}" alt="{img["description"]}" style="max-width:100%;height:auto;margin:1.5rem 0;border-radius:8px;"> '
        f'<small>Photo by <a href="{img["photographer_url"]}" target="_blank" rel="noopener">{img["photographer"]}</a> on Unsplash</small>'
        for img in images
    ) or ""

    client = anthropic.Anthropic(api_key=api_key)
    msg = client.messages.create(
        model="claude-opus-4-8",
        max_tokens=5000,
        messages=[{
            "role": "user",
            "content": (
                f'Write a comprehensive, SEO-optimised travel blog post for Lanka Travel Bee '
                f'(lankatravelbee.com — a Sri Lanka tour operator based in Negombo).\n\n'
                f'Title: {title}\n'
                f'Primary keyword: {keywords.get("primary_keyword", "")}\n'
                f'Secondary keywords: {", ".join(keywords.get("secondary_keywords", []))}\n\n'
                f'Research to incorporate:\n{research}\n\n'
                f'Images to embed in the post — copy these HTML blocks EXACTLY as-is into appropriate '
                f'places in the article (do NOT invent new <img> tags or change any src/href values):\n{image_context}\n\n'
                'Requirements:\n'
                '- Length: 1,800–2,500 words\n'
                '- Use primary keyword in the first 100 words\n'
                '- Use <h2> and <h3> subheadings\n'
                '- Include a "Best Time to Visit" section\n'
                '- Include a "Practical Information" section (costs, getting there, tips)\n'
                '- End with a call-to-action section: '
                '  "Ready to visit? Browse our <a href="/tour-packages">Sri Lanka tour packages</a> '
                '  or <a href="/contact">get a free custom quote</a>."\n'
                '- End with an FAQ <section> containing 5 Q&As using <details>/<summary> tags\n'
                '- Friendly, expert tone for international travellers\n'
                '- Internal links: link naturally to /tour-packages and /destinations where relevant\n\n'
                'Return ONLY the article HTML starting with <h1>. No <html>, <head>, or <body> tags.'
            )
        }]
    )
    return msg.content[0].text

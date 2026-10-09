"""
Orchestrates the four-step auto blog pipeline for a single BlogQueue item.
Safe to call from a background thread — receives the app object and pushes
its own application context.
"""
import logging
import os
from datetime import datetime

import requests as http_requests
from slugify import slugify
from werkzeug.utils import secure_filename

logger = logging.getLogger(__name__)


def run_blog_pipeline(queue_item_id: int, app) -> None:
    """
    Pipeline steps:
      1. research_topic      — Claude Opus deep-dives the topic
      2. research_keywords   — Claude Sonnet derives SEO metadata
      3. find_unsplash_images — Unsplash API fetches free photos
      4. write_blog_post     — Claude Opus writes the full HTML post
      5. Download & save feature image, commit Blog + update BlogQueue
    """
    with app.app_context():
        from app.extensions import db
        from app.models import Blog, BlogQueue
        from app.auto_blog.agents import (
            find_unsplash_images,
            research_keywords,
            research_topic,
            write_blog_post,
        )

        item = BlogQueue.query.get(queue_item_id)
        if not item or item.status != 'pending':
            logger.info("Queue item %s not found or not pending — skipping", queue_item_id)
            return

        item.status = 'processing'
        db.session.commit()
        logger.info("Pipeline started for queue item %s: %s", queue_item_id, item.title)

        anthropic_key = app.config.get('ANTHROPIC_API_KEY', '')
        unsplash_key = app.config.get('UNSPLASH_ACCESS_KEY', '')
        upload_folder = app.config.get('UPLOAD_FOLDER', 'app/static/uploads')

        try:
            # --- Step 1: Topic research ---
            logger.info("[1/4] Researching topic: %s", item.title)
            research = research_topic(item.title, anthropic_key)

            # --- Step 2: Keyword research ---
            logger.info("[2/4] Researching keywords")
            keywords = research_keywords(item.title, research, anthropic_key)

            # --- Step 3: Find images ---
            logger.info("[3/4] Searching Unsplash for images")
            unsplash_term = keywords.get('unsplash_search_term', item.title)
            images = find_unsplash_images(unsplash_term, unsplash_key, count=4)

            # --- Step 4: Write blog post ---
            logger.info("[4/4] Writing blog post")
            content = write_blog_post(item.title, research, keywords, images, anthropic_key)

            # --- Download & save feature image ---
            feature_image = None
            if images:
                try:
                    img_resp = http_requests.get(images[0]['url'], timeout=30)
                    img_resp.raise_for_status()
                    safe_title = secure_filename(item.title[:40].replace(' ', '_'))
                    filename = f"auto_{safe_title}_{int(datetime.utcnow().timestamp())}.jpg"
                    os.makedirs(upload_folder, exist_ok=True)
                    with open(os.path.join(upload_folder, filename), 'wb') as fh:
                        fh.write(img_resp.content)
                    feature_image = filename
                    logger.info("Feature image saved: %s", filename)
                except Exception as img_err:
                    logger.warning("Could not download feature image: %s", img_err)

            # --- Generate unique slug ---
            base_slug = slugify(item.title)
            slug = base_slug
            counter = 1
            while Blog.query.filter_by(slug=slug).first():
                slug = f"{base_slug}-{counter}"
                counter += 1

            # --- Persist blog post ---
            blog = Blog(
                title=item.title,
                slug=slug,
                content=content,
                feature_image=feature_image,
                meta_description=keywords.get('meta_description', '')[:160],
                meta_keywords=keywords.get('meta_keywords', '')[:200],
            )
            db.session.add(blog)
            db.session.flush()  # get blog.id before commit

            item.status = 'published'
            item.blog_id = blog.id
            item.processed_at = datetime.utcnow()
            db.session.commit()
            logger.info("Blog published: id=%s slug=%s", blog.id, blog.slug)

        except Exception as exc:
            logger.exception("Pipeline failed for queue item %s: %s", queue_item_id, exc)
            try:
                item.status = 'failed'
                item.error_message = str(exc)[:1000]
                db.session.commit()
            except Exception:
                db.session.rollback()

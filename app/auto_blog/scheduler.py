"""
APScheduler weekly job — runs every Monday at 09:00 and processes the
oldest pending BlogQueue item through the full pipeline.
"""
import logging

from apscheduler.schedulers.background import BackgroundScheduler
from apscheduler.triggers.cron import CronTrigger

logger = logging.getLogger(__name__)

_scheduler = None  # module-level singleton so create_app can call this safely


def create_scheduler(app):
    global _scheduler
    if _scheduler is not None:
        return _scheduler

    _scheduler = BackgroundScheduler(daemon=True)

    def weekly_job():
        with app.app_context():
            from app.models import BlogQueue
            from app.auto_blog.pipeline import run_blog_pipeline

            item = (
                BlogQueue.query
                .filter_by(status='pending')
                .order_by(BlogQueue.created_at.asc())
                .first()
            )
            if item:
                logger.info("Scheduler: processing queue item %s — %s", item.id, item.title)
                run_blog_pipeline(item.id, app)
            else:
                logger.info("Scheduler: no pending blog queue items")

    _scheduler.add_job(
        func=weekly_job,
        trigger=CronTrigger(day_of_week='mon', hour=9, minute=0, timezone='Asia/Colombo'),
        id='weekly_auto_blog',
        name='Weekly Auto Blog Post',
        replace_existing=True,
    )

    _scheduler.start()
    logger.info("Auto blog scheduler started — fires every Monday 09:00 Asia/Colombo")
    return _scheduler

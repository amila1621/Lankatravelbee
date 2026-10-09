"""add blog queue table

Revision ID: add_blog_queue
Revises: ba4240a8baf1
Create Date: 2026-06-06
"""
from alembic import op
import sqlalchemy as sa

revision = 'add_blog_queue'
down_revision = 'ba4240a8baf1'
branch_labels = None
depends_on = None


def upgrade():
    op.create_table(
        'blog_queue',
        sa.Column('id', sa.Integer(), nullable=False),
        sa.Column('title', sa.String(300), nullable=False),
        sa.Column('status', sa.String(20), nullable=True, server_default='pending'),
        sa.Column('error_message', sa.Text(), nullable=True),
        sa.Column('blog_id', sa.Integer(), sa.ForeignKey('blog.id'), nullable=True),
        sa.Column('created_at', sa.DateTime(), nullable=True),
        sa.Column('processed_at', sa.DateTime(), nullable=True),
        sa.PrimaryKeyConstraint('id'),
    )


def downgrade():
    op.drop_table('blog_queue')

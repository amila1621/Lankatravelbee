from datetime import datetime
from app.extensions import db
from app.models import Tour
from sqlalchemy.orm import relationship
from slugify import slugify

class SpecialExcursion(db.Model):
    """Model for special excursions"""
    __tablename__ = 'special_excursions'
    
    id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(100), nullable=False)
    subtitle = db.Column(db.String(200))
    description = db.Column(db.Text)
    image = db.Column(db.String(255))
    price = db.Column(db.Float)
    duration = db.Column(db.String(50))
    max_participants = db.Column(db.Integer)
    location = db.Column(db.String(100))
    meeting_point = db.Column(db.String(100))
    inclusions = db.Column(db.Text)
    exclusions = db.Column(db.Text)
    additional_info = db.Column(db.Text)
    slug = db.Column(db.String(200), unique=True, nullable=False)
    is_active = db.Column(db.Boolean, default=True)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    updated_at = db.Column(db.DateTime, default=datetime.utcnow, onupdate=datetime.utcnow)
    
    # Related to Tour model for shared functionality
    tour_id = db.Column(db.Integer, db.ForeignKey('tour.id'), nullable=True)
    tour = relationship('Tour', backref='special_excursions')
    
    def __init__(self, *args, **kwargs):
        super(SpecialExcursion, self).__init__(*args, **kwargs)
        if not self.slug and self.title:
            self.slug = self.generate_slug(self.title)

    def __repr__(self):
        return f'<SpecialExcursion {self.title}>'

    @staticmethod
    def generate_slug(title):
        base_slug = slugify(title)
        slug = base_slug
        n = 1
        while SpecialExcursion.query.filter_by(slug=slug).first() is not None:
            slug = f"{base_slug}-{n}"
            n += 1
        return slug

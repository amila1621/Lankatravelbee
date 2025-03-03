# config.py
import os
from dotenv import load_dotenv
import logging

# Set up logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Load the .env file
load_dotenv()

basedir = os.path.abspath(os.path.dirname(__file__))

class Config:
    # Basic configuration
    SECRET_KEY = REMOVED_SECRET'SECRET_KEY') or 'fallback-secret-key'
    
    # Database configuration
    db_url = REMOVED_SECRET'DATABASE_URL')
    if db_url:
        # Remove any leading '=' or 'DATABASE_URL='
        db_url = db_url.lstrip('=').removeprefix('DATABASE_URL=')
    SQLALCHEMY_DATABASE_URI = db_url or 'postgresql://itinysaq_admin:REMOVED_SECRET@localhost/itinysaq_travel_bee'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # Form and upload configuration
    WTF_CSRF_ENABLED = True
    UPLOAD_FOLDER = 'static/images'
    
    # Mail configuration
    MAIL_SERVER = 'itint.site'
    MAIL_PORT = 465
    MAIL_USE_TLS = False
    MAIL_USE_SSL = True
    MAIL_USERNAME = REMOVED_SECRET'MAIL_USERNAME')
    MAIL_PASSWORD = REMOVED_SECRET'MAIL_PASSWORD')
    MAIL_DEFAULT_SENDER = REMOVED_SECRET'MAIL_DEFAULT_SENDER')

    # CORS configuration
    CORS_ORIGINS = [
        'http://localhost:5173',
        'https://lankatravelbee.com'
    ]
    
    # Flask security options
    SESSION_COOKIE_SECURE = True
    SESSION_COOKIE_HTTPONLY = True
    SESSION_COOKIE_SAMESITE = 'Lax'

    @staticmethod
    def init_app(app):
        pass


# Log environment variables
logger.info("Environment variables loaded from .env:")
logger.info(f"SECRET_KEY: {'Set' if REMOVED_SECRET'SECRET_KEY') else 'Not set'}")
logger.info(f"DATABASE_URL: {Config.SQLALCHEMY_DATABASE_URI}")
logger.info(f"MAIL_USERNAME: {'Set' if REMOVED_SECRET'MAIL_USERNAME') else 'Not set'}")
logger.info(f"MAIL_PASSWORD: {'Set' if REMOVED_SECRET'MAIL_PASSWORD') else 'Not set'}")
logger.info(f"MAIL_DEFAULT_SENDER: {REMOVED_SECRET'MAIL_DEFAULT_SENDER') or 'Not set'}")

# Log other relevant information
logger.info(f"Current working directory: {os.getcwd()}")
logger.info(f"Base directory: {basedir}")
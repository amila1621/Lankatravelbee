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
    CSRF_ENABLED = True
    WTF_CSRF_SECRET_KEY = REMOVED_SECRET'CSRF_SECRET_KEY', 'default-csrf-secret-key')
    
    # Database configuration
    db_url = REMOVED_SECRET'DATABASE_URL')
    if db_url:
        # Remove any leading '=' or 'DATABASE_URL='
        db_url = db_url.lstrip('=').removeprefix('DATABASE_URL=')
    SQLALCHEMY_DATABASE_URI = db_url or 'postgresql://username:password@localhost/database_name'
    SQLALCHEMY_TRACK_MODIFICATIONS = False
    
    # Form and upload configuration
    WTF_CSRF_ENABLED = True
    UPLOAD_FOLDER = 'static/images'
    
    # Email configuration - Updated for Zoho
    MAIL_SERVER = REMOVED_SECRET'MAIL_HOST', 'smtp.zoho.com')
    MAIL_PORT = int(REMOVED_SECRET'MAIL_PORT', 587))
    MAIL_USE_TLS = REMOVED_SECRET'MAIL_ENCRYPTION', 'tls').lower() == 'tls'
    MAIL_USE_SSL = REMOVED_SECRET'MAIL_ENCRYPTION', '').lower() == 'ssl'
    MAIL_USERNAME = REMOVED_SECRET'MAIL_USERNAME', 'info@lankatravelbee.com')
    MAIL_PASSWORD = REMOVED_SECRET'MAIL_PASSWORD', 'your_email_password')
    MAIL_DEFAULT_SENDER = REMOVED_SECRET'MAIL_FROM_ADDRESS', 'info@lankatravelbee.com')
    MAIL_MAX_EMAILS = 5
    MAIL_ASCII_ATTACHMENTS = False
    MAIL_DEBUG = True  # Enable debug output in emails

    # CORS configuration
    CORS_ORIGINS = [
        'http://localhost:5173',
        'https://lankatravelbee.com'
    ]
    
    # Auto-blog pipeline API keys
    ANTHROPIC_API_KEY = REMOVED_SECRET'ANTHROPIC_API_KEY', '')
    UNSPLASH_ACCESS_KEY = REMOVED_SECRET'UNSPLASH_ACCESS_KEY', '')

    # Flask security options
    SESSION_COOKIE_SECURE = False  # Set to True in production with HTTPS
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
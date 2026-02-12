# Travel Bee Web Application

## Project Overview

This is a hybrid web application for a travel booking platform called "Travel Bee". The project consists of two main components:

1. **Flask Backend** - A RESTful API built with Flask, SQLAlchemy, and other extensions
2. **Next.js Frontend** - A modern React-based frontend built with Next.js

The application appears to be a travel booking platform that handles tours, excursions, and related services for Sri Lankan tourism.

### Key Technologies:
- **Backend**: Flask, SQLAlchemy, PostgreSQL, Flask-RESTful, Flask-WTF
- **Frontend**: Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion
- **Database**: PostgreSQL (with psycopg2-binary driver)
- **Authentication**: Flask-Login with bcrypt for password hashing
- **Email**: Flask-Mail configured for Zoho SMTP
- **Caching**: Flask-Caching
- **Rate Limiting**: Flask-Limiter
- **CORS**: Flask-CORS
- **PWA Support**: next-pwa for progressive web app features

## Architecture

The application follows a microservices-like architecture where:
- The Flask backend serves as an API server with endpoints for tours, bookings, users, etc.
- The Next.js frontend consumes the API and provides the user interface
- Both components are contained in the same repository but operate independently

## Building and Running

### Backend (Flask API Server)
1. **Setup Environment**:
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   pip install -r requirements.txt
   ```

2. **Configure Environment Variables**:
   Create a `.env` file with the following variables:
   ```
   SECRET_KEY=your_secret_key
   DATABASE_URL=postgresql://username:password@localhost/database_name
   MAIL_USERNAME=your_email@domain.com
   MAIL_PASSWORD=your_email_password
   ```

3. **Initialize Database**:
   ```bash
   flask init-db  # Initialize database tables
   python populate_db.py  # Populate with sample data
   ```

4. **Run Development Server**:
   ```bash
   python run.py  # Runs on port 5001
   ```

### Frontend (Next.js Client)
1. **Navigate to frontend directory**:
   ```bash
   cd travel-bee-nextjs
   ```

2. **Install Dependencies**:
   ```bash
   npm install
   ```

3. **Run Development Server**:
   ```bash
   npm run dev
   ```

4. **Build for Production**:
   ```bash
   npm run build
   npm start
   ```

## Database Management

The application uses Flask-Migrate for database schema management:
- Run migrations: `flask db upgrade`
- Create new migration: `flask db migrate -m "Description of changes"`
- Check current migration status: `flask db current`

## API Endpoints

The backend provides RESTful API endpoints accessible under `/api/` path. The Next.js frontend proxies API requests through rewrites defined in `next.config.ts`.

## Special Features

- **Progressive Web App (PWA)**: The Next.js frontend includes PWA capabilities with service workers for offline functionality
- **Admin Interface**: Located in the `admin` directory with dedicated routes under `/admin/`
- **SEO Optimization**: Includes SEO improvements as noted in `SEO_IMPROVEMENTS.md`
- **Email Integration**: Configured for sending notifications and communications via Zoho SMTP
- **Image Upload**: Supports image uploads to the `static/images` directory
- **CORS Configuration**: Allows cross-origin requests from localhost and production domain

## Deployment

The application includes configurations for:
- **WSGI**: `wsgi.py` for deployment with WSGI servers like Apache with mod_wsgi or Nginx with uWSGI
- **Passenger**: `passenger_wsgi.py` for Phusion Passenger deployment
- **FastCGI**: `app.fcgi` for FastCGI deployment
- **Static Assets**: `.htaccess` files for Apache configuration

## Development Conventions

- Python code follows standard Flask conventions
- Database models are defined in `app/models.py` and `app/models/` directory
- API routes are defined in `app/api.py`
- Main application routes are in `app/routes.py`
- Configuration is centralized in `config.py`
- Database migrations are handled with Flask-Migrate
- Environment variables are managed with python-dotenv

## Testing

The application includes pytest configuration and can be tested with:
```bash
pytest
```

## Maintenance Scripts

Several utility scripts are provided:
- `populate_db.py` - Populate database with sample data
- `reset_db.py` - Reset the database
- `add_admin.py` - Add admin user
- Various migration and data manipulation scripts
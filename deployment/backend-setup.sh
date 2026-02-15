#!/bin/bash

# Travel Bee Backend Setup Script
# Run this after uploading backend files to /opt/travel-bee/backend/

set -e

BACKEND_DIR="/opt/travel-bee/backend"
VENV_DIR="$BACKEND_DIR/venv"

echo "🐍 Setting up Travel Bee Backend (Flask API)..."

cd $BACKEND_DIR

# Create virtual environment
echo "📦 Creating Python virtual environment..."
python3 -m venv $VENV_DIR
source $VENV_DIR/bin/activate

# Install requirements
echo "📦 Installing Python dependencies..."
pip install --upgrade pip
pip install -r requirements.txt
pip install gunicorn

# Create .env file with actual configuration
cat > .env << EOF
# Database Configuration
DATABASE_URL=postgresql://travelbee_user:REMOVED_SECRET@localhost/travelbee_db

# Flask Configuration
SECRET_KEY=TravelBee2026_SecureKey_HGNWq9jGz6YnK6Nb_NZeAqiHPNu3DYhaybq9DZ4TSd0eN26ig0
CSRF_SECRET_KEY=REMOVED_SECRET
FLASK_ENV=production
FLASK_DEBUG=False

# Email Configuration - Zoho Mail
MAIL_HOST=smtp.zoho.com
MAIL_PORT=587
MAIL_USERNAME=info@lankatravelbee.com
MAIL_PASSWORD=REMOVED_SECRET
MAIL_ENCRYPTION=tls
MAIL_FROM_ADDRESS=info@lankatravelbee.com

# Legacy Flask-Mail compatibility
MAIL_SERVER=smtp.zoho.com
MAIL_USE_TLS=True
MAIL_DEFAULT_SENDER=info@lankatravelbee.com

# API Configuration
API_BASE_URL=https://lankatravelbee.com/api
FRONTEND_URL=https://lankatravelbee.com
EOF

echo "📝 Created .env template. Please update with your actual values!"

# Initialize database
echo "🗄️ Setting up database..."
export FLASK_APP=app/api.py
$VENV_DIR/bin/flask db init || true
$VENV_DIR/bin/flask db migrate -m "Initial migration" || true
$VENV_DIR/bin/flask db upgrade || true

# Create Gunicorn configuration
cat > gunicorn_config.py << EOF
# Gunicorn configuration for Travel Bee Backend
bind = "127.0.0.1:5001"
workers = 2
worker_class = "sync"
worker_connections = 1000
timeout = 30
keepalive = 2
max_requests = 1000
max_requests_jitter = 100
preload_app = True
daemon = False
user = "ubuntu"
group = "ubuntu"
pidfile = "/opt/travel-bee/logs/gunicorn.pid"
accesslog = "/opt/travel-bee/logs/access.log"
errorlog = "/opt/travel-bee/logs/error.log"
loglevel = "info"
EOF

# Create systemd service
sudo tee /etc/systemd/system/travel-bee-backend.service > /dev/null << EOF
[Unit]
Description=Travel Bee Backend API
After=network.target postgresql.service

[Service]
Type=simple
User=ubuntu
Group=ubuntu
WorkingDirectory=$BACKEND_DIR
Environment=PATH=$VENV_DIR/bin
ExecStart=$VENV_DIR/bin/gunicorn --config gunicorn_config.py app:app
ExecReload=/bin/kill -s HUP \$MAINPID
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

# Enable and start service
sudo systemctl daemon-reload
sudo systemctl enable travel-bee-backend
# Don't start yet - wait for database setup

echo "✅ Backend setup completed!"
echo "📝 Next steps:"
echo "1. Update .env file with your actual configuration"
echo "2. Set up PostgreSQL database"
echo "3. Start the service: sudo systemctl start travel-bee-backend"
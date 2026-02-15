#!/bin/bash

# Travel Bee Frontend Setup Script
# Run this after uploading frontend files to /opt/travel-bee/frontend/

set -e

FRONTEND_DIR="/opt/travel-bee/frontend"

echo "⚛️ Setting up Travel Bee Frontend (Next.js)..."

cd $FRONTEND_DIR

# Install Node.js dependencies
echo "📦 Installing Node.js dependencies..."
npm ci --production

# Create .env.production file
cat > .env.production << EOF
# API Configuration
NEXT_PUBLIC_API_URL=https://lankatravelbee.com/api
NEXT_PUBLIC_SITE_URL=https://lankatravelbee.com

# SEO Configuration
NEXT_PUBLIC_SITE_NAME=Lanka Travel Bee
NEXT_PUBLIC_SITE_DESCRIPTION=Discover Sri Lanka with Lanka Travel Bee - We offer personalized Sri Lanka tour packages and reliable car and driver hire services in Sri Lanka.

# Analytics (optional)
NEXT_PUBLIC_GA_ID=your_google_analytics_id
EOF

echo "📝 Created .env.production template. Please update with your actual values!"

# Build the application
echo "🔨 Building Next.js application..."
npm run build

# Create PM2 ecosystem file
cat > ecosystem.config.js << EOF
module.exports = {
  apps: [{
    name: 'travel-bee-frontend',
    script: 'npm',
    args: 'start',
    cwd: '$FRONTEND_DIR',
    instances: 1,
    exec_mode: 'fork',
    env: {
      NODE_ENV: 'production',
      PORT: 3000,
    },
    log_file: '/opt/travel-bee/logs/frontend.log',
    out_file: '/opt/travel-bee/logs/frontend-out.log',
    error_file: '/opt/travel-bee/logs/frontend-error.log',
    merge_logs: true,
    time: true,
  }]
};
EOF

# Create systemd service as alternative to PM2
sudo tee /etc/systemd/system/travel-bee-frontend.service > /dev/null << EOF
[Unit]
Description=Travel Bee Frontend (Next.js)
After=network.target

[Service]
Type=simple
User=ubuntu
Group=ubuntu
WorkingDirectory=$FRONTEND_DIR
Environment=NODE_ENV=production
Environment=PORT=3000
ExecStart=/usr/bin/npm start
Restart=always
RestartSec=3

[Install]
WantedBy=multi-user.target
EOF

# Enable service (but don't start yet)
sudo systemctl daemon-reload
sudo systemctl enable travel-bee-frontend

echo "✅ Frontend setup completed!"
echo "📝 Next steps:"
echo "1. Update .env.production with your actual configuration"
echo "2. Start with PM2: pm2 start ecosystem.config.js"
echo "3. Or start with systemd: sudo systemctl start travel-bee-frontend"
echo "4. Save PM2 process list: pm2 save && pm2 startup"
#!/bin/bash

# Frontend-Only Deployment Script for Travel Bee
# Updates only the Next.js frontend while keeping backend running

set -e

# Configuration
AWS_SERVER="18.201.91.97"
SSH_KEY="/Users/amilasmac/Downloads/LightsailDefaultKey-eu-west-1 (7).pem"
SSH_USER="ubuntu"
LOCAL_PROJECT_DIR="/Users/amilasmac/Desktop/py-projects/BEEUPDATED/web01"
REMOTE_FRONTEND_DIR="/opt/travel-bee/frontend"
BACKUP_DIR="/opt/travel-bee/frontend-backup-$(date +%Y%m%d_%H%M%S)"

echo "🚀 Starting frontend-only deployment to AWS server..."
echo "📦 Deploying from: $LOCAL_PROJECT_DIR/travel-bee-nextjs"
echo "🎯 Target server: $AWS_SERVER"
echo ""

# Function to run commands on remote server
run_remote() {
    ssh -i "$SSH_KEY" "$SSH_USER@$AWS_SERVER" "$1"
}

# Function to copy files to remote server
copy_to_remote() {
    scp -i "$SSH_KEY" -r "$1" "$SSH_USER@$AWS_SERVER:$2"
}

# Step 1: Build frontend locally
echo "🔨 Step 1: Building Next.js frontend locally..."
cd "$LOCAL_PROJECT_DIR/travel-bee-nextjs"

# Clean build
echo "🧹 Cleaning previous build..."
rm -rf .next
rm -rf out

# Build for production
echo "📦 Running npm run build..."
npm run build

if [ $? -ne 0 ]; then
    echo "❌ Build failed! Aborting deployment."
    exit 1
fi

echo "✅ Build successful!"
echo ""

# Step 2: Create backup of current frontend
echo "💾 Step 2: Creating backup of current frontend..."
run_remote "sudo cp -r $REMOTE_FRONTEND_DIR $BACKUP_DIR"
echo "✅ Backup created at: $BACKUP_DIR"
echo ""

# Step 3: Stop frontend service
echo "⏸️ Step 3: Stopping frontend service..."
run_remote "sudo systemctl stop travel-bee-frontend"
echo "✅ Frontend service stopped"
echo ""

# Step 4: Upload new frontend files
echo "📤 Step 4: Uploading new frontend files..."

# Create frontend archive excluding unnecessary files
tar --exclude='node_modules' \
    --exclude='.git' \
    --exclude='.env.local' \
    --exclude='*.log' \
    -czf ../frontend-new.tar.gz .

# Upload to temporary location
copy_to_remote "../frontend-new.tar.gz" "/tmp/"

# Extract to frontend directory
echo "📁 Extracting files to $REMOTE_FRONTEND_DIR..."
run_remote "cd $REMOTE_FRONTEND_DIR && sudo rm -rf .next && sudo rm -rf * && sudo tar -xzf /tmp/frontend-new.tar.gz && sudo chown -R ubuntu:ubuntu . && rm /tmp/frontend-new.tar.gz"

echo "✅ Files uploaded and extracted"
echo ""

# Step 5: Install dependencies and build
echo "📦 Step 5: Installing dependencies on server..."
run_remote "cd $REMOTE_FRONTEND_DIR && npm ci --production"

echo "✅ Dependencies installed"
echo ""

# Step 6: Create production environment file
echo "⚙️ Step 6: Creating production environment..."
run_remote "cd $REMOTE_FRONTEND_DIR && cat > .env.production << 'EOF'
# API Configuration
NEXT_PUBLIC_API_BASE_URL=https://api.lankatravelbee.com
NEXT_PUBLIC_SITE_URL=https://lankatravelbee.com

# SEO Configuration
NEXT_PUBLIC_SITE_NAME=Lanka Travel Bee
NEXT_PUBLIC_SITE_DESCRIPTION=Discover Sri Lanka with Lanka Travel Bee - We offer personalized Sri Lanka tour packages and reliable car and driver hire services in Sri Lanka.
EOF"

echo "✅ Environment configured"
echo ""

# Step 7: Start frontend service
echo "▶️ Step 7: Starting frontend service..."
run_remote "sudo systemctl start travel-bee-frontend"

# Wait a moment for service to start
sleep 3

# Check service status
echo "🔍 Checking service status..."
run_remote "sudo systemctl status travel-bee-frontend --no-pager"

echo ""

# Step 8: Test deployment
echo "🧪 Step 8: Testing deployment..."
echo "⏳ Waiting for service to fully start..."
sleep 5

# Test if the site is responding
RESPONSE=$(run_remote "curl -s -o /dev/null -w '%{http_code}' http://localhost:3000 || echo 'failed'")

if [ "$RESPONSE" = "200" ]; then
    echo "✅ Frontend is responding correctly!"
else
    echo "⚠️ Frontend may not be fully ready yet (Response: $RESPONSE)"
    echo "💡 Check logs with: sudo journalctl -u travel-bee-frontend -f"
fi

echo ""

# Step 9: Clean up
echo "🧹 Step 9: Cleaning up..."
cd "$LOCAL_PROJECT_DIR"
rm -f frontend-new.tar.gz

echo "✅ Frontend-only deployment completed successfully!"
echo ""
echo "📝 Summary:"
echo "   ✅ Build: Successful"
echo "   ✅ Upload: Complete" 
echo "   ✅ Service: Restarted"
echo "   💾 Backup: $BACKUP_DIR"
echo ""
echo "🌐 Your updated site should be available at:"
echo "   Frontend: https://lankatravelbee.com"
echo "   Local test: http://localhost:3000 (on server)"
echo ""
echo "🔧 Management commands:"
echo "   Check status: ssh -i '$SSH_KEY' $SSH_USER@$AWS_SERVER 'sudo systemctl status travel-bee-frontend'"
echo "   View logs: ssh -i '$SSH_KEY' $SSH_USER@$AWS_SERVER 'sudo journalctl -u travel-bee-frontend -f'"
echo "   Restart: ssh -i '$SSH_KEY' $SSH_USER@$AWS_SERVER 'sudo systemctl restart travel-bee-frontend'"
echo ""
echo "🚨 If something goes wrong, restore backup:"
echo "   ssh -i '$SSH_KEY' $SSH_USER@$AWS_SERVER 'sudo systemctl stop travel-bee-frontend && sudo rm -rf $REMOTE_FRONTEND_DIR && sudo mv $BACKUP_DIR $REMOTE_FRONTEND_DIR && sudo systemctl start travel-bee-frontend'"
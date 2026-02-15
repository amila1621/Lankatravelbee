#!/bin/bash

# Master Deployment Script for Travel Bee
# Run this script locally to deploy to AWS server

set -e

# Configuration
AWS_SERVER="18.201.91.97"
SSH_KEY="/Users/amilasmac/Downloads/LightsailDefaultKey-eu-west-1 (7).pem"
SSH_USER="ubuntu"
LOCAL_PROJECT_DIR="/Users/amilasmac/Desktop/py-projects/BEEUPDATED/web01"
REMOTE_DIR="/opt/travel-bee"

echo "🚀 Starting Travel Bee deployment to AWS server..."

# Function to run commands on remote server
run_remote() {
    ssh -i "$SSH_KEY" "$SSH_USER@$AWS_SERVER" "$1"
}

# Function to copy files to remote server
copy_to_remote() {
    scp -i "$SSH_KEY" -r "$1" "$SSH_USER@$AWS_SERVER:$2"
}

echo "📋 Step 1: Running server setup..."
run_remote "curl -fsSL https://raw.githubusercontent.com/your-repo/deployment/main/server-setup.sh | bash"

echo "📁 Step 2: Creating project directories..."
run_remote "sudo mkdir -p $REMOTE_DIR && sudo chown ubuntu:ubuntu $REMOTE_DIR"

echo "📤 Step 3: Uploading backend files..."
# Create backend archive excluding unnecessary files
cd "$LOCAL_PROJECT_DIR"
tar --exclude='*.pyc' \
    --exclude='__pycache__' \
    --exclude='.git' \
    --exclude='node_modules' \
    --exclude='travel-bee-nextjs' \
    --exclude='deployment' \
    -czf backend.tar.gz .

copy_to_remote "backend.tar.gz" "/tmp/"
run_remote "mkdir -p $REMOTE_DIR/backend && cd $REMOTE_DIR/backend && tar -xzf /tmp/backend.tar.gz && rm /tmp/backend.tar.gz"

echo "📤 Step 4: Uploading frontend files..."
cd "$LOCAL_PROJECT_DIR/travel-bee-nextjs"
tar --exclude='node_modules' \
    --exclude='.next' \
    --exclude='.git' \
    -czf ../frontend.tar.gz .

copy_to_remote "../frontend.tar.gz" "/tmp/"
run_remote "mkdir -p $REMOTE_DIR/frontend && cd $REMOTE_DIR/frontend && tar -xzf /tmp/frontend.tar.gz && rm /tmp/frontend.tar.gz"

echo "📤 Step 5: Uploading deployment scripts..."
copy_to_remote "$LOCAL_PROJECT_DIR/deployment/" "/tmp/deployment/"
run_remote "cp /tmp/deployment/*.sh $REMOTE_DIR/ && chmod +x $REMOTE_DIR/*.sh"

echo "🗄️ Step 6: Setting up database..."
run_remote "cd $REMOTE_DIR && ./database-setup.sh"

echo "🐍 Step 7: Setting up backend..."
run_remote "cd $REMOTE_DIR && ./backend-setup.sh"

echo "⚛️ Step 8: Setting up frontend..."
run_remote "cd $REMOTE_DIR && ./frontend-setup.sh"

echo "🌐 Step 9: Configuring Nginx..."
run_remote "cd $REMOTE_DIR && ./nginx-config.sh"

echo "🔄 Step 10: Starting services..."
run_remote "sudo systemctl start travel-bee-backend"
run_remote "sudo systemctl start travel-bee-frontend"
run_remote "sudo systemctl restart nginx"

echo "✅ Deployment completed successfully!"
echo ""
echo "📝 Next manual steps:"
echo "1. Update DNS to point lankatravelbee.com to $AWS_SERVER"
echo "2. Install SSL certificates:"
echo "   ssh -i '$SSH_KEY' $SSH_USER@$AWS_SERVER"
echo "   sudo apt install certbot python3-certbot-nginx"
echo "   sudo certbot --nginx -d lankatravelbee.com -d www.lankatravelbee.com -d api.lankatravelbee.com"
echo ""
echo "🔗 Your sites will be available at:"
echo "   Frontend: https://lankatravelbee.com"
echo "   API: https://api.lankatravelbee.com"
echo ""
echo "📊 Check status:"
echo "   ssh -i '$SSH_KEY' $SSH_USER@$AWS_SERVER 'sudo systemctl status travel-bee-backend travel-bee-frontend nginx'"
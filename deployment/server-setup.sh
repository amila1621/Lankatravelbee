#!/bin/bash

# Travel Bee Deployment Script for AWS Server
# Run this script on your AWS server as ubuntu user

set -e

echo "🚀 Starting Travel Bee deployment setup..."

# Update system packages
echo "📦 Updating system packages..."
sudo apt update && sudo apt upgrade -y

# Install required packages
echo "🔧 Installing required packages..."
sudo apt install -y python3-pip python3-venv nodejs npm postgresql postgresql-contrib nginx supervisor git

# Install PM2 globally
echo "📦 Installing PM2 process manager..."
sudo npm install -g pm2

# Create application directory
echo "📁 Creating application directories..."
sudo mkdir -p /opt/travel-bee
sudo chown ubuntu:ubuntu /opt/travel-bee
cd /opt/travel-bee

# Create directory structure
mkdir -p backend frontend logs

echo "✅ Server setup completed!"
echo "📝 Next steps:"
echo "1. Upload your project files to /opt/travel-bee/"
echo "2. Run backend-setup.sh for Flask API setup"
echo "3. Run frontend-setup.sh for Next.js setup"
echo "4. Run nginx-config.sh to configure web server"
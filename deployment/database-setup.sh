#!/bin/bash

# Travel Bee Database Setup Script
# Run this to create PostgreSQL database and user

set -e

DB_NAME="travelbee_db"
DB_USER="travelbee_user"
DB_PASSWORD="CHANGE_ME_DB_PASSWORD"

echo "🗄️ Setting up PostgreSQL database for Travel Bee..."

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Create database and user
sudo -u postgres psql << EOF
-- Create user
CREATE USER $DB_USER WITH PASSWORD '$DB_PASSWORD';

-- Create database
CREATE DATABASE $DB_NAME OWNER $DB_USER;

-- Grant privileges
GRANT ALL PRIVILEGES ON DATABASE $DB_NAME TO $DB_USER;

-- Additional permissions
ALTER USER $DB_USER CREATEDB;

\q
EOF

echo "✅ Database setup completed!"
echo "📝 Database details:"
echo "   Database: $DB_NAME"
echo "   User: $DB_USER"
echo "   Password: $DB_PASSWORD"
echo ""
echo "🔐 IMPORTANT: Change the default password in this script before running!"
echo "📝 Update your backend .env file with these database credentials"
echo "   DATABASE_URL=postgresql://$DB_USER:$DB_PASSWORD@localhost/$DB_NAME"
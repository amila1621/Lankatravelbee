# Travel Bee Deployment Guide

## Overview
This deployment guide sets up the Travel Bee project on AWS server alongside the existing lkgetaways.com site.

## Architecture
```
AWS Server (18.201.91.97)
├── lkgetaways.com (Port 5000) - Existing site
└── lankatravelbee.com
    ├── Frontend: Next.js (Port 3000)
    ├── Backend: Flask API (Port 5001)
    └── Database: PostgreSQL
```

## Domain Structure
- **Frontend**: `https://lankatravelbee.com`
- **Backend API**: `https://api.lankatravelbee.com`

## Quick Deployment

### 1. Automated Deployment (Recommended)
```bash
cd /Users/amilasmac/Desktop/py-projects/BEEUPDATED/web01/deployment
chmod +x *.sh
./deploy.sh
```

### 2. Manual Step-by-Step Deployment

#### Step 1: Server Setup
```bash
# On AWS server
curl -fsSL https://raw.githubusercontent.com/your-deployment/server-setup.sh | bash
```

#### Step 2: Upload Files
```bash
# Local machine - Backend
cd /Users/amilasmac/Desktop/py-projects/BEEUPDATED/web01
tar --exclude='*.pyc' --exclude='__pycache__' --exclude='.git' --exclude='travel-bee-nextjs' -czf backend.tar.gz .
scp -i "LightsailDefaultKey-eu-west-1 (7).pem" backend.tar.gz ubuntu@18.201.91.97:/tmp/

# Local machine - Frontend
cd travel-bee-nextjs
tar --exclude='node_modules' --exclude='.next' --exclude='.git' -czf frontend.tar.gz .
scp -i "LightsailDefaultKey-eu-west-1 (7).pem" frontend.tar.gz ubuntu@18.201.91.97:/tmp/

# On server - Extract
ssh -i "LightsailDefaultKey-eu-west-1 (7).pem" ubuntu@18.201.91.97
sudo mkdir -p /opt/travel-bee && sudo chown ubuntu:ubuntu /opt/travel-bee
cd /opt/travel-bee
mkdir -p backend frontend
cd backend && tar -xzf /tmp/backend.tar.gz
cd ../frontend && tar -xzf /tmp/frontend.tar.gz
```

#### Step 3: Database Setup
```bash
# On server
cd /opt/travel-bee
chmod +x database-setup.sh
./database-setup.sh
```

#### Step 4: Backend Setup
```bash
# On server
chmod +x backend-setup.sh
./backend-setup.sh

# Edit configuration
nano backend/.env
# Update database credentials and other settings
```

#### Step 5: Frontend Setup
```bash
# On server
chmod +x frontend-setup.sh
./frontend-setup.sh

# Edit configuration
nano frontend/.env.production
# Update API URLs
```

#### Step 6: Nginx Configuration
```bash
# On server
chmod +x nginx-config.sh
./nginx-config.sh
```

#### Step 7: SSL Certificates
```bash
# On server
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d lankatravelbee.com -d www.lankatravelbee.com -d api.lankatravelbee.com
```

#### Step 8: Start Services
```bash
# On server
sudo systemctl start travel-bee-backend
sudo systemctl start travel-bee-frontend
sudo systemctl restart nginx
```

## DNS Configuration

Point your domain to AWS server:
- **A Record**: `lankatravelbee.com` → `18.201.91.97`
- **A Record**: `www.lankatravelbee.com` → `18.201.91.97`
- **A Record**: `api.lankatravelbee.com` → `18.201.91.97`

## Environment Variables

### Backend (.env)
```env
DATABASE_URL=postgresql://travelbee_user:your_password@localhost/travelbee_db
SECRET_KEY=your_secret_key_here
FLASK_ENV=production
MAIL_SERVER=smtp.gmail.com
MAIL_PORT=587
MAIL_USE_TLS=True
MAIL_USERNAME=your_email@gmail.com
MAIL_PASSWORD=your_app_password
```

### Frontend (.env.production)
```env
NEXT_PUBLIC_API_URL=https://api.lankatravelbee.com
NEXT_PUBLIC_SITE_URL=https://lankatravelbee.com
```

## Service Management

### Check Status
```bash
sudo systemctl status travel-bee-backend
sudo systemctl status travel-bee-frontend
sudo systemctl status nginx
```

### Restart Services
```bash
sudo systemctl restart travel-bee-backend
sudo systemctl restart travel-bee-frontend
sudo systemctl reload nginx
```

### View Logs
```bash
# Backend logs
sudo journalctl -u travel-bee-backend -f

# Frontend logs
sudo journalctl -u travel-bee-frontend -f

# Nginx logs
sudo tail -f /var/log/nginx/access.log
sudo tail -f /var/log/nginx/error.log
```

## Troubleshooting

### Common Issues

1. **Database Connection Error**
   ```bash
   # Check PostgreSQL status
   sudo systemctl status postgresql
   
   # Test database connection
   psql -h localhost -U travelbee_user -d travelbee_db
   ```

2. **Port Already in Use**
   ```bash
   # Check what's using the port
   sudo netstat -tlnp | grep :3000
   sudo netstat -tlnp | grep :5001
   ```

3. **SSL Certificate Issues**
   ```bash
   # Renew certificates
   sudo certbot renew --dry-run
   ```

4. **Frontend Build Issues**
   ```bash
   # Rebuild frontend
   cd /opt/travel-bee/frontend
   npm run build
   sudo systemctl restart travel-bee-frontend
   ```

## File Structure on Server
```
/opt/travel-bee/
├── backend/
│   ├── app/
│   ├── requirements.txt
│   ├── .env
│   └── gunicorn_config.py
├── frontend/
│   ├── src/
│   ├── package.json
│   ├── .env.production
│   └── ecosystem.config.js
├── logs/
│   ├── access.log
│   ├── error.log
│   └── frontend.log
└── deployment scripts
```

## Security Considerations

1. **Firewall Rules**: Only ports 22, 80, 443 are open
2. **SSL/TLS**: All traffic encrypted with Let's Encrypt
3. **Database**: PostgreSQL with user permissions
4. **Environment Variables**: Stored securely in .env files
5. **Process Isolation**: Services run under ubuntu user

## Maintenance

### Regular Updates
```bash
# System updates
sudo apt update && sudo apt upgrade

# SSL certificate renewal (automatic via cron)
sudo certbot renew

# Application updates
git pull && ./deploy.sh
```

### Backup
```bash
# Database backup
pg_dump -U travelbee_user travelbee_db > backup_$(date +%Y%m%d).sql

# Application backup
tar -czf travel-bee-backup-$(date +%Y%m%d).tar.gz /opt/travel-bee/
```
# 🚀 Deployment Guide
## AI Road Accident Prevention System - Production Deployment

---

## 📋 Pre-Deployment Checklist

- [ ] Node.js v14+ installed
- [ ] MongoDB setup (local or Atlas)
- [ ] All dependencies installed (`npm install`)
- [ ] Environment variables configured (.env)
- [ ] API tested locally
- [ ] Frontend loads without errors
- [ ] Database indexes created
- [ ] SSL certificates ready (production)

---

## 🏠 Local Development

### 1. Start MongoDB

**Windows (Command Prompt):**
```cmd
mongod
```

**macOS (Homebrew):**
```bash
brew services start mongodb-community
```

**Linux (systemd):**
```bash
sudo systemctl start mongod
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment

Create `.env` file:
```env
NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/road-accident-db
```

### 4. Start Development Server

```bash
npm start
```

Server runs at: `http://localhost:5000`

---

## 🐳 Docker Deployment

### 1. Build Docker Image

```bash
docker build -t road-accident-system:1.0 .
```

### 2. Run with Docker Compose

```bash
docker-compose up -d
```

### 3. Verify Deployment

```bash
# Check running containers
docker ps

# Check logs
docker-compose logs -f

# Test API
curl http://localhost:5000/api/health
```

---

## ☁️ Heroku Deployment

### 1. Create Heroku Account

Visit: https://www.heroku.com/

### 2. Install Heroku CLI

```bash
# Windows
choco install heroku-cli

# macOS
brew tap heroku/brew && brew install heroku

# Linux
curl https://cli-assets.heroku.com/install.sh | sh
```

### 3. Login to Heroku

```bash
heroku login
```

### 4. Create Heroku App

```bash
heroku create your-app-name
```

### 5. Set Environment Variables

```bash
heroku config:set NODE_ENV=production
heroku config:set MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/road-accident-db
```

### 6. Deploy Code

```bash
git push heroku main
```

### 7. Monitor Deployment

```bash
# View logs
heroku logs --tail

# Check app status
heroku open
```

---

## AWS EC2 Deployment

### 1. Launch EC2 Instance

**Configuration:**
- AMI: Ubuntu 22.04 LTS
- Instance Type: t3.medium
- Storage: 30GB
- Security Group: Allow ports 80, 443, 5000

### 2. Connect to Instance

```bash
ssh -i your-key.pem ubuntu@your-instance-ip
```

### 3. Install Dependencies

```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt install nodejs -y

# Install MongoDB
wget -qO - https://www.mongodb.org/static/pgp/server-6.0.asc | sudo apt-key add -
echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/6.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-6.0.list
sudo apt update && sudo apt install mongodb-org -y

# Start MongoDB
sudo systemctl start mongod
```

### 4. Clone & Deploy

```bash
cd /home/ubuntu
git clone https://github.com/your-repo/road-accident-system.git
cd road-accident-system
npm install
```

### 5. Configure Environment

```bash
nano .env
# Add:
# NODE_ENV=production
# PORT=5000
# MONGODB_URI=mongodb://localhost:27017/road-accident-db
```

### 6. Start with PM2 (Process Manager)

```bash
# Install PM2 globally
sudo npm install -g pm2

# Start application
pm2 start backend/server.js --name "accident-system"

# Auto-restart on reboot
pm2 startup
pm2 save
```

### 7. Setup Nginx Reverse Proxy

```bash
sudo apt install nginx -y
sudo nano /etc/nginx/sites-available/default
```

Add configuration:
```nginx
server {
    listen 80;
    server_name your-domain.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Restart Nginx:
```bash
sudo systemctl restart nginx
```

---

## DigitalOcean App Platform

### 1. Create App from GitHub

1. Login to DigitalOcean
2. Click "Create" → "App Platform"
3. Select GitHub repository
4. Configure build & run commands

### 2. Build Configuration

**Build Command:**
```bash
npm install
```

**Run Command:**
```bash
npm start
```

### 3. Environment Variables

Set in DigitalOcean Dashboard:
```
NODE_ENV=production
MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/road-accident-db
```

### 4. Database

- Use DigitalOcean Managed MongoDB
- Or MongoDB Atlas (cloud)

---

## SSL/HTTPS Setup

### Using Let's Encrypt (Free)

```bash
sudo apt install certbot python3-certbot-nginx -y
sudo certbot certonly --nginx -d your-domain.com
```

### Update Nginx Configuration

```nginx
server {
    listen 443 ssl http2;
    server_name your-domain.com;

    ssl_certificate /etc/letsencrypt/live/your-domain.com/fullchain.pem;
    ssl_certificate_key /etc/letsencrypt/live/your-domain.com/privkey.pem;

    location / {
        proxy_pass http://localhost:5000;
        # ... rest of config
    }
}

server {
    listen 80;
    server_name your-domain.com;
    return 301 https://$server_name$request_uri;
}
```

### Auto-Renewal

```bash
sudo systemctl enable certbot.timer
```

---

## Monitoring & Logging

### PM2 Monitoring

```bash
# Monitor application
pm2 monit

# View logs
pm2 logs accident-system

# Save logs
pm2 logs accident-system > app.log
```

### MongoDB Monitoring

```bash
# Connect to MongoDB shell
mongosh

# Check database size
db.stats()

# View collections
show collections

# Check indexes
db.vehicles.getIndexes()
```

### System Monitoring

```bash
# Check CPU & Memory
top

# Check disk space
df -h

# Check port usage
sudo lsof -i :5000
```

---

## Performance Optimization

### 1. Enable Compression

```javascript
// In server.js
const compression = require('compression');
app.use(compression());
```

### 2. Database Optimization

```javascript
// Create indexes
vehicleSchema.index({ timestamp: -1 });
vehicleSchema.index({ riskLevel: 1 });
vehicleSchema.index({ alertTriggered: 1 });
```

### 3. Caching Strategy

```javascript
// Add caching headers
app.use((req, res, next) => {
  res.set('Cache-Control', 'public, max-age=3600');
  next();
});
```

### 4. Load Balancing

Use Nginx to distribute load:

```nginx
upstream backend {
  server localhost:5001;
  server localhost:5002;
  server localhost:5003;
}

server {
  location / {
    proxy_pass http://backend;
  }
}
```

---

## Backup & Recovery

### MongoDB Backup

```bash
# Create backup
mongodump --out /backup/road-accident-db

# Restore backup
mongorestore /backup/road-accident-db
```

### Automated Backups (Cron)

```bash
# Open crontab
crontab -e

# Add daily backup at 2 AM
0 2 * * * mongodump --out /backup/$(date +\%Y-\%m-\%d)
```

---

## Scaling Strategy

### Horizontal Scaling

**Setup Multiple Instances:**
1. Deploy app on multiple servers
2. Use load balancer (Nginx, HAProxy)
3. Share MongoDB database
4. Use sticky sessions if needed

### Vertical Scaling

1. Increase server resources (CPU, RAM)
2. Optimize database indexes
3. Cache frequently accessed data
4. Use CDN for static assets

---

## Troubleshooting

### Issue: Port Already in Use
```bash
# Find process using port 5000
sudo lsof -i :5000

# Kill process
kill -9 <PID>
```

### Issue: MongoDB Connection Failed
```bash
# Check MongoDB status
sudo systemctl status mongod

# Start MongoDB
sudo systemctl start mongod
```

### Issue: High Memory Usage
```bash
# Check memory
free -h

# Clear PM2 logs
pm2 flush

# Restart application
pm2 restart all
```

### Issue: API Not Responding
```bash
# Check server logs
pm2 logs accident-system | tail -50

# Test connectivity
curl http://localhost:5000/api/health
```

---

## Security Hardening

### 1. Update Dependencies Regularly
```bash
npm update
npm audit fix
```

### 2. Enable HTTPS/SSL
- Purchase/use Let's Encrypt certificate
- Redirect HTTP to HTTPS

### 3. Firewall Configuration
```bash
# Allow only required ports
sudo ufw allow 22   # SSH
sudo ufw allow 80   # HTTP
sudo ufw allow 443  # HTTPS
sudo ufw enable
```

### 4. MongoDB Authentication
```javascript
// In connection string
mongodb://username:password@host:27017/database
```

### 5. Environment Variables
- Never commit .env to git
- Use .gitignore
- Store secrets securely

---

## Maintenance Plan

### Daily
- Monitor server logs
- Check error rates
- Verify backups

### Weekly
- Review performance metrics
- Update dependencies
- Clean old MongoDB records

### Monthly
- Full system audit
- Security patches
- Capacity planning

### Quarterly
- Performance optimization
- Database optimization
- Feature updates

---

## Health Checks

### Automated Health Monitoring

```bash
# Add to crontab
*/5 * * * * curl -f http://localhost:5000/api/health || systemctl restart accident-system
```

### Status Page

Create status.json endpoint:
```javascript
app.get('/api/status', async (req, res) => {
  const dbStatus = await checkDatabase();
  res.json({
    api: 'operational',
    database: dbStatus,
    uptime: process.uptime()
  });
});
```

---

## Production Checklist

- [ ] HTTPS/SSL enabled
- [ ] Environment variables configured
- [ ] Database backups scheduled
- [ ] Monitoring & logging setup
- [ ] Error alerts configured
- [ ] Regular security audits
- [ ] Performance benchmarked
- [ ] Load testing done
- [ ] Documentation updated
- [ ] Incident response plan ready

---

**Questions? Refer to [README.md](README.md) or [API_DOCUMENTATION.md](API_DOCUMENTATION.md)**

---

**Version**: 1.0.0 | **Last Updated**: February 2026 | **Status**: Production Ready ✅

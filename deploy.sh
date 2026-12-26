#!/usr/bin/env bash

# ==============================================================================
# Miraii India — Hostinger VPS Automated Production Deployment Script
# Domain Target: https://miraiiindia.com / https://www.miraiiindia.com
# ==============================================================================

set -e

DOMAIN="miraiiindia.com"
WWW_DOMAIN="www.miraiiindia.com"
APP_DIR="/var/www/miraiiindia"
PORT=5000

echo "🚀 Starting automated Hostinger VPS deployment for ${DOMAIN}..."

# 1. Update system packages & install Node.js (v20 LTS), Nginx, Certbot, PM2
echo "📦 Updating system packages & dependencies..."
sudo apt-get update -y
sudo apt-get install -y curl git nginx certbot python3-certbot-nginx

if ! command -v node &> /dev/null; then
    echo "⚙️ Installing Node.js v20 LTS..."
    curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

if ! command -v pm2 &> /dev/null; then
    echo "⚙️ Installing PM2 process manager globally..."
    sudo npm install -g pm2
fi

# 2. Setup production application directory
echo "📁 Setting up application directory at ${APP_DIR}..."
sudo mkdir -p ${APP_DIR}
sudo chown -R $USER:$USER ${APP_DIR}

# 3. Build Vite frontend static assets
echo "🔨 Building frontend application bundle..."
npm install
npm run build

# 4. Copy build distribution and server files
echo "🚚 Copying built distribution files..."
cp -r dist/* ${APP_DIR}/
mkdir -p ${APP_DIR}/server
cp -r server/* ${APP_DIR}/server/
cp package.json package-lock.json ${APP_DIR}/

# 5. Install production dependencies for Express backend
echo "⚡ Installing backend production dependencies..."
cd ${APP_DIR}
npm install --omit=dev express express-rate-limit cors dotenv

# 6. Configure PM2 for Express Backend Daemon
echo "🔄 Configuring PM2 process manager for backend service..."
pm2 stop miraii-backend 2>/dev/null || true
pm2 delete miraii-backend 2>/dev/null || true
pm2 start server/index.js --name "miraii-backend" --env production
pm2 save
sudo env PATH=$PATH:/usr/bin /usr/lib/node_modules/pm2/bin/pm2 startup systemd -u $USER --hp $HOME || true

# 7. Configure Nginx Web Server with SPA routing & reverse proxy
echo "🌐 Provisioning Nginx server block..."
NGINX_CONF="/etc/nginx/sites-available/miraiiindia"

sudo bash -c "cat > ${NGINX_CONF}" <<'EOF'
server {
    listen 80;
    listen [::]:80;
    server_name miraiiindia.com www.miraiiindia.com;

    root /var/www/miraiiindia;
    index index.html;

    # Gzip Compression for maximum page speed
    gzip on;
    gzip_types text/plain text/css application/json application/javascript text/xml application/xml application/xml+rss text/javascript image/svg+xml;
    gzip_min_length 256;

    # SPA Client-Side Routing
    location / {
        try_files $uri $uri/ /index.html;
    }

    # Express API Proxy with Rate Limiting
    location /api/ {
        proxy_pass http://127.0.0.1:5000/api/;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }

    # Static Assets Caching
    location ~* \.(js|css|png|jpg|jpeg|gif|ico|svg|webp|woff|woff2|ttf|eot)$ {
        expires 30d;
        add_header Cache-Control "public, no-transform";
    }

    # Security Headers
    add_header X-Frame-Options "SAMEORIGIN" always;
    add_header X-XSS-Protection "1; mode=block" always;
    add_header X-Content-Type-Options "nosniff" always;
}
EOF

# Enable site & reload Nginx
sudo ln -sf /etc/nginx/sites-available/miraiiindia /etc/nginx/sites-enabled/
sudo rm -f /etc/nginx/sites-enabled/default
sudo nginx -t
sudo systemctl restart nginx

# 8. Setup SSL Certificate via Certbot (Let's Encrypt)
echo "🔒 Requesting SSL Certificate from Let's Encrypt..."
sudo certbot --nginx -d miraiiindia.com -d www.miraiiindia.com --non-interactive --agree-tos -m info@miraiiindia.com --redirect || echo "⚠️ SSL setup step finished. Ensure domain DNS A record points to this VPS IP."

echo "✅ Hostinger VPS Deployment Complete!"
echo "🌐 Site active at: https://miraiiindia.com"
echo "⚡ Backend API active at: http://localhost:5000/api/health"

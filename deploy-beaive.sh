#!/bin/bash

# beAIve deployment script
echo "Starting beAIve deployment..."
echo ""

# Get current directory (should be /var/www/beAIve)
CURRENT_DIR=$(pwd)
echo "Working in: $CURRENT_DIR"

# Install Node.js if not installed
if ! command -v node &> /dev/null; then
    echo "Installing Node.js..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

# Install PM2 globally
sudo npm install -g pm2

# Install dependencies
npm install

# Build the project
npm run build

# Copy Nginx config from current directory
sudo cp $CURRENT_DIR/beaive.com /etc/nginx/sites-available/
sudo ln -sf /etc/nginx/sites-available/beaive.com /etc/nginx/sites-enabled/

# Remove default Nginx config if exists
sudo rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx

# Stop any existing PM2 processes
pm2 delete beaive 2>/dev/null || true

# Start the application with PM2
pm2 start npm --name "beaive" -- start
pm2 startup
pm2 save

# Get SSL certificate
sudo certbot --nginx -d beaive.com -d www.beaive.com --non-interactive --agree-tos --email pakjoe@reainmaker.ai

echo "Deployment complete! Your website should be live at https://beaive.com"
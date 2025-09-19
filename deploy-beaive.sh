#!/bin/bash

# beAIve deployment script
echo "Starting beAIve deployment..."

# Install Node.js if not installed
if ! command -v node &> /dev/null; then
    echo "Installing Node.js..."
    curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
    sudo apt-get install -y nodejs
fi

# Install PM2 globally
sudo npm install -g pm2

# Create project directory
sudo mkdir -p /var/www/beaive
cd /var/www/beaive

# Clone or copy your project files here
# git clone <your-repo-url> .

# Install dependencies
npm install

# Build the project
npm run build

# Copy Nginx config
sudo cp beaive.com /etc/nginx/sites-available/
sudo ln -sf /etc/nginx/sites-available/beaive.com /etc/nginx/sites-enabled/

# Remove default Nginx config if exists
sudo rm -f /etc/nginx/sites-enabled/default

# Test Nginx configuration
sudo nginx -t

# Restart Nginx
sudo systemctl restart nginx

# Start the application with PM2
pm2 start npm --name "beaive" -- start
pm2 startup
pm2 save

# Get SSL certificate
sudo certbot --nginx -d beaive.com -d www.beaive.com --non-interactive --agree-tos --email pakjoe@reainmaker.ai

echo "Deployment complete! Your website should be live at https://beaive.com"
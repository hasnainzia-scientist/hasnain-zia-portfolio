# DigitalOcean Deployment Guide

This project is fully optimized and ready to be deployed on DigitalOcean. You can choose between two primary deployment methods: **DigitalOcean App Platform** (recommended for ease of use) or **DigitalOcean Droplet** (recommended for full control).

## Method 1: DigitalOcean App Platform (Recommended)

The App Platform is a Platform-as-a-Service (PaaS) that automatically builds and deploys your code directly from GitHub.

1. **Push your code to GitHub:**
   Ensure your latest code, including the `do-app.yaml` file, is pushed to your GitHub repository.

2. **Create the App in DigitalOcean:**
   - Log in to your DigitalOcean dashboard.
   - Click **Create** -> **Apps**.
   - Select **GitHub** as your source and choose your repository.
   - DigitalOcean will automatically detect the `do-app.yaml` App Spec file and configure the build settings (`npm run build`) and output directory (`dist`).

3. **Deploy:**
   - Review the settings and click **Create Resources**.
   - DigitalOcean will build your Vite app and deploy it to their global CDN.
   - Once deployed, you can add your custom domain in the App settings.

## Method 2: DigitalOcean Droplet (Nginx)

If you prefer managing your own server, you can deploy the app on a Droplet using Nginx.

1. **Create a Droplet:**
   - Create an Ubuntu Droplet (e.g., Ubuntu 24.04 LTS).
   - SSH into your Droplet.

2. **Install Node.js and Nginx:**
   ```bash
   sudo apt update
   sudo apt install nginx
   curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
   sudo apt install -y nodejs
   ```

3. **Clone and Build the App:**
   ```bash
   git clone <your-repo-url> portfolio
   cd portfolio
   npm install
   npm run build
   ```

4. **Copy Build Files to Web Root:**
   ```bash
   sudo mkdir -p /var/www/html/dist
   sudo cp -r dist/* /var/www/html/dist/
   ```

5. **Configure Nginx:**
   - Copy the provided `nginx.conf` file to the Nginx sites-available directory:
   ```bash
   sudo cp nginx.conf /etc/nginx/sites-available/portfolio
   ```
   - Edit the file to replace `server_name _;` with your actual domain name (`server_name hasnainzia.com www.hasnainzia.com;`).
   - Enable the site and restart Nginx:
   ```bash
   sudo ln -s /etc/nginx/sites-available/portfolio /etc/nginx/sites-enabled/
   sudo rm /etc/nginx/sites-enabled/default
   sudo nginx -t
   sudo systemctl restart nginx
   ```

6. **Secure with SSL (Certbot):**
   ```bash
   sudo apt install certbot python3-certbot-nginx
   sudo certbot --nginx -d hasnainzia.com -d www.hasnainzia.com
   ```

## Performance & SEO Optimizations Included

- **Vite Manual Chunking:** Code splitting is configured in `vite.config.ts` to separate vendor libraries (React, Framer Motion, Lucide) from your application code, improving caching and load times.
- **Structured Data (JSON-LD):** Schema.org structured data has been added to the `Home` and `BlogPost` pages to enhance search engine understanding.
- **Canonical URLs:** Every page now specifies a canonical URL to prevent duplicate content issues.
- **Sitemap & Robots.txt:** A `sitemap.xml` and `robots.txt` have been added to the `public/` directory to guide search engine crawlers.
- **Nginx Caching & Gzip:** The provided `nginx.conf` includes aggressive caching for static assets (1 year) and Gzip compression for text-based resources.

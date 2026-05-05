# 🚀 Hostinger VPS Deployment Guide — Inspireit IT Solutions

This guide outlines the steps to deploy your Next.js application to a Hostinger Shared VPS environment using **Standalone Mode** for maximum performance and minimum disk usage.

## 1. Preparation & Cleanup (Local Machine)
Before zipping your code, remove heavy build artifacts to keep the transfer fast.

**Run these commands in your project root:**
```powershell
# Remove build and dependency folders
Remove-Item -Recurse -Force .next
Remove-Item -Recurse -Force node_modules
```

**Zip the project:**
Create a zip file (e.g., `inspireit-app.zip`) containing everything EXCEPT `.next`, `node_modules`, and `.git`.

---

## 2. Server Setup (Hostinger VPS)
Connect to your VPS via SSH (using PuTTY or Terminal).

### Install Node.js & PM2
If not already installed, run:
```bash
# Update system
sudo apt update

# Install Node.js (Version 20+)
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 (Process Manager)
sudo npm install -g pm2
```

---

## 3. Deployment Steps

### A. Upload & Unzip
1. Upload your `inspireit-app.zip` via FileZilla (SFTP) or Hostinger File Manager.
2. Unzip in your target directory:
   ```bash
   unzip inspireit-app.zip -d ~/inspireit
   cd ~/inspireit
   ```

### B. Install Dependencies & Build
```bash
npm install --legacy-peer-deps
npm run build
```

### C. Launch with PM2
Since we enabled `standalone` mode, we should run the generated `server.js` for maximum efficiency.
```bash
# Start the production server
pm2 start .next/standalone/server.js --name "inspireit-web"

# Save PM2 list so it restarts on server reboot
pm2 save
pm2 startup
```

---

## 4. Domain & SSL (Hostinger Panel)
1. **Reverse Proxy (Nginx)**: If you are using a standard VPS, you'll need to point Nginx to port `3000` (or `4028` as per your config).
   - Locate your Nginx config: `/etc/nginx/sites-available/default`
   - Update `proxy_pass http://localhost:4028;`
2. **SSL**: Run `sudo certbot --nginx` to install a free Let's Encrypt certificate.

---

## 5. Performance Tips for Shared VPS
- **Memory Limit**: Next.js builds can be memory-intensive. If the build fails on the VPS, build it locally first, and upload the `.next/standalone` and `.next/static` folders directly.
- **Static Assets**: Ensure the `public` folder is copied into `.next/standalone/public` if it's missing.

---

### 🟢 Status: Ready for QA
The app is configured for high-speed delivery with a minimal footprint. Use `pm2 logs inspireit-web` to monitor the live application.

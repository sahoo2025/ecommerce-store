# ShopHub Deployment Guide for Beginners

This guide will help you deploy your ShopHub e-commerce application to the web so anyone can access it.

## Table of Contents
1. [Deployment Options Overview](#deployment-options)
2. [Option 1: Vercel (Easiest for Beginners)](#option-1-vercel)
3. [Option 2: Heroku (Beginner-Friendly)](#option-2-heroku)
4. [Option 3: Railway (Modern & Simple)](#option-3-railway)
5. [Option 4: DigitalOcean (More Control)](#option-4-digitalocean)
6. [Database Setup](#database-setup)
7. [Environment Configuration](#environment-setup)
8. [Testing Your Deployment](#testing)
9. [Common Issues & Solutions](#troubleshooting)

---

## Deployment Options Overview

| Option | Difficulty | Cost | Best For |
|--------|------------|------|----------|
| **Vercel** | Very Easy | Free tier available | Frontend + Serverless |
| **Heroku** | Easy | Free tier available | Full-stack apps |
| **Railway** | Easy | $5/month starts | Modern deployment |
| **DigitalOcean** | Medium | $5/month starts | Full control |

---

## Option 1: Vercel (Recommended for Beginners)

### Why Choose Vercel?
- **Free tier available**
- **Automatic deployments from GitHub**
- **Easy to use**
- **Great for frontend + serverless backend**

### Step 1: Prepare Your Project

1. **Create GitHub Repository**:
   ```bash
   # If you haven't already
   git init
   git add .
   git commit -m "Initial commit"
   
   # Create repository on GitHub first, then:
   git remote add origin https://github.com/yourusername/ecommerce-store.git
   git push -u origin main
   ```

2. **Update Project Structure for Vercel**:
   - Create `vercel.json` in project root:
   ```json
   {
     "version": 2,
     "builds": [
       {
         "src": "backend/server.js",
         "use": "@vercel/node"
       },
       {
         "src": "frontend/**/*",
         "use": "@vercel/static"
       }
     ],
     "routes": [
       {
         "src": "/api/(.*)",
         "dest": "/backend/server.js"
       },
       {
         "src": "/(.*)",
         "dest": "/frontend/$1"
       }
     ]
   }
   ```

3. **Update Backend for Vercel**:
   ```javascript
   // In backend/server.js, add at the top:
   module.exports = app;
   ```

### Step 2: Deploy to Vercel

1. **Sign Up for Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Sign up with GitHub

2. **Import Project**:
   - Click "New Project"
   - Select your GitHub repository
   - Vercel will auto-detect settings

3. **Configure Environment Variables**:
   - Add your MongoDB URI
   - Add JWT secret
   - Add any other env variables

4. **Deploy**:
   - Click "Deploy"
   - Wait for deployment to complete
   - Get your live URL!

---

## Option 2: Heroku (Beginner-Friendly)

### Why Choose Heroku?
- **Free tier available**
- **Supports Node.js well**
- **Easy database integration**
- **Good for learning deployment**

### Step 1: Prepare for Heroku

1. **Install Heroku CLI**:
   - Download from [devcenter.heroku.com/articles/heroku-cli](https://devcenter.heroku.com/articles/heroku-cli)

2. **Create Heroku App**:
   ```bash
   heroku login
   heroku create your-unique-app-name
   ```

3. **Update Package.json**:
   ```json
   {
     "scripts": {
       "start": "node server.js",
       "dev": "nodemon server.js"
     },
     "engines": {
       "node": "16.x"
     }
   }
   ```

4. **Create Procfile**:
   ```
   web: node backend/server.js
   ```

### Step 2: Deploy to Heroku

1. **Push to Heroku**:
   ```bash
   git add .
   git commit -m "Ready for Heroku"
   git push heroku main
   ```

2. **Set Environment Variables**:
   ```bash
   heroku config:set MONGODB_URI=your-mongodb-uri
   heroku config:set JWT_SECRET=your-jwt-secret
   ```

3. **Open Your App**:
   ```bash
   heroku open
   ```

---

## Option 3: Railway (Modern & Simple)

### Why Choose Railway?
- **Modern deployment platform**
- **Simple configuration**
- **Good database options**
- **Reasonable pricing**

### Step 1: Deploy to Railway

1. **Sign Up for Railway**:
   - Go to [railway.app](https://railway.app)
   - Sign up with GitHub

2. **Deploy from GitHub**:
   - Click "New Project"
   - "Deploy from GitHub repo"
   - Select your repository

3. **Configure**:
   - Railway will detect Node.js
   - Set environment variables
   - Add database (Railway has PostgreSQL, but you can use MongoDB Atlas)

4. **Deploy**:
   - Click "Deploy"
   - Get your live URL

---

## Option 4: DigitalOcean (More Control)

### Why Choose DigitalOcean?
- **Full server control**
- **Affordable ($5/month)**
- **Great learning experience**
- **Scalable**

### Step 1: Server Setup

1. **Create DigitalOcean Account**:
   - Go to [digitalocean.com](https://digitalocean.com)
   - Create account (get $200 free credit)

2. **Create Droplet**:
   - Choose "Ubuntu" (latest LTS)
   - Choose basic plan ($5/month)
   - Choose region closest to you
   - Add SSH key

3. **Connect to Server**:
   ```bash
   ssh root@your-server-ip
   ```

### Step 2: Server Configuration

1. **Update Server**:
   ```bash
   apt update && apt upgrade -y
   ```

2. **Install Node.js**:
   ```bash
   curl -fsSL https://deb.nodesource.com/setup_16.x | sudo -E bash -
   apt-get install -y nodejs
   ```

3. **Install PM2**:
   ```bash
   npm install -g pm2
   ```

4. **Install Nginx**:
   ```bash
   apt install nginx -y
   ```

### Step 3: Deploy Your App

1. **Clone Your Repository**:
   ```bash
   cd /var/www
   git clone https://github.com/yourusername/ecommerce-store.git
   cd ecommerce-store
   ```

2. **Install Dependencies**:
   ```bash
   cd backend
   npm install
   ```

3. **Set Environment Variables**:
   ```bash
   nano .env
   ```
   Add your production environment variables.

4. **Start App with PM2**:
   ```bash
   pm2 start backend/server.js --name "shophub"
   pm2 startup
   pm2 save
   ```

5. **Configure Nginx**:
   ```bash
   nano /etc/nginx/sites-available/shophub
   ```
   Add Nginx configuration (see below).

---

## Database Setup

### Option 1: MongoDB Atlas (Recommended for Beginners)

1. **Create MongoDB Atlas Account**:
   - Go to [cloud.mongodb.com](https://cloud.mongodb.com)
   - Create free account

2. **Create Cluster**:
   - Choose "Free" plan
   - Select cloud provider and region
   - Create cluster

3. **Get Connection String**:
   - Click "Connect"
   - Choose "Connect your application"
   - Copy the connection string

4. **Whitelist IP**:
   - Add your server IP (0.0.0.0/0 for all IPs)

### Option 2: Self-Hosted MongoDB

1. **Install MongoDB**:
   ```bash
   wget -qO - https://www.mongodb.org/static/pgp/server-5.0.asc | sudo apt-key add -
   echo "deb [ arch=amd64,arm64 ] https://repo.mongodb.org/apt/ubuntu focal/mongodb-org/5.0 multiverse" | sudo tee /etc/apt/sources.list.d/mongodb-org-5.0.list
   sudo apt-get update
   sudo apt-get install -y mongodb-org
   ```

2. **Start MongoDB**:
   ```bash
   sudo systemctl start mongod
   sudo systemctl enable mongod
   ```

---

## Environment Setup

### Production Environment Variables

Create a `.env` file with these variables:

```env
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce

# JWT
JWT_SECRET=your-super-secret-production-jwt-key

# Server
PORT=5000
NODE_ENV=production

# CORS (your frontend URL)
FRONTEND_URL=https://your-domain.com
```

### Security Best Practices

1. **Use Strong Secrets**:
   ```bash
   # Generate strong JWT secret
   node -e "console.log(require('crypto').randomBytes(64).toString('hex'))"
   ```

2. **Enable HTTPS**:
   - Use Let's Encrypt for free SSL
   - Redirect HTTP to HTTPS

3. **Set Up Firewall**:
   ```bash
   ufw allow ssh
   ufw allow 'Nginx Full'
   ufw enable
   ```

---

## Nginx Configuration

Create `/etc/nginx/sites-available/shophub`:

```nginx
server {
    listen 80;
    server_name your-domain.com;

    # Frontend
    location / {
        root /var/www/ecommerce-store/frontend;
        try_files $uri $uri/ /index.html;
    }

    # Backend API
    location /api {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
        proxy_cache_bypass $http_upgrade;
    }
}
```

Enable the site:
```bash
ln -s /etc/nginx/sites-available/shophub /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

---

## Testing Your Deployment

### Checklist Before Going Live

- [ ] Database connection works
- [ ] All API endpoints respond
- [ ] Frontend loads correctly
- [ ] User registration/login works
- [ ] Products display correctly
- [ ] Shopping cart functions
- [ ] Checkout process works
- [ ] Admin panel accessible

### Testing Commands

```bash
# Test backend
curl http://your-domain.com/api/products

# Test frontend
curl http://your-domain.com

# Check PM2 status
pm2 status

# Check Nginx logs
tail -f /var/log/nginx/error.log
```

---

## Troubleshooting

### Common Issues & Solutions

1. **Database Connection Failed**:
   - Check MongoDB URI
   - Verify IP whitelist
   - Check firewall settings

2. **API Not Responding**:
   - Check PM2 status
   - Check server logs
   - Verify port binding

3. **Frontend Not Loading**:
   - Check Nginx configuration
   - Verify file paths
   - Check browser console

4. **CORS Errors**:
   - Update CORS settings
   - Verify frontend URL
   - Check API routes

### Getting Help

1. **Check Logs**:
   ```bash
   pm2 logs shophub
   tail -f /var/log/nginx/access.log
   ```

2. **Restart Services**:
   ```bash
   pm2 restart shophub
   systemctl restart nginx
   ```

3. **Monitor Performance**:
   ```bash
   pm2 monit
   htop
   ```

---

## Next Steps After Deployment

1. **Set Up Monitoring**:
   - Use PM2 monitoring
   - Set up uptime monitoring
   - Monitor database performance

2. **Set Up Backups**:
   - Database backups
   - Code repository backups
   - File system backups

3. **Scale as Needed**:
   - Add more server resources
   - Use load balancers
   - Optimize database queries

4. **Security Hardening**:
   - Regular updates
   - Security audits
   - Rate limiting

---

## Quick Start Summary

For absolute beginners, I recommend:

1. **Start with Vercel** (easiest)
2. **Use MongoDB Atlas** (no server management)
3. **Deploy from GitHub** (automatic updates)
4. **Test thoroughly** before sharing

Your ShopHub application will be live and accessible to users worldwide!

---

**Need help?** Check the logs, search online for specific error messages, or ask for help in developer communities.

# 🎯 Complete Setup & Deployment Guide

## Table of Contents
1. [Prerequisites](#prerequisites)
2. [Local Development Setup](#local-development-setup)
3. [MongoDB Setup](#mongodb-setup)
4. [Email Configuration](#email-configuration)
5. [Cloudinary Setup](#cloudinary-setup)
6. [Running the Application](#running-the-application)
7. [Production Deployment](#production-deployment)
8. [Common Issues](#common-issues)

---

## Prerequisites

Before you begin, ensure you have:
- ✅ Node.js v16 or higher ([Download](https://nodejs.org/))
- ✅ npm or yarn
- ✅ Git ([Download](https://git-scm.com/))
- ✅ MongoDB (local or Atlas account)
- ✅ Code editor (VS Code recommended)

Check versions:
```powershell
node --version
npm --version
git --version
```

---

## Local Development Setup

### 1. Clone the Repository
```powershell
git clone <your-repo-url>
cd Portfolio
```

### 2. Install All Dependencies
```powershell
# This installs dependencies for root, client, and server
npm run install-all
```

Or install separately:
```powershell
# Root
npm install

# Server
cd server
npm install

# Client
cd ../client
npm install
cd ..
```

### 3. Environment Configuration

#### Server Environment (.env)
Create `server/.env` file:

```env
# Server
PORT=5000
NODE_ENV=development

# Database
MONGODB_URI=mongodb://localhost:27017/portfolio

# JWT
JWT_SECRET=your_super_secret_jwt_key_min_32_characters_long

# Admin (Initial)
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=admin123

# Frontend
CLIENT_URL=http://localhost:5173

# Optional: Email (for contact form)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=your.email@gmail.com

# Optional: Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

#### Client Environment (.env - Optional)
Create `client/.env` file:

```env
VITE_API_URL=http://localhost:5000
```

---

## MongoDB Setup

### Option A: Local MongoDB (Windows)

1. **Download MongoDB**
   - Visit [MongoDB Download Center](https://www.mongodb.com/try/download/community)
   - Download MongoDB Community Server
   - Install with default settings

2. **Start MongoDB**
```powershell
# Start MongoDB service
net start MongoDB

# Or run mongod directly
mongod --dbpath "C:\data\db"
```

3. **Verify Connection**
```powershell
mongosh
# Should connect to mongodb://localhost:27017
```

### Option B: MongoDB Atlas (Cloud - Recommended)

1. **Create Account**
   - Go to [MongoDB Atlas](https://www.mongodb.com/atlas)
   - Sign up for free

2. **Create Cluster**
   - Click "Build a Database"
   - Choose FREE tier (M0)
   - Select region closest to you
   - Click "Create Cluster"

3. **Setup Database Access**
   - Go to "Database Access"
   - Add New Database User
   - Set username and password
   - Choose "Atlas Admin" role

4. **Setup Network Access**
   - Go to "Network Access"
   - Add IP Address
   - Choose "Allow Access from Anywhere" (0.0.0.0/0) for development
   - Confirm

5. **Get Connection String**
   - Go to "Database"
   - Click "Connect"
   - Choose "Connect your application"
   - Copy connection string
   - Replace `<password>` with your database user password
   - Update `MONGODB_URI` in `server/.env`

Example:
```env
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/portfolio?retryWrites=true&w=majority
```

---

## Email Configuration

### Gmail Setup (for Contact Form)

1. **Enable 2-Factor Authentication**
   - Go to Google Account settings
   - Security → 2-Step Verification
   - Enable it

2. **Generate App Password**
   - Go to Security → 2-Step Verification
   - Scroll to "App passwords"
   - Select "Mail" and "Windows Computer"
   - Generate password
   - Copy the 16-character password

3. **Update .env**
```env
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=xxxx xxxx xxxx xxxx  # The app password
EMAIL_FROM=your.email@gmail.com
```

### Alternative Email Services

**SendGrid:**
```env
EMAIL_HOST=smtp.sendgrid.net
EMAIL_PORT=587
EMAIL_USER=apikey
EMAIL_PASS=your_sendgrid_api_key
```

**Mailgun:**
```env
EMAIL_HOST=smtp.mailgun.org
EMAIL_PORT=587
EMAIL_USER=your_mailgun_username
EMAIL_PASS=your_mailgun_password
```

---

## Cloudinary Setup

### 1. Create Account
- Go to [Cloudinary](https://cloudinary.com/)
- Sign up for free

### 2. Get Credentials
- Dashboard → Account Details
- Copy:
  - Cloud Name
  - API Key
  - API Secret

### 3. Update .env
```env
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret
```

---

## Running the Application

### Seed the Database (First Time Only)
```powershell
cd server
node seed.js
cd ..
```

This creates:
- ✅ Admin user (admin@portfolio.com / admin123)
- ✅ Sample projects
- ✅ Sample skills

### Start Development Server

**Option 1: Run Both (Recommended)**
```powershell
npm run dev
```

**Option 2: Run Separately**
```powershell
# Terminal 1 - Backend
npm run server

# Terminal 2 - Frontend
npm run client
```

### Access the Application

- **Frontend**: http://localhost:5173
- **Backend**: http://localhost:5000
- **Admin Panel**: http://localhost:5173/admin/login

**Default Admin Login:**
- Email: admin@portfolio.com
- Password: admin123

⚠️ **IMPORTANT**: Change admin password after first login!

---

## Production Deployment

### 1. Frontend Deployment (Vercel)

#### Via Vercel Dashboard:

1. **Prepare Code**
```powershell
cd client
npm run build
# Verify dist folder is created
```

2. **Deploy to Vercel**
   - Push code to GitHub
   - Go to [Vercel](https://vercel.com/)
   - Import repository
   - Configure:
     - Framework: Vite
     - Root Directory: `client`
     - Build Command: `npm run build`
     - Output Directory: `dist`

3. **Environment Variables**
   Add in Vercel dashboard:
   ```
   VITE_API_URL=https://your-backend-url.onrender.com
   ```

4. **Deploy**

#### Via Vercel CLI:
```powershell
cd client
npm install -g vercel
vercel login
vercel
```

### 2. Backend Deployment (Render)

1. **Prepare Code**
   - Push code to GitHub
   - Ensure `server/package.json` has:
   ```json
   {
     "scripts": {
       "start": "node server.js"
     }
   }
   ```

2. **Deploy to Render**
   - Go to [Render](https://render.com/)
   - New → Web Service
   - Connect GitHub repository
   - Configure:
     - Name: portfolio-backend
     - Root Directory: `server`
     - Environment: Node
     - Build Command: `npm install`
     - Start Command: `npm start`

3. **Environment Variables**
   Add in Render dashboard:
   ```
   NODE_ENV=production
   MONGODB_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_production_jwt_secret
   CLIENT_URL=https://your-frontend.vercel.app
   ADMIN_EMAIL=admin@portfolio.com
   ADMIN_PASSWORD=your_secure_password
   EMAIL_HOST=smtp.gmail.com
   EMAIL_PORT=587
   EMAIL_USER=your.email@gmail.com
   EMAIL_PASS=your_app_password
   EMAIL_FROM=your.email@gmail.com
   CLOUDINARY_CLOUD_NAME=your_cloud_name
   CLOUDINARY_API_KEY=your_api_key
   CLOUDINARY_API_SECRET=your_api_secret
   ```

4. **Deploy**

### 3. Update CORS

Update `server/server.js`:
```javascript
app.use(cors({
  origin: [
    'http://localhost:5173',
    'https://your-frontend.vercel.app'
  ],
  credentials: true
}));
```

### 4. Update API URL in Frontend

Update `client/src/App.jsx` or create axios config:
```javascript
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000';
```

### Alternative Deployment Platforms

**Frontend:**
- Netlify
- GitHub Pages
- AWS Amplify
- Firebase Hosting

**Backend:**
- Railway
- Heroku
- DigitalOcean App Platform
- AWS Elastic Beanstalk

---

## Common Issues

### Port Already in Use

**Windows:**
```powershell
# Find process
netstat -ano | findstr :5000

# Kill process (replace PID)
taskkill /PID <PID> /F
```

**Mac/Linux:**
```bash
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Failed

**Check if MongoDB is running:**
```powershell
# Windows
net start MongoDB

# Check connection
mongosh
```

**Atlas Connection Issues:**
- Verify username/password
- Check network access (whitelist IP)
- Ensure connection string is correct
- Check if cluster is active

### Module Not Found Errors

```powershell
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

### Build Errors

**Frontend:**
```powershell
cd client
rm -rf node_modules dist package-lock.json
npm install
npm run build
```

**Backend:**
```powershell
cd server
rm -rf node_modules package-lock.json
npm install
```

### CORS Errors

Update `server/server.js`:
```javascript
app.use(cors({
  origin: process.env.CLIENT_URL || 'http://localhost:5173',
  credentials: true
}));
```

### JWT Authentication Errors

- Verify `JWT_SECRET` is set in `.env`
- Ensure token is being sent in headers
- Check token expiration

### Email Not Sending

- Verify email credentials
- Check Gmail app password (not regular password)
- Enable "Less secure app access" (if using regular password)
- Check email service is not blocking

---

## Scripts Reference

**Root Directory:**
```powershell
npm run dev          # Run both frontend & backend
npm run server       # Run backend only
npm run client       # Run frontend only
npm run install-all  # Install all dependencies
npm run build        # Build frontend
```

**Server Directory:**
```powershell
npm start           # Production start
npm run dev         # Development with nodemon
node seed.js        # Seed database
```

**Client Directory:**
```powershell
npm run dev         # Development server
npm run build       # Production build
npm run preview     # Preview production build
```

---

## Production Checklist

Before deploying to production:

- [ ] Change admin password
- [ ] Update JWT_SECRET
- [ ] Use MongoDB Atlas (not local)
- [ ] Set NODE_ENV=production
- [ ] Update all URLs to production URLs
- [ ] Test all features
- [ ] Enable HTTPS
- [ ] Setup monitoring
- [ ] Backup database
- [ ] Update README with live URLs
- [ ] Test mobile responsiveness
- [ ] Check SEO meta tags
- [ ] Add Google Analytics (optional)

---

## Security Best Practices

1. **Never commit .env files**
2. **Use strong JWT secrets (32+ characters)**
3. **Change default admin credentials**
4. **Use HTTPS in production**
5. **Validate all inputs**
6. **Rate limit API endpoints**
7. **Keep dependencies updated**
8. **Use environment-specific configs**

---

## Support & Resources

- 📚 [MongoDB Documentation](https://docs.mongodb.com/)
- 📚 [React Documentation](https://react.dev/)
- 📚 [Express Documentation](https://expressjs.com/)
- 📚 [Vercel Documentation](https://vercel.com/docs)
- 📚 [Render Documentation](https://render.com/docs)

---

**Need Help?** Create an issue on GitHub or contact support.

**Happy Coding! 🚀**

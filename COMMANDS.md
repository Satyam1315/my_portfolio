# 🎯 Command Reference Guide

Quick reference for all commands you'll need.

---

## 📥 Initial Setup

```powershell
# Clone repository
git clone <your-repo-url>
cd Portfolio

# Install all dependencies (root + client + server)
npm run install-all

# Create environment file
cd server
copy .env.example .env
# Edit .env with your configurations
cd ..

# Seed database with sample data
cd server
node seed.js
cd ..
```

---

## 🚀 Running the Application

### Development Mode

```powershell
# Run both frontend and backend together (recommended)
npm run dev

# Run backend only
npm run server

# Run frontend only
npm run client
```

### Production Mode

```powershell
# Build frontend
cd client
npm run build

# Start backend in production
cd server
npm start
```

---

## 🗄️ Database Commands

### MongoDB Local (Windows)

```powershell
# Start MongoDB service
net start MongoDB

# Stop MongoDB service
net stop MongoDB

# Connect to MongoDB shell
mongosh

# Run MongoDB daemon manually
mongod --dbpath "C:\data\db"
```

### Database Operations

```powershell
# Seed database
cd server
node seed.js

# In MongoDB shell
mongosh
use portfolio
db.users.find()        # View users
db.projects.find()     # View projects
db.skills.find()       # View skills
db.messages.find()     # View messages
db.dropDatabase()      # Drop database (be careful!)
```

---

## 📦 Package Management

### Install Dependencies

```powershell
# Install all (root, client, server)
npm run install-all

# Root only
npm install

# Server only
cd server
npm install

# Client only
cd client
npm install
```

### Update Dependencies

```powershell
# Check for updates
npm outdated

# Update all packages
npm update

# Update specific package
npm install package-name@latest
```

### Clean Install

```powershell
# Root
rm -rf node_modules package-lock.json
npm install

# Server
cd server
rm -rf node_modules package-lock.json
npm install

# Client
cd client
rm -rf node_modules package-lock.json
npm install
```

---

## 🔧 Development Tools

### Check Versions

```powershell
node --version          # Node.js version
npm --version           # npm version
git --version           # Git version
mongod --version        # MongoDB version
```

### Port Management

```powershell
# Check what's running on port 5000
netstat -ano | findstr :5000

# Kill process (replace PID with actual process ID)
taskkill /PID <PID> /F

# Check port 5173 (frontend)
netstat -ano | findstr :5173
taskkill /PID <PID> /F
```

### Environment Variables

```powershell
# View environment variables
echo %PATH%

# Set temporary environment variable
set NODE_ENV=production

# Check Node environment
echo %NODE_ENV%
```

---

## 🏗️ Build Commands

### Frontend

```powershell
cd client

# Development server
npm run dev

# Production build
npm run build

# Preview production build
npm run preview

# Clean build
rm -rf dist
npm run build
```

### Backend

```powershell
cd server

# Development (with nodemon)
npm run dev

# Production
npm start

# Run specific file
node server.js
node seed.js
```

---

## 🌐 Deployment Commands

### Git Commands

```powershell
# Initialize repository
git init

# Add all files
git add .

# Commit changes
git commit -m "Initial commit"

# Add remote repository
git remote add origin <repo-url>

# Push to GitHub
git push -u origin main

# Pull latest changes
git pull origin main

# Check status
git status

# View commit history
git log
```

### Vercel Deployment (Frontend)

```powershell
# Install Vercel CLI
npm install -g vercel

# Login to Vercel
vercel login

# Deploy
cd client
vercel

# Deploy to production
vercel --prod
```

### Render Deployment

```powershell
# Just push to GitHub
git add .
git commit -m "Deploy to Render"
git push origin main

# Render will auto-deploy if configured
```

---

## 🧪 Testing & Debugging

### API Testing

```powershell
# Test health endpoint
curl http://localhost:5000/api/health

# Test with detailed output
curl -v http://localhost:5000/api/health
```

### Check Logs

```powershell
# Backend logs (if running with npm run server)
# Logs appear in terminal

# Check if services are running
# Windows
tasklist | findstr node

# View all node processes
tasklist | findstr node
```

### Debug Mode

```powershell
# Run with debugging
cd server
node --inspect server.js

# Backend with nodemon (auto-restart)
npm run dev
```

---

## 🛠️ Maintenance Commands

### Update Project

```powershell
# Pull latest changes
git pull origin main

# Reinstall dependencies
npm run install-all

# Rebuild frontend
cd client
npm run build
```

### Clean Project

```powershell
# Remove all node_modules and lock files
rm -rf node_modules package-lock.json
rm -rf client/node_modules client/package-lock.json
rm -rf server/node_modules server/package-lock.json

# Remove build artifacts
rm -rf client/dist

# Fresh install
npm run install-all
```

### Backup Database

```powershell
# Export MongoDB data
mongodump --db portfolio --out ./backup

# Import MongoDB data
mongorestore --db portfolio ./backup/portfolio
```

---

## 📝 Code Quality

### Format Code (if using Prettier)

```powershell
# Install Prettier
npm install -D prettier

# Format all files
npx prettier --write .

# Check formatting
npx prettier --check .
```

### Lint Code (if using ESLint)

```powershell
# Install ESLint
npm install -D eslint

# Run lint
npx eslint .

# Fix auto-fixable issues
npx eslint --fix .
```

---

## 🔍 Search & Find

### Find in Files

```powershell
# Search for text in all files
findstr /s /i "search-term" *.*

# Search in specific file type
findstr /s /i "search-term" *.js
```

### List Files

```powershell
# List all files in directory
dir

# List recursively
dir /s

# List only JavaScript files
dir *.js /s
```

---

## 🎨 Customization Shortcuts

### Quick Find & Replace

Files you'll commonly edit:

```powershell
# Personal info
code client/src/components/Hero.jsx
code client/src/components/About.jsx
code client/src/components/Footer.jsx

# Configuration
code server/.env
code client/tailwind.config.js

# Content
code client/src/components/Projects.jsx
code client/src/components/Experience.jsx
```

---

## 📊 Monitoring & Analytics

### Check Application Status

```powershell
# Check if frontend is running
curl http://localhost:5173

# Check if backend is running
curl http://localhost:5000/api/health

# Check MongoDB connection
mongosh --eval "db.adminCommand('ping')"
```

### View Resource Usage

```powershell
# View running node processes
tasklist | findstr node

# View memory usage
wmic process where name="node.exe" get ProcessId,WorkingSetSize
```

---

## 🆘 Troubleshooting Commands

### Common Fixes

```powershell
# Fix: Port already in use
netstat -ano | findstr :5000
taskkill /F /PID <PID>

# Fix: Module not found
npm install

# Fix: Build error
rm -rf node_modules package-lock.json
npm install
npm run build

# Fix: Permission denied
# Run PowerShell as Administrator

# Fix: MongoDB connection error
net start MongoDB

# Fix: Git conflicts
git pull --rebase origin main
```

---

## 📋 Daily Workflow

### Start Development

```powershell
# 1. Navigate to project
cd Portfolio

# 2. Start MongoDB (if local)
net start MongoDB

# 3. Start development servers
npm run dev

# 4. Open in browser
# http://localhost:5173
```

### End Development

```powershell
# 1. Stop servers (Ctrl + C in terminal)

# 2. Commit changes
git add .
git commit -m "Your commit message"
git push origin main

# 3. Stop MongoDB (optional)
net stop MongoDB
```

---

## 🎓 Learning Commands

### Explore the Code

```powershell
# View file tree
tree /F

# Count lines of code
dir *.js /s | findstr /r /c:"\.js$" | measure

# Open in VS Code
code .
```

---

## 📞 Quick Access URLs

Save these in your browser:

```
Local Frontend:     http://localhost:5173
Local Backend:      http://localhost:5000
Admin Login:        http://localhost:5173/admin/login
API Health:         http://localhost:5000/api/health
MongoDB Compass:    mongodb://localhost:27017
```

---

## 🎯 Most Used Commands

Here are the commands you'll use most often:

```powershell
# Start everything
npm run dev

# Install dependencies
npm install

# Seed database
cd server && node seed.js

# Build for production
cd client && npm run build

# Commit changes
git add . && git commit -m "message" && git push

# Fix port issue
netstat -ano | findstr :5000 && taskkill /F /PID <PID>
```

---

## 📝 Notes

- Always run commands from the correct directory
- Use `cd` to navigate between folders
- Use `Ctrl + C` to stop running processes
- Use `Tab` for auto-completion
- Use `↑` and `↓` arrows for command history

**Tip**: Save commonly used commands in a text file for quick reference!

---

**Happy coding! 🚀**

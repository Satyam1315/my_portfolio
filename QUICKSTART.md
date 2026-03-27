# Quick Start Guide

## 🚀 Get Started in 5 Minutes

### Step 1: Install Dependencies
```powershell
# From the Portfolio folder
npm run install-all
```

### Step 2: Setup Environment
```powershell
# Copy the example env file
cd server
copy .env.example .env
```

Edit `server/.env` and update:
- `MONGODB_URI` (use MongoDB Atlas or local MongoDB)
- `JWT_SECRET` (any random secure string)

### Step 3: Seed Database (Optional)
```powershell
# Still in server folder
node seed.js
```

This creates:
- Admin user (admin@portfolio.com / admin123)
- Sample projects
- Sample skills

### Step 4: Run the Application
```powershell
# Go back to root folder
cd ..

# Start both frontend and backend
npm run dev
```

### Step 5: Access the Application

✅ **Frontend**: http://localhost:5173
✅ **Backend API**: http://localhost:5000
✅ **Admin Dashboard**: http://localhost:5173/admin/login

**Admin Login**:
- Email: admin@portfolio.com
- Password: admin123

## 📝 What to Customize

### 1. Personal Information
Edit these files:
- `client/src/components/Hero.jsx` - Name, title, bio
- `client/src/components/About.jsx` - About text, stats
- `client/src/components/Contact.jsx` - Contact info
- `client/src/components/Footer.jsx` - Footer info

### 2. Add Your Projects
- Login to Admin Dashboard
- Go to Projects tab
- Click "Add Project"
- Fill in details

### 3. Update Skills
- Login to Admin Dashboard
- Go to Skills tab
- Add your skills with proficiency levels

### 4. Social Links
Update in:
- `client/src/components/Hero.jsx` (line 8-12)
- `client/src/components/Footer.jsx` (line 7-12)

### 5. Resume
Add your resume PDF to `client/public/resume.pdf`

### 6. Profile Image
Update image URL in `client/src/components/Hero.jsx` (line 85)

## 🎨 Customize Theme Colors

Edit `client/tailwind.config.js`:
```javascript
primary: {
  500: '#0ea5e9', // Change to your brand color
}
```

## 🌐 Deploy to Production

### Vercel (Frontend)
```powershell
cd client
npm run build
# Upload to Vercel
```

### Render (Backend)
1. Push code to GitHub
2. Connect to Render
3. Add environment variables
4. Deploy

## 📞 Need Help?

- Check [README.md](README.md) for detailed docs
- Check [INSTALLATION.md](INSTALLATION.md) for troubleshooting
- Create an issue on GitHub

---

**That's it! You now have a fully functional MERN portfolio! 🎉**

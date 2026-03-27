# Installation Steps

## Prerequisites
- Node.js (v16+)
- MongoDB
- Git

## Local Development Setup

### 1. Clone and Install
```bash
# Clone the repository
git clone <your-repo-url>
cd Portfolio

# Install all dependencies
npm run install-all
```

### 2. Configure Environment Variables

Create `server/.env`:
```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/portfolio
JWT_SECRET=your_jwt_secret_here
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=admin123
CLIENT_URL=http://localhost:5173

# Optional configurations
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=
EMAIL_PASS=
EMAIL_FROM=
```

### 3. Start MongoDB
```bash
# Windows
mongod

# Mac/Linux
sudo service mongod start
```

### 4. Run the Application
```bash
# Development mode (runs both frontend and backend)
npm run dev

# Or run separately:
# Backend
npm run server

# Frontend
npm run client
```

### 5. Access the Application
- Frontend: http://localhost:5173
- Backend API: http://localhost:5000
- Admin Dashboard: http://localhost:5173/admin/login

### 6. Create Admin User

Using API tool (Postman/Thunder Client):
```
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@portfolio.com",
  "password": "your_secure_password"
}
```

Then update the user in MongoDB to set role as "admin".

## Production Deployment

### Frontend (Vercel)
1. Push to GitHub
2. Import project in Vercel
3. Set root directory: `client`
4. Build command: `npm run build`
5. Output directory: `dist`
6. Deploy

### Backend (Render)
1. Create Web Service
2. Root directory: `server`
3. Build command: `npm install`
4. Start command: `npm start`
5. Add environment variables
6. Deploy

### Database (MongoDB Atlas)
1. Create cluster
2. Get connection string
3. Update MONGODB_URI in backend env

## Troubleshooting

### Port Already in Use
```bash
# Windows
netstat -ano | findstr :5000
taskkill /PID <PID> /F

# Mac/Linux
lsof -ti:5000 | xargs kill -9
```

### MongoDB Connection Issues
- Ensure MongoDB is running
- Check connection string
- Verify network access (for Atlas)

### Build Errors
```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
```

## Scripts Reference

From root directory:
- `npm run dev` - Run both frontend and backend
- `npm run server` - Run backend only
- `npm run client` - Run frontend only
- `npm run install-all` - Install all dependencies
- `npm run build` - Build frontend for production

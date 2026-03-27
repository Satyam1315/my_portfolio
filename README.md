# 🚀 Full Stack MERN Portfolio

A modern, responsive, and feature-rich portfolio website built with the MERN stack (MongoDB, Express.js, React.js, Node.js). Includes an admin dashboard for easy content management.

## ✨ Features

### Frontend
- 🎨 **Modern UI** with Tailwind CSS
- ⚡ **Smooth Animations** using Framer Motion, AOS, and GSAP
- 🌓 **Dark/Light Mode** toggle
- 📱 **Fully Responsive** design
- 🎯 **Custom Cursor** effect
- 📧 **Contact Form** with backend integration
- 🎬 **Loading Screen** animation
- 🔍 **SEO Optimized** with meta tags

### Sections
- Hero Section with typing animation
- About Section with skills progress bars
- Projects Section with filters
- Experience Timeline
- Skills Section with circular progress
- Contact Form
- Footer with social links

### Backend
- 🔐 **JWT Authentication** for admin
- 📊 **RESTful API** architecture
- 🗄️ **MongoDB** database
- 📧 **Email Notifications** via Nodemailer
- 🖼️ **Image Upload** with Cloudinary
- 🛡️ **Input Validation** and error handling

### Admin Dashboard
- 📝 Add/Edit/Delete Projects
- ⚙️ Manage Skills
- 📬 View Contact Messages
- 📊 Analytics Overview

## 📁 Project Structure

```
Portfolio/
├── client/                 # React Frontend
│   ├── public/
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   ├── App.jsx
│   │   ├── main.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
├── server/                # Node.js Backend
│   ├── config/           # Configuration files
│   ├── controllers/      # Route controllers
│   ├── middleware/       # Custom middleware
│   ├── models/          # Mongoose models
│   ├── routes/          # API routes
│   ├── server.js        # Entry point
│   └── package.json
│
└── package.json          # Root package.json
```

## 🛠️ Installation & Setup

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1️⃣ Clone the Repository
```bash
git clone https://github.com/yourusername/mern-portfolio.git
cd mern-portfolio
```

### 2️⃣ Install Dependencies

#### Install all dependencies (root, client, and server)
```bash
npm run install-all
```

Or install separately:
```bash
# Root dependencies
npm install

# Server dependencies
cd server
npm install

# Client dependencies
cd ../client
npm install
```

### 3️⃣ Environment Variables

#### Backend (.env in /server folder)
Create a `.env` file in the `server` directory:

```env
# Server Configuration
PORT=5000
NODE_ENV=development

# MongoDB
MONGODB_URI=mongodb://localhost:27017/portfolio
# For MongoDB Atlas: mongodb+srv://username:password@cluster.mongodb.net/portfolio

# JWT Secret
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production

# Admin Credentials (for initial setup)
ADMIN_EMAIL=admin@portfolio.com
ADMIN_PASSWORD=admin123

# Cloudinary (for image uploads)
CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

# Email Configuration (for contact form)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your.email@gmail.com
EMAIL_PASS=your_app_password
EMAIL_FROM=your.email@gmail.com

# Frontend URL
CLIENT_URL=http://localhost:5173
```

#### Frontend (.env in /client folder - Optional)
```env
VITE_API_URL=http://localhost:5000
```

### 4️⃣ Setup MongoDB

#### Option A: Local MongoDB
1. Install MongoDB locally
2. Start MongoDB service
3. Use `MONGODB_URI=mongodb://localhost:27017/portfolio`

#### Option B: MongoDB Atlas (Recommended)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get connection string
4. Replace `MONGODB_URI` in `.env`

### 5️⃣ Setup Cloudinary (Optional)
1. Create account at [Cloudinary](https://cloudinary.com/)
2. Get API credentials from dashboard
3. Add to `.env` file

### 6️⃣ Email Configuration (Optional)
For Gmail:
1. Enable 2-factor authentication
2. Generate App Password
3. Use in `EMAIL_PASS` variable

## 🚀 Running the Application

### Development Mode

#### Run both frontend and backend:
```bash
npm run dev
```

#### Run separately:
```bash
# Backend only
npm run server

# Frontend only
npm run client
```

The application will be available at:
- Frontend: http://localhost:5173
- Backend: http://localhost:5000

### Production Build

#### Build frontend:
```bash
cd client
npm run build
```

## 👨‍💼 Admin Panel

### Create Admin User
First, you need to create an admin user. You can do this by:

1. Register via API:
```bash
POST http://localhost:5000/api/auth/register
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@portfolio.com",
  "password": "your_password"
}
```

2. Manually update the user role in MongoDB to "admin"

### Access Admin Dashboard
- URL: http://localhost:5173/admin/login
- Login with admin credentials
- Manage projects, skills, and messages

## 📦 Tech Stack

### Frontend
- **React.js** - UI library
- **Vite** - Build tool
- **Tailwind CSS** - Styling
- **Framer Motion** - Animations
- **AOS** - Scroll animations
- **GSAP** - Advanced animations
- **React Router** - Navigation
- **Axios** - HTTP client
- **React Icons** - Icon library
- **React Toastify** - Notifications
- **React Type Animation** - Typing effect
- **React Scroll** - Smooth scrolling

### Backend
- **Node.js** - Runtime
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **Bcrypt.js** - Password hashing
- **Nodemailer** - Email sending
- **Cloudinary** - Image hosting
- **Express Validator** - Input validation
- **CORS** - Cross-origin requests
- **Dotenv** - Environment variables

## 🌐 Deployment

### Frontend Deployment (Vercel)

1. Push code to GitHub
2. Import project in Vercel
3. Set root directory to `client`
4. Set build command: `npm run build`
5. Set output directory: `dist`
6. Add environment variables
7. Deploy

### Backend Deployment (Render)

1. Push code to GitHub
2. Create new Web Service in Render
3. Connect repository
4. Set root directory to `server`
5. Set build command: `npm install`
6. Set start command: `npm start`
7. Add environment variables
8. Deploy

### Database (MongoDB Atlas)

Already configured if using MongoDB Atlas. Just ensure connection string is correct.

### Alternative Platforms
- **Frontend**: Netlify, GitHub Pages
- **Backend**: Railway, Heroku, DigitalOcean
- **Database**: MongoDB Atlas, AWS DocumentDB

## 🎨 Customization

### Update Personal Information

1. **Hero Section**: Edit `client/src/components/Hero.jsx`
   - Update name, title, description
   - Change profile image URL
   - Update social links

2. **About Section**: Edit `client/src/components/About.jsx`
   - Update bio text
   - Modify skills and percentages
   - Change statistics

3. **Projects**: Use Admin Dashboard or edit mock data in `client/src/components/Projects.jsx`

4. **Experience**: Edit timeline in `client/src/components/Experience.jsx`

5. **Contact Info**: Update in `client/src/components/Contact.jsx` and `client/src/components/Footer.jsx`

### Theme Colors

Edit `client/tailwind.config.js` to change color scheme:
```javascript
colors: {
  primary: {
    500: '#0ea5e9', // Change this
    // ...
  }
}
```

### Animations

- **Framer Motion**: Edit motion props in components
- **AOS**: Modify `data-aos` attributes
- **Custom animations**: Edit `client/src/index.css`

## 📝 API Endpoints

### Authentication
- `POST /api/auth/register` - Register user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (Protected)

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (Admin)
- `PUT /api/projects/:id` - Update project (Admin)
- `DELETE /api/projects/:id` - Delete project (Admin)

### Skills
- `GET /api/skills` - Get all skills
- `POST /api/skills` - Create skill (Admin)
- `PUT /api/skills/:id` - Update skill (Admin)
- `DELETE /api/skills/:id` - Delete skill (Admin)

### Contact
- `POST /api/contact` - Send message
- `GET /api/contact` - Get all messages (Admin)
- `PUT /api/contact/:id` - Update message status (Admin)
- `DELETE /api/contact/:id` - Delete message (Admin)

## 🔒 Security Features

- JWT token authentication
- Password hashing with bcryptjs
- Input validation
- CORS configuration
- Environment variables for sensitive data
- Protected admin routes

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a new branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Your Name**
- Website: [yourwebsite.com](https://yourwebsite.com)
- GitHub: [@yourusername](https://github.com/yourusername)
- LinkedIn: [Your Name](https://linkedin.com/in/yourusername)

## 🙏 Acknowledgments

- Icons from [React Icons](https://react-icons.github.io/react-icons/)
- Images from [Unsplash](https://unsplash.com/)
- Animations inspired by modern portfolio designs

## 📞 Support

For support, email your.email@example.com or create an issue in the repository.

---

Made with ❤️ using MERN Stack

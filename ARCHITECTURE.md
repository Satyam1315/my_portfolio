# 🏗️ Architecture & Flow Diagrams

## System Architecture Overview

```
┌─────────────────────────────────────────────────────────────────┐
│                         CLIENT SIDE                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                    React Application                      │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐         │   │
│  │  │   Hero     │  │   About    │  │  Projects  │         │   │
│  │  └────────────┘  └────────────┘  └────────────┘         │   │
│  │  ┌────────────┐  ┌────────────┐  ┌────────────┐         │   │
│  │  │Experience  │  │   Skills   │  │  Contact   │         │   │
│  │  └────────────┘  └────────────┘  └────────────┘         │   │
│  │                                                           │   │
│  │  ┌──────────────────────────────────────────┐           │   │
│  │  │         Admin Dashboard (Protected)       │           │   │
│  │  │  - Project Management                     │           │   │
│  │  │  - Skill Management                       │           │   │
│  │  │  - Message Management                     │           │   │
│  │  └──────────────────────────────────────────┘           │   │
│  └──────────────────────────────────────────────────────────┘   │
│                             │                                    │
│                    HTTP/HTTPS Requests                          │
│                             ↓                                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         SERVER SIDE                              │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                  Express.js Server                        │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │              Middleware Layer                    │    │   │
│  │  │  - CORS                                          │    │   │
│  │  │  - JSON Parser                                   │    │   │
│  │  │  - JWT Authentication                            │    │   │
│  │  │  - Error Handler                                 │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  │                                                           │   │
│  │  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐  │   │
│  │  │ Auth Routes  │  │Project Routes│  │ Skill Routes │  │   │
│  │  └──────────────┘  └──────────────┘  └──────────────┘  │   │
│  │  ┌──────────────┐                                       │   │
│  │  │Contact Routes│                                       │   │
│  │  └──────────────┘                                       │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │              Controllers                         │    │   │
│  │  │  - authController                                │    │   │
│  │  │  - projectController                             │    │   │
│  │  │  - skillController                               │    │   │
│  │  │  - contactController                             │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  │                                                           │   │
│  │  ┌─────────────────────────────────────────────────┐    │   │
│  │  │              Models (Mongoose)                   │    │   │
│  │  │  - User Schema                                   │    │   │
│  │  │  - Project Schema                                │    │   │
│  │  │  - Skill Schema                                  │    │   │
│  │  │  - Message Schema                                │    │   │
│  │  └─────────────────────────────────────────────────┘    │   │
│  └──────────────────────────────────────────────────────────┘   │
│                             │                                    │
│                      Database Queries                           │
│                             ↓                                    │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                         DATABASE                                 │
│  ┌──────────────────────────────────────────────────────────┐   │
│  │                     MongoDB                               │   │
│  │                                                           │   │
│  │  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐│   │
│  │  │  users   │  │ projects │  │  skills  │  │ messages ││   │
│  │  └──────────┘  └──────────┘  └──────────┘  └──────────┘│   │
│  └──────────────────────────────────────────────────────────┘   │
└─────────────────────────────────────────────────────────────────┘

┌─────────────────────────────────────────────────────────────────┐
│                    EXTERNAL SERVICES                             │
│  ┌──────────────┐  ┌──────────────┐  ┌──────────────┐         │
│  │  Cloudinary  │  │  Nodemailer  │  │   Others     │         │
│  │(Image Upload)│  │(Email Send)  │  │              │         │
│  └──────────────┘  └──────────────┘  └──────────────┘         │
└─────────────────────────────────────────────────────────────────┘
```

---

## Data Flow Diagram

### User Viewing Portfolio

```
┌──────────┐
│  User    │
└────┬─────┘
     │
     │ 1. Visits Website
     ↓
┌─────────────────┐
│  React App      │
│  (Frontend)     │
└────┬────────────┘
     │
     │ 2. Fetch Projects/Skills
     ↓
┌─────────────────┐
│  Express API    │
│  GET /api/...   │
└────┬────────────┘
     │
     │ 3. Query Database
     ↓
┌─────────────────┐
│  MongoDB        │
└────┬────────────┘
     │
     │ 4. Return Data
     ↓
┌─────────────────┐
│  React App      │
│  (Display)      │
└─────────────────┘
```

### Admin Adding a Project

```
┌──────────┐
│  Admin   │
└────┬─────┘
     │
     │ 1. Login
     ↓
┌─────────────────┐
│  Admin Login    │
│  Component      │
└────┬────────────┘
     │
     │ 2. POST /api/auth/login
     ↓
┌─────────────────┐
│  Auth           │
│  Controller     │
└────┬────────────┘
     │
     │ 3. Verify Credentials
     ↓
┌─────────────────┐
│  MongoDB        │
│  (users)        │
└────┬────────────┘
     │
     │ 4. Generate JWT
     ↓
┌─────────────────┐
│  Return Token   │
└────┬────────────┘
     │
     │ 5. Store Token
     ↓
┌─────────────────┐
│  Admin          │
│  Dashboard      │
└────┬────────────┘
     │
     │ 6. Add Project
     ↓
┌─────────────────┐
│  POST /api/     │
│  projects       │
└────┬────────────┘
     │
     │ 7. Verify JWT
     ↓
┌─────────────────┐
│  Auth           │
│  Middleware     │
└────┬────────────┘
     │
     │ 8. Create Project
     ↓
┌─────────────────┐
│  MongoDB        │
│  (projects)     │
└────┬────────────┘
     │
     │ 9. Return Success
     ↓
┌─────────────────┐
│  Update UI      │
│  Show Toast     │
└─────────────────┘
```

### Contact Form Submission

```
┌──────────┐
│  Visitor │
└────┬─────┘
     │
     │ 1. Fill Contact Form
     ↓
┌─────────────────┐
│  Contact        │
│  Component      │
└────┬────────────┘
     │
     │ 2. POST /api/contact
     ↓
┌─────────────────┐
│  Contact        │
│  Controller     │
└────┬────────────┘
     │
     │ 3. Save Message
     ↓
┌─────────────────┐
│  MongoDB        │
│  (messages)     │
└────┬────────────┘
     │
     │ 4. Send Email
     ↓
┌─────────────────┐
│  Nodemailer     │
│  (Gmail SMTP)   │
└────┬────────────┘
     │
     │ 5. Success Response
     ↓
┌─────────────────┐
│  Show Toast     │
│  "Message Sent" │
└─────────────────┘
```

---

## Component Hierarchy

```
App
│
├── Navbar
│
├── Routes
│   ├── Home (Main Portfolio)
│   │   ├── Hero
│   │   ├── About
│   │   ├── Projects
│   │   ├── Experience
│   │   ├── Skills
│   │   ├── Contact
│   │   └── Footer
│   │
│   ├── Admin Login
│   │
│   ├── Admin Dashboard (Protected)
│   │   ├── Overview Tab
│   │   ├── Projects Tab
│   │   │   ├── Project List
│   │   │   └── Project Modal (Add/Edit)
│   │   ├── Skills Tab
│   │   │   ├── Skills List
│   │   │   └── Skill Modal (Add/Edit)
│   │   └── Messages Tab
│   │
│   └── Not Found (404)
│
├── LoadingScreen
├── CustomCursor
└── ToastContainer
```

---

## Authentication Flow

```
┌─────────────────────────────────────────────────────────────┐
│                     Authentication Flow                      │
└─────────────────────────────────────────────────────────────┘

1. User Login
   ┌──────────────┐
   │ Admin Login  │ → Email + Password
   └──────┬───────┘
          │
          ↓
   ┌──────────────┐
   │ POST /login  │ → Send credentials
   └──────┬───────┘
          │
          ↓
   ┌──────────────────┐
   │ Verify Password  │ → bcrypt.compare()
   └──────┬───────────┘
          │
          ↓ (if valid)
   ┌──────────────────┐
   │ Generate JWT     │ → jwt.sign()
   └──────┬───────────┘
          │
          ↓
   ┌──────────────────┐
   │ Return Token     │
   └──────┬───────────┘
          │
          ↓
   ┌──────────────────┐
   │ Store in         │
   │ localStorage     │
   └──────────────────┘

2. Protected Request
   ┌──────────────────┐
   │ Admin Action     │ → Add/Edit/Delete
   └──────┬───────────┘
          │
          ↓
   ┌──────────────────┐
   │ Include Token    │ → Authorization: Bearer <token>
   └──────┬───────────┘
          │
          ↓
   ┌──────────────────┐
   │ Auth Middleware  │ → Verify JWT
   └──────┬───────────┘
          │
          ├─ Valid → Continue to Controller
          │
          └─ Invalid → 401 Unauthorized

3. Auto-Logout
   ┌──────────────────┐
   │ Token Expires    │ → After 30 days
   └──────┬───────────┘
          │
          ↓
   ┌──────────────────┐
   │ Redirect to      │
   │ Login Page       │
   └──────────────────┘
```

---

## API Request/Response Flow

```
Frontend Request
    │
    │ axios.get('/api/projects')
    │ Headers: { Authorization: 'Bearer token' }
    │
    ↓
Server Receives
    │
    │ app.use('/api/projects', projectRoutes)
    │
    ↓
Middleware Chain
    │
    ├─→ CORS Check
    ├─→ JSON Parser
    ├─→ Auth Middleware (if protected)
    │
    ↓
Route Handler
    │
    │ router.get('/', getProjects)
    │
    ↓
Controller
    │
    │ projectController.getProjects()
    │ - Validate input
    │ - Query database
    │ - Format response
    │
    ↓
Database Query
    │
    │ Project.find()
    │
    ↓
Response
    │
    │ res.json({ success: true, data: projects })
    │
    ↓
Frontend Receives
    │
    │ Update State
    │ Render UI
```

---

## Deployment Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                    PRODUCTION SETUP                          │
└─────────────────────────────────────────────────────────────┘

┌──────────────┐
│   Users      │
└──────┬───────┘
       │
       ↓
┌────────────────────────────────────────┐
│          Vercel (Frontend)             │
│  - React App (Static Files)            │
│  - CDN Distribution                    │
│  - Auto SSL                            │
│  - Edge Network                        │
└────────┬───────────────────────────────┘
         │
         │ API Calls
         ↓
┌────────────────────────────────────────┐
│         Render (Backend)               │
│  - Node.js Server                      │
│  - Express API                         │
│  - Auto Scaling                        │
│  - SSL Enabled                         │
└────────┬───────────────────────────────┘
         │
         │ Database Queries
         ↓
┌────────────────────────────────────────┐
│       MongoDB Atlas (Database)         │
│  - Managed MongoDB                     │
│  - Auto Backups                        │
│  - Replica Sets                        │
│  - Global Distribution                 │
└────────────────────────────────────────┘

External Services:
├── Cloudinary (Image Hosting)
├── Gmail SMTP (Email Sending)
└── Domain Provider (Custom Domain)
```

---

## Security Layers

```
┌─────────────────────────────────────────────────────────────┐
│                    SECURITY LAYERS                           │
└─────────────────────────────────────────────────────────────┘

Layer 1: Client-Side
├── Input Validation
├── XSS Prevention
├── HTTPS Only
└── Token Storage (HttpOnly would be better)

Layer 2: Network
├── CORS Configuration
├── Rate Limiting (can add)
├── HTTPS/TLS
└── Firewall Rules

Layer 3: Server
├── JWT Verification
├── Request Validation
├── Error Handling
├── SQL Injection Prevention
└── Password Hashing

Layer 4: Database
├── Authentication Required
├── Network Isolation
├── Encryption at Rest
└── Backup & Recovery
```

---

This architecture ensures:
✅ Scalability
✅ Security
✅ Performance
✅ Maintainability
✅ Reliability

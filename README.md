# PlacementTracker AI — Production-Ready Setup Guide

## Project Overview

PlacementTracker AI is a full-stack placement preparation platform that combines:
- **Company Dashboard** with real interview data (10-15 companies seeded)
- **AI Placement Coach** that generates personalized study plans using the Gemini API
- **Application Tracker** to manage your placement journey
- **User Authentication** with JWT tokens
- **Production-grade code** with error handling, validation, and security

## Quick Start (Development)

### Prerequisites
- **Node.js 16+** and npm — [Download here](https://nodejs.org)
- **MongoDB** — Local or [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) (free tier available)
- **Gemini API Key** — [Get from Google AI Studio](https://aistudio.google.com/app/apikey)

### Installation

#### 🪟 Windows (PowerShell)

```powershell
# Install dependencies
cd server
npm install
cp .env.example .env

cd ../client
npm install
```

#### 🐧 Linux / macOS

```bash
# Install dependencies
cd server
npm install
cp .env.example .env

cd ../client
npm install
```

### Configuration

**1. Edit `server/.env` with your credentials:**

```env
# Database - Get from MongoDB Atlas
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/placement_tracker

# JWT Secrets - Use any secure string
JWT_SECRET=your_super_secret_jwt_key
JWT_REFRESH_SECRET=your_super_secret_refresh_key
JWT_EXPIRE=7d
REFRESH_TOKEN_EXPIRE=30d

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# AI - Get from Google AI Studio
GEMINI_API_KEY=your_gemini_api_key_here

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

**2. (Optional) Seed Companies Data:**

```bash
cd server
npm run seed
```

This adds 5 real companies with interview patterns to MongoDB.

### Start Development

**Terminal 1 - Backend (from project root):**

```bash
cd server
npm run dev
```

Backend runs on `http://localhost:5000`

**Terminal 2 - Frontend (from project root):**

```bash
cd client
npm run dev
```

Frontend runs on `http://localhost:3000`

### Verify Installation

1. Open `http://localhost:3000` in your browser
2. You should see the PlacementTracker login page
3. Click "Sign up" and create a test account
4. If you can login, everything is working! ✅

### First Test Flow

```
1. Sign up → http://localhost:3000/signup
   - Any test email works
   - Password must be 6+ chars

2. Dashboard → See stats and navigation

3. Browse Companies → http://localhost:3000/companies
   - See pre-seeded companies
   - Click "Apply" to create application

4. AI Coach → http://localhost:3000/coach
   - Select company
   - Enter days remaining (e.g., 30)
   - Click "Generate Plan"
   - Get personalized study plan from the Gemini API

5. Track Applications → http://localhost:3000/applications
   - See all your applications
   - Update status, add notes
```

## Environment Variables

### Backend (.env)
```
# Database
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/placement_tracker

# JWT
JWT_SECRET=your_super_secret_key
JWT_REFRESH_SECRET=your_refresh_secret
JWT_EXPIRE=7d

# Server
PORT=5000
NODE_ENV=development
FRONTEND_URL=http://localhost:3000

# AI
GEMINI_API_KEY=your_gemini_api_key_here

# Rate Limiting
RATE_LIMIT_WINDOW_MS=900000
RATE_LIMIT_MAX_REQUESTS=100
```

### Frontend (.env.local)
```
VITE_API_URL=http://localhost:5000/api
```

## Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:**
- Verify `MONGODB_URI` in `server/.env` is correct
- Check MongoDB Atlas IP whitelist includes your IP
- Test connection: `mongosh "mongodb+srv://username:password@cluster.mongodb.net/test"`

### AI API Error
```
Error: 401 Unauthorized
Error: Invalid API key
```
**Solution:**
- Verify `GEMINI_API_KEY` in `server/.env` is valid
- Check API key at https://aistudio.google.com/app/apikey
- Ensure you have API access enabled
- Make sure you're using the correct package `@google/generative-ai`

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution (Windows PowerShell):**
```powershell
netstat -ano | findstr :5000
taskkill /PID <PID> /F
```

**Solution (macOS/Linux):**
```bash
lsof -ti:5000 | xargs kill -9
```

Or change PORT in `server/.env`:
```env
PORT=5001
FRONTEND_URL=http://localhost:3001
```

### CORS Error in Browser Console
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:**
- Verify frontend is on `http://localhost:3000`
- Verify backend is on `http://localhost:5000`
- Check `FRONTEND_URL` in `server/.env` matches
- Restart backend

### Dependencies Not Installing
```bash
# Clear cache and reinstall
rm -rf node_modules package-lock.json
npm install
```

If you encounter dependency issues, reinstall the Google Gemini package:
```bash
cd server
rm -rf node_modules package-lock.json
npm install
```
Make sure `server/package.json` contains `@google/generative-ai` as a dependency.

### Database Seed Fails
```bash
cd server
npm run seed
```

If fails, ensure:
- MongoDB connection is working
- Database user has write permissions
- Check `server/scripts/seedCompanies.js` has valid data

## API Endpoints

### Authentication
- `POST /api/auth/signup` - Register new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/profile` - Get user profile (protected)
- `PATCH /api/auth/profile` - Update profile (protected)

### Companies
- `GET /api/companies` - Get all companies (paginated, filterable)
- `GET /api/companies/:id` - Get company details
- `GET /api/companies/search?q=query` - Search companies
- `GET /api/companies/stats` - Company statistics

### Applications
- `POST /api/applications` - Create application (protected)
- `GET /api/applications` - Get user's applications (protected)
- `PATCH /api/applications/:id` - Update application (protected)
- `DELETE /api/applications/:id` - Delete application (protected)
- `GET /api/applications/stats` - Application statistics (protected)

### AI Coach
- `POST /api/coach/study-plan` - Generate study plan (protected)
- `POST /api/coach/interview-prep` - Generate interview prep (protected)

## Project Structure

```
placement-tracker/
├── server/
│   ├── models/           (MongoDB schemas)
│   ├── routes/           (API routes)
│   ├── controllers/      (Business logic)
│   ├── middleware/       (Auth, error handling)
│   ├── services/         (AI API integration)
│   ├── config/           (Database config)
│   ├── scripts/          (Seed data)
│   ├── server.js         (Express app)
│   ├── package.json
│   └── .env.example
│
├── client/
│   ├── src/
│   │   ├── pages/        (React pages)
│   │   ├── components/   (Reusable components)
│   │   ├── context/      (Zustand stores)
│   │   ├── api/          (API client & endpoints)
│   │   ├── App.jsx       (Main app with routing)
│   │   ├── main.jsx      (React DOM render)
│   │   └── index.css     (Tailwind styles)
│   ├── index.html
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── package.json
│
└── README.md
```

## Key Features Explained

### 1. Authentication
- JWT-based with access + refresh tokens
- Passwords hashed with bcryptjs
- Protected routes with middleware

### 2. Company Dashboard
- Pre-seeded with 5 real companies (easily expandable)
- Contains:
  - Eligibility criteria (CGPA, branches)
  - Selection process flow
  - OA pattern (difficulty, topics, cutoff)
  - Real interview questions with frequency
  - Salary details
  - Student placement stats

### 3. AI Placement Coach (Powered by Google Gemini)
- Takes company + days remaining as input
- Calls Google Gemini API with company data as context
- Generates week-by-week study plan
- Includes DSA, OS, DBMS, and company-specific prep
- Output is structured and actionable

### 4. Application Tracker
- Track status across 9 stages
- Free users: 10 applications
- Premium users: Unlimited (tier ready)
- Add notes, interview feedback, offers

### 5. Real-User Considerations
- **Error Handling**: Try-catch on all endpoints, user-friendly error messages
- **Rate Limiting**: 100 requests per 15 min per IP
- **Security**: Helmet, CORS, JWT validation
- **Validation**: Input validation on all forms
- **Performance**: Indexes on frequently queried fields
- **Scalability**: Modular structure, easy to extend

## Production Deployment

### Backend (Render.com or Railway.app)
1. Push code to GitHub
2. Connect repository to Render or Railway
3. Set environment variables in dashboard:
   - `MONGODB_URI`
   - `GEMINI_API_KEY`
   - `JWT_SECRET`
   - `NODE_ENV=production`
4. Deploy

### Frontend (Vercel)
1. Connect GitHub repo to Vercel
2. Set environment variable:
   - `VITE_API_URL=https://your-backend-domain/api`
3. Deploy (automatic on push to main)

## Resources & Documentation

- **API Routes** — See API Endpoints section below
- **Code Structure** — See Project Structure section below
- **GitHub Collaboration** — See `.github/GIT_USER_FORMAT.md`
- **Development Guide** — See `DEVELOPMENT.md` in project root

## Next Steps

1. **Add More Companies** — Manually seed 15-20 companies with real data from your network
2. **User Testing** — Demo with 20-30 students from your batch
3. **Gather Feedback** — What features matter most?
4. **Track Metrics** — Monitor usage: weekly active users, feature adoption, retention
5. **Deploy to Production** — Use Render (backend) + Vercel (frontend)
6. **Iterate** — Fix bugs, add requested features, improve UX

## Tech Stack

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- Google Gemini API (AI Coach)
- Helmet, CORS, Rate Limiting

**Frontend:**
- React 18 with Vite
- Tailwind CSS
- Zustand (state management)
- React Router
- Axios

**Ready for Production:**
- Error handling on all endpoints
- Input validation
- Security headers
- Database indexes
- Scalable modular structure

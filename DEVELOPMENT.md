# PlacementTracker AI — Development Checklist

## ✅ Completed
- [x] Full-stack architecture with React + Node.js
- [x] MongoDB database with production-ready schemas
- [x] JWT authentication with refresh tokens
- [x] Error handling and validation middleware
- [x] Rate limiting and security headers
- [x] AI integration for study plans
- [x] Company dashboard with real data structure
- [x] Application tracker with status management
- [x] Responsive UI with Tailwind CSS
- [x] State management with Zustand
- [x] API client with axios interceptors
- [x] Protected routes and authorization
- [x] Seed script for companies data
- [x] Environment configuration examples

## 🚀 Getting Started

### 1. Prerequisites
```bash
# Check versions
node -v    # Should be 16+
npm -v     # Should be 8+
```

### 2. Backend Setup
```bash
cd server
npm install

# Copy and configure environment
cp .env.example .env
# Edit .env with:
# - MONGODB_URI (MongoDB Atlas or local)
# - GEMINI_API_KEY (from Anthropic)
# - JWT_SECRET (any secure string)

# Seed companies
npm run seed

# Start server
npm run dev
```

### Fix Anthropic / JWT dependency issues
If the backend install fails with an Anthropic or JWT package error, run:
```bash
cd server
npm pkg delete dependencies.anthropic
npm pkg set dependencies.@anthropic-ai/sdk="^0.54.0"
npm pkg set dependencies.jsonwebtoken="^9.0.2"
rm -rf node_modules package-lock.json
npm install
```
Confirm `server/package.json` no longer lists `anthropic`.

### 3. Frontend Setup
```bash
cd client
npm install

# Start development server
npm run dev
```

### 4. First Test
1. Open http://localhost:3000
2. Sign up with test account
3. Browse companies
4. Generate AI study plan
5. Track an application

## 📊 Database Setup

### MongoDB Atlas (Recommended)
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create cluster
4. Get connection string
5. Add to `.env` as `MONGODB_URI`

### Local MongoDB
```bash
# Install MongoDB Community Edition
# Then start MongoDB:
mongod

# Connection string:
MONGODB_URI=mongodb://localhost:27017/placement_tracker
```

## 🔑 AI API Setup

1. Go to https://console.anthropic.com
2. Sign up / Login
3. Create API key
4. Add to `.env` as `GEMINI_API_KEY`

## 📈 Real User Considerations Implemented

### Security ✅
- Password hashing with bcryptjs
- JWT token validation on all protected routes
- CORS configured for frontend only
- Rate limiting (100 requests / 15 min)
- Helmet headers for XSS/clickjacking protection
- Input validation on all endpoints

### Error Handling ✅
- Try-catch on all async operations
- User-friendly error messages
- Proper HTTP status codes
- Validation error details
- Database error handling

### Performance ✅
- Database indexes on frequently queried fields
- Pagination on list endpoints
- Efficient MongoDB queries
- React component optimization
- CSS minification

### Scalability ✅
- Modular code structure
- Easy to add new companies/features
- Separate concerns (controllers, services, models)
- Environment-driven configuration
- Ready for microservices

## 🧪 Test Scenarios

### Scenario 1: New User Journey
1. Visit app → redirects to /login
2. Click "Sign up"
3. Fill form with:
   - Name: Test User
   - Email: testuser@example.com
   - Password: test123456
   - Branch: CSE
   - Batch: 2024
4. Should auto-login and go to dashboard

### Scenario 2: Browse Companies
1. Login
2. Click "Browse Companies"
3. See list of companies with filters
4. Click company to see details
5. Click "Apply" to create application

### Scenario 3: Generate Study Plan
1. Login
2. Click "AI Placement Coach"
3. Select "Google", set days = 30
4. Click "Generate Plan"
5. See personalized AI-generated study plan

### Scenario 4: Track Application
1. Login
2. Click "Track Applications"
3. See all applications user created
4. Click edit to update status
5. See statistics (total, offers, rejects)

## 🐛 Troubleshooting

### MongoDB Connection Error
```
Error: connect ECONNREFUSED 127.0.0.1:27017
```
**Solution:** Check MongoDB is running or MongoDB Atlas connection string is correct

### AI API Error
```
Error: 401 Unauthorized
```
**Solution:** Check GEMINI_API_KEY is valid and has credits

### CORS Error
```
Access to XMLHttpRequest blocked by CORS policy
```
**Solution:** Ensure FRONTEND_URL in server .env matches frontend URL

### Port Already in Use
```
Error: listen EADDRINUSE: address already in use :::5000
```
**Solution:** 
```bash
# Find and kill process on port 5000
lsof -ti:5000 | xargs kill -9
# or change PORT in .env
```

## 📦 Production Deployment

### Backend (Render.com)
1. Push code to GitHub
2. Go to render.com → New → Web Service
3. Connect GitHub repo
4. Environment Variables:
   ```
   MONGODB_URI=...
   GEMINI_API_KEY=...
   JWT_SECRET=...
   NODE_ENV=production
   ```
5. Deploy

### Frontend (Vercel)
1. Go to vercel.com
2. Import GitHub repo
3. Framework: Vite
4. Environment Variables:
   ```
   VITE_API_URL=https://your-backend-url/api
   ```
5. Deploy

## 📝 Next Steps for Real Users

1. **Expand Company Data**
   - Add 15-20 companies with real data
   - Interview students for questions
   - Get salary data from offers

2. **Launch to Users**
   - WhatsApp group for batch
   - Placement cell promotion
   - Demo session

3. **Track Metrics**
   - Weekly active users
   - Feature usage
   - AI coach engagement
   - Retention

4. **Iterate Based on Feedback**
   - Fix bugs quickly
   - Add frequently requested features
   - Improve UX

5. **Monetization (Later)**
   - Premium plan for unlimited apps
   - Resume review by AI
   - Mock interviews

## 🎯 Success Criteria

For MVP to be considered successful:
- [ ] 50+ students signup in first week
- [ ] 30+ still active in week 2 (60% retention)
- [ ] 100+ applications tracked
- [ ] 50+ AI coach requests
- [ ] Positive feedback on usefulness
- [ ] 10+ offers received by students

---

**You now have a production-ready, real-user-facing placement platform!** 🚀

For questions: Start with README.md for full setup instructions.

# GrantIQ - Tadbirkorlar Platformasi

Professional frontend va backend bilan to'liq tadbirkorlar idarasini platformasi. Gemini AI chatbot integrasiyasi, video darslar, yangiliklar va biznes rejalar.

## 🚀 Quick Start

### Backend Setup

```bash
cd backend
npm install
npm run seed        # Sample datalarni yuklab olish
npm start          # Server ishga tushirish (5000-port)
```

**Environment variables** (`.env` file):
```
MONGODB_URI=mongodb://127.0.0.1:27017/tadbirkor_db
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```

### Frontend Setup

```bash
cd frontend
npm install
npm run dev        # Dev server (3000-port)
npm run build      # Production build
```

**Environment variables** (`.env` file):
```
VITE_API_URL=http://localhost:5000
```

## 📁 Project Structure

```
GrantIQ/
├── backend/
│   ├── models.js          # Database schemas
│   ├── server.js          # Express server
│   ├── seed.js            # Sample data
│   ├── package.json       # Dependencies
│   └── .env              # Environment config
│
└── frontend/
    ├── src/
    │   ├── pages/         # Page components
    │   │   ├── Videos.tsx
    │   │   ├── News.tsx
    │   │   ├── Chat.tsx
    │   │   ├── Kanban.tsx
    │   │   ├── Login.tsx
    │   │   └── ...
    │   ├── components/    # Reusable components
    │   ├── services/
    │   │   └── api.ts     # API client
    │   ├── App.tsx
    │   └── main.tsx
    └── .env              # Environment config
```

## 🎯 Features

### ✅ Video Courses
- CRUD operations
- Categories filtering
- View tracking
- Rating system

### ✅ News Management
- Articles display
- Pagination
- Categorized news
- Like/view counters

### ✅ Business Plans (Kanban)
- Create/Edit/Delete plans
- Task management
- Progress tracking
- Status workflow (Started → In Progress → Completed)

### ✅ AI Chat Bot
- Powered by Google Gemini
- Real-time responses
- Chat history
- Multi-session support

## 📡 API Endpoints

**Base URL**: `http://localhost:5000`

### Videos
```
GET    /api/videos              # Get all videos
GET    /api/videos/:id          # Get single video
POST   /api/videos              # Create video
PUT    /api/videos/:id          # Update video
DELETE /api/videos/:id          # Delete video
```

### News
```
GET    /api/news                # Get news (with pagination)
GET    /api/news/:id            # Get single news
POST   /api/news                # Create news
PUT    /api/news/:id            # Update news
DELETE /api/news/:id            # Delete news
```

### Plans
```
GET    /api/plans               # Get all plans
GET    /api/plans/:id           # Get single plan
POST   /api/plans               # Create plan
PUT    /api/plans/:id           # Update plan
DELETE /api/plans/:id           # Delete plan
POST   /api/plans/:id/tasks     # Add task to plan
PATCH  /api/plans/:planId/tasks/:taskId  # Update task
```

### Chat (AI)
```
POST   /api/chat/session        # Create chat session
GET    /api/chat/sessions/:userId  # Get user's sessions
GET    /api/chat/session/:id    # Get single session
POST   /api/chat/send           # Send message to AI
```

### Auth
```
POST   /api/login               # Login (test version)
```

## 🔧 Technology Stack

**Backend:**
- Node.js + Express.js
- MongoDB (Mongoose)
- Google Generative AI (Gemini)
- CORS enabled

**Frontend:**
- React 19 + TypeScript
- React Router v7
- TailwindCSS
- Lucide React icons
- Axios

## 📝 Sample Requests

### Get all videos
```bash
curl http://localhost:5000/api/videos
```

### Add new video
```bash
curl -X POST http://localhost:5000/api/videos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Marketing Guide",
    "url": "https://youtube.com/embed/xxx",
    "category": "Marketing",
    "instructor": "Ahmet"
  }'
```

### Chat with AI
```bash
curl -X POST http://localhost:5000/api/chat/send \
  -H "Content-Type: application/json" \
  -d '{
    "message": "How to start a business?",
    "topic": "Business"
  }'
```

### Create a plan
```bash
curl -X POST http://localhost:5000/api/plans \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Product Launch",
    "description": "Launch MVP",
    "priority": "High"
  }'
```

## 🗄️ Database Schema

### Video
```javascript
{
  title: String,
  description: String,
  url: String,
  category: String,
  instructor: String,
  level: "Beginner" | "Intermediate" | "Advanced",
  views: Number,
  rating: Number,
  createdAt: Date
}
```

### News
```javascript
{
  title: String,
  content: String,
  category: String,
  image: String,
  author: String,
  views: Number,
  likes: Number,
  date: Date,
  createdAt: Date
}
```

### Plan
```javascript
{
  userId: ObjectId,
  name: String,
  description: String,
  status: "Started" | "In Progress" | "Completed",
  priority: "High" | "Medium" | "Low",
  progress: 0-100,
  tasks: [{
    title: String,
    completed: Boolean
  }],
  dueDate: Date,
  createdAt: Date
}
```

## 🔐 Setup Gemini API Key

1. Go to [Google AI Studio](https://aistudio.google.com/app/apikeys)
2. Create a new API key
3. Add to `backend/.env`:
   ```
   GEMINI_API_KEY=your_key_here
   ```

## 📊 MongoDB Setup

**Local (Windows):**
```bash
# Download and install MongoDB Community Edition
# Run MongoDB service
mongod
```

**Docker:**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

**Cloud (MongoDB Atlas):**
```
MONGODB_URI=mongodb+srv://user:password@cluster.mongodb.net/db
```

## 🚀 Deployment

### Backend (Heroku/Railway)
```bash
# Add to Heroku
heroku config:set MONGODB_URI=your_mongodb_uri
heroku config:set GEMINI_API_KEY=your_api_key
git push heroku main
```

### Frontend (Vercel/Netlify)
```bash
# Vercel
npm install -g vercel
vercel

# Netlify
netlify deploy --prod
```

## 🐛 Troubleshooting

**MongoDB connection error:**
- Check if mongod service is running
- Verify connection string in `.env`

**Gemini API not working:**
- Confirm API key is correct
- Check rate limits (60 req/min for free tier)

**Frontend can't connect to backend:**
- Backend running on 5000-port
- Check `VITE_API_URL` in frontend `.env`
- CORS is enabled in server.js

**Build errors:**
- Delete `node_modules` and reinstall: `npm install`
- Clear npm cache: `npm cache clean --force`

## 📚 Additional Resources

- [Express.js Docs](https://expressjs.com/)
- [MongoDB Manual](https://docs.mongodb.com/manual/)
- [React Documentation](https://react.dev/)
- [Google Generative AI](https://ai.google.dev/)
- [TailwindCSS](https://tailwindcss.com/)

## 👥 Team

Built with ❤️ for entrepreneurs in Uzbekistan

---

**Last Updated:** January 22, 2026

For support, create an issue or contact the development team.

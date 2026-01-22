# GrantIQ Backend Setup

Professional tadbirkorlar platformasining backend qismi. Gemini AI integrasiyasi bilan Chat bot qo'shilgan.

## 📋 Features

✅ **Videos Management** - Video darslarni CRUD operatsiyalari
✅ **News System** - Yangiliklar boshqaruvini
✅ **Plans (Kanban)** - Biznes rejalar va tasklar
✅ **AI Chat** - Gemini API bilan smart chatbot
✅ **Error Handling** - Xatolarni to'g'ri qayta ishlash
✅ **Database** - MongoDB bilan ma'lumotlar saqlash

## 🛠️ Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: MongoDB
- **AI**: Google Generative AI (Gemini)
- **Validation**: Custom middleware

## 📦 Installation

### 1. Dependencies o'rnatish

```bash
cd backend
npm install
```

### 2. Environment variables (.env fayl)

```bash
MONGODB_URI=mongodb://127.0.0.1:27017/tadbirkor_db
PORT=5000
GEMINI_API_KEY=your_gemini_api_key_here
NODE_ENV=development
```

Gemini API key olish:
1. https://aistudio.google.com/app/apikeys ga boring
2. API key yarating
3. `.env` da `GEMINI_API_KEY` ga qo'ying

### 3. MongoDB o'rnatish

**Windows:**
- MongoDB Community Edition yuklang: https://www.mongodb.com/try/download/community
- `mongod` xizmatini ishga tushiring

**Docker bilan (tezroq):**
```bash
docker run -d -p 27017:27017 --name mongodb mongo
```

## 🚀 Running

### Development rejimida (nodemon bilan)

```bash
npm run dev
```

### Production rejimida

```bash
npm start
```

### Sample datalarni yuklab olish

```bash
npm run seed
```

Bu 5 ta video, 5 ta yangilik va 3 ta reja qo'shadi.

## 📡 API Endpoints

### Videos

```
GET    /api/videos              - Barcha videolar
GET    /api/videos/:id          - Bitta video
POST   /api/videos              - Video qo'shish
PUT    /api/videos/:id          - Video o'zgarish
DELETE /api/videos/:id          - Video o'chirish
```

### News

```
GET    /api/news                - Yangiliklar (pagination bilan)
GET    /api/news/:id            - Bitta yangilik
POST   /api/news                - Yangilik qo'shish
PUT    /api/news/:id            - Yangilik o'zgarish
DELETE /api/news/:id            - Yangilik o'chirish
```

### Plans

```
GET    /api/plans               - Barcha rejalar
GET    /api/plans/:id           - Bitta reja
POST   /api/plans               - Reja qo'shish
PUT    /api/plans/:id           - Reja o'zgarish
DELETE /api/plans/:id           - Reja o'chirish

POST   /api/plans/:id/tasks     - Rejada task qo'shish
PATCH  /api/plans/:planId/tasks/:taskId - Task status o'zgarish
```

### Chat AI (Gemini)

```
POST   /api/chat/session        - Chat sessiyasi yaratish
GET    /api/chat/sessions/:userId - Foydalanuvchi sessiyalari
GET    /api/chat/session/:id    - Sessiyani olish
POST   /api/chat/send           - AI ga xabar yuborish
```

### Auth

```
POST   /api/login               - Login (hozircha soxta)
```

## 📝 Request Examples

### Video qo'shish

```bash
curl -X POST http://localhost:5000/api/videos \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Marketing asoslari",
    "description": "E-commerce biznesida marketing",
    "url": "https://youtube.com/embed/xxx",
    "category": "Marketing",
    "duration": "60 min",
    "instructor": "Ahmet",
    "level": "Boshlang'ich"
  }'
```

### Chat AI

```bash
curl -X POST http://localhost:5000/api/chat/send \
  -H "Content-Type: application/json" \
  -d '{
    "message": "O'"'"'zbekistonda tadbirkorlik qanday boshlash kerak?",
    "topic": "Tadbirkorlik"
  }'
```

### Reja qo'shish

```bash
curl -X POST http://localhost:5000/api/plans \
  -H "Content-Type: application/json" \
  -d '{
    "name": "MVP ishlab chiqarish",
    "description": "Birinchi mahsulot",
    "category": "Biznes",
    "priority": "Yuqori"
  }'
```

## 🔧 Frontend Integration

Frontend `src/services/api.ts` dan barcha endpointlarni chaqiradi:

```typescript
import { videosAPI, newsAPI, plansAPI, chatAPI } from './services/api';

// Videolar
await videosAPI.getAll();
await videosAPI.getById(id);
await videosAPI.create(data);

// Chat
await chatAPI.sendMessage({ message, topic });

// Rejalar
await plansAPI.getAll();
await plansAPI.create(data);
```

## 📊 Database Schema

### Video
```
{
  _id: ObjectId,
  title: String,
  description: String,
  url: String,
  category: String,
  instructor: String,
  level: "Boshlang'ich" | "O'rta" | "Yuqori",
  views: Number,
  rating: Number,
  createdAt: Date
}
```

### News
```
{
  _id: ObjectId,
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
```
{
  _id: ObjectId,
  userId: ObjectId,
  name: String,
  description: String,
  status: "Boshlandi" | "Davom etmoqda" | "Tugatildi",
  progress: 0-100,
  priority: "Yuqori" | "O'rta" | "Past",
  tasks: [
    { title: String, completed: Boolean }
  ],
  dueDate: Date,
  createdAt: Date
}
```

## ⚠️ Common Issues

### MongoDB ulanmaydi
```bash
# MongoDB xizmatini tekshiring
# Windows: Services.msc da MongoDB ni qidiring
# Linux: sudo systemctl status mongodb
```

### Gemini API ishlamaydi
- API key to'g'ri yozilganini tekshiring
- Raqvota chekini tekshiring (free: 60 request/min)

### CORS xatoligi
Backend `server.js` da CORS faol. Frontend `http://localhost:3000` ga chaqirsa, `.env` da `VITE_API_URL=http://localhost:5000` qo'ying.

## 📚 Deployment

Heroku/Railway ga deploy qilish:

```bash
# package.json ✅ (start script bor)
# .env ✅ (Heroku Config Vars da qo'ying)
# MongoDB Atlas qo'llaning (online database)

heroku config:set GEMINI_API_KEY=your_key
heroku config:set MONGODB_URI=mongodb+srv://user:pass@cluster.mongodb.net/db
```

## 🤝 Support

Muammo yoki savol bo'lsa, issue oching yoki backend team bilan bog'laning.

---

**Built with ❤️ for entrepreneurs in Uzbekistan**

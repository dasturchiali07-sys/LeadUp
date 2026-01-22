const mongoose = require('mongoose');

// 1. FOYDALANUVCHI QOLIPI
const userSchema = new mongoose.Schema({
  name: { type: String, default: "Tadbirkor" },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  createdAt: { type: Date, default: Date.now }
});

// 2. VIDEO DARSLAR QOLIPI
const videoSchema = new mongoose.Schema({
  title: { type: String, required: true },
  description: String,
  url: { type: String, required: true },
  thumbnail: String,
  category: { type: String, default: "Umumiy" },
  duration: String,
  instructor: String,
  level: { type: String, enum: ['Beginner', 'Intermediate', 'Advanced'], default: 'Beginner' },
  isRecent: { type: Boolean, default: true },
  views: { type: Number, default: 0 },
  rating: { type: Number, default: 0 },
  createdAt: { type: Date, default: Date.now }
});

// 3. BIZNES REJA QOLIPI
const planSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  name: { type: String, required: true },
  description: String,
  category: { type: String, default: "Umumiy" },
  progress: { type: Number, default: 0, min: 0, max: 100 },
  priority: { type: String, enum: ['High', 'Medium', 'Low'], default: 'Medium' },
  status: { type: String, enum: ['Started', 'In Progress', 'Completed'], default: 'Started' },
  dueDate: Date,
  tasks: [{
    title: String,
    completed: { type: Boolean, default: false }
  }],
  createdAt: { type: Date, default: Date.now }
});

// 4. YANGILIKLAR QOLIPI
const newsSchema = new mongoose.Schema({
  title: { type: String, required: true },
  content: { type: String, required: true },
  category: { type: String, default: "Umumiy" },
  image: String,
  author: { type: String, default: "LeadUP" },
  views: { type: Number, default: 0 },
  likes: { type: Number, default: 0 },
  date: { type: Date, default: Date.now },
  createdAt: { type: Date, default: Date.now }
});

// 5. CHAT XABARLAR QOLIPI
const chatMessageSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  userMessage: { type: String, required: true },
  aiResponse: { type: String, required: true },
  topic: { type: String, default: "Umumiy" },
  timestamp: { type: Date, default: Date.now }
});

// 6. CHAT SESSIYASI QOLIPI
const chatSessionSchema = new mongoose.Schema({
  userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  title: String,
  messages: [chatMessageSchema],
  createdAt: { type: Date, default: Date.now }
});

// Modellarni yasash
const User = mongoose.model('User', userSchema);
const Video = mongoose.model('Video', videoSchema);
const Plan = mongoose.model('Plan', planSchema);
const News = mongoose.model('News', newsSchema);
const ChatMessage = mongoose.model('ChatMessage', chatMessageSchema);
const ChatSession = mongoose.model('ChatSession', chatSessionSchema);

// Boshqa fayllarga uzatish
module.exports = { User, Video, Plan, News, ChatMessage, ChatSession };
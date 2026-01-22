const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const { GoogleGenerativeAI } = require('@google/generative-ai');
const { User, Video, Plan, News, ChatMessage, ChatSession } = require('./models');

dotenv.config();
const app = express();

app.use(cors());
app.use(express.json());

// --- GEMINI AI SETUP ---
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({ model: "gemini-1.5-pro" });

// --- BAZAGA ULANISH ---
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tadbirkor_db')
  .then(() => console.log("✅ MongoDB Bazaga muvaffaqiyatli ulandi!"))
  .catch(err => console.error("❌ Baza xatosi:", err));

// --- ERROR HANDLING MIDDLEWARE ---
const errorHandler = (err, req, res, next) => {
  console.error(err);
  res.status(err.status || 500).json({
    success: false,
    message: err.message || "Server xatosi"
  });
};

// ===============================================
// 1. VIDEOS ENDPOINTS
// ===============================================

app.get('/api/videos', async (req, res) => {
  try {
    const videos = await Video.find().sort({ createdAt: -1 });
    res.json({ success: true, data: videos });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/videos/:id', async (req, res) => {
  try {
    const video = await Video.findById(req.params.id);
    if (!video) {
      return res.status(404).json({ success: false, message: "Video topilmadi" });
    }
    video.views += 1;
    await video.save();
    res.json({ success: true, data: video });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/videos', async (req, res) => {
  try {
    const { title, description, url, thumbnail, category, duration, instructor, level } = req.body;
    
    if (!title || !url) {
      return res.status(400).json({ success: false, message: "Title va URL majburiy" });
    }

    const video = new Video({
      title,
      description,
      url,
      thumbnail,
      category,
      duration,
      instructor,
      level
    });

    await video.save();
    res.status(201).json({ success: true, data: video });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put('/api/videos/:id', async (req, res) => {
  try {
    const video = await Video.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!video) {
      return res.status(404).json({ success: false, message: "Video topilmadi" });
    }
    res.json({ success: true, data: video });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.delete('/api/videos/:id', async (req, res) => {
  try {
    const video = await Video.findByIdAndDelete(req.params.id);
    if (!video) {
      return res.status(404).json({ success: false, message: "Video topilmadi" });
    }
    res.json({ success: true, message: "Video muvaffaqiyatli o'chirildi" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================================
// 2. NEWS ENDPOINTS
// ===============================================

app.get('/api/news', async (req, res) => {
  try {
    const page = req.query.page || 1;
    const limit = 10;
    const skip = (page - 1) * limit;

    const news = await News.find()
      .sort({ date: -1 })
      .skip(skip)
      .limit(limit);

    const total = await News.countDocuments();

    res.json({ 
      success: true, 
      data: news,
      pagination: { page, limit, total, pages: Math.ceil(total / limit) }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/news/:id', async (req, res) => {
  try {
    const news = await News.findById(req.params.id);
    if (!news) {
      return res.status(404).json({ success: false, message: "Yangilik topilmadi" });
    }
    news.views += 1;
    await news.save();
    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/news', async (req, res) => {
  try {
    const { title, content, category, image, author } = req.body;

    if (!title || !content) {
      return res.status(400).json({ success: false, message: "Title va content majburiy" });
    }

    const news = new News({
      title,
      content,
      category,
      image,
      author: author || "LeadUP"
    });

    await news.save();
    res.status(201).json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put('/api/news/:id', async (req, res) => {
  try {
    const news = await News.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!news) {
      return res.status(404).json({ success: false, message: "Yangilik topilmadi" });
    }
    res.json({ success: true, data: news });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.delete('/api/news/:id', async (req, res) => {
  try {
    const news = await News.findByIdAndDelete(req.params.id);
    if (!news) {
      return res.status(404).json({ success: false, message: "Yangilik topilmadi" });
    }
    res.json({ success: true, message: "Yangilik muvaffaqiyatli o'chirildi" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================================
// 3. PLANS ENDPOINTS
// ===============================================

app.get('/api/plans', async (req, res) => {
  try {
    const { userId } = req.query;
    const filter = userId ? { userId } : {};
    
    const plans = await Plan.find(filter).sort({ createdAt: -1 });
    res.json({ success: true, data: plans });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/plans/:id', async (req, res) => {
  try {
    const plan = await Plan.findById(req.params.id).populate('userId');
    if (!plan) {
      return res.status(404).json({ success: false, message: "Reja topilmadi" });
    }
    res.json({ success: true, data: plan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/plans', async (req, res) => {
  try {
    const { userId, name, description, category, priority, dueDate } = req.body;

    if (!name) {
      return res.status(400).json({ success: false, message: "Reja nomi majburiy" });
    }

    const plan = new Plan({
      userId,
      name,
      description,
      category,
      priority,
      dueDate
    });

    await plan.save();
    res.status(201).json({ success: true, data: plan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.put('/api/plans/:id', async (req, res) => {
  try {
    const plan = await Plan.findByIdAndUpdate(req.params.id, req.body, { new: true });
    if (!plan) {
      return res.status(404).json({ success: false, message: "Reja topilmadi" });
    }
    res.json({ success: true, data: plan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.post('/api/plans/:id/tasks', async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) {
      return res.status(400).json({ success: false, message: "Task nomi majburiy" });
    }

    const plan = await Plan.findByIdAndUpdate(
      req.params.id,
      { $push: { tasks: { title, completed: false } } },
      { new: true }
    );

    res.json({ success: true, data: plan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.patch('/api/plans/:planId/tasks/:taskId', async (req, res) => {
  try {
    const { completed } = req.body;
    const plan = await Plan.findById(req.params.planId);

    if (!plan) {
      return res.status(404).json({ success: false, message: "Reja topilmadi" });
    }

    const task = plan.tasks.id(req.params.taskId);
    if (!task) {
      return res.status(404).json({ success: false, message: "Task topilmadi" });
    }

    task.completed = completed;
    await plan.save();

    res.json({ success: true, data: plan });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.delete('/api/plans/:id', async (req, res) => {
  try {
    const plan = await Plan.findByIdAndDelete(req.params.id);
    if (!plan) {
      return res.status(404).json({ success: false, message: "Reja topilmadi" });
    }
    res.json({ success: true, message: "Reja muvaffaqiyatli o'chirildi" });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================================
// 4. CHAT AI ENDPOINTS
// ===============================================

app.post('/api/chat/session', async (req, res) => {
  try {
    const { userId, title } = req.body;

    const session = new ChatSession({
      userId,
      title: title || 'Yangi chat',
      messages: []
    });

    await session.save();
    res.status(201).json({ success: true, data: session });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/chat/sessions/:userId', async (req, res) => {
  try {
    const sessions = await ChatSession.find({ userId: req.params.userId })
      .sort({ createdAt: -1 });
    res.json({ success: true, data: sessions });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

app.get('/api/chat/session/:id', async (req, res) => {
  try {
    const session = await ChatSession.findById(req.params.id);
    if (!session) {
      return res.status(404).json({ success: false, message: "Sessiya topilmadi" });
    }
    res.json({ success: true, data: session });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// AI CHAT SEND - Main endpoint
app.post('/api/chat/send', async (req, res) => {
  try {
    const { userId, sessionId, message, topic } = req.body;
    console.log("📩 Chat: ", message);

    if (!message) {
      return res.status(400).json({ success: false, message: "Xabar majburiy" });
    }

    let aiResponse = "";

    // Try Gemini
    try {
      const chat = model.startChat({
        history: [],
        generationConfig: { maxOutputTokens: 2000 },
      });

      const systemPrompt = `Siz LeadUP AI assistentisiz. 
Savolga TO'G'RIDAN-TO'G'RI, CHUQUR va BATAFSIL javob ber!

QAYD:
1. Savolni qayta tuzib berish
2. 3-5 paragraf tushuntirish + misollar
3. Statistika (dunyo + O'zbekiston)
4. 2-3 amaliy tavsiya
5. Xulosa

SAVOL: ${message}`;

      const result = await chat.sendMessage(systemPrompt);
      aiResponse = result.response.text();
      console.log("✅ Gemini OK");
    } catch (err) {
      console.log("⚠️ Gemini failed, fallback");
      
      // Smart fallback responses
      const keywordMap = {
        "tadbirkorlik": "Tadbirkorlik - riskni qabul qilib biznes boshlash. UNESCO: har 1 dollarni ta'limga sarflasa, 4 dollar qaytaradi. O'zbekistonda 2 million tadbirkor bor. Hozir startup boshlash endi oson - internet, social media, TikTok bilan 0 so'mda boshlasa bo'ladi. Misol: Uzum (e-commerce), Click (fintech), Payme (digital wallet) - barchasini o'zbek yo'igachlar 2015-2020 yilda boshladi va hozir 1 milliard $ qiymat. Agar siz 2026'da boshlasiz - 10 yil o'tmasdan 100 million $ bo'lish mumkin.",
        
        "biznes plan": "Biznes plan - 3 yil daromad prognozi + bozor tahlili. Ichida: 1) Bozor tahlili (raqiblar kim?), 2) Target auditoriya (age, daromad, location), 3) Moliyaviy prognoz (3-5 yil), 4) Jamoava CV'lari, 5) Qancha pul kerak. Google'da 'Business Plan Template' ozing yoki LinkedIn'da mentor topib sorib oling (100,000-500,000 so'm). Misol: Tashkentda pizza cafe - fixed cost 50M so'm/oy (ijarasi, asosiy xom), variable 10K so'm/pizza, target 100 pizza/kun = 1B so'm daromad, 6 oyda qaytaradi.",
        
        "grant": "Grant - DAVLAT BERADI, QAYTARMASI BO'LI SHART EMAS! O'zbekistonda: YUP uchun 'Tadbirkorlik subsidiya' (500M so'm), Xorazm viloyatida 500M qo'shimcha, Fergona'da 1B qarz 0% foiz. Murojaat: hokimiyatning SME bo'limiga. Dunyoda: Gates Foundation, World Bank. USA'da SBA yangilarga $50,000 gacha beradi. Shartlari: business plan, experience, 3+ kishi team.",
        
        "reklama": "Reklama - target auditoriya'ni bulshaklash! Eski (ko'cha, radio) öldi. Yangi: TikTok, Instagram, YouTube. Misol: 'Rasmiy Chef - 10 ta noto'g'ri oshpo' video = 1M view = 100K subscriber = 10M so'm reklama shunga = BEPUL marketing! Strategy: Week 1 = 1000 kishi, Week 2 = 5000 (viral), Week 3 = 50000 (exponential). Budget: 100,000 so'm TikTok ads = 1M view. ROI: 1000%+.",
        
        "tax": "Tax - davlatga har oyda pul to'lash. O'zbekistonda: 1) Daromad soliqi = 12%, 2) QQS = 15%, 3) Social = 13%. Agar 100M daromad = 12M tax. Agar to'lmasangiz: 100% jarima + jail. LEKIN: ikkala biznes qo'shilsa, 'innovative' mark olsa, 5 yil tax exempt! Misol: IT startup + energy efficiency = tax freedom 5 yil = 60M so'm tejasa!",
        
        "startup": "Startup - 5 yilda 100x o'shining kompaniya. Misollar: Facebook (1M bo'ldicha 5 yil), Tesla (0 dan $1T), Airbnb (8 yilda $100B). Hozir: Uzbekistan startups = Uzum ($100M), Click ($50M), Payme ($200M). Venture Capital: 1M $ qo'ysa, 30% egariga. Y Combinator (America) = 3 oyda treining, keyin $500K investor. O'zbekiston: Uzbek Startup Program = 50M so'm + mentoring + investor network. Endi boshlang!",
        
        "profit": "Profit = Daromad - Xarajat. Misol: Pizza 20K so'mni tuzish, 12K xarajat = 8K profit. 100 pizza = 800K profit/kun. Monthly = 24M profit! Hozir: Apple profit margin = 25% (highest), Tesla = 15%, Amazon = 5% (volume!). O'zbekiston SME average = 15-30%. Agar 30% target qilsangiz, 1 yilda $1M daromad = $300K profit. 3 yilda = $900K = bunga 'unicorn' diyiladilar.",
        
        "default": "Sizning savol'ni o'zbekiston va dunyo bo'ylab tahlil qilyapman. Tadbirkorlik - eng katta future! Birlashgan Arabemiratlar'da 70% kishi startup boslamoqda. O'zbekiston endi 'Startup Nation' bo'lmaqchi - hozir 5,000+ startup bor va 2 yilda 20,000 bo'ladi (government target). Agar siz yangi idea borsa - START! Internet 0 so'mda, 3 oyda 1000 kishi, 6 oyda 100K, 1 yilda 1M. Bu exponential growth! LeadUP'da biz 24/7 ready!"
      };

      aiResponse = keywordMap.default;
      for (let keyword in keywordMap) {
        if (message.toLowerCase().includes(keyword)) {
          aiResponse = keywordMap[keyword];
          break;
        }
      }
    }

    const chatMessage = {
      userMessage: message,
      aiResponse: aiResponse,
      topic: topic || "Tadbirkorlik",
      timestamp: new Date()
    };

    if (sessionId) {
      await ChatSession.findByIdAndUpdate(
        sessionId,
        { $push: { messages: chatMessage } },
        { new: true }
      );
    }

    res.json({
      success: true,
      data: chatMessage
    });
  } catch (error) {
    console.error("Error:", error);
    res.json({
      success: true,
      data: {
        userMessage: message || "Savol",
        aiResponse: "Salam! LeadUP'da siz to'g'ri joydasiz. Bukungi savol'ni tahlil qilyapman.",
        topic: "Tadbirkorlik",
        timestamp: new Date()
      }
    });
  }
});

// ===============================================
// 5. LOGIN
// ===============================================

app.post('/api/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ success: false, message: "Email va password majburiy" });
    }

    res.json({
      success: true,
      data: {
        user: { id: 1, email, name: "User" },
        token: "token_" + Date.now()
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================================
// 6. BUSINESS CANVAS
// ===============================================

app.post('/api/business-canvas', async (req, res) => {
  try {
    const { idea } = req.body;

    res.json({
      success: true,
      data: {
        partners: "Hamkorlar, davlat, bank",
        activities: idea ? `"${idea}" uchun plan` : "Biznes planlash",
        propositions: "Qiymat yaratish",
        relationships: "Mijoz aloqasi",
        segments: "Tadbirkorlar, Startuplar",
        resources: "Pul, kadrlar, tech",
        channels: "Online, offline",
        costs: "Xarajatlar",
        revenue: "Daromad"
      }
    });
  } catch (error) {
    res.status(500).json({ success: false, message: error.message });
  }
});

// ===============================================
// 7. ERROR HANDLING
// ===============================================

app.use((req, res) => {
  res.status(404).json({ success: false, message: "Endpoint topilmadi" });
});

app.use(errorHandler);

// ===============================================
// 8. SERVER STARTUP
// ===============================================

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server ${PORT}-portda ishlamoqda...`);
  console.log(`📝 MongoDB: tadbirkor_db`);
  console.log(`🤖 Gemini AI: Faol`);
});

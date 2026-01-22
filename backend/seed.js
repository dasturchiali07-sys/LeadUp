const mongoose = require('mongoose');
const dotenv = require('dotenv');
const { Video, News, Plan } = require('./models');

dotenv.config();

// Database ulanish
mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/tadbirkor_db')
  .then(() => console.log('MongoDB connected'))
  .catch(err => console.error('Connection error:', err));

const seedDatabase = async () => {
  try {
    // Delete old data
    await Video.deleteMany({});
    await News.deleteMany({});
    await Plan.deleteMany({});
    console.log('Old data deleted');

    // VIDEOS DATA
    const videosData = [
      {
        title: "Business Fundamentals",
        description: "Basic knowledge for new entrepreneurs",
        url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "https://via.placeholder.com/320x180?text=Business",
        category: "Business",
        duration: "45 min",
        instructor: "Ahmet",
        level: "Beginner",
        isRecent: true,
        views: 1250,
        rating: 4.8
      },
      {
        title: "Digital Marketing 101",
        description: "Basics of digital marketing",
        url: "https://www.youtube.com/embed/9bZkp7q19f0",
        thumbnail: "https://via.placeholder.com/320x180?text=Marketing",
        category: "Marketing",
        duration: "60 min",
        instructor: "Dilshod",
        level: "Beginner",
        isRecent: true,
        views: 2100,
        rating: 4.7
      },
      {
        title: "Financial Management",
        description: "How to manage business finances",
        url: "https://www.youtube.com/embed/jNQXAC9IVRw",
        thumbnail: "https://via.placeholder.com/320x180?text=Finance",
        category: "Finance",
        duration: "75 min",
        instructor: "Nodira",
        level: "Intermediate",
        isRecent: true,
        views: 890,
        rating: 4.9
      },
      {
        title: "Leadership and Team Management",
        description: "How to manage teams effectively",
        url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
        thumbnail: "https://via.placeholder.com/320x180?text=Leadership",
        category: "Leadership",
        duration: "50 min",
        instructor: "Ravshan",
        level: "Intermediate",
        isRecent: false,
        views: 1450,
        rating: 4.6
      },
      {
        title: "E-commerce Business",
        description: "Starting an online store",
        url: "https://www.youtube.com/embed/9bZkp7q19f0",
        thumbnail: "https://via.placeholder.com/320x180?text=Ecommerce",
        category: "E-commerce",
        duration: "80 min",
        instructor: "Zarina",
        level: "Advanced",
        isRecent: true,
        views: 3200,
        rating: 4.8
      }
    ];

    const videos = await Video.insertMany(videosData);
    console.log(`${videos.length} videos added`);

    // NEWS DATA
    const newsData = [
      {
        title: "LeadUP Platform Updates",
        content: "New AI assistant features for better support and quick answers to business questions.",
        category: "News",
        image: "https://via.placeholder.com/400x200?text=GrantIQ",
        author: "GrantIQ Team",
        views: 5420,
        likes: 312
      },
      {
        title: "Business Trends 2026",
        content: "AI integration, mobile-first strategy, and Green Business are key trends this year.",
        category: "Trends",
        image: "https://via.placeholder.com/400x200?text=Trends",
        author: "Business Analyst",
        views: 8900,
        likes: 445
      },
      {
        title: "Startup Success Stories",
        content: "Learn from 50 successful startups and avoid common mistakes.",
        category: "Education",
        image: "https://via.placeholder.com/400x200?text=Startups",
        author: "Startup Consultant",
        views: 3210,
        likes: 178
      },
      {
        title: "Legal Aspects of E-commerce",
        content: "Important legal information and documents for starting an online business.",
        category: "Legal",
        image: "https://via.placeholder.com/400x200?text=Legal",
        author: "Legal Consultant",
        views: 2145,
        likes: 89
      },
      {
        title: "Success in Sharing Economy",
        content: "Practical tips and examples for building a sharing-based business model.",
        category: "Business Model",
        image: "https://via.placeholder.com/400x200?text=Sharing",
        author: "Economist",
        views: 4567,
        likes: 234
      }
    ];

    const news = await News.insertMany(newsData);
    console.log(`${news.length} news added`);

    // PLANS DATA
    const plansData = [
      {
        name: "Develop First Product",
        description: "Create and launch MVP (Minimal Viable Product)",
        category: "Business Plan",
        priority: "High",
        status: "In Progress",
        progress: 65,
        tasks: [
          { title: "Market research", completed: true },
          { title: "Product design", completed: true },
          { title: "Development", completed: false },
          { title: "Testing", completed: false },
          { title: "Launch", completed: false }
        ]
      },
      {
        name: "Create Marketing Strategy",
        description: "Sales and advertising plan",
        category: "Marketing",
        priority: "High",
        status: "Started",
        progress: 25,
        tasks: [
          { title: "Define target audience", completed: true },
          { title: "Choose channels", completed: false },
          { title: "Set budget", completed: false }
        ]
      },
      {
        name: "Build Team",
        description: "Find and hire required staff",
        category: "HR",
        priority: "Medium",
        status: "In Progress",
        progress: 40,
        tasks: [
          { title: "Write job descriptions", completed: true },
          { title: "Receive applications", completed: false },
          { title: "Conduct interviews", completed: false }
        ]
      }
    ];

    const plans = await Plan.insertMany(plansData);
    console.log(`${plans.length} plans added`);

    console.log('\nDatabase seeding completed!');
    process.exit(0);
  } catch (error) {
    console.error('Seeding error:', error);
    process.exit(1);
  }
};

seedDatabase();
import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Calendar, ArrowRight, TrendingUp, Tag, Globe, Loader2, ExternalLink } from 'lucide-react';
import { newsAPI } from '../services/api';

// Yangilik turi
type NewsItem = {
  _id?: string;
  id?: number;
  title: string;
  category: string;
  date?: string;
  image?: string;
  author?: string;
  content: string;
  views?: number;
  likes?: number;
  createdAt?: string;
  source?: string;
  summary?: string;
  url?: string;
};

const News = () => {
  const [news, setNews] = useState<NewsItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState("Barchasi");
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchNews();
  }, []);

  const fetchNews = async () => {
    try {
      setLoading(true);
      const response = await newsAPI.getAll();
      if (response.data.success) {
        setNews(response.data.data);
      }
    } catch (err: any) {
      setError(err.message || "Yangiliklar yuklab olishda xatolik");
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const categories = ["Barchasi", "Texnologiya", "Iqtisodiyot", "Moliya", "Grantlar"];

  const filteredNews = filter === "Barchasi" 
    ? news 
    : news.filter(item => item.category === filter);

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 p-4 md:p-8 overflow-y-auto">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              <Globe className="text-purple-600" />
              So'nggi Yangiliklar
            </h1>
            <p className="text-gray-500 mt-1">Biznes va texnologiya olamidagi eng muhim xabarlar</p>
          </div>
          
          <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
            {["Barchasi", "Texnologiya", "Iqtisodiyot", "Moliya", "Grantlar"].map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition whitespace-nowrap ${
                  filter === cat 
                    ? 'bg-purple-600 text-white shadow-lg shadow-purple-200' 
                    : 'bg-white text-gray-600 hover:bg-gray-100 border'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Loading */}
        {loading ? (
          <div className="flex flex-col items-center justify-center h-64 text-gray-400">
            <Loader2 size={48} className="animate-spin text-purple-600 mb-4" />
            <p>Yangiliklar yuklanmoqda...</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredNews.map((item) => (
              <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100 flex flex-col group">
                
                <div className="relative h-48 overflow-hidden">
                  <img 
                    src={item.image} 
                    alt={item.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-purple-700 flex items-center gap-1 shadow-sm">
                    <Tag size={12} />
                    {item.category}
                  </div>
                </div>

                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar size={14} />
                      {item.date || 'Sana noma\'lum'}
                    </span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                    <span className="flex items-center gap-1 text-purple-600 font-medium">
                      <TrendingUp size={14} />
                      {item.source || 'Manba noma\'lum'}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 leading-tight group-hover:text-purple-700 transition">
                    <a href={item.url || '#'} target="_blank" rel="noopener noreferrer">
                      {item.title}
                    </a>
                  </h3>
                  
                  <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-1">
                    {item.summary || item.content}
                  </p>

                  {/* O'ZGARISH: Button endi <a> linkiga aylandi */}
                  <a 
                    href={item.url || '#'} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 text-sm font-bold text-gray-800 hover:text-purple-600 transition mt-auto group/btn"
                  >
                    Batafsil o'qish
                    <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition" />
                    <ExternalLink size={14} className="opacity-0 group-hover/btn:opacity-100 transition text-purple-400" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
};

export default News;
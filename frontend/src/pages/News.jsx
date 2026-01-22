import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Globe, Loader2, Tag, Calendar, TrendingUp, ArrowRight, ExternalLink } from 'lucide-react';

export default function News() {
    const [news, setNews] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState("Barchasi");

    useEffect(() => {
        setTimeout(() => {
            const mockNews = [
                {
                    id: 1,
                    title: "O'zbekistonda IT eksporti 3 barobar oshdi",
                    category: "Texnologiya",
                    date: "22 Yanvar, 2026",
                    image: "https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&q=80&w=800",
                    source: "IT Park",
                    summary: "Joriy yilda O'zbekistonning axborot texnologiyalari sohasidagi eksport hajmi rekord darajaga yetdi.",
                    url: "https://it-park.uz/"
                },
                {
                    id: 2,
                    title: "Tadbirkorlar uchun yangi soliq imtiyozlari",
                    category: "Iqtisodiyot",
                    date: "21 Yanvar, 2026",
                    image: "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?auto=format&fit=crop&q=80&w=800",
                    source: "Soliq Qo'mitasi",
                    summary: "Kichik va o'rta biznes vakillari uchun QQS va daromad solig'i bo'yicha yangi yengilliklar joriy etilishi kutilmoqda.",
                    url: "https://soliq.uz/"
                },
                {
                    id: 3,
                    title: "Startaplar uchun 100 ming dollarlik grant",
                    category: "Grantlar",
                    date: "20 Yanvar, 2026",
                    image: "https://images.unsplash.com/photo-1559136555-9303d0631e85?auto=format&fit=crop&q=80&w=800",
                    source: "Spot.uz",
                    summary: "Sun'iy intellekt va yashil energetika yo'nalishidagi eng yaxshi loyihalar uchun katta miqdorda sarmoya ajratiladi.",
                    url: "https://www.spot.uz/"
                },
                {
                    id: 4,
                    title: "Dollarning rasmiy kursi yana o'zgarishi mumkin",
                    category: "Moliya",
                    date: "19 Yanvar, 2026",
                    image: "https://images.unsplash.com/photo-1580519542036-c47de6196ba5?auto=format&fit=crop&q=80&w=800",
                    source: "Markaziy Bank",
                    summary: "Jahon bozoridagi o'zgarishlar fonida valyuta kurslarida tebranishlar kuzatilmoqda.",
                    url: "https://cbu.uz/uz/"
                },
                {
                    id: 5,
                    title: "Sun'iy intellekt biznesni qanday o'zgartirmoqda?",
                    category: "Texnologiya",
                    date: "18 Yanvar, 2026",
                    image: "https://images.unsplash.com/photo-1677442136019-21780ecad995?auto=format&fit=crop&q=80&w=800",
                    source: "Gazeta.uz",
                    summary: "ChatGPT va boshqa AI vositalari orqali xarajatlarni qisqartirish va samaradorlikni oshirish usullari.",
                    url: "https://www.gazeta.uz/"
                },
                {
                    id: 6,
                    title: "Yashil energetika: Quyosh panellari krediti",
                    category: "Iqtisodiyot",
                    date: "17 Yanvar, 2026",
                    image: "https://images.unsplash.com/photo-1509391366360-2e959784a276?auto=format&fit=crop&q=80&w=800",
                    source: "MinEnergy",
                    summary: "Xonadon va ofislar uchun quyosh panellari o'rnatishga imtiyozli kreditlar ajratish tartibi soddalashtirildi.",
                    url: "https://minenergy.uz/"
                }
            ];
            setNews(mockNews);
            setLoading(false);
        }, 500);
    }, []);

    const filteredNews = filter === "Barchasi"
        ? news
        : news.filter((item) => item.category === filter);

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 p-4 md:p-8 overflow-y-auto">
                
                <div className="flex flex-col md:flex-row justify-between items-center mb-8 gap-4">
                    <div>
                        <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
                            <Globe className="text-purple-600"/>
                            So'nggi Yangiliklar
                        </h1>
                        <p className="text-gray-500 mt-1">Biznes va texnologiya olamidagi eng muhim xabarlar</p>
                    </div>
                    
                    <div className="flex gap-2 overflow-x-auto pb-2 w-full md:w-auto">
                        {["Barchasi", "Texnologiya", "Iqtisodiyot", "Moliya", "Grantlar"].map((cat) => (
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

                {loading ? (
                    <div className="flex flex-col items-center justify-center h-64 text-gray-400">
                        <Loader2 size={48} className="animate-spin text-purple-600 mb-4"/>
                        <p>Yangiliklar yuklanmoqda...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {filteredNews.map((item) => (
                            <div key={item.id} className="bg-white rounded-2xl shadow-sm hover:shadow-xl transition duration-300 overflow-hidden border border-gray-100 flex flex-col group">
                                
                                <div className="relative h-48 overflow-hidden">
                                    <img src={item.image} alt={item.title} className="w-full h-full object-cover group-hover:scale-110 transition duration-500"/>
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-purple-700 flex items-center gap-1 shadow-sm">
                                        <Tag size={12}/>
                                        {item.category}
                                    </div>
                                </div>

                                <div className="p-6 flex-1 flex flex-col">
                                    <div className="flex items-center gap-3 text-xs text-gray-500 mb-3">
                                        <span className="flex items-center gap-1">
                                            <Calendar size={14}/>
                                            {item.date}
                                        </span>
                                        <span className="w-1 h-1 bg-gray-300 rounded-full"></span>
                                        <span className="flex items-center gap-1 text-purple-600 font-medium">
                                            <TrendingUp size={14}/>
                                            {item.source}
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-800 mb-3 line-clamp-2 leading-tight group-hover:text-purple-700 transition">
                                        <a href={item.url} target="_blank" rel="noopener noreferrer">
                                            {item.title}
                                        </a>
                                    </h3>
                                    
                                    <p className="text-gray-500 text-sm mb-4 line-clamp-3 flex-1">
                                        {item.summary}
                                    </p>

                                    <a 
                                        href={item.url} 
                                        target="_blank" 
                                        rel="noopener noreferrer" 
                                        className="flex items-center gap-2 text-sm font-bold text-gray-800 hover:text-purple-600 transition mt-auto group/btn"
                                    >
                                        Batafsil o'qish
                                        <ArrowRight size={16} className="group-hover/btn:translate-x-1 transition"/>
                                        <ExternalLink size={14} className="opacity-0 group-hover/btn:opacity-100 transition text-purple-400"/>
                                    </a>
                                </div>
                            </div>
                        ))}
                    </div>
                )}

            </div>
        </div>
    );
}

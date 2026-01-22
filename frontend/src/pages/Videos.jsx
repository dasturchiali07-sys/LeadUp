import React, { useState } from 'react';
import Sidebar from '../components/Sidebar';
import { Play, Users, Clock, CheckCircle } from 'lucide-react';

const Videos = () => {
    // O'ZBEKCHA HAQIQIY VIDEOLAR BAZASI
    const allVideos = [
        {
            id: 1,
            title: "Biznes boshlashdagi 7 ta xato",
            author: "Anvar Abduqayum",
            duration: "18:20",
            category: "Boshlash",
            videoId: "bwsgLDL91zA",
            description: "Biznesni endi boshlayotganlar eng ko'p yo'l qo'yadigan xatolar va ularni oldini olish yo'llari haqida tajribali tadbirkordan maslahatlar."
        },
        {
            id: 2,
            title: "Marketing haqida katta ochiq dars",
            author: "Najot Ta'lim",
            duration: "2:15:00",
            category: "Marketing",
            videoId: "gWVAbpPu7r0",
            description: "Marketing strategiyasi, mijozni tushunish va sotuvni oshirish bo'yicha fundamental bilimlar."
        },
        {
            id: 3,
            title: "Biznesda pulni to'g'ri boshqarish",
            author: "Umidjon Ishmukhamedov",
            duration: "24:45",
            category: "Moliya",
            videoId: "1GB1Ouj00cE",
            description: "Biznes egasi moliya va hisob-kitobni qanday nazorat qilishi kerak? Foyda va zararni hisoblash."
        },
        {
            id: 4,
            title: "Maqsadga erishish formulasi",
            author: "Umidjon Ishmukhamedov",
            duration: "15:10",
            category: "Motivatsiya",
            videoId: "FarV3GZRA0U",
            description: "Nega ko'pchilik biznes boshlay olmaydi? Qo'rquvni yengish va harakatni boshlash sirlari."
        },
        {
            id: 5,
            title: "Biznes boshqaruvidagi muhim qoidalar",
            author: "Muhammadali Eshonqulov",
            duration: "20:05",
            category: "Boshqaruv",
            videoId: "9IqN7TriUfc",
            description: "Xodimlar bilan ishlash, tizimlashtirish va biznesni avtopilotga qo'yish haqida."
        }
    ];

    const [currentVideo, setCurrentVideo] = useState(allVideos[0]);
    const [filter, setFilter] = useState("Barchasi");

    // Filtrlash logikasi
    const filteredVideos = filter === "Barchasi"
        ? allVideos
        : allVideos.filter((v) => v.category === filter);

    return (
        <div className="flex h-screen bg-gray-50">
            <Sidebar />
            <div className="flex-1 flex flex-col h-screen overflow-hidden">
                
                {/* Header */}
                <div className="bg-white border-b p-4 px-8 shadow-sm z-10 flex justify-between items-center">
                    <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
                        <Play className="text-purple-600 fill-purple-600"/>
                        Video Darslar
                    </h1>
                    <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
                        O'zbek tilida
                    </span>
                </div>

                <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
                    
                    {/* 1. ASOSIY PLAYER QISMI (Chap/Tepa) */}
                    <div className="flex-1 p-6 overflow-y-auto">
                        <div className="bg-black rounded-2xl overflow-hidden shadow-2xl aspect-video mb-6">
                            <iframe 
                                width="100%" 
                                height="100%" 
                                src={`https://www.youtube.com/embed/${currentVideo.videoId}`} 
                                title={currentVideo.title} 
                                frameBorder="0" 
                                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture" 
                                allowFullScreen
                            ></iframe>
                        </div>

                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
                            <div className="flex justify-between items-start mb-4">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 mb-2">{currentVideo.title}</h2>
                                    <p className="text-gray-500 text-sm flex items-center gap-2">
                                        <Users size={16}/> {currentVideo.author} 
                                        <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                                        <Clock size={16}/> {currentVideo.duration}
                                    </p>
                                </div>
                                <button className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-medium flex items-center gap-2 text-sm hover:bg-green-200 transition">
                                    <CheckCircle size={18}/>
                                    Ko'rildi
                                </button>
                            </div>
                            <hr className="my-4 border-gray-100"/>
                            <p className="text-gray-600 leading-relaxed">
                                {currentVideo.description}
                            </p>
                        </div>
                    </div>

                    {/* 2. PLAYLIST QISMI (O'ng taraf) */}
                    <div className="w-full lg:w-96 bg-white border-l border-gray-200 flex flex-col h-full">
                        
                        {/* Kategoriyalar */}
                        <div className="p-4 border-b border-gray-100 overflow-x-auto whitespace-nowrap">
                            <div className="flex gap-2">
                                {["Barchasi", "Boshlash", "Marketing", "Moliya", "Boshqaruv", "Motivatsiya"].map((cat) => (
                                    <button 
                                        key={cat} 
                                        onClick={() => setFilter(cat)} 
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold transition ${
                                            filter === cat
                                            ? 'bg-purple-600 text-white'
                                            : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                                        }`}
                                    >
                                        {cat}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Ro'yxat */}
                        <div className="flex-1 overflow-y-auto p-4 space-y-3">
                            {filteredVideos.map((video) => (
                                <div 
                                    key={video.id} 
                                    onClick={() => setCurrentVideo(video)} 
                                    className={`flex gap-3 p-3 rounded-xl cursor-pointer transition border ${
                                        currentVideo.id === video.id
                                        ? 'bg-purple-50 border-purple-200 ring-1 ring-purple-300'
                                        : 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-200'
                                    }`}
                                >
                                    <div className="relative w-28 h-16 bg-gray-200 rounded-lg overflow-hidden shrink-0">
                                        <img 
                                            src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`} 
                                            alt={video.title} 
                                            className="w-full h-full object-cover"
                                        />
                                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                                            <Play size={16} className="text-white fill-white opacity-80"/>
                                        </div>
                                    </div>
                                    <div>
                                        <h4 className={`text-sm font-bold line-clamp-2 mb-1 ${currentVideo.id === video.id ? 'text-purple-700' : 'text-gray-700'}`}>
                                            {video.title}
                                        </h4>
                                        <span className="text-xs text-gray-400 flex items-center gap-1">
                                            <Users size={12}/> {video.author}
                                        </span>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Videos;
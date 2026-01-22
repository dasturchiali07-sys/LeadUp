import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import { Play, Clock, BookOpen, CheckCircle, Users, Loader2 } from 'lucide-react';
import { videosAPI } from '../services/api';

interface Video {
  _id?: string;
  id?: number;
  title: string;
  description?: string;
  url: string;
  thumbnail?: string;
  category: string;
  duration?: string;
  instructor?: string;
  level?: string;
  views?: number;
  rating?: number;
}

const Videos = () => {
  const [videos, setVideos] = useState<Video[]>([]);
  const [currentVideo, setCurrentVideo] = useState<Video | null>(null);
  const [filter, setFilter] = useState("Barchasi");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetchVideos();
  }, []);

  const fetchVideos = async () => {
    try {
      setIsLoading(true);
      const response = await videosAPI.getAll();
      if (response.data.success) {
        setVideos(response.data.data);
        if (response.data.data.length > 0) {
          setCurrentVideo(response.data.data[0]);
        }
      }
    } catch (err: any) {
      setError(err.message || "Videolarni yuklab olishda xatolik");
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };

  // Filtrlash logikasi
  const filteredVideos = filter === "Barchasi" 
    ? videos 
    : videos.filter(v => v.category === filter);

  const categories = ["Barchasi", "Biznes", "Marketing", "Moliya", "Liderlik", "Savdo"];

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar />
      <div className="flex-1 flex flex-col h-screen overflow-hidden">
        
        {/* Header */}
        <div className="bg-white border-b p-4 px-8 shadow-sm z-10 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
            <Play className="text-purple-600 fill-purple-600" />
            Video Darslar
          </h1>
          <span className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-xs font-bold">
            {filteredVideos.length} ta
          </span>
        </div>

        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <Loader2 size={40} className="animate-spin text-purple-600 mx-auto mb-3" />
              <p className="text-gray-600">Videolar yuklanmoqda...</p>
            </div>
          </div>
        ) : error ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="text-center">
              <p className="text-red-600 mb-3">{error}</p>
              <button 
                onClick={fetchVideos}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg"
              >
                Qayta urinish
              </button>
            </div>
          </div>
        ) : (
          <div className="flex-1 flex flex-col lg:flex-row overflow-hidden">
            {/* 1. VIDEO PLAYER (Chap taraf) */}
            <div className="flex-1 flex flex-col p-6 gap-6 overflow-y-auto">
              {currentVideo && (
                <>
                  <div className="bg-black rounded-2xl aspect-video overflow-hidden shadow-lg">
                    <iframe 
                      width="100%" 
                      height="100%" 
                      src={currentVideo.url} 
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
                          <Users size={16} /> {currentVideo.instructor || "GrantIQ"} 
                          {currentVideo.duration && (
                            <>
                              <span className="w-1 h-1 bg-gray-400 rounded-full"></span>
                              <Clock size={16} /> {currentVideo.duration}
                            </>
                          )}
                        </p>
                      </div>
                      <button className="bg-green-100 text-green-700 px-4 py-2 rounded-lg font-medium flex items-center gap-2 text-sm hover:bg-green-200 transition">
                        <CheckCircle size={18} />
                        Ko'rildi
                      </button>
                    </div>
                    <hr className="my-4 border-gray-100" />
                    <p className="text-gray-600 leading-relaxed">
                      {currentVideo.description}
                    </p>
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex gap-6 text-sm">
                        <div>
                          <span className="text-gray-500">Ko'rishlar:</span>
                          <p className="font-bold text-gray-800">{currentVideo.views || 0}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Reyting:</span>
                          <p className="font-bold text-yellow-600">⭐ {(currentVideo.rating || 0).toFixed(1)}</p>
                        </div>
                        <div>
                          <span className="text-gray-500">Daraja:</span>
                          <p className="font-bold text-purple-600">{currentVideo.level || "Boshlang'ich"}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            {/* 2. PLAYLIST QISMI (O'ng taraf) */}
            <div className="w-full lg:w-96 bg-white border-l border-gray-200 flex flex-col h-full">
              
              {/* Kategoriyalar */}
              <div className="p-4 border-b border-gray-100 overflow-x-auto whitespace-nowrap">
                <div className="flex gap-2">
                  {categories.map(cat => (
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
                {filteredVideos.length > 0 ? (
                  filteredVideos.map((video) => (
                    <div 
                      key={video._id || video.id}
                      onClick={() => setCurrentVideo(video)}
                      className={`flex gap-3 p-3 rounded-xl cursor-pointer transition border ${
                        currentVideo?._id === video._id || currentVideo?.id === video.id
                          ? 'bg-purple-50 border-purple-200 ring-1 ring-purple-300' 
                          : 'bg-white border-transparent hover:bg-gray-50 hover:border-gray-200'
                      }`}
                    >
                      {video.thumbnail && (
                        <div className="relative w-24 h-14 bg-gray-200 rounded-lg overflow-hidden shrink-0">
                          <img 
                            src={video.thumbnail} 
                            alt={video.title} 
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                            <Play size={14} className="text-white fill-white opacity-80" />
                          </div>
                        </div>
                      )}
                      <div className="flex-1 min-w-0">
                        <h4 className={`text-sm font-bold line-clamp-2 mb-1 ${
                          currentVideo?._id === video._id || currentVideo?.id === video.id ? 'text-purple-700' : 'text-gray-700'
                        }`}>
                          {video.title}
                        </h4>
                        <span className="text-xs text-gray-400 flex items-center gap-1">
                          {video.instructor || "GrantIQ"}
                        </span>
                      </div>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-8 text-gray-500">
                    <BookOpen size={32} className="mx-auto mb-2 opacity-50" />
                    <p>Videolar topilmadi</p>
                  </div>
                )}
              </div>

            </div>

          </div>
        )}
      </div>
    </div>
  );
};

export default Videos;
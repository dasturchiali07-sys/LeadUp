import React from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { 
  Home, 
  PlayCircle, 
  Newspaper, 
  MessageSquare, 
  DollarSign, 
  Users, 
  Settings, 
  LogOut, 
  Zap 
} from 'lucide-react';

const Sidebar = () => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  return (
    <div className="w-64 bg-gradient-to-b from-purple-700 to-purple-900 text-white min-h-screen p-6 hidden lg:flex flex-col flex-shrink-0">
      
      <h2 className="text-2xl font-bold mb-8">LeadUP</h2>
      
      <nav className="flex-1 space-y-1">
        <Link to="/dashboard" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <Home size={20}/>
          <span>Boshqaruv Paneli</span>
        </Link>
        <Link to="/videos" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <PlayCircle size={20}/>
          <span>Video Darslar</span>
        </Link>
        <Link to="/kanban" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <div className="flex space-x-0.5">
            <div className="w-1 h-3 bg-white/70 rounded-sm"></div>
            <div className="w-1 h-4 bg-white rounded-sm"></div>
            <div className="w-1 h-2 bg-white/70 rounded-sm"></div>
          </div>
          <span>Vazifalar</span>
        </Link>
        <Link to="/news" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <Newspaper size={20}/>
          <span>Yangiliklar</span>
        </Link>
        <Link to="/chat" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <MessageSquare size={20}/>
          <span>AI Yordamchi</span>
        </Link>
        <Link to="/canvas" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <div className="grid grid-cols-2 gap-0.5 w-5 h-5 opacity-80">
            <div className="bg-white rounded-[1px]"></div>
            <div className="bg-white rounded-[1px]"></div>
            <div className="bg-white rounded-[1px]"></div>
            <div className="bg-white rounded-[1px]"></div>
          </div>
          <span>Biznes Kanvas</span>
        </Link>
        <Link to="/calculators" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <DollarSign size={20}/>
          <span>Moliya</span>
        </Link>
        <Link to="/networking" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <Users size={20}/>
          <span>Hamkorlar</span>
        </Link>
      </nav>

      <div className="mt-6 space-y-2">
        <Link to="/profile" className="flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition">
          <Settings size={20}/>
          <span>Sozlamalar</span>
        </Link>

        <button onClick={handleLogout} className="w-full flex items-center space-x-3 px-4 py-3 rounded-lg hover:bg-white/10 transition text-red-200">
          <LogOut size={20}/>
          <span>Chiqish</span>
        </button>

        <div className="pt-6 border-t border-white/10 mt-4">
          <Link to="/pricing" className="block relative group">
            <div className="absolute -inset-0.5 bg-gradient-to-r from-pink-600 to-purple-600 rounded-xl blur opacity-75 group-hover:opacity-100 transition duration-200"></div>
            <div className="relative flex items-center justify-center space-x-2 px-4 py-3 rounded-xl bg-gray-900 leading-none">
              <Zap size={18} className="text-yellow-400"/>
              <span className="font-bold text-white">Pro ga o'tish</span>
            </div>
          </Link>
        </div>
      </div>

    </div>
  );
};

export default Sidebar;